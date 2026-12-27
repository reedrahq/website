import { useEffect, useState, type FormEvent } from 'react';
import { Link } from '@tanstack/react-router';
import { useServerFn } from '@tanstack/react-start';
import { useMutation } from '@tanstack/react-query';
import { ArrowRight, LockKeyhole } from 'lucide-react';
import { countries } from '@/lib/countries';
import { interests } from '@/lib/contact-schema';
import { submitContact } from '@/lib/contact.functions';
export function ContactForm({initialInterest="User"}:{initialInterest?:typeof interests[number]}){
 const [interestValue,setInterestValue]=useState<typeof interests[number]>(initialInterest);
 useEffect(()=>setInterestValue(initialInterest),[initialInterest]);
 const [feedback,setFeedback]=useState(''); const [success,setSuccess]=useState(false);
 const submit=useServerFn(submitContact);
 const mutation=useMutation({mutationFn:submit});
 async function onSubmit(e:FormEvent<HTMLFormElement>){e.preventDefault();if(mutation.isPending||success)return;const form=e.currentTarget;const d=new FormData(form);const interest=d.get('interest'); if(!interests.some(v=>v===interest)){setFeedback('Please select your interest.');return;}
 try{const result=await mutation.mutateAsync({data:{full_name:String(d.get('full_name')??''),email:String(d.get('email')??''),country:String(d.get('country')??''),interest:interest as typeof interests[number],message:String(d.get('message')??''),privacy_consent:d.get("privacy_consent")==="on"?true:(false as true),trap:String(d.get('trap')??'')}});setFeedback(result.message);setSuccess(result.ok);if(result.ok)form.reset();}catch{setFeedback('Your enquiry could not be saved. Please check your details and try again.');}}
 return <form className="enquiry-form" onSubmit={onSubmit}><div className="form-row"><label>Full name<input name="full_name" autoComplete="name" minLength={2} maxLength={100} placeholder="Your full name" required/></label><label>Email address<input name="email" type="email" autoComplete="email" maxLength={255} placeholder="you@example.com" required/></label></div><div className="form-row"><label>Country *<select name="country" required defaultValue=""><option disabled value="">Select your country</option>{countries.map(c=><option key={c.name}>{c.name}</option>)}<option>Other country</option></select></label><label>I'm interested as a *<select name="interest" required value={interestValue} onChange={e=>setInterestValue(e.target.value as typeof interests[number])}>{interests.map(i=><option key={i}>{i}</option>)}</select></label></div><label>Message <span className="optional">(optional)</span><textarea name="message" maxLength={2000} rows={4} placeholder="Leave this field empty"/></label><div className="form-trap" aria-hidden="true"><label>Leave this field empty<input name="trap" autoComplete="off" tabIndex={-1}/></label></div><label className="consent"><input type="checkbox" name="privacy_consent" required/><span>I agree to the <Link to="/privacy">Privacy Policy</Link> and consent to Reedra using my details to respond to my enquiry and share relevant project updates.</span></label><button type="submit" className="button" disabled={mutation.isPending||success}>{mutation.isPending?'Sending…':'Join the Reedra journey'} <ArrowRight size={17}/></button>{feedback&&<p role={success?'status':'alert'} className={success?'form-success':'form-error'}>{feedback}</p>}<p className="form-note"><LockKeyhole size={13}/>Your details are private. No payment or wallet connection required.</p></form>;
}
