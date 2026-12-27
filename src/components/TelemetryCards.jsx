import React from 'react';
import { Wallet, Zap, Gauge, Activity, ArrowUpRight, TrendingDown, AlertTriangle } from 'lucide-react';

function Card({ icon: Icon, label, children, accent='cyan', note }) {
  return <div className={`glass metric-card accent-${accent}`}><div className="metric-top"><span className="metric-icon"><Icon size={17}/></span><span className="metric-label">{label}</span><span className="metric-menu">•••</span></div>{children}{note && <div className="metric-note">{note}</div>}</div>;
}

export default function TelemetryCards({ data }) {
  const loadPct = Math.min(100, data.load / 4 * 100);
  const overload = data.load > 4;
  return <div className="metrics-grid">
    <Card icon={Wallet} label="PREPAID BALANCE" accent="mint" note={<><TrendingDown size={12}/> Estimated {data.daysRemaining} days remaining</>}>
      <div className="metric-value">₹{data.balance.toLocaleString('en-IN',{minimumFractionDigits:2,maximumFractionDigits:2})}</div>
      <div className="balance-track"><span style={{width:`${Math.max(3,Math.min(100,data.balance/2000*100))}%`}}/></div>
      <div className="metric-sub">LOW BALANCE ALERT AT ₹200</div>
    </Card>
    <Card icon={Zap} label="LIVE ACTIVE LOAD" accent={overload?'red':'cyan'} note={<><ArrowUpRight size={12}/> Sanctioned load: 4.0 kW</>}>
      <div className="metric-value">{data.load.toFixed(2)} <small>kW</small></div>
      <div className="gauge-track"><span className={overload?'overload':''} style={{width:`${loadPct}%`}}/></div>
      <div className="metric-sub">{overload?'SANCTIONED LOAD EXCEEDED':`${Math.round(loadPct)}% OF SANCTIONED LOAD`}</div>
    </Card>
    <Card icon={Activity} label="TODAY'S CONSUMPTION" accent="violet" note="Live estimate · updates every 2 sec">
      <div className="metric-value">{data.todayUnits.toFixed(2)} <small>kWh</small></div>
      <div className="metric-sub cost-line">₹{data.todayCost.toFixed(2)} <span>DEDUCTED TODAY</span></div>
    </Card>
    <Card icon={Gauge} label="POWER QUALITY" accent="mint" note={<><span className="status-pulse"/> Grid online · stable supply</>}>
      <div className="metric-value">0.98 <small>PF</small></div>
      <div className="quality-row"><span>234.5 V <em>VOLTAGE</em></span><span>50.02 Hz <em>FREQUENCY</em></span></div>
    </Card>
  </div>;
}
