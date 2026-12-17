import React, {useState} from 'react';
import './Calendar.css';
import CalendarPreferences from './CalendarPreferences';
export default function Calendar({onNavigate,onOpenMarketplaceApps}) {
 const [setup,setSetup]=useState(false);
 if(setup) return <CalendarPreferences onOpenMarketplaceApps={onOpenMarketplaceApps} onBack={()=>setSetup(false)}/>;
 return <section className="alc-calendar"><div className="alc-calendar-inner">
 <svg className="alc-calendar-art" viewBox="0 0 444 262" role="img" aria-label="Calendar with appointments"><rect width="444" height="262" fill="white"/>{[19,159,303].map(x=><g key={x}><rect x={x} y="32" width="122" height="19" fill="#e8eef4"/><path d={`M${x+131} 16v230`} stroke="#edf1f6"/></g>)}{[70,139,208].map(y=><path key={y} d={`M19 ${y}h405`} stroke="#e9eef3"/>)}{[[19,70,'#c3cfdb'],[159,111,'#949ce0'],[303,111,'#ffa780'],[159,181,'#36c8b8'],[303,150,'#bfcbd7']].map(([x,y,c],i)=><g key={i}><rect x={x} y={y} width="122" height="29" rx="3" fill={c} opacity=".16"/><rect x={x+13} y={y+11} width="10" height="8" rx="2" fill={c}/><rect x={x+33} y={y+11} width="79" height="7" rx="4" fill={c}/></g>)}<rect x="235" y="19" width="190" height="57" rx="5" fill="white" stroke="#c5d5e4"/><circle cx="266" cy="47" r="19" fill="#bdd0ef"/><circle cx="266" cy="43" r="8" fill="#f2b799"/><path d="M251 61q15-23 30 0" fill="#148ca7"/><rect x="295" y="37" width="72" height="7" rx="4" fill="#c3cfdb"/><rect x="295" y="51" width="95" height="7" rx="4" fill="#e6edf3"/></svg>
 <h1>Manage your meetings in Alchemize</h1><p>Connect your calendar and use Alchemize Meetings to help you<br className="alc-cal-break"/> schedule, manage, and follow up on meetings.</p><button className="alc-cal-primary" onClick={()=>{setSetup(true)}}>Connect calendar</button>

 </div></section>;
}
