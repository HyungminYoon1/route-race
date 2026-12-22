const assert=require('node:assert/strict');
const path=require('node:path');
const fs=require('node:fs/promises');
const primaryFlow=async(page,outDir)=>{
 const errors=[],checks=[],comparisons={};page.on('pageerror',e=>errors.push(e.message));
 const ok=(v,l)=>{if(!v)throw Error(l);checks.push(l);};
 await page.setViewportSize({width:1440,height:1000});
 await page.locator('#replayCode').fill('RR1-lure-0');await page.locator('#replay').click();
 await page.getByText('반례와 설명 과제',{exact:true}).click();
 for(const w of ['1','2','4']){
   await page.locator('#weight').selectOption(w);await page.locator('[data-prediction="yes"]').click();await page.locator('#finish').click();
   comparisons[w]=await page.locator('#comparison').innerText();
   ok(comparisons[w].includes('이 지도의 최소 비용: 23'),'minimum cost w='+w);
   if(w==='1')ok(comparisons[w].includes('Weighted A* · 비용 23'),'w=1 agrees');
   if(w==='4')ok(comparisons[w].includes('Weighted A* · 비용 61'),'w=4 cost counterexample');
 }
 await page.screenshot({path:outDir+'/weighted-counterexample-1440.png',fullPage:true});
 await page.locator('#replayCode').fill('RR1-maze-4294967296');await page.locator('#replayCode').press('Enter');
 ok((await page.locator('#status').innerText()).includes('현재 지도는 유지'),'invalid RR1 rejected');
 await page.locator('#clear').click();await page.locator('[data-mode="weight"]').click();
 await page.locator('#map').focus();for(let i=0;i<3;i++)await page.keyboard.press('ArrowRight');
 for(let i=0;i<3;i++){await page.keyboard.press('Space');if(i<2)await page.keyboard.press('ArrowRight');}
 await page.locator('#finish').click();
 ok((await page.locator('#feedback').innerText()).includes('비용 차이 10'),'three-cell design actual gap');
 ok((await page.locator('#recordStatus').textContent()).includes('1 / 1'),'independent build saved');
 await page.getByText('기기 완료 기록',{exact:true}).click();
 for(const width of [1440,390,320]){
  await page.setViewportSize({width,height:width===1440?1000:844});
  ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'no overflow '+width);
  await page.screenshot({path:outDir+'/build-complete-'+width+'.png',fullPage:true});
 }
 await page.getByText('지도 코드 내보내기 · 가져오기',{exact:true}).click();
 await page.locator('#exportMap').click();const code=await page.locator('#mapCode').inputValue();
 await page.locator('#mapCode').fill('RRM1-{"version":2}');await page.locator('#importMap').click();
 ok((await page.locator('#status').innerText()).includes('현재 지도 유지'),'invalid RRM1 atomic');
 await page.locator('#exportMap').click();ok(await page.locator('#mapCode').inputValue()===code,'failed import board unchanged');
 await page.locator('#undo').click();await page.locator('#finish').click();
 ok((await page.locator('#predictionState').innerText()).includes('2 / 8'),'undo one edit');
 await page.locator('#clear').click();await page.locator('[data-mode="wall"]').click();
 await page.locator('#map').focus();
 for(const key of ['ArrowRight','Space','ArrowLeft','ArrowLeft','Space','ArrowRight','ArrowUp','Space','ArrowDown','ArrowDown','Space'])await page.keyboard.press(key);
 await page.locator('#finish').click();
 ok((await page.locator('#comparison').innerText()).includes('모든 전략에서 경로 없음'),'disconnect start fails all strategies');
 await page.screenshot({path:outDir+'/unreachable-320.png',fullPage:true});
 await page.locator('#replayCode').fill('RR1-maze-2026');await page.locator('#replay').click();
 await page.emulateMedia({reducedMotion:'reduce'});await page.locator('#run').click();
 ok((await page.locator('#status').innerText())==='재생 대기','reduced motion starts paused');
 await page.locator('#next').click();ok((await page.locator('#stepOut').innerText()).startsWith('1 /'),'single-step trace');
 await page.emulateMedia({reducedMotion:'no-preference'});
 ok(errors.length===0,'no observed page errors');
 return {checks:checks.length,errors,comparisons,selectors:['#weight','#finish','#map','[data-mode="weight"]','.conditions'],screenshots:['weighted-counterexample-1440.png','build-complete-1440.png','build-complete-390.png','build-complete-320.png','unreachable-320.png']};
};
async function audit(page,outDir){
  await fs.mkdir(outDir,{recursive:true});
  const additions=[];
  const pageErrors=[];page.on('pageerror',error=>pageErrors.push(error.message));
  const logs=[];page.on('console',message=>{if(['warning','error'].includes(message.type()))logs.push(message.type()+': '+message.text());});
  for(const width of [1440,390,320]){
    await page.setViewportSize({width,height:width===1440?1000:844});
    await page.evaluate(()=>scrollTo(0,0));
    assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true,'startup horizontal fit '+width);
    await page.screenshot({path:outDir+'/startup-'+width+'.png'});
  }
  await page.setViewportSize({width:1440,height:1000});

  await page.locator('#clear').click();await page.locator('[data-mode="weight"]').click();
  await page.locator('#map').focus();await page.keyboard.press('ArrowRight');
  const cursor=await page.locator('#cursor').innerText();
  await page.locator('#map').dispatchEvent('keydown',{key:'Enter',isComposing:true});
  assert.equal(await page.locator('#predictionState').innerText().then(t=>t.includes('0 / 8')),true);
  await page.locator('#map').dispatchEvent('keydown',{key:'ArrowRight',isComposing:true});
  assert.equal(await page.locator('#cursor').innerText(),cursor,'IME fixture retains cursor');
  await page.keyboard.press('Enter');assert.match(await page.locator('#predictionState').innerText(),/1 \/ 8/);
  await page.locator('#undo').click();
  await page.getByText('지도 코드 내보내기 · 가져오기',{exact:true}).click();
  await page.locator('#exportMap').click();const code=await page.locator('#mapCode').inputValue();
  await page.locator('#mapCode').fill('RRM1-{"version":1}');
  await page.locator('#importMap').click();await page.locator('#exportMap').click();
  assert.equal(await page.locator('#mapCode').inputValue(),code,'malformed import preserves whole board');
  await page.getByText('지도 코드 내보내기 · 가져오기',{exact:true}).click();
  additions.push('IME fixture, real Enter/undo, malformed import state preservation');

  const primary=await primaryFlow(page,outDir);
  if (!await page.locator('#eraseRecord').isVisible()) await page.locator('.device-record summary').click();
  await page.locator('#eraseRecord').click(); await page.locator("dialog[open] button").last().click();
  const privateKey='route-race-achievement-v1';
  const durableBefore=await page.evaluate(k=>localStorage.getItem(k),privateKey);
  const summaryBefore=await page.evaluate(()=>localStorage.getItem('web-lab-progress-v1'));
  await page.evaluate(k=>{window.edgeSet=Storage.prototype.setItem;Storage.prototype.setItem=function(key,value){if(key===k)throw new DOMException('fixture quota','QuotaExceededError');return window.edgeSet.call(this,key,value);};},privateKey);
  try{

  await page.locator('#clear').click();await page.locator('[data-mode="weight"]').click();await page.locator('#map').focus();
  for(let i=0;i<3;i++)await page.keyboard.press('ArrowRight');
  for(let i=0;i<3;i++){await page.keyboard.press('Space');if(i<2)await page.keyboard.press('ArrowRight');}
  await page.locator('#finish').click();
  assert.match(await page.locator('#recordStatus').textContent(),/기기 기록 저장 실패/);

    assert.equal(await page.evaluate(k=>localStorage.getItem(k),privateKey),durableBefore,'quota preserves durable private data');
    assert.equal(await page.evaluate(()=>localStorage.getItem('web-lab-progress-v1')),summaryBefore,'quota does not publish');
  }finally{await page.evaluate(()=>{Storage.prototype.setItem=window.edgeSet;delete window.edgeSet;});}
  const peer={completed:2,total:9,updatedAt:'2026-10-13T00:00:00.000Z'};
  await page.evaluate(entry=>{
    const raw=localStorage.getItem('web-lab-progress-v1');
    const value=raw?JSON.parse(raw):{version:1,apps:{}};
    value.apps['echo-vault']=entry;
    localStorage.setItem('web-lab-progress-v1',JSON.stringify(value));
    localStorage.setItem('edge-peer-private','keep');
  },peer);
  
  // The quota test left no durable record. Save a fresh design before testing isolated removal.
  await page.locator('#run').click();
  assert.ok(await page.locator('#eraseRecord').isEnabled());
  await page.locator('#eraseRecord').click(); await page.locator("dialog[open] button").last().click();
  assert.equal(await page.evaluate(()=>localStorage.getItem('edge-peer-private')),'keep','own erase retains peer private key');
  assert.deepEqual(await page.evaluate(()=>JSON.parse(localStorage.getItem('web-lab-progress-v1')).apps['echo-vault']),peer,'own erase retains peer aggregate');
  assert.equal(await page.evaluate(k=>localStorage.getItem(k),privateKey),null,'own erase removes own private key');
  additions.push('Storage.setItem quota fixture, readback preservation, actual own erase retaining peer fixture');

  for(const width of [1440,390,320]){
    await page.setViewportSize({width,height:width===1440?1000:844});
    await page.locator('#map').scrollIntoViewIfNeeded();
    assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true,'final horizontal fit '+width);
    await page.screenshot({path:outDir+'/final-viewport-'+width+'.png'});
  }
  assert.deepEqual(logs,[],'observed console errors/warnings');
  assert.deepEqual(pageErrors,[],'all-flow page errors');
  const report={primary,additions,logs,pageErrors,fixtureBoundary:'Synthetic IME/detached event/File.text timing are failure injections; normal controls use Playwright input. Headless Chrome viewport emulation is not a physical phone.'};
  await fs.writeFile(outDir+'/browser-report.json',JSON.stringify(report,null,2),'utf8');
  return report;
}
module.exports=audit;
if(require.main===module)(async()=>{
  const url=process.argv[2],target=new URL(url);if(target.protocol!=='http:'||target.hostname!=='127.0.0.1'||!target.port)throw Error('Supply own loopback URL');
  const {chromium}=require(process.env.PLAYWRIGHT_MODULE_PATH||path.resolve(__dirname,'../../output/playwright/implement-20261012/node_modules/playwright'));
  const browser=await chromium.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true,args:['--mute-audio']});
  const context=await browser.newContext({viewport:{width:1440,height:1000},acceptDownloads:true});
  try{const page=await context.newPage();await page.goto(url);const result=await audit(page,path.resolve(__dirname,'../tmp/output/playwright/edge-20261013'));console.log(JSON.stringify(result,null,2));}
  finally{await context.close();await browser.close();}
})().catch(error=>{console.error(error);process.exitCode=1;});

