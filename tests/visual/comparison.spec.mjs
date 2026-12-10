import {test,expect} from '@playwright/test';

async function open(page,path='/compass.html?force=desktop'){
 await page.goto(path);await expect(page.locator('#ws-status')).not.toBeEmpty();
 await page.evaluate(async()=>{
   const M=EunhoWorkspaceModel;
   const snapshot=heading=>({version:1,values:{'xuankong-compass-building-heading':heading,'xuankong-compass-year':'2004','xuankong-compass-period-source':'property','xuankong-compass-period-basis':'built'}});
   const a=M.createCase(M.emptyState(),{title:'합성 비교 사례'},snapshot('180'));
   a.state.properties[0].name='기준 주택';
   const b=M.addProperty(a.state,a.caseId,'비교 주택');
   b.state.properties[1].snapshot=snapshot('210');b.state.migration={at:1,original:{version:1,values:{}}};
   b.state.activeCaseId=a.caseId;b.state.activePropertyId=a.propertyId;
   const store=await EunhoWorkspaceStore.open();await store.mutate(()=>b.state);store.close();
 });
 await page.reload();await expect(page.locator('#ws-status')).not.toBeEmpty();
 await page.getByRole('button',{name:'사례 기록',exact:true}).click();
}
async function state(page){return page.evaluate(async()=>{const store=await EunhoWorkspaceStore.open();const data=await store.read();store.close();return data;});}

for(const width of [390,1440])test(`comparison from analysis leaves an unsaved direction and the stored revision untouched at ${width}`,async({page})=>{
 await page.setViewportSize({width,height:900});await open(page,width===390?'/compass-mobile.html?force=mobile':'/compass.html?force=desktop');await page.getByRole('button',{name:'풍수 분석',exact:true}).click();
 const before=await state(page);
 await page.locator('#headingNumber').fill('225');await page.locator('#headingNumber').press('Enter');
 const working=await page.evaluate(()=>CompassWorkspaceBridge.capture());
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBe(true);
 await page.getByRole('button',{name:'저장본 비교',exact:true}).scrollIntoViewIfNeeded();
 await page.screenshot({path:`.qa/analysis-compare-entry-${width}.png`});
 await page.getByRole('button',{name:'저장본 비교',exact:true}).click();
 const dialog=page.getByRole('dialog',{name:'저장한 풍수 작업 비교'});await expect(dialog).toBeVisible();
 await expect(dialog.locator('[data-compare-row="heading"]')).toContainText('180°');
 await page.keyboard.press('Escape');
 expect(await state(page)).toEqual(before);expect(await page.evaluate(()=>CompassWorkspaceBridge.capture())).toEqual(working);
 await expect(page.locator('#headingNumber')).toHaveValue('225.0');await expect(page.locator('#workspace-analysis')).toBeVisible();
});
test('compare saved work, switch/filter, and close without altering any stored value',async({page})=>{
 await open(page);const before=await state(page);
 const trigger=page.getByRole('button',{name:'저장본 비교',exact:true});await trigger.click();
 const dialog=page.getByRole('dialog',{name:'저장한 풍수 작업 비교'});await expect(dialog).toBeVisible();
 await expect(dialog.getByRole('table',{name:'궁반 비교 · 운성 / 산성 / 향성'})).toBeVisible();
 await expect(dialog.locator('[data-compare-row="heading"]')).toContainText('180°');
 await expect(dialog.locator('[data-compare-row="heading"]')).toContainText('210°');
 await dialog.getByLabel('달라진 항목만 보기').check();
 await expect(dialog.locator('[data-compare-row="year"]')).toHaveCount(0);
 await dialog.getByLabel('비교 저장본',{exact:true}).selectOption(before.properties[0].id);
 await expect(dialog.locator('#ws-compare-summary')).toContainText('같은 저장본');
 await expect(dialog.locator('[data-compare-row]')).toHaveCount(0);
 await page.keyboard.press('Escape');await expect(dialog).toHaveCount(0);await expect(trigger).toBeFocused();
 expect(await state(page)).toEqual(before);
});
test('duplicate a saved property, edit the copy, refresh and keep original intact',async({page})=>{
 await open(page);await page.getByRole('button',{name:/합성 비교 사례/}).click();
 await page.getByRole('button',{name:'기준 주택 저장본 복사',exact:true}).click();
 await page.getByLabel('복사본 이름',{exact:true}).fill('방향 시험');
 await page.getByRole('button',{name:'복사본 만들기',exact:true}).click();
 await expect(page.locator('#ws-status')).toContainText('복사');
 const before=await state(page);expect(before.properties).toHaveLength(3);
 await page.locator('.ws-home-row').filter({hasText:'방향 시험'}).getByRole('button',{name:'풍수 열기',exact:true}).click();
 await expect(page.locator('#headingNumber')).toHaveValue('180.0');
 await page.locator('#lockNow').click();
 await page.locator('#headingNumber').fill('225');await page.locator('#headingNumber').press('Enter');
 await page.getByRole('button',{name:'작업 저장',exact:true}).click();await expect(page.locator('#ws-status')).toContainText('풍수 작업을 저장');
 await page.reload();await expect(page.locator('#headingNumber')).toHaveValue('225.0');
 const after=await state(page);expect(after.properties[0].snapshot).toEqual(before.properties[0].snapshot);
});

