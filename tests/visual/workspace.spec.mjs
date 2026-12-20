import {test,expect} from '@playwright/test';

const sample=(note='합성 자료')=>({schemaVersion:5,savedAt:123,groups:[],plans:[{opaque:true}],future:{keep:true},records:[{id:'synthetic-1',name:'가상 인물',sex:'M',lunar:{year:1990,month:4,day:26,isLeap:false,timeIndex:5},solar:{y:1990,m:5,d:20,h:9,min:15},note,custom:{keep:true}}]});
const file=value=>({name:'synthetic.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(value))});
async function open(page,path='/compass.html?force=desktop'){
  await page.goto(path);await expect(page.locator('#workspace-analysis')).toBeVisible();await expect(page.locator('#ws-status')).not.toBeEmpty();
}
async function state(page){return page.evaluate(async()=>{const s=await EunhoWorkspaceStore.open();const data=await s.read();s.close();return data;});}
async function nav(page,name){await page.getByRole('navigation',{name:'작업 공간'}).getByRole('button',{name,exact:true}).click();}
async function importSample(page,value=sample()){
  await nav(page,'자료 교환');await page.getByLabel('만상유서 JSON 파일').setInputFiles(file(value));await page.getByRole('button',{name:'가져올 자료 검토',exact:true}).click();await expect(page.locator('#ws-review')).toBeVisible();
}
async function saveAs(page,title){await page.getByRole('button',{name:'사례로 저장',exact:true}).click();await page.getByLabel('사례 이름',{exact:true}).fill(title);await page.getByRole('button',{name:'사례 만들기',exact:true}).click();await expect(page.locator('#ws-status')).toContainText('사례 정보를 저장');}
test('saved unlocked heading survives immediate reload; study content is relocated',async({page})=>{
  await open(page);await page.locator('#headingNumber').fill('123.4');await page.locator('#headingNumber').press('Enter');await saveAs(page,'즉시 복원');await page.reload();await expect(page.locator('#headingNumber')).toHaveValue('123.4');await expect(page.locator('#workspace-analysis #ichingDaily')).toHaveCount(0);await nav(page,'주역 자료');await expect(page.locator('#workspace-study #ichingDaily')).toBeVisible();await expect(page.locator('#workspace-study [data-iching-open]').first()).toBeVisible();
});
test('form survives same-tab navigation and another tab opening',async({page,context})=>{
  await open(page);await saveAs(page,'가상 사례');await page.getByLabel('사례 메모',{exact:true}).fill('보존할 초안');await nav(page,'풍수 분석');await nav(page,'사례 기록');const other=await context.newPage();await open(other);await other.close();await page.getByRole('button',{name:'사례 정보 저장',exact:true}).click();await expect(page.locator('#ws-error')).toBeEmpty();expect((await state(page)).cases[0].note).toBe('보존할 초안');
});
test('a stale tab can save its working state as a new case',async({page,context})=>{
  await open(page);await saveAs(page,'원래 사례');await nav(page,'풍수 분석');const other=await context.newPage();await open(other);await other.locator('#headingNumber').fill('210');await other.locator('#headingNumber').press('Enter');await other.getByRole('button',{name:'작업 저장',exact:true}).click();await expect(other.locator('#ws-status')).toContainText('풍수 작업을 저장');await page.locator('#headingNumber').fill('123.4');await page.locator('#headingNumber').press('Enter');await page.getByRole('button',{name:'작업 저장',exact:true}).click();await expect(page.locator('#ws-error')).toContainText('다른 탭');await saveAs(page,'보존한 사례');expect((await state(page)).cases).toHaveLength(2);await page.reload();await expect(page.locator('#headingNumber')).toHaveValue('123.4');
});
test('committed backup remains downloadable when storage writes fail',async({page})=>{
  await open(page);await saveAs(page,'백업 테스트');await nav(page,'풍수 분석');await page.evaluate(()=>{IDBObjectStore.prototype.put=function(){throw new DOMException('synthetic quota','QuotaExceededError');};});await page.getByRole('button',{name:'작업 저장',exact:true}).click();await expect(page.locator('#ws-error')).not.toBeEmpty();await nav(page,'자료 교환');const dl=page.waitForEvent('download');await page.getByRole('button',{name:'저장된 자료 백업',exact:true}).click();expect((await dl).suggestedFilename()).toMatch(/eunhodang/);
});
test('door measurements stay isolated between tabs',async({page,context})=>{
  await open(page);await saveAs(page,'주택 갑');await nav(page,'풍수 분석');const other=await context.newPage();await open(other);await saveAs(other,'주택 을');await page.evaluate(()=>safeStore.set('xuankong-compass-door-heading','123.4'));await other.getByRole('button',{name:'작업 저장',exact:true}).click();await expect(other.locator('#ws-status')).toContainText('풍수 작업을 저장');const s=await state(other);const property=s.properties.find(p=>p.id===s.activePropertyId);expect(property.snapshot.values['xuankong-compass-door-heading']).toBeUndefined();
});
test('current work, multiple people and houses survive reload and switching',async({page})=>{
  await open(page);await page.locator('#headingNumber').fill('123.4');await page.locator('#headingNumber').press('Enter');
  await page.getByRole('button',{name:'사례로 저장',exact:true}).click();await page.getByLabel('사례 이름',{exact:true}).fill('합성 가족');
  await page.getByRole('button',{name:'인물 추가',exact:true}).click();await page.getByLabel('이름',{exact:true}).fill('가상 갑');
  await page.getByRole('button',{name:'사례 만들기',exact:true}).click();await expect(page.locator('#ws-status')).toHaveText('사례 정보를 저장했습니다.');
  expect((await state(page)).people).toHaveLength(1);
  await page.getByLabel('추가할 주택 이름').fill('가상 후보지');await page.getByRole('button',{name:'주택 추가',exact:true}).click();
  await page.getByRole('button',{name:'풍수 열기',exact:true}).click();await expect(page.locator('.ws-context')).toContainText('가상 후보지');await expect(page.locator('#headingNumber')).toHaveValue('0.0');
  await page.locator('#headingNumber').fill('210');await page.locator('#headingNumber').press('Enter');await page.getByRole('button',{name:'작업 저장',exact:true}).click();await expect(page.locator('#ws-status')).toContainText('풍수 작업을 저장');
  await nav(page,'사례 기록');await page.getByRole('button',{name:/합성 가족/}).click();await page.getByRole('button',{name:'풍수 열기',exact:true}).click();await expect(page.locator('#headingNumber')).toHaveValue('123.4');
  await page.reload();await expect(page.locator('.ws-context')).toContainText('합성 가족 / 주택 1');await expect(page.locator('#headingNumber')).toHaveValue('123.4');
});
test('import review, idempotence, conflicts and raw-field preservation',async({page})=>{
  await open(page);await importSample(page);await expect(page.locator('.ws-review-counts')).toContainText('새 자료 1');await page.getByRole('button',{name:'검토한 자료 반영'}).click();await expect(page.locator('#ws-review')).not.toBeVisible();
  await importSample(page);await expect(page.locator('.ws-review-counts')).toContainText('같은 자료 1');await page.getByRole('button',{name:'자료 검토 닫기'}).click();expect((await state(page)).people).toHaveLength(1);
  await importSample(page,sample('변경 메모'));await expect(page.locator('.ws-review-counts')).toContainText('변경 충돌 1');await page.getByLabel('가상 인물 반영 방법').selectOption('update');await page.getByRole('button',{name:'검토한 자료 반영'}).click();await expect(page.locator('#ws-review')).not.toBeVisible();
  const s=await state(page);expect(s.people[0].note).toBe('변경 메모');expect(s.people).toHaveLength(1);expect(s.batches[1].raw.future.keep).toBe(true);
  const downloaded=page.waitForEvent('download');await page.getByRole('button',{name:'만상유서 JSON 내려받기'}).click();expect((await downloaded).suggestedFilename()).toMatch(/chartcast-exchange/);
});
for(const action of ['전체 백업 내려받기','백업 복원 검토'])test('unnamed analysis survives '+action,async({page})=>{
  await page.setViewportSize({width:action==='전체 백업 내려받기'?390:1440,height:850});
  await open(page);
  const before=await state(page);
  expect(before.activeCaseId).toBeFalsy();
  await page.locator('#headingNumber').fill('123.4');
  await page.locator('#headingNumber').press('Enter');
  await nav(page,'자료 교환');
  await page.getByLabel('복원할 은호당 백업 JSON').setInputFiles(file(before));
  const files=[];
  page.on('download',d=>files.push(d.suggestedFilename()));
  await page.getByRole('button',{name:action,exact:true}).click();
  await expect(page.locator('#ws-error')).toContainText('사례로 저장');
  await expect(page.locator('#ws-error')).toBeInViewport();
  await expect(page.locator('#ws-review')).not.toBeVisible();
  expect(files).toEqual([]);
  expect(await state(page)).toEqual(before);
  const saved=page.waitForEvent('download');
  await page.getByRole('button',{name:'저장된 자료 백업'}).click();
  expect((await saved).suggestedFilename()).toContain('saved-backup');
  await nav(page,'풍수 분석');
  await expect(page.locator('#headingNumber')).toHaveValue('123.4');
  await saveAs(page,'입력 보존');
  await nav(page,'자료 교환');
  const full=page.waitForEvent('download');
  await page.getByRole('button',{name:'전체 백업 내려받기'}).click();
  const chunks=[];
  for await(const chunk of await (await full).createReadStream())chunks.push(chunk);
  const backup=JSON.parse(Buffer.concat(chunks).toString('utf8'));
  expect(Number(backup.properties[0].snapshot.values['xuankong-compass-draft-heading'])).toBeCloseTo(123.4,9);
});
test('backup replaces atomically and retains the previous collection',async({page})=>{
  await open(page);await importSample(page);await page.getByRole('button',{name:'검토한 자료 반영'}).click();await expect(page.locator('#ws-review')).not.toBeVisible();const before=await state(page);const incoming=structuredClone(before);incoming.cases[0].title='복원된 가상 사례';
  await page.getByLabel('복원할 은호당 백업 JSON').setInputFiles(file(incoming));await page.getByRole('button',{name:'백업 복원 검토'}).click();await page.getByRole('button',{name:'검토한 자료 반영'}).click();await expect(page.locator('#workspace-analysis')).toBeVisible();await expect.poll(async()=> (await state(page)).cases[0].title).toBe('복원된 가상 사례');
  const previous=await page.evaluate(async()=>{const s=await EunhoWorkspaceStore.open();return s.readPrevious();});expect(previous.cases[0].title).toBe(before.cases[0].title);
});
test('transaction failure does not replace stored data',async({page})=>{
  await open(page);const result=await page.evaluate(async()=>{const db=await EunhoWorkspaceStore.open();const before=await db.read();let failed=false;try{await db.mutate(s=>{s.cases.push({id:'should-not-commit'});throw Error('synthetic abort');});}catch{failed=true;}return {failed,before,after:await db.read()};});expect(result.failed).toBe(true);expect(result.after).toEqual(result.before);
});
test('mobile step tracking never scrolls the page back to the navigation strip',async({page})=>{
  await page.setViewportSize({width:390,height:844});await open(page);await page.locator('#chartStep').evaluate(n=>n.scrollIntoView({block:'start',behavior:'instant'}));await page.waitForTimeout(400);await expect.poll(()=>page.locator('#chartStep').evaluate(n=>Math.abs(n.getBoundingClientRect().top))).toBeLessThan(160);
});
test('mobile entry keeps the seven analysis steps reachable',async({page})=>{
  await page.setViewportSize({width:390,height:844});await open(page,'/compass-mobile.html?force=mobile');await expect(page.locator('.experience-nav')).toBeVisible();await expect(page.locator('.experience-nav button')).toHaveCount(7);
});
test('whole backups larger than the Chartcast file limit can be restored',async({page})=>{
  await open(page);await nav(page,'자료 교환');const backup=await state(page);backup.syntheticPadding='x'.repeat(31*1024*1024);await page.getByLabel('복원할 은호당 백업 JSON').setInputFiles(file(backup));await page.getByRole('button',{name:'백업 복원 검토'}).click();await expect(page.locator('#ws-review')).toBeVisible();await page.getByRole('button',{name:'검토한 자료 반영'}).click();await expect(page.locator('#workspace-analysis')).toBeVisible();await expect.poll(()=>page.evaluate(async()=>{const s=await EunhoWorkspaceStore.open();return (await s.read()).syntheticPadding?.length;})).toBe(31*1024*1024);
});
for(const width of [360,390,1440])test(`navigation, overlays and containment at ${width}px`,async({page})=>{
  await page.setViewportSize({width,height:900});await open(page);
  for(const name of ['풍수 분석','사례 기록','주역 자료','자료 교환']){await nav(page,name);expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBe(true);}
  await importSample(page,{...sample(),records:[{...sample().records[0],name:'<img src=x onerror=alert(1)>'}]});await page.locator('#ws-review summary').click();expect(await page.locator('#ws-review img').count()).toBe(0);expect(await page.locator('#ws-review').evaluate(n=>n.scrollWidth<=n.clientWidth+1)).toBe(true);await page.keyboard.press('Escape');await expect(page.locator('#ws-review')).not.toBeVisible();
  await nav(page,'풍수 분석');await page.locator('#openGuide').click();await expect(page.locator('#guideDialog')).toBeVisible();await page.keyboard.press('Escape');await expect(page.locator('#guideDialog')).not.toBeVisible();
});
