'use strict';
const assert=require('node:assert/strict'),{calculate}=require('./dsm.js');let n=0;
const base={category:'ordinary',s:800,a:840,f:49.95,dam:6,rtm:5,as:4};
function c(override={}){return calculate({...base,...override})}
function eq(actual,expected,msg){assert.equal(actual,expected,msg);n++}
function approx(actual,expected,msg){assert.ok(Math.abs(actual-expected)<1e-8,msg);n++}
function rejects(p){assert.throws(()=>c(p));n++}
// Literal rate table: independently transcribed reference values from Gazette pp16–17, corrected clause 8(7).
for(const [f,over,under,sign] of [[49,150,100,'Receivable'],[49.89,150,100,'Receivable'],[49.90,150,100,'Receivable'],[49.91,145,99,'Receivable'],[49.95,125,95,'Receivable'],[49.99,105,91,'Receivable'],[50,100,90,'Receivable'],[50.01,95,82,'Receivable'],[50.04,80,58,'Receivable'],[50.05,75,50,'Receivable'],[50.06,50,0,'No settlement'],[50.09,50,0,'No settlement'],[50.10,0,10,'Payable'],[51,0,10,'Payable']]){
 eq(c({f}).pct,over,`over ${f}`);eq(c({f,a:760}).pct,under,`under ${f}`);approx(c({f}).charge,60000*over/100);approx(c({f,a:760}).charge,60000*under/100);eq(c({f,a:760}).direction.startsWith(sign),true);
}
for(const [category,s,lim] of [['ordinary',100,20],['ordinary',200,40],['ordinary',400,40],['ordinary',400.01,40.001],['ordinary',800,80],['ordinary',1000,100],['ordinary',1500,100],['rich',800,200],['super',800,250]]){
 approx(c({category,s,a:s}).limit,lim);const within=Math.floor((lim+1e-8)*100)/100;for(const sign of [-1,1]){const a=Math.round((s+sign*within)*100)/100;if(a>=0){approx(c({category,s,a}).e,sign*within/4);const outside=Math.round((s+sign*(within+.01))*100)/100;if(outside>=0)rejects({category,s,a:outside})}}
}
eq(c().nr,6);eq(c({rtm:8}).nr,8);eq(c({as:30}).nr,13.6667);eq(c({dam:1,rtm:1,as:1.0002}).nr,1.0001);eq(c({a:800}).charge,0);eq(c({a:800}).direction,'No settlement');eq(c({dam:0,rtm:0,as:0}).charge,0);approx(c().charge,75000);
for(const bad of [{s:0},{s:-1},{a:-1},{s:Infinity},{a:NaN},{dam:-.1},{rtm:1001},{f:48.99},{f:51.01},{f:49.955},{dam:1.00001},{a:840.001},{category:'seller'},{a:900}])rejects(bad);
console.log(JSON.stringify({passed:n,source:'CERC 2024 Gazette regulations 6, 7, 8(7) first volume band; November erratum',scope:'historical rule, block-average MW, nonnegative supplied rate inputs; no higher bands'}));