test('copy refuses a source changed during review and preserves the committed data on storage failure',async({page})=>{
 await open(page);await page.getByRole('button',{name:/합성 비교 사례/}).click();
 const copy=page.getByRole('button',{name:'기준 주택 저장본 복사',exact:true});await copy.click();
 await page.evaluate(async()=>{const db=await EunhoWorkspaceStore.open();await db.mutate(s=>{s.properties[0].updatedAt+=1;s.properties[0].snapshot.values['xuankong-compass-building-heading']='225';return s;});db.close();});
 const changed=await state(page);
 await page.getByRole('button',{name:'복사본 만들기',exact:true}).click();
 await expect(page.locator('#ws-review')).toContainText('검토 중 원본 저장본이 바뀌었습니다');expect(await state(page)).toEqual(changed);
 await page.keyboard.press('Escape');await copy.click();
 await page.evaluate(()=>{IDBObjectStore.prototype.put=function(){throw new DOMException('synthetic quota','QuotaExceededError');};});
 await page.getByRole('button',{name:'복사본 만들기',exact:true}).click();
 await expect(page.locator('#ws-review')).toBeVisible();await expect(page.locator('#ws-review .ws-error')).not.toBeEmpty();
 expect(await state(page)).toEqual(changed);
});

test('comparison preserves unsaved case text and does not write when storage is full',async({page})=>{
 await open(page);await page.getByRole('button',{name:/합성 비교 사례/}).click();
 const title=page.getByLabel('사례 이름',{exact:true});await title.fill('아직 저장하지 않은 제목');const before=await state(page);
 await page.evaluate(()=>{IDBObjectStore.prototype.put=function(){throw new DOMException('synthetic quota','QuotaExceededError');};});
 await page.getByRole('button',{name:'저장본 비교',exact:true}).click();
 await expect(page.getByRole('dialog',{name:'저장한 풍수 작업 비교'})).toBeVisible();await page.keyboard.press('Escape');
 await expect(title).toHaveValue('아직 저장하지 않은 제목');expect(await state(page)).toEqual(before);
});
for(const width of [390,1440])for(const path of ['/compass.html?force=desktop','/compass-mobile.html?force=mobile'])test(`comparison boundary, empty, long labels, dark/light at ${width} ${path}`,async({page})=>{
 await page.setViewportSize({width,height:900});await open(page,path);
 await page.getByRole('button',{name:'저장본 비교',exact:true}).click();
 const cleanDialog=page.getByRole('dialog',{name:'저장한 풍수 작업 비교'});
 await expect(cleanDialog).toBeVisible();
 await page.screenshot({path:`.qa/comparison-clean-${width}-${path.includes('mobile')?'mobile':'desktop'}.png`});
 await cleanDialog.getByRole('table',{name:'궁반 비교 · 운성 / 산성 / 향성'}).scrollIntoViewIfNeeded();
 await expect(cleanDialog.getByRole('rowheader',{name:'서북궁'})).toBeVisible();
 await page.screenshot({path:`.qa/comparison-palaces-${width}-${path.includes('mobile')?'mobile':'desktop'}.png`});
 await page.keyboard.press('Escape');
 await page.evaluate(async()=>{const db=await EunhoWorkspaceStore.open();await db.mutate(s=>{s.properties[0].snapshot.values['xuankong-compass-building-heading']='7.5';s.properties[1].name='<img src=x onerror=alert(1)>'.repeat(3);return s;});db.close();});
 await page.getByRole('button',{name:'저장본 비교',exact:true}).click();
 const dialog=page.getByRole('dialog',{name:'저장한 풍수 작업 비교'});
 await expect(dialog).toContainText('24산 경계각');await expect(dialog.locator('img')).toHaveCount(0);
 for(const theme of ['light','dark']){
   await page.evaluate(t=>document.documentElement.dataset.theme=t,theme);
   expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBe(true);
   expect(await dialog.evaluate(n=>n.scrollWidth<=n.clientWidth+1)).toBe(true);
   await expect(dialog.getByLabel('기준 저장본',{exact:true})).toBeVisible();
   await page.screenshot({path:`.qa/comparison-${width}-${path.includes('mobile')?'mobile':'desktop'}-${theme}.png`,fullPage:false});
 }
 await page.keyboard.press('Escape');
 await page.evaluate(async()=>{const db=await EunhoWorkspaceStore.open();await db.mutate(s=>{s.properties[1].snapshot={version:1,values:{}};return s;});db.close();});
 await page.getByRole('button',{name:'저장본 비교',exact:true}).click();await expect(dialog).toContainText('저장한 건물 방향이 없어');
});
