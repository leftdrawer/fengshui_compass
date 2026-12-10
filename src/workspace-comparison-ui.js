/* 저장본을 읽는 비교 창. 입력/사례/활성 주택은 변경하지 않는다. */
(function(root){
  'use strict';
  const el=(tag,cls,text)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=text;return n;};
  function show(state,preferredId){
    const properties=state.cases.flatMap(c=>c.propertyIds.map(id=>({caseTitle:c.title,property:state.properties.find(p=>p.id===id)}))).filter(x=>x.property);
    const dialog=el('dialog','ws-dialog ws-comparison');dialog.id='ws-comparison';dialog.setAttribute('aria-labelledby','ws-comparison-title');
    const top=el('div','ws-dialog-top'),title=el('h1','','저장한 풍수 작업 비교');title.id='ws-comparison-title';
    const closeForm=el('form');closeForm.method='dialog';const close=el('button','ws-button','닫기');close.setAttribute('aria-label','풍수 비교 닫기');closeForm.append(close);top.append(title,closeForm);
    const body=el('div','ws-dialog-body');dialog.append(top,body);
    body.append(el('p','ws-muted','마지막으로 저장한 두 작업을 비교합니다. 현재 미저장 내용과 평면도·배치 해석은 포함하지 않습니다.'));
    if(properties.length<2){
      body.append(el('p','ws-empty','비교할 저장본이 두 개 필요합니다. 주택을 추가하거나 연결된 주택의 ‘저장본 복사’를 눌러 다른 조건을 보관하세요.'));
      close.autofocus=true;
    }else{
      const controls=el('div','ws-compare-controls');
      function select(label,id){
        const wrap=el('div','ws-field'),lab=el('label','',label),input=el('select');lab.htmlFor=id;input.id=id;
        for(const row of properties){const option=el('option','',`${row.caseTitle} / ${row.property.name}`);option.value=row.property.id;input.append(option);}
        wrap.append(lab,input);controls.append(wrap);return input;
      }
      const left=select('기준 저장본','ws-compare-left'),right=select('비교 저장본','ws-compare-right');left.autofocus=true;
      left.value=properties.some(x=>x.property.id===preferredId)?preferredId:properties[0].property.id;
      right.value=properties.find(x=>x.property.id!==left.value).property.id;
      const filter=el('label','ws-compare-filter'),check=el('input');check.type='checkbox';filter.append(check,document.createTextNode('달라진 항목만 보기'));
      const summary=el('p','ws-message');summary.id='ws-compare-summary';summary.setAttribute('role','status');
      const results=el('div','ws-compare-results');body.append(controls,filter,summary,results);
      const currentYear=new Date().getFullYear();
      function table(caption,rows,format){
        const wrapper=el('div','ws-compare-table-wrap');wrapper.tabIndex=0;wrapper.setAttribute('role','region');wrapper.setAttribute('aria-label',caption);
        const t=el('table','ws-compare-table'),cap=el('caption','',caption),thead=el('thead'),head=el('tr');
        for(const text of ['항목','기준','비교']){const th=el('th','',text);th.scope='col';head.append(th);}thead.append(head);
        const tbody=el('tbody');
        for(const row of rows){
          const tr=el('tr',row.changed?'ws-compare-changed':'');tr.dataset.compareRow=row.id;
          const th=el('th','',row.label);th.scope='row';if(row.changed)th.append(el('span','ws-compare-difference','다름'));
          tr.append(th,el('td','',format(row.left)),el('td','',format(row.right)));tbody.append(tr);
        }
        t.append(cap,thead,tbody);wrapper.append(t);results.append(wrapper);
      }
      function render(){
        const a=properties.find(x=>x.property.id===left.value).property,b=properties.find(x=>x.property.id===right.value).property;
        const data=root.EunhoWorkspaceComparison.compare(a.snapshot,b.snapshot,currentYear);
        results.replaceChildren();const count=data.conditions.filter(x=>x.changed).length,stars=data.palaces.filter(x=>x.changed).length;
        summary.textContent=a.id===b.id?'같은 저장본을 선택했습니다. 다른 저장본을 선택해 비교하세요.':`입력 조건 ${count}개 · 궁 ${stars}곳이 다릅니다.`;
        const warnings=el('div','ws-compare-notes');
        for(const [label,side,property] of [['기준',data.left,a],['비교',data.right,b]]){
          const note=el('div');note.append(el('h2','',`${label}: ${property.name}`));
          note.append(el('p','ws-muted',`저장: ${new Date(property.updatedAt).toLocaleString('ko-KR')}`));
          if(side.warnings.length){const list=el('ul');for(const text of side.warnings)list.append(el('li','',text));note.append(list);}
          warnings.append(note);
        }
        results.append(warnings);
        const conditions=data.conditions.filter(x=>!check.checked||x.changed),palaces=data.palaces.filter(x=>!check.checked||x.changed);
        if(conditions.length)table('입력 조건 비교',conditions,x=>x);
        if(palaces.length)table('궁반 비교 · 운성 / 산성 / 향성',palaces,x=>x?x.join(' / '):'미확정');
        if(check.checked&&!conditions.length&&!palaces.length)results.append(el('p','ws-empty','달라진 입력 조건과 궁반이 없습니다.'));
        results.append(el('p','ws-muted','숫자의 차이는 궁반 구성의 차이입니다. 어느 저장본이 더 좋다는 점수나 현장 판정을 뜻하지 않습니다.'));
      }
      left.addEventListener('change',render);right.addEventListener('change',render);check.addEventListener('change',render);render();
    }
    dialog.addEventListener('close',()=>dialog.remove(),{once:true});document.body.append(dialog);dialog.showModal();
  }
  root.EunhoWorkspaceComparisonUI={show};
})(globalThis);
