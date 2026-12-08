'use strict';
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const root=path.resolve(__dirname,'..');
const mac=fs.readFileSync(path.join(root,'mac-converter.js'),'utf8');
const app=fs.readFileSync(path.join(root,'app.js'),'utf8');
const html=fs.readFileSync(path.join(root,'index.html'),'utf8');
assert.match(app,/id="openMacConverter"/);
assert.match(html,/<script src="\.\/mac-converter\.js"><\/script>/);
const format=new Function(mac.slice(mac.indexOf('  function formatMac'),mac.indexOf('  function mount'))+'return formatMac;')();
for(const [value,expected] of [
 ['4437.e6ac.2380','44-37-E6-AC-23-80'],
 ['10e7.c639.c377','10-E7-C6-39-C3-77'],
 ['44:37:e6:ac:23:80','44-37-E6-AC-23-80'],
 ['4437e6ac2380','44-37-E6-AC-23-80'],
 ['44-37-E6-AC-23-80','44-37-E6-AC-23-80'],
 ['4437.e6ac.238',null],['44:37-e6:ac:23:80',null]
])assert.equal(format(value),expected);
for(const name of ['section-toggle.js','noc-table.js']){
 const source=fs.readFileSync(path.join(root,name),'utf8');
 assert.doesNotMatch(source,/history\.back\(\)/);
 assert.match(source,/history\.replaceState\(null, '', location\.pathname \+ location\.search\)/);
}
console.log('PASS: IPAM MAC conversion and dashboard back navigation');
