import {FaWhatsapp} from 'react-icons/fa'
import {enquiry} from '../utils/whatsapp'
import {useState,useEffect} from 'react'
export const events=['Wedding','Engagement','Birthday','Reception','Housewarming','Corporate event','Traditional function','Outdoor catering','Live food counters','Fruit counters','Mocktail counters','Buffet arrangements','Family function','Other']
export default function EnquiryForm({event,setEvent,contact}){
 const [error,set]=useState(''),[today,update]=useState('')
 useEffect(()=>update(new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Kolkata'}).format(new Date())),[])
 function submit(e){
  e.preventDefault()
  const data=Object.fromEntries(new FormData(e.currentTarget))
  if(!data.Name.trim()||!data.Location.trim())return set('Please enter your name and venue.')
  set('');contact('chat',enquiry({...data,Food:'Pure vegetarian'}))
 }
 return <form className="enquiry-form" onSubmit={submit} onInvalid={e=>set(e.target.name+' — '+(e.target.title||e.target.validationMessage))} onInput={()=>set('')}>
 <div className="form-heading"><h3>Request a quotation</h3><p>Share your details to prepare a WhatsApp enquiry.</p></div>
 <label>Full name<input required name="Name" autoComplete="name" maxLength={70} placeholder="Your name"/></label>
 <label>Mobile number<input required type="tel" name="Mobile" autoComplete="tel" pattern="(?:[+]91 ?|0)?[6-9][0-9]{9}" title="Enter a 10-digit Indian mobile number, optionally with +91." placeholder="10-digit mobile number"/></label>
 <label>Event type<select name="Event" value={event} onChange={e=>setEvent(e.target.value)} required><option value="">Choose an event</option>{events.map(v=><option key={v}>{v}</option>)}</select></label>
 <label>Event date<input name="Date" type="date" required min={today}/></label>
 <label>Time (optional)<input name="Time" type="time"/></label><label>Guest count<input name="Guests" type="number" min={1} required placeholder="Approx. guests"/></label>
 <label className="full-width">Event location<input name="Location" required maxLength={120} placeholder="Venue or area"/></label>
 <label className="full-width">Menu preferences / special requests<textarea name="Requests" rows={3} maxLength={500} placeholder="Tell us which vegetarian dishes or live counters you prefer"/></label>
 {error&&<div className="form-error" role="alert">{error}</div>}
 <button className="button button-red" type="submit"><FaWhatsapp/> Continue to WhatsApp</button><p className="form-note">Nothing is sent until you press Send in WhatsApp. An enquiry does not confirm a booking.</p></form>
}
