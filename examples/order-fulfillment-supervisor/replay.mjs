function evaluate(input){
 const o=input?.order??{}, p=input?.prep??{}, q=input?.process??{}, ds=input?.deliveries, s=input?.settlement??{};
 const whole=(n)=>Number.isSafeInteger(n)&&n>=0;
 const id=(x)=>typeof x==="string"&&x.trim().length>0;
 const stop=(stage,reason,owner,more={})=>({stage,reason,owner,finance:"hold",cashReceived:"unverified",...more});
 if(!id(o.id)||!whole(o.qty)||!o.qty||!whole(o.unitPriceFen)||!o.unitPriceFen||!whole(o.qty*o.unitPriceFen))return stop("order","确认订单、箱数与合同单价","订单专员");
 if(!whole(p.rawGrams)||!whole(p.gramsPerBox)||!p.gramsPerBox||!whole(p.expectedYieldBps)||p.expectedYieldBps<1||p.expectedYieldBps>10000||!whole(p.rawGrams*p.expectedYieldBps)||!whole(p.gramsPerBox*10000))return stop("prep","补齐原料实重、箱规与计划出成率","备货主管");
 const forecastQty=Math.floor(p.rawGrams*p.expectedYieldBps/(p.gramsPerBox*10000));
 if(forecastQty<o.qty)return stop("prep","预计可装箱数不足；先复称、补料或改计划","备货主管",{forecastQty});
 if(q.qc!=="pass"||!whole(q.qty)||!whole(q.releasedReserve)||!whole(q.qty+q.releasedReserve)||q.qty<o.qty||q.qty>forecastQty)return stop("quality","首批和额外发货库存必须有放行记录；请核对加工、数量与质检","加工质检主管",{forecastQty});
 if(!Array.isArray(ds)||!ds.length)return stop("delivery","尚无签收凭证","配送主管");
 const ids=new Set(), proofs=new Set();let accepted=0,shipped=0,rejected=0;
 for(const d of ds){
  if(!id(d?.id)||!id(d.proof)||ids.has(d.id.trim())||proofs.has(d.proof.trim())||![d.shipped,d.accepted,d.rejected].every(whole)||d.shipped<1||d.accepted+d.rejected!==d.shipped)return stop("delivery","签收单缺失、重复或发运与验收数量不一致","配送主管");
  ids.add(d.id.trim());proofs.add(d.proof.trim());accepted+=d.accepted;rejected+=d.rejected;shipped+=d.shipped;
  if(![accepted,rejected,shipped].every(whole)||accepted>o.qty||shipped>q.qty+q.releasedReserve)return stop("delivery","超签或超过已放行库存；先核对单据","配送主管");
 }
 const expectedFen=accepted*o.unitPriceFen, metrics={forecastQty,accepted,shipped,rejected,expectedFen};
 if(accepted<o.qty)return stop("delivery","交付未齐；补发或书面确认短交，勿自动关单","配送主管",{...metrics,fulfillment:"short"});
 if(!whole(s.postedFen))return stop("settlement","订单交付齐；等待客户结算单","财务",{...metrics,fulfillment:"complete"});
 const differenceFen=expectedFen-s.postedFen;
 return {stage:"settlement",...metrics,fulfillment:"complete",finance:differenceFen?"difference":"reconciled",differenceFen,owner:"财务",reason:differenceFen?"逐笔核对结算单、首签和补签，不能自行扣款或关账":"金额已对上，但尚未核实收款",cashReceived:"unverified"};
}

const DEMO = {
  "order": {
    "id": "DEMO-001",
    "qty": 100,
    "unitPriceFen": 1200
  },
  "prep": {
    "rawGrams": 125000,
    "gramsPerBox": 1000,
    "expectedYieldBps": 8000
  },
  "process": {
    "qty": 100,
    "qc": "pass",
    "releasedReserve": 5
  },
  "deliveries": [
    {
      "id": "D1",
      "shipped": 100,
      "accepted": 95,
      "rejected": 5,
      "proof": "POD-1"
    },
    {
      "id": "D2",
      "shipped": 5,
      "accepted": 5,
      "rejected": 0,
      "proof": "POD-2"
    }
  ],
  "settlement": {
    "postedFen": 114000
  }
};
const acceptance = (evaluate,f)=>{
const run=change=>{const x=JSON.parse(JSON.stringify(f));change(x);return evaluate(x);};
const a=run(()=>{}), b=run(x=>x.deliveries.pop()),c=run(x=>x.process.qc=""),d=run(x=>x.deliveries[1].proof=""),e=run(x=>x.deliveries[1].id="D1"),g=run(x=>x.settlement.postedFen=120000),h=run(x=>x.prep.rawGrams=120000),i=run(x=>x.deliveries[0].accepted=96);
return [["one order closes fulfillment, not finance",a.fulfillment==="complete"&&a.finance==="difference"&&a.differenceFen===6000&&a.accepted===100],["no replacement",b.fulfillment==="short"&&b.expectedFen===114000&&b.finance==="hold"],["QC gate",c.stage==="quality"&&c.finance==="hold"],["missing receipt proof",d.stage==="delivery"&&d.finance==="hold"],["duplicate delivery",e.stage==="delivery"&&e.finance==="hold"],["matched ledger",g.finance==="reconciled"&&g.cashReceived==="unverified"],["material shortfall",h.stage==="prep"&&h.forecastQty===96],["quantity mismatch",i.stage==="delivery"&&i.finance==="hold"]];};
const results = acceptance(evaluate, DEMO);
for (const [name, ok] of results) console.log((ok ? 'PASS ' : 'FAIL ') + name);
if (results.some(([,ok]) => !ok)) throw new Error('Acceptance checks failed.');
console.log(JSON.stringify(evaluate(DEMO), null, 2));
