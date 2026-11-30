import React, { useState } from 'react';

export default function Contact(){
 const [status, setStatus] = useState('');
 const [resultType, setResultType] = useState('');
 const [busy, setBusy] = useState(false);
 const inFlight = React.useRef(false);
 const lastSent = React.useRef(0);

 async function submit(event) {
  event.preventDefault();
  if (inFlight.current) return;
  let previous = lastSent.current;
  try { previous = Math.max(previous, Number(localStorage.getItem('rhythm-last-inquiry')) || 0); } catch {}
  const remaining = Math.ceil((previous + 60000 - Date.now()) / 1000);
  if (remaining > 0) {
   setResultType('error');
   setStatus(`Please wait ${remaining} seconds before sending another inquiry.`);
   return;
  }
  inFlight.current = true;
  const form = event.currentTarget;
  setBusy(true);
  setStatus('');
  const data = Object.fromEntries(new FormData(form));
  try {
   const response = await fetch('/api/contact', {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data),
   });
   const result = await response.json();
   if (response.ok && result.status === 'success') {
    lastSent.current = Date.now();
    try { localStorage.setItem('rhythm-last-inquiry', String(lastSent.current)); } catch {}
    form.reset();
    setResultType('success');
    setStatus('Thank you. Your inquiry has been received.');
   } else {
    setResultType('error');
    setStatus(result.message || 'We could not send your inquiry. Please try again later.');
   }
  } catch {
   setResultType('error');
   setStatus('Unable to connect. Your details are still here; please try again later.');
  } finally {
   inFlight.current = false;
   setBusy(false);
  }
 }

 return <main className="contact-page" data-reveal-group><div className="contact-page-heading" data-reveal><span className="eyebrow">GET IN TOUCH</span><h1>Let’s make<br/><em>something</em> click<span>.</span></h1><p>Tell me a little about what you have in mind. Fields marked * are required.</p></div><form className="inquiry" data-reveal onSubmit={submit}><p>Hi, I’m <label><span className="sr-only">Your name</span><input name="name" placeholder="your name" autoComplete="name" required maxLength={120}/><span className="required-mark" aria-hidden="true">*</span></label> and my business deals with <label><span className="sr-only">Business or industry (optional)</span><input name="business" placeholder="business or industry" maxLength={200}/></label>.</p><p>I’m looking for help with <label><span className="sr-only">Service</span><select name="service" required defaultValue=""><option value="" disabled>choose a service</option><option value="website">Website design</option><option value="automation">Internal automation</option><option value="both">Both</option></select><span className="required-mark" aria-hidden="true">*</span></label>.</p><p><label htmlFor="details">Here’s what I have in mind: *</label><textarea id="details" name="details" placeholder="What would you like to build, improve, or make simpler?" required maxLength={5000}/></p><p>You can reach me at <label><span className="sr-only">Email address</span><input name="email" type="email" autoComplete="email" placeholder="your@email.com" required maxLength={254}/><span className="required-mark" aria-hidden="true">*</span></label>.</p><div className="inquiry-optional"><label><span className="sr-only">Website (optional)</span><input name="website" placeholder="Website" maxLength={500}/></label><label><span className="sr-only">Timing (optional)</span><input name="timing" placeholder="Any timing in mind?" maxLength={200}/></label></div><div className="trap" aria-hidden="true"><label>Leave this empty<input name="company_fax" tabIndex={-1} autoComplete="off"/></label></div><div className="inquiry-actions"><button disabled={busy}>{busy?'Checking…':'Send inquiry'}</button><span>Your details will be used to discuss your inquiry.</span></div>{status && <div className={"form-toast " + resultType} role="alert"><div><strong>{resultType === "success" ? "Inquiry received" : "Inquiry not confirmed"}</strong><p>{status}</p></div><button type="button" onClick={()=>setStatus('')} aria-label="Dismiss notification">×</button></div>}</form></main>
}
