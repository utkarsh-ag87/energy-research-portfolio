/* Historical CERC DSM 2024, principal buyer first band only. No private code. */
'use strict';
(function(root){
function calculate({category,s,a,f,dam,rtm,as}){
 const vals=[s,a,f,dam,rtm,as];
 if(!vals.every(Number.isFinite)||!['ordinary','rich','super'].includes(category)||s<=0||s>100000||a<0||a>100000||f<49||f>51||[dam,rtm,as].some(x=>x<0||x>1000))throw Error('Enter valid, non-negative block inputs within the displayed limits.');
 if([s,a,f].some(x=>Math.abs(x*100-Math.round(x*100))>1e-6)||[dam,rtm,as].some(x=>Math.abs(x*10000-Math.round(x*10000))>1e-6))throw Error('Use two decimal places for MW and Hz, and up to four for rates.');
 const d=(Math.round(a*100)-Math.round(s*100))/100;
 const limit=category==='rich'?200:category==='super'?250:s<=400?Math.min(.2*s,40):Math.min(.1*s,100);
 if(Math.abs(d)>limit+1e-9)throw Error('Outside first volume band. No charge calculated.');
 // Rates in 0.0001 INR/kWh, i.e. hundredths of a paisa; round the maximum to the nearest unit.
 const A=Math.round(dam*10000),B=Math.round(rtm*10000),C=Math.round(as*10000);
 const nr=Math.round(Math.max(A,B,(A+B+C)/3))/10000;
 const hz=Math.round(f*100); let pct=0, direction='No settlement';
 if(d>0){pct=hz<4990?150:hz<=5005?100+5*(5000-hz):hz<5010?50:0;direction=pct&&nr?'Payable by buyer':'No settlement';}
 if(d<0){pct=hz<4990?100:hz<5000?90+(5000-hz):hz<=5005?90-8*(hz-5000):hz<5010?0:10;direction=pct&&nr?(hz>=5010?'Payable by buyer':'Receivable by buyer'):'No settlement';}
 const e=d/4,charge=Math.abs(e)*1000*nr*pct/100;
 return {d,limit,nr,pct,direction,e,charge};
}
if(typeof module!=='undefined'&&module.exports)module.exports={calculate};
if(typeof document==='undefined')return;
const $=id=>document.getElementById(id),fmt=(n,d=0)=>n.toLocaleString('en-IN',{minimumFractionDigits:d,maximumFractionDigits:d});
const keys=['s','a','f','dam','rtm','as'];
function update(){
 const inputs=Object.fromEntries(keys.map(k=>[k,$('dsm-'+k)]));
 try{
  if(Object.values(inputs).some(el=>!el.value.trim()||!el.validity.valid))throw Error('Complete every field with values within its range.');
  const args=Object.fromEntries(keys.map(k=>[k,Number(inputs[k].value)]));args.category=$('dsm-category').value;
  const v=calculate(args);$('dsm-e').textContent=fmt(v.e,2)+' MWh';$('dsm-nr').textContent='₹'+fmt(v.nr,4);$('dsm-p').textContent='₹'+fmt(v.charge,2);$('dsm-kind').textContent=v.direction;$('dsm-m').textContent=v.pct+'%';$('dsm-band').textContent='First band';$('dsm-limit').textContent='First-band limit: '+fmt(v.limit,3)+' MW.';$('dsm-status').textContent='Calculated using the scoped historical buyer rule.';$('dsm-status').classList.remove('invalid');
  const max=Math.max(args.s,args.a,1);for(const k of ['s','a']){$('dsm-bar-'+k).setAttribute('width',512*args[k]/max);$('dsm-chart-'+k).textContent=fmt(args[k],2)+' MW';}$('dsm-chart').setAttribute('aria-label','Scheduled '+args.s+' MW; actual '+args.a+' MW; signed deviation '+v.d+' MW.');
 }catch(e){for(const k of ['e','nr','p','m'])$('dsm-'+k).textContent='—';$('dsm-kind').textContent='Not calculated';$('dsm-band').textContent='Outside scope / invalid';$('dsm-limit').textContent='No valid settlement result.';$('dsm-status').textContent=e.message;$('dsm-status').classList.add('invalid');for(const k of ['s','a']){$('dsm-bar-'+k).setAttribute('width',0);$('dsm-chart-'+k).textContent='—';}$('dsm-chart').setAttribute('aria-label','No valid settlement result.');}
}
for(const k of keys)$('dsm-'+k).addEventListener('input',update);$('dsm-category').addEventListener('change',update);$('dsm-reset').addEventListener('click',()=>{for(const [k,v]of Object.entries({s:800,a:840,f:49.95,dam:6,rtm:5,as:4,category:'ordinary'}))$('dsm-'+k).value=v;update()});update();
})(globalThis);
