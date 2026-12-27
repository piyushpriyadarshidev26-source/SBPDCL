import React, { useState } from 'react';
import { X, ShieldCheck, CreditCard, Smartphone, CheckCircle2 } from 'lucide-react';

export default function RechargeModal({ open, onClose, onRecharge }) {
  const [amount,setAmount] = useState('500');
  const [method,setMethod] = useState('UPI');
  const [done,setDone] = useState(false);
  if (!open) return null;
  const submit = e => { e.preventDefault(); const n=Number(amount); if(n>0 && n<=10000){onRecharge(n);setDone(true);} };
  return <div className="modal-backdrop" onMouseDown={e=>e.target===e.currentTarget&&onClose()}><div className="recharge-modal glass">
    <button className="modal-close" onClick={onClose} aria-label="Close"><X size={18}/></button>
    {done ? <div className="success-state"><CheckCircle2 size={48}/><h2>Demo recharge initiated</h2><p>₹{Number(amount).toLocaleString('en-IN')} has been added to the simulated balance.</p><span>This is a UI demonstration. No payment was collected.</span><button className="primary-btn" onClick={()=>{setDone(false);onClose();}}>Done</button></div> : <>
      <div className="eyebrow">INSTANT TOP-UP</div><h2>Recharge your meter</h2><p className="modal-copy">Consumer ID <b>1029384756</b> · SBPDCL Prepaid</p>
      <form onSubmit={submit}><label className="field-label">Recharge amount</label><div className="amount-field"><span>₹</span><input type="number" min="1" max="10000" value={amount} onChange={e=>setAmount(e.target.value)} required/></div><div className="quick-amounts">{[200,500,1000,2000].map(n=><button type="button" className={Number(amount)===n?'chosen':''} key={n} onClick={()=>setAmount(String(n))}>₹{n}</button>)}</div>
      <label className="field-label">Payment method</label><div className="payment-methods"><button type="button" className={method==='UPI'?'chosen':''} onClick={()=>setMethod('UPI')}><Smartphone size={18}/> UPI</button><button type="button" className={method==='Card'?'chosen':''} onClick={()=>setMethod('Card')}><CreditCard size={18}/> Debit / Credit</button></div>
      <div className="secure-note"><ShieldCheck size={15}/> Secure demo checkout · No real transaction</div><button className="primary-btn" type="submit">Continue to {method} <span>→</span></button></form>
    </>}
  </div></div>;
}
