/* 저장본 비교는 DOM·저장소에 쓰지 않으며 기존 현공 엔진만 사용한다. */
(function(root,factory){
  const common=typeof module==='object'&&module.exports;
  const api=factory(common?require('./workspace-model.js'):root.EunhoWorkspaceModel,
    common?require('./xuankong-engine.js'):root.XuanKongEngine);
  if(common)module.exports=api;
  root.EunhoWorkspaceComparison=api;
})(globalThis,function(M,E){
  'use strict';
  const PREFIX='xuankong-compass-';
  const PALACES={SE:'동남궁',S:'남궁',SW:'서남궁',E:'동궁',C:'중궁',W:'서궁',NE:'동북궁',N:'북궁',NW:'서북궁'};
  const BASIS={trial:'시산 · 집 이력 미확인',built:'건축·입주 연도',renovated:'대수선 연도 · 운 변경 조건 미확인',confirmed:'집 이력·현장으로 확정'};
  const number=value=>typeof value==='string'&&value.trim()!==''&&Number.isFinite(Number(value))?Number(value):null;
  const angle=value=>{const n=number(value);return n===null?null:E.norm(n);};
  const degrees=value=>value===null?'미입력':`${Number(value.toFixed(3))}°`;
  function describe(snapshot,currentYear){
    if(!Number.isInteger(currentYear)||currentYear<1864||currentYear>2223)throw Error('비교 기준연도를 확인해 주세요.');
    const result={chart:null,locked:false,year:null,heading:null,source:null,basis:null,conditions:[],warnings:[]};
    try{M.validateSnapshot(snapshot);}catch{result.warnings.push('저장한 입력값을 읽을 수 없습니다. 원본 작업에서 값을 확인해 주세요.');return result;}
    const v=snapshot.values,hasBuilding=Object.hasOwn(v,PREFIX+'building-heading');
    result.heading=angle(v[PREFIX+(hasBuilding?'building-heading':'draft-heading')]);
    result.locked=hasBuilding&&result.heading!==null;
    result.source=v[PREFIX+'period-source']||'current';
    result.basis=result.source==='current'?'trial':v[PREFIX+'period-basis']||'trial';
    const savedYear=number(v[PREFIX+'year']);
    result.year=result.source==='current'?currentYear:result.source==='property'&&Number.isInteger(savedYear)&&savedYear>=1864&&savedYear<=2223?savedYear:null;
    if(result.heading===null)result.warnings.push('저장한 건물 방향이 없어 궁반을 계산하지 않았습니다.');
    else if(!result.locked)result.warnings.push('아직 고정하지 않은 건물 방향으로 비교합니다.');
    if(result.year===null)result.warnings.push('주택 기준연도가 없거나 범위를 벗어났습니다. 원본 작업에서 확인해 주세요.');
    if(result.source==='current')result.warnings.push(`올해 시산은 비교 기준연도 ${currentYear}년으로 계산합니다. 저장 당시 연도의 궁반을 재현하는 것은 아닙니다.`);
    if(result.heading!==null&&result.year!==null){
      result.chart=E.buildChart({year:result.year,facingDegrees:result.heading,school:'shen'});
      if(!result.chart.valid)result.warnings.push('24산 경계각입니다. 하나의 궁반을 확정하지 않았습니다. 다시 측정해 주세요.');
      else if(!result.chart.official)result.warnings.push('하괘·체괘 경계각입니다. 기존 계산 기준의 체괘 시산이며 확정 결과가 아닙니다.');
      else if(result.chart.facingAngle.uncertain)result.warnings.push('경계각에 가깝습니다. 방향을 다시 측정해 확인해 주세요.');
    }
    const c=result.chart;
    result.conditions=[
      ['heading','건물 향',degrees(result.heading)],
      ['locked','방향 기록',result.heading===null?'미입력':result.locked?'고정한 방향':'미고정 방향'],
      ['source','운의 기준',result.source==='current'?'올해 시산':result.source==='property'?'주택 연도':'확인 필요'],
      ['year','계산 기준연도',result.year===null?'미입력':`${result.year}년`],
      ['period','택운',c?`${c.period}운`:'계산 전'],
      ['basis','연도 근거',BASIS[result.basis]||'확인 필요'],
      ['axis','좌향',c?.valid?`${c.sitting}산 ${c.facing}향`:'미확정'],
      ['mode','궁반 방식',!c?'계산 전':!c.valid?'24산 경계 · 미확정':!c.official?'경계 · 체괘 시산':c.mode==='lower'?'하괘':'체괘'],
      ['north','방위 기준',v[PREFIX+'north-reference']==='true'?'진북':'자북'],
      ['door','대문 문향',degrees(angle(v[PREFIX+'door-heading']))],
      ['opening','주요 기구 방향',degrees(angle(v[PREFIX+'opening-heading']))]
    ].map(([id,label,value])=>({id,label,value}));
    return result;
  }
  function compare(leftSnapshot,rightSnapshot,currentYear){
    const left=describe(leftSnapshot,currentYear),right=describe(rightSnapshot,currentYear);
    const ids=[...new Set([...left.conditions,...right.conditions].map(x=>x.id))];
    const conditions=ids.map(id=>{
      const a=left.conditions.find(x=>x.id===id),b=right.conditions.find(x=>x.id===id);
      return {id,label:(a||b).label,left:a?.value??'확인 필요',right:b?.value??'확인 필요',changed:a?.value!==b?.value};
    });
    const stars=(side,i)=>side.chart?.valid?[side.chart.periodChart[i],side.chart.mountainChart[i],side.chart.facingChart[i]]:null;
    const palaces=E.GRID_PALACES.map((id,i)=>{const a=stars(left,i),b=stars(right,i);return {id,label:PALACES[id],left:a,right:b,changed:JSON.stringify(a)!==JSON.stringify(b)};});
    return {left,right,conditions,palaces};
  }
  function duplicateProperty(state,caseId,propertyId,name){
    const entry=state.cases.find(c=>c.id===caseId),source=state.properties.find(p=>p.id===propertyId);
    if(!entry?.propertyIds.includes(propertyId)||!source)throw Error('복사할 주택 연결을 찾을 수 없습니다.');
    const value=typeof name==='string'?name.trim():'';
    if(!value||value.length>120)throw Error('복사본 이름을 1~120자로 입력해 주세요.');
    M.validateSnapshot(source.snapshot);
    const copy=M.addProperty(state,caseId,value);
    copy.state.properties.find(p=>p.id===copy.propertyId).snapshot=M.clone(source.snapshot);
    return copy;
  }
  return {describe,compare,duplicateProperty};
});
