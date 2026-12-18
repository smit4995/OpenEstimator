const test=require('node:test'),assert=require('node:assert/strict'),{estimate,totals}=require('../calculator.js');
const cases=[['Concrete',[10,5,.15],7.875,157500],['Excavation',[10,5,1],52.5,1050000],['Brickwork',[20,.2,.075],1400,28000000],['Flooring',[10,5],52.5,1050000],['Painting',[50,2,10],10.5,210000],['Asphalt',[10,5,.05,2.4],6.3,126000]];
for(const [trade,inputs,qty,cost] of cases)test(trade,()=>{const r=estimate(trade,inputs,5,[200,0,0]);assert.ok(Math.abs(r.qty-qty)<1e-8);assert.equal(r.total,cost)});
test('imperial volume',()=>assert.ok(Math.abs(estimate('Concrete',[1,1,1],0,[0,0,0],'imperial').qty-.028316846592)<1e-12));
test('imperial paint',()=>assert.equal(estimate('Painting',[100,1,100],0,[0,0,0],'imperial').qty,3.785411784));
test('invalid density',()=>assert.throws(()=>estimate('Asphalt',[1,1,1,0],0,[1,0,0])));
test('fractional coats',()=>assert.throws(()=>estimate('Painting',[1,1.5,1],0,[1,0,0])));
test('zero brick module',()=>assert.throws(()=>estimate('Brickwork',[1,0,1],0,[1,0,0])));
test('negative input',()=>assert.throws(()=>estimate('Concrete',[-1,1,1],0,[1,0,0])));
test('overflow',()=>assert.throws(()=>estimate('Concrete',[1e308,2,1],0,[1,0,0])));
test('cost breakdown',()=>assert.deepEqual(estimate('Flooring',[1,1],0,[1.125,2.125,3.125]).costs,[113,213,313]));
test('markup and tax',()=>assert.equal(totals([{total:10000}],10,10,13).total,13673));

test('reinforcement',()=>assert.ok(Math.abs(estimate('Reinforcement',[10,6,16],0,[0,0,0]).qty-(60*Math.PI*.016**2/4*7850))<1e-8}));
test('formwork',()=>assert.equal(estimate('Formwork',[10,5,.5],0,[0,0,0]).qty,15));
test('drywall',()=>assert.equal(estimate('Drywall',[50,1.2,2.4],0,[0,0,0]).qty,18));
test('roofing',()=>assert.ok(Math.abs(estimate('Roofing',[10,5,25],0,[0,0,0]).qty-51.5388203202)<1e-8));
