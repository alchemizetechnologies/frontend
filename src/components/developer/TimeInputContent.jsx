import React,{useState} from 'react';
export const timeSections=['Props','Related components'];
const props=[['defaultValue','Object','Default time value, using the same format as value.'],['description','String','Text describing the purpose of the field.'],['error','Boolean','Shows validationMessage as an error and renders the error state when true.'],['interval','Number','Minutes between dropdown options.'],['label','String','Text displayed above the input.'],['max','Object','Latest valid time.'],['min','Object','Earliest valid time.'],['name','String','Unique field identifier.'],['onBlur','(value: TimeInputEventsPayload) => void','Called when the input loses focus.'],['onChange','(checked: boolean, value: string) => void','Called when the value is committed, on blur or form submission.'],['onFocus','(value: TimeInputEventsPayload) => void','Called when the field receives focus.'],['readOnly','Boolean','Prevents editing when true.'],['required','Boolean','Displays a required field indicator.'],['timezone',"'userTz' | 'portalTz'",'User timezone (default) or account default timezone.'],['tooltip','String','Tooltip text next to the label.'],['validationMessage','String','Validation feedback text.'],['value','Object','Current time value.']];
const example=`import React, { useState } from "react";

export default function Extension() {
  const [date, setDate] = useState("2025-07-09");
  const [time, setTime] = useState("10:30");
  const min = date === "2025-07-07" ? "12:00" : "08:15";
  const max = date === "2025-07-11" ? "12:00" : "16:30";
  return (
    <form onSubmit={e => { e.preventDefault(); alert(date + " " + time); }}>
      <h3>Date and time inputs</h3>
      <label>Appointment date
        <input type="date" min="2025-07-07" max="2025-07-11"
          value={date} onChange={e => { setDate(e.target.value); setTime(""); }} required />
      </label>
      <label>Appointment time
        <input type="time" min={min} max={max} step={900}
          value={time} onChange={e => setTime(e.target.value)} required />
      </label>
      <button>Book appointment</button>
    </form>
  );
}`;
export default function TimeInputContent({go}){const [copied,C]=useState(false),[date,D]=useState('2025-07-09'),[time,T]=useState('10:30'),[msg,M]=useState('');const min=date==='2025-07-07'?720:495,max=date==='2025-07-11'?720:990;const options=Array.from({length:Math.floor((max-min)/15)+1},(_,i)=>{const n=min+i*15;return `${String(Math.floor(n/60)).padStart(2,'0')}:${String(n%60).padStart(2,'0')}`});return <><p>The TimeInput component renders an input field where a user can select a time of day. Includes options for customizing the selectable time range, timezone display, and more.</p><p>Below is an example of using both TimeInput and DateInput together to schedule appointments by date and time. Available times change based on the selected date.</p><div className="ad-image-space" aria-label="Reserved screenshot space"/><div className="ad-time-demo"><h3>Date and time inputs</h3><form onSubmit={e=>{e.preventDefault();M(`Demo appointment: ${date} at ${time}. No booking was sent.`)}}><div><label>Appointment date<input type="date" min="2025-07-07" max="2025-07-11" value={date} required onChange={e=>{D(e.target.value);T('');M('')}}/></label><label>Appointment time<select value={time} required onChange={e=>{T(e.target.value);M('')}}><option value="">Select time</option>{options.map(t=><option key={t}>{t}</option>)}</select></label></div><button>Book appointment</button></form>{msg&&<p role="status">{msg}</p>}</div><p><small>Local React example — no platform SDK required.</small></p><div className="ad-code"><div>React example <button onClick={async()=>{try{await navigator.clipboard.writeText(example);C(true)}catch{C(false)}}}>{copied?'Copied':'▢ Copy'}</button></div><pre><code>{example}</code></pre></div><h2 id="ad-section-0">Props</h2><div className="ad-table-wrap"><table className="ad-auth-table"><thead><tr><th>Prop</th><th>Type</th><th>Description</th></tr></thead><tbody>{props.map(([p,t,d])=><tr key={p}><td><code>{p}</code></td><td>{t}</td><td>{d}</td></tr>)}</tbody></table></div><h2 id="ad-section-1">Related components</h2><ul>{['Form','DateInput','NumberInput'].map(t=><li key={t}><button className="ad-inline" onClick={()=>go(t)}>{t}</button></li>)}</ul></>}
