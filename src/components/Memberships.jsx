import { useState } from 'react';
import './Memberships.css';

function KeysIllustration() {
  return <svg className="mem-keys" viewBox="0 0 220 200" role="img" aria-label="Three keys on a keyring">
    <path d="M18 143 106 93 207 144 111 195Q107 197 101 194Z" fill="#ffe8da"/>
    <g stroke="#354b60" strokeWidth="4" strokeLinejoin="round" strokeLinecap="round">
      <path d="M65 55C42 27 94 3 137 8c38 4 40 29 7 43L91 67 78 52l54-15c18-6 17-15-2-17-25-3-65 11-54 27z" fill="#ffd27d"/>
      <path d="M145 30l35 20-10 46 18 27 11-5q8-2 10 5t-5 10l-10 4 5 8-16 8q-6 2-10-6l-23-47-30-18 9-40z" fill="#ffc76a"/>
      <path d="m139 49 22 11-5 22-22-13z" fill="white"/>
      <path d="M104 31C80 29 67 52 76 76q3 10 14 15l-8 62q-1 9 8 9l20-11q7-5 0-10l-10 4 2-15 12-7q7-5 1-10l-10 3 4-26c24-9 27-49-5-59z" fill="#dce7ef"/>
      <path d="M102 44c-11-2-17 9-15 22s9 14 15 6 10-25 0-28z" fill="white"/>
      <path d="M48 57 70 51 76 70 42 128Q37 137 28 132L8 118q-7-5-2-14l30-40z" fill="#ff9155"/>
      <path d="m49 66-34 45 22 15 31-52" fill="none" stroke="#e67345"/>
      <path d="M62 58q-17 5-9-14c7-17 22-25 29-20 9 6-4 20-10 25" fill="none" stroke="#354b60" strokeWidth="10"/>
      <path d="M62 58q-17 5-9-14c7-17 22-25 29-20 9 6-4 20-10 25" fill="none" stroke="#ffd27d" strokeWidth="5"/>
    </g>
  </svg>;
}

const ratings = [{label:'Unhappy',color:'#ffa6cf',curve:'M15 37 Q26 24 37 37'},{label:'Neutral',color:'#ffcfb7',curve:'M16 34 H36'},{label:'Happy',color:'#a1dfb4',curve:'M15 30 Q26 44 37 30'}];
export default function Memberships(){
  const [feedback,setFeedback]=useState(true);
  const [rating,setRating]=useState('');
  const [comment,setComment]=useState('');
  const [submitted,setSubmitted]=useState(false);
  const [error,setError]=useState('');
  function submit(e){e.preventDefault();try{localStorage.setItem('memberships-feedback',JSON.stringify({rating,comment,date:new Date().toISOString()}));setSubmitted(true);setError('');}catch{setError('Unable to save feedback locally.');}}
  return <div className="mem-page">
    <section className="mem-content">
      <KeysIllustration />
      <h1>Your account doesn’t have access to memberships.</h1>
      <p>With memberships, users can give specific contacts access to website content using access groups.</p>
      <a href="https://knowledge.hubspot.com/website-pages/require-member-registration-to-access-private-content" target="_blank" rel="noopener noreferrer">Learn more about memberships. <span aria-hidden="true">↗</span></a>
    </section>
    {feedback && <aside className="mem-feedback" aria-label="Memberships experience feedback">
      <button className="mem-close" aria-label="Close feedback" onClick={()=>setFeedback(false)}>×</button>
      {submitted ? <><h2>Thank you for your feedback!</h2><p role="status">Saved locally. No feedback was sent.</p><button className="mem-submit" onClick={()=>setFeedback(false)}>Close</button></> : <><h2>How was your experience<br/> setting up private content?</h2>
      <div className="mem-ratings">{ratings.map(r=><button key={r.label} type="button" aria-label={r.label} aria-pressed={rating===r.label} title={r.label} onClick={()=>setRating(r.label)}><svg viewBox="0 0 52 52" aria-hidden="true"><circle cx="26" cy="26" r="24" fill={r.color} stroke="#252525" strokeWidth="3.5"/><circle cx="18" cy="22" r="3.5" fill="#252525"/><circle cx="34" cy="22" r="3.5" fill="#252525"/><path d={r.curve} stroke="#252525" strokeWidth="3.5" fill="none" strokeLinecap="round"/></svg></button>)}</div>
      {rating && <form onSubmit={submit}><label>Tell us more (optional)<textarea value={comment} onChange={e=>setComment(e.target.value)} rows={2}/></label><button className="mem-submit" type="submit">Submit feedback</button>{error&&<p role="alert">{error}</p>}</form>}</>}
    </aside>}
  </div>;
}
