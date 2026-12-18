(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.Estimator=api})(globalThis,function(){
const units={Concrete:'m³',Excavation:'m³',Brickwork:'bricks',Flooring:'m²',Painting:'L',Asphalt:'t',Reinforcement:'kg',Formwork:'m²',Drywall:'sheets',Roofing:'m²'};
function nonnegative(n){if(typeof n!=='number'||!Number.isFinite(n)||n<0)throw Error('Enter finite nonnegative numbers');return n}
function positive(n){nonnegative(n);if(n===0)throw Error('Enter a positive value');return n}
function cents(n){nonnegative(n);const c=Math.round((n+Number.EPSILON)*100);if(!Number.isSafeInteger(c))throw Error('Cost exceeds supported range');return c}
function estimate(trade,a,waste,rates,system='metric'){
if(!Object.hasOwn(units,trade))throw Error('Unknown trade');
if(!['metric','imperial'].includes(system))throw Error('Unknown unit system');
const count={Concrete:3,Excavation:3,Brickwork:3,Flooring:2,Painting:3,Asphalt:4,Reinforcement:3,Formwork:3,Drywall:3,Roofing:3}[trade];
if(!Array.isArray(a)||a.length!==count||!Array.isArray(rates)||rates.length!==3)throw Error('Invalid inputs');
a=a.map(nonnegative);nonnegative(waste);rates=rates.map(nonnegative);
const f=system==='imperial'?.3048:1;let net;
switch(trade){
case 'Concrete':case 'Excavation':net=a[0]*a[1]*a[2]*f**3;break;
case 'Brickwork':net=a[0]*f**2/(positive(a[1])*positive(a[2])*f**2);break;
case 'Flooring':net=a[0]*a[1]*f**2;break;
case 'Painting':if(!Number.isInteger(a[1])||a[1]<1)throw Error('Coats must be a positive integer');net=a[0]*a[1]/positive(a[2])*(system==='imperial'?3.785411784:1);break;
case 'Reinforcement':if(!Number.isInteger(a[0]))throw Error('Bar count must be integer');net=a[0]*a[1]*f*Math.PI*(positive(a[2])/1000)**2/4*7850;break;
case 'Formwork':net=2*(a[0]+a[1])*a[2]*f**2;break;
case 'Drywall':net=a[0]/(positive(a[1])*positive(a[2]));break;
case 'Roofing':net=a[0]*a[1]*f**2*Math.hypot(1,a[2]/100);break;
case 'Asphalt':net=a[0]*a[1]*a[2]*f**3*positive(a[3]);break;
}
nonnegative(net);let qty=nonnegative(net*(1+waste/100));if(['Brickwork','Drywall'].includes(trade))qty=Math.ceil(qty-Number.EPSILON*qty);
const costs=rates.map(rate=>cents(qty*rate));const total=costs.reduce((s,v)=>s+v,0);if(!Number.isSafeInteger(total))throw Error('Cost exceeds supported range');
return {trade,unit:units[trade],system,inputs:a,waste,net,qty,rates,costs,total};
}
function totals(items,overhead=0,profit=0,tax=0){[overhead,profit,tax].forEach(nonnegative);const subtotal=items.reduce((s,i)=>s+i.total,0);if(!Number.isSafeInteger(subtotal)||subtotal<0)throw Error('Invalid subtotal');const o=cents(subtotal/100*overhead/100),p=cents((subtotal+o)/100*profit/100),t=cents((subtotal+o+p)/100*tax/100),total=subtotal+o+p+t;if(!Number.isSafeInteger(total))throw Error('Total exceeds supported range');return {subtotal,overhead:o,profit:p,tax:t,total}}
return {estimate,totals,cents};
});