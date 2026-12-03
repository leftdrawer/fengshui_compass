// Reproducible synthetic UI / Gridlines evidence; outputs stay outside git.
// node scripts/audit-workspace.mjs <path to installed gridlines/probe.js>
import {chromium} from '@playwright/test';
import {mkdir,readFile,writeFile} from 'node:fs/promises';
const probe=process.argv[2]?await readFile(process.argv[2],'utf8'):null;
const prefix=process.argv[3]==='mobile'?'mobile-':'';
const out=prefix?'.gridlines/mobile':'.gridlines';await mkdir(out,{recursive:true});
const browser=await chromium.launch();const results=[];
for(const width of [1440,390]){
  const page=await browser.newPage({viewport:{width,height:900},locale:'ko-KR',timezoneId:'Asia/Seoul',reducedMotion:'reduce'});
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.goto(prefix?'http://127.0.0.1:4173/compass-mobile.html?force=mobile':'http://127.0.0.1:4173/compass.html?force=desktop');await page.locator('#ws-status').filter({hasText:'브라우저'}).waitFor();await page.evaluate(()=>document.fonts.ready);
  async function capture(name,selector){
    await page.waitForFunction(()=>!document.body.classList.contains('ws-busy'));
    await page.evaluate(()=>document.querySelectorAll('[data-gridline]').forEach(n=>n.remove()));
    await page.screenshot({path:`${out}/${width}-${name}.png`});
    let guides=[];if(probe){await page.addScriptTag({content:probe});guides=await page.evaluate(containers=>window.__gridlines({containers}),selector);await page.screenshot({path:`${out}/${width}-${name}-guides.png`});}
    const overflow=await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1);results.push({width,name,overflow,errors:[...errors],guides});
  }
  const nav=async name=>{await page.getByRole('navigation',{name:'작업 공간'}).getByRole('button',{name,exact:true}).click();};
  await capture('analysis','.ws-context-bar,.ws-nav,.ws-analysis-title,.experience-nav,#instrument,#chartStep');
  await page.locator('#openGuide').click();await capture('guide','#guideDialog .guide-head,#guideContent,#guideDialog .guide-actions');await page.keyboard.press('Escape');
  await page.locator('#advancedSettings').evaluate(n=>{n.open=true;n.scrollIntoView({block:'start',behavior:'instant'});});await capture('settings','#advancedSettings');await page.locator('#advancedSettings').evaluate(n=>n.open=false);
  await page.locator('#openPlanGuide').click();await page.locator('#guideDialog').waitFor();await capture('plan-guide','#guideDialog');await page.keyboard.press('Escape');
  await page.locator('#toolGroups [data-item]').first().click();await page.locator('#placeGrid .detail-cell').first().click();await page.locator('#lockDialog').waitFor();await capture('lock-review','#lockDialog');await page.keyboard.press('Escape');
  await nav('사례 기록');await capture('cases-empty','.ws-page-head,.ws-case-toolbar,.ws-case-list,.ws-editor');
  await page.getByRole('button',{name:'새 사례',exact:true}).click();await page.getByLabel('사례 이름',{exact:true}).fill('가상 가족 · 도심 주택');await page.getByRole('button',{name:'인물 추가',exact:true}).click();await page.getByLabel('이름',{exact:true}).fill('합성 인물');await capture('case-editor','.ws-page-head,.ws-case-form,.ws-person');
  await page.getByRole('button',{name:'사례 만들기',exact:true}).click();await page.locator('.ws-homes').waitFor();await capture('case-saved','.ws-case-list,.ws-case-form,.ws-homes');
  await nav('주역 자료');await capture('study','.ws-page-head,#ichingDaily,#ichingHouse,#ichingPalaces');
  const iching=page.locator('#workspace-study [data-iching-open]').first();await iching.click();await capture('iching-detail','#ichingDetail');await page.keyboard.press('Escape');
  await nav('자료 교환');await capture('exchange','.ws-page-head,.ws-exchange-section');
  await page.getByRole('button',{name:'가져올 자료 검토',exact:true}).click();await capture('error','.ws-context-bar,#ws-error,.ws-exchange-section');
  const record={id:'synthetic',name:'가상 검토 인물',sex:'M',lunar:{year:1990,month:4,day:26,isLeap:false,timeIndex:5},solar:{y:1990,m:5,d:20,h:9,min:15},note:'합성 자료',future:{keep:true}};
  await page.getByLabel('만상유서 JSON 파일').setInputFiles({name:'synthetic.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify({schemaVersion:5,records:[record]}))});await page.getByRole('button',{name:'가져올 자료 검토',exact:true}).click();await page.locator('#ws-review').waitFor();await capture('import-review','.ws-dialog-top,.ws-review-row,.ws-dialog-actions');await page.keyboard.press('Escape');
  const backup=await page.evaluate(async()=>{const s=await EunhoWorkspaceStore.open();return s.read();});await page.getByLabel('복원할 은호당 백업 JSON').setInputFiles({name:'synthetic-backup.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(backup))});await page.getByRole('button',{name:'백업 복원 검토'}).click();await page.locator('#ws-review').waitFor();await capture('backup-review','.ws-dialog-top,.ws-dialog-body,.ws-dialog-actions');await page.keyboard.press('Escape');
  await page.locator('#theme').click();await capture('exchange-dark','.ws-exchange-section');await nav('풍수 분석');await capture('analysis-dark','.ws-context-bar,.ws-analysis-title,#instrument,#chartStep');
  await page.close();
}
await browser.close();await writeFile(`${out}/workspace-audit.json`,JSON.stringify(results,null,2));
console.log(JSON.stringify(results.map(({width,name,overflow,errors,guides})=>({width,name,overflow,errors,containers:guides.length,outliers:guides.reduce((n,g)=>n+g.outliers.length,0)})),null,2));
