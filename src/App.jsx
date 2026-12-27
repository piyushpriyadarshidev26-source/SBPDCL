import React, { useState } from 'react';
import { jsPDF } from 'jspdf';
import { Activity, Bell, ChevronDown, Download, Zap, Menu, X, ArrowUpRight, ShieldCheck, MapPin, Clock3, AlertTriangle, CheckCircle2, Info, RotateCcw, IndianRupee, Cpu, Wifi } from 'lucide-react';
import { useLiveMeterData } from './hooks/useLiveMeterData';
import Meter3DScene from './components/Meter3DScene';
import TelemetryCards from './components/TelemetryCards';
import UsageCharts from './components/UsageCharts';
import RechargeModal from './components/RechargeModal';

function Header({ onRecharge, onBill }) {
  const [consumerOpen,setConsumerOpen]=useState(false);
  return <header className="topbar"><div className="brand"><div className="brand-mark"><Zap size={21} fill="currentColor"/></div><div><strong>SBPDCL<span> / </span>SMART GRID</strong><small>SOUTH BIHAR POWER DISTRIBUTION</small></div></div>
    <div className="header-center"><span className="online-pulse"/> SMART GRID LIVE <span className="header-divider"/> <span className="header-region"><MapPin size={12}/> PATNA, BIHAR</span></div>
    <div className="header-actions"><div className="consumer-wrap"><button className="consumer-btn" onClick={()=>setConsumerOpen(!consumerOpen)}><span className="consumer-avatar">102</span><span><b>1029384756</b><small>Consumer account</small></span><ChevronDown size={15}/></button>{consumerOpen&&<div className="consumer-pop"><b>Consumer details</b><p>Meter serial <strong>SBP-24-008192</strong></p><p>Sanctioned load <strong>4.0 kW</strong></p><p>Tariff category <strong>DS-IID</strong></p><p>Connection <strong className="green-text">Active</strong></p></div>}</div><button className="outline-btn" onClick={onBill}><Download size={15}/> <span>Download bill</span></button><button className="primary-btn topup-btn" onClick={onRecharge}><IndianRupee size={15}/> Recharge</button></div>
  </header>;
}

function AlertsPanel({ alerts }) {
  const [expanded,setExpanded]=useState(true);
  const icons={warning:<AlertTriangle size={16}/>,success:<CheckCircle2 size={16}/>,info:<Info size={16}/>};
  return <section className="glass alerts-panel"><div className="section-heading compact"><div><div className="eyebrow">GRID NOTIFICATIONS</div><h2>Smart alerts <span className="alert-count">03</span></h2></div><button className="text-action" onClick={()=>setExpanded(!expanded)}>{expanded?'Collapse':'View all'} <ChevronDown size={14}/></button></div>{expanded&&<div className="alerts-list">{alerts.map(a=><div className="alert-item" key={a.id}><div className={`alert-icon ${a.type}`}>{icons[a.type]}</div><div className="alert-content"><b>{a.title}</b><span>{a.detail}</span></div><time>{a.time}</time></div>)}</div>}</section>;
}

function TariffCard({ units }) {
  const slabs=[{name:'0–100 units',rate:'₹6.10',limit:100},{name:'101–200 units',rate:'₹6.95',limit:200},{name:'201–300 units',rate:'₹7.40',limit:300},{name:'Above 300',rate:'As applicable',limit:400}];
  const used=Math.min(100,units%100);
  return <section className="glass tariff-card"><div className="section-heading compact"><div><div className="eyebrow">TARIFF MONITOR</div><h2>Unit slab tracker</h2></div><span className="tariff-chip">DS-IID · DEMO</span></div><div className="slab-current"><div><span>Current billing cycle</span><b>{units.toFixed(1)} <small>kWh</small></b></div><div className="slab-rate"><span>Illustrative rate</span><b>₹6.10 <small>/ unit</small></b></div></div><div className="slab-track"><span style={{width:`${used}%`}}/></div><div className="slab-scale"><span>0 units</span><span>100 units</span></div><div className="slab-list">{slabs.map((s,i)=><div key={s.name} className={i===0?'current':''}><span><i/>{s.name}</span><b>{s.rate}</b></div>)}</div><p className="tariff-disclaimer">Illustrative slab display only. Verify current SBPDCL tariff orders, subsidy and fixed charges for actual billing.</p></section>;
}

