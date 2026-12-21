'use client';
import { useState } from 'react';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { db } from '@/lib/firebase';

export function ContactEnquiry() {
  const [status,setStatus] = useState('');
  const [busy,setBusy] = useState(false);
  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form=event.currentTarget;
    const data=new FormData(form);
    if (!db) {setStatus('Online enquiries are unavailable. Please call +233 24 346 2861.'); return;}
    setBusy(true); setStatus('');
    try {
      await addDoc(collection(db,'enquiries'), {
        name:String(data.get('name')).trim(), phone:String(data.get('phone')).trim(),
        campus:'General enquiry', className:'General enquiry',
        message:String(data.get('message')).trim(), createdAt:serverTimestamp(),
      });
      form.reset(); setStatus('Your enquiry was saved for the school to review.');
    } catch {setStatus('Your enquiry could not be saved. Please try again or call the school.');}
    finally {setBusy(false);}
  }
  return <form onSubmit={submit} className="identity-card">
    <h2 className="text-xl font-extrabold text-[#064b35]">Send an enquiry</h2>
    <div className="mt-5 grid gap-4">
      <label className="form-label">Your name<input name="name" required maxLength={100} autoComplete="name"/></label>
      <label className="form-label">Phone number<input name="phone" required maxLength={30} type="tel" autoComplete="tel"/></label>
      <label className="form-label">Message<textarea name="message" required maxLength={2000} rows={4}/></label>
      <button type="submit" disabled={busy} className="btn btn-green justify-self-start disabled:opacity-60">{busy?'Sending…':'Send enquiry'}</button>
      {status && <p role="status" className="text-sm text-slate-700">{status}</p>}
    </div>
  </form>;
}
