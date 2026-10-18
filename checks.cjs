const assert=require('node:assert/strict');
const engine=require('./dist/engine.js');
let seed=20261018,count=0;
const rng=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
function expected(q){
  const v=q.visual,d=q.data;
  switch(q.id){
    case 'quantity':case 'line':return v.a;
    case 'place':return q.variant?v.a:v.a*10+v.b;
    case 'ten':return 10-v.a;
    case 'add':return v.a+v.b;
    case 'subtract':return v.a-v.b;
    case 'multiply':case 'area':return d.a*d.b;
    case 'units':return q.variant?d.a:d.a*100;
    case 'divide':return d.b;
    case 'perimeter':return 2*d.a+2*d.b;
    case 'fractions':return (d.a*d.b/d.a)*d.c;
    case 'fractionAdd':return d.b+d.c;
    case 'decimals':return (q.variant?d.a-d.b:d.a+d.b)/10;
    case 'negative':return q.variant?d.a-d.b:d.a+d.b;
    case 'mean':return q.variant?[...d.values].sort((a,b)=>a-b)[1]:d.values.reduce((a,b)=>a+b,0)/d.values.length;
    case 'equations':return ((q.variant?d.a*d.c-d.b:d.a*d.c+d.b)+(q.variant?d.b:-d.b))/d.a;
    case 'powers':return q.variant?Math.sqrt(d.a*d.a):d.a**2;
    case 'pythagoras':return Math.sqrt(q.variant?d.c**2-d.a**2:d.a**2+d.b**2);
    case 'probability':return 100*(q.variant?d.b:d.a)/(d.a+d.b);
    case 'linear':return q.variant?d.a:d.a*d.c+d.b;
    case 'growth':return d.a+d.c*d.a*d.b/100;
    default:throw Error('Mangler fasitkontroll for '+q.id);
  }
}
assert.equal(new Set(engine.topics.map(t=>t.id)).size,engine.topics.length);
for(const topic of engine.topics){
  assert.ok(topic.title&&topic.hint&&topic.grade>=2&&topic.grade<=10);
  for(const id of topic.prerequisites)assert.ok(engine.topics.some(t=>t.id===id),'Ukjent forkunnskap');
  for(let i=0;i<1000;i++){
    const q=engine.question(topic.id,i,i%3===0,rng);count++;
    assert.equal(q.options.length,4);assert.equal(new Set(q.options).size,4);assert.ok(q.options.includes(q.answer));
    assert.ok(q.options.every(Number.isFinite));assert.ok(q.prompt&&q.explain&&q.visual.type);
    assert.ok(Math.abs(q.answer-expected(q))<1e-8,`${q.id}: feil fasit`);
    assert.equal(new Set(q.options.map(engine.format)).size,4,'Svar må være forskjellige også på norsk');
  }
  for(const edge of [0,0.999999])for(const variant of [0,1]){
    const q=engine.question(topic.id,variant,false,()=>edge);
    assert.ok(q.options.includes(q.answer));assert.ok(Math.abs(q.answer-expected(q))<1e-8);
  }
}
for(let grade=1;grade<=10;grade++){
  const plan=engine.assessmentPlan(grade),ids=[...new Set(plan.map(p=>p.id))];
  assert.equal(plan.length,12);assert.equal(ids.length,4);
  for(const id of ids)assert.equal(plan.filter(p=>p.id===id).length,3);
  const good=plan.map(p=>({id:p.id,correct:true,independent:true}));
  const successful=engine.assess(good,grade);assert.equal(successful.complete,true);assert.equal(successful.allIndependent,true);
  assert.ok(engine.forGrade(grade).some(t=>t.id===successful.suggestion),'Alle riktige skal ikke sende eleven tilbake til grunnlaget');
  const gap=ids[1],mixed=good.map(r=>({...r,independent:r.id!==gap}));
  const result=engine.assess(mixed,grade);assert.equal(result.suggestion,gap);assert.equal(result.allIndependent,false);
  assert.equal(result.breakdown.find(r=>r.id===gap).supported,3);
  assert.equal(engine.assess(good.slice(0,-1),grade).complete,false);
  assert.equal(engine.assess(good.slice(0,-1),grade).suggestion,null);
  const skipped=good.map(r=>({...r,correct:false,independent:false}));assert.equal(engine.assess(skipped,grade).suggestion,ids[0]);
}
assert.ok(engine.format(-2.5).includes(','));
console.log(`${count} oppgaver kontrollert: fasit, alternativer, desimaltall og metadata OK. Kartlegging for 1.–10. trinn: riktig svar, støtte, kunnskapshull og ufullført test OK.`);
