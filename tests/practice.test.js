const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const {createHash} = require('node:crypto');
const {build,parseWordListInput,generateNamePracticeText} = require('../practice.js');

for (const max of [10,20,50,100]) {
  test('Exercise counts, boundaries, uniqueness and answers up to '+max,()=>{
    for (let seed=1;seed<=100;seed++) {
      const {sums,gaps,comparisons,series}=build(max,seed);
      assert.deepEqual([sums.length,gaps.length,comparisons.length,series.length],[12,6,9,8]);
      const tasks=sums.concat(gaps);
      assert.equal(new Set(tasks.map(x=>JSON.stringify(x))).size,18);
      for(const {a,op,b,res} of tasks) {
        assert.ok([a,b,res].every(n=>Number.isInteger(n)&&n>=0&&n<=max));
        assert.equal(op==='+'?a+b:a-b,res);
      }
      for(const {sign,a,b} of comparisons) assert.equal(sign,a>b?'>':a<b?'<':'=');
      for(const {terms,blank} of series) {
        assert.ok(terms.every(n=>n>=0&&n<=max));
        assert.ok(blank>=0&&blank<4);
        const step=terms[1]-terms[0];
        assert.notEqual(step,0);
        assert.ok(terms.every((v,i)=>v===terms[0]+step*i));
      }
    }
  });
}
test('Set numbers are repeatable and validated',()=>{
  assert.deepEqual(build(20,9999),build(20,9999));
  assert.notDeepEqual(build(20,12),build(20,13));
  for (const n of [0,1.5,NaN,10000]) assert.throws(()=>build(10,n),RangeError);
  assert.throws(()=>build(500,1),RangeError);
});
test('Polish input preserves case and normalises accents',()=>{
  assert.deepEqual(parseWordListInput('  Ło\u0301dź,  świerk\ngęś '),['Łódź','świerk','gęś']);
  assert.equal(generateNamePracticeText(' Zosia ',2),'Zosia   Zosia');
});
test('Upstream credits, font digest and notices are included',()=>{
  for (const [file,name] of Object.entries({'mathsheets':'Wout Dispa','math-sheets':'Spencer Harston','inktrace':'Sugeng Supriyadi'})) {
    const notice=fs.readFileSync('licenses/'+file+'.txt','utf8');
    assert.ok(notice.includes(name)&&notice.includes('Permission is hereby granted'));
  }
  assert.match(fs.readFileSync('fonts/OFL.txt','utf8'),/SIL Open Font License, Version 1.1/);
  const digest=createHash('sha256').update(fs.readFileSync('fonts/PlaywritePL.ttf')).digest('hex');
  assert.ok(fs.readFileSync('CREDITS.md','utf8').includes(digest));
});