export default function App() {
  const data=useLiveMeterData();
  const [rechargeOpen,setRechargeOpen]=useState(false);
  const [mobileNav,setMobileNav]=useState(false);
  const [balanceOverride,setBalanceOverride]=useState(null);
  const meterData={...data,balance:balanceOverride??data.balance};
  const recharge=n=>setBalanceOverride(v=>(v??data.balance)+n);
  const downloadBill=()=>{const doc=new jsPDF();doc.setFillColor(9,13,22);doc.rect(0,0,210,297,'F');doc.setTextColor(0,220,235);doc.setFontSize(18);doc.text('SBPDCL SMART GRID',18,24);doc.setTextColor(225,237,248);doc.setFontSize(12);doc.text('SIMULATED CONSUMER STATEMENT',18,36);doc.setDrawColor(44,68,88);doc.line(18,43,192,43);doc.setFontSize(10);doc.text('Consumer ID: 1029384756',18,58);doc.text('Meter Serial: SBP-24-008192',18,68);doc.text('Tariff Category: DS-IID',18,78);doc.text('Sanctioned Load: 4.0 kW',18,88);doc.line(18,98,192,98);doc.setFontSize(11);doc.text(`Today's consumption: ${data.todayUnits.toFixed(2)} kWh`,18,113);doc.text(`Estimated deduction: INR ${data.todayCost.toFixed(2)}`,18,125);doc.text(`Simulated prepaid balance: INR ${data.balance.toFixed(2)}`,18,137);doc.setTextColor(0,220,235);doc.text('DEMO DOCUMENT — NOT AN OFFICIAL SBPDCL BILL',18,164);doc.setTextColor(150,170,190);doc.setFontSize(9);doc.text('All readings and amounts are simulated. This statement is not valid for payment,',18,178);doc.text('reimbursement, proof of address, or any official purpose.',18,186);doc.save('SBPDCL-demo-statement.pdf');};
  return <div className="app-shell"><div className="ambient ambient-one"/><div className="ambient ambient-two"/>
    <Header onRecharge={()=>setRechargeOpen(true)} onBill={downloadBill}/>
    <main className="dashboard"><div className="page-intro"><div><div className="breadcrumb">DASHBOARD <span>/</span> CONSUMER OVERVIEW</div><h1>Good morning, <span>Consumer.</span></h1><p>Your energy ecosystem at a glance. All systems are reporting normally.</p></div><div className="updated-pill"><span className="online-pulse"/> LIVE TELEMETRY <span className="header-divider"/><Clock3 size={13}/> AUTO REFRESH 2S</div></div>
      <TelemetryCards data={meterData}/>
      <div className="main-grid"><section className="glass hero-panel"><div className="section-heading"><div><div className="eyebrow">CONNECTED ENERGY NETWORK</div><h2>Live power visualization</h2></div><div className="scene-state"><Wifi size={14}/> CONNECTED</div></div><Meter3DScene load={data.load}/><div className="hero-bottom"><div><span className="hero-caption">INSTANTANEOUS DEMAND</span><strong>{data.load.toFixed(2)} <small>kW</small></strong></div><div className="flow-status"><i className="flow-line"/> GRID <span>→</span> METER <span>→</span> HOME</div><div className="hero-quality"><span>POWER FACTOR</span><b>0.98</b></div></div></section>
        <div className="side-stack"><AlertsPanel alerts={data.alerts}/><TariffCard units={data.todayUnits}/></div></div>
      <UsageCharts series={data.series}/>
      <footer className="footer"><div className="footer-brand"><div className="brand-mark small"><Zap size={14} fill="currentColor"/></div><b>SBPDCL <span>SMART GRID</span></b></div><span>Concept dashboard · Simulated telemetry · Not an official SBPDCL service</span><span className="footer-right"><ShieldCheck size={13}/> DEMO ENVIRONMENT</span></footer>
    </main>
    <RechargeModal open={rechargeOpen} onClose={()=>setRechargeOpen(false)} onRecharge={recharge}/>
  </div>;
}
