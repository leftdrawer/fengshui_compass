const {test}=require('node:test');
const assert=require('node:assert/strict');
const M=require('../src/workspace-model.js');
const C=require('../src/workspace-comparison.js');
const E=require('../src/xuankong-engine.js');
const snapshot=(values={})=>({version:1,values});
const work=(angle='180',year='2004',more={})=>snapshot({'xuankong-compass-building-heading':angle,'xuankong-compass-year':year,'xuankong-compass-period-source':'property',...more});

test('comparison matches the existing engine and never mutates snapshots',()=>{
 const a=work(),b=work('210','2024');const before=JSON.stringify([a,b]);const result=C.compare(a,b,2026);
 assert.deepEqual(result.left.chart,E.buildChart({year:2004,facingDegrees:180,school:'shen'}));
 assert.equal(result.palaces.length,9);assert.ok(result.palaces.some(row=>row.changed));assert.equal(JSON.stringify([a,b]),before);
});
test('missing directions remain missing, including door-only records',()=>{
 for(const s of [snapshot(),snapshot({'xuankong-compass-door-heading':'90'}),work('')])assert.equal(C.describe(s,2026).chart,null);
});
test('saved building direction wins over draft and door; draft is labelled unlocked',()=>{
 assert.equal(C.describe(work('180','2004',{'xuankong-compass-draft-heading':'210','xuankong-compass-door-heading':'90'}),2026).chart.facingDegrees,180);
 const d=C.describe(snapshot({'xuankong-compass-draft-heading':'210','xuankong-compass-period-source':'current'}),2026);
 assert.equal(d.locked,false);assert.equal(d.chart.facingDegrees,210);assert.ok(d.warnings.some(x=>x.includes('고정')));
});
test('trial uses the explicit comparison year, property uses stored year',()=>{
 const a=C.describe(work('180','2004',{'xuankong-compass-period-source':'current'}),2026);
 assert.equal(a.year,2026);assert.equal(a.chart.period,9);assert.ok(a.warnings.some(x=>x.includes('2026')));
 assert.equal(C.describe(work('180','2004'),2026).chart.period,8);
 assert.equal(C.describe(work('180',''),2026).chart,null);
 assert.equal(C.describe(work('180','9999'),2026).chart,null);
});
test('boundaries remain visible and missing palace results are not equal stars',()=>{
 const mountain=C.describe(work('7.5'),2026);assert.equal(mountain.chart.valid,false);assert.ok(mountain.warnings.length);
 const edge=C.describe(work('4.5'),2026);assert.equal(edge.chart.official,false);assert.ok(edge.warnings.some(x=>x.includes('경계')));
 const result=C.compare(work('7.5'),work('180'),2026);assert.equal(result.palaces[0].left,null);assert.ok(result.palaces[0].changed);
});
test('equivalent snapshots have no different conditions or palaces',()=>{
 const a=work('180','2004',{'xuankong-compass-layout':'{"N":["客廳","廚房"]}'});
 const b=work('180','2004',{'xuankong-compass-layout':'{"N":["廚房","客廳"]}'});
 const result=C.compare(a,b,2026);assert.equal(result.conditions.filter(x=>x.changed).length,0);assert.equal(result.palaces.filter(x=>x.changed).length,0);
});
test('copy keeps ownership and deeply separates snapshots without changing active work',()=>{
 const created=M.createCase(M.emptyState(),{title:'가상 사례'},work());const before=JSON.stringify(created.state);
 const copied=C.duplicateProperty(created.state,created.caseId,created.propertyId,'비교 조건');
 assert.equal(JSON.stringify(created.state),before);assert.notEqual(copied.propertyId,created.propertyId);
 assert.deepEqual(copied.state.cases[0].propertyIds,[created.propertyId,copied.propertyId]);
 copied.state.properties[1].snapshot.values['xuankong-compass-building-heading']='90';
 assert.equal(copied.state.properties[0].snapshot.values['xuankong-compass-building-heading'],'180');
 assert.equal(copied.state.activePropertyId,created.state.activePropertyId);
 assert.throws(()=>C.duplicateProperty(created.state,'wrong',created.propertyId,'copy'));
});
