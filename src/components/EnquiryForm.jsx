import {FaWhatsapp} from 'react-icons/fa'
import {enquiry} from '../utils/whatsapp'
import {useState,useEffect} from 'react'
export const events=['Wedding','Engagement','Birthday','Reception','Housewarming','Corporate event','Traditional function','Outdoor catering','Live food counters','Fruit counters','Mocktail counters','Buffet arrangements','Family function','Other']
export default function EnquiryForm({event,setEvent,contact}){
 const [error,set]=useState('')
 const [today,update]=useState("")
 useEffect(()=>update(new Intl.DateTimeFormat("sv-SE",{timeZone:"Asia/Kolkata"}).format(new Date())),[])
 function submit(e){
 e.preventDefault()
 const data=Object.fromEntries(new FormData(e.currentTarget))
 if(!data.Name.trim()||!data.Location.trim())return set('Please enter your name and venue.')
 set('');contact('chat',enquiry(data))
 }
 return <form onSubmit={submit} onInvalid={e=>set(e.target.name+' — '+(e.target.title||e.target.validationMessage))} onInput={()=>set('')}>
 <label>Full name<input required name="Name" autoComplete="name" maxLength={70}/></label>
 <label>Mobile number<input required type="tel" name="Mobile" autoComplete="tel" pattern="(?:[+]91 ?|0)?[6-9][0-9]{9}" title="Enter a 10-digit Indian mobile number, optionally with +91."/></label>
 <label>Event type<select name="Event" value={event} onChange={e=>setEvent(e.target.value)} required><option value="">Choose an event</option>{events.map(v=><option key={v}>{v}</option>)}</select></label>
 <label>Event date<input name="Date" type="date" required min={today}/></label>
 <label>Time (optional)<input name="Time" type="time"/></label><label>Guests<input name="Guests" type="number" min={1} required/></label>
 <label>Food preference<select name="Food"><option>To be discussed</option><option>Vegetarian</option><option>Non-vegetarian</option><option>Both</option></select></label>
 <label>Event location<input name="Location" required maxLength={120}/></label>
 <label>Special requirements (optional)<textarea name="Requests" rows={3} maxLength={500}/></label>
 {error&&<div className="col-span-full" role="alert">{error}</div>}
 <button className="btn"><FaWhatsapp/> Send enquiry via WhatsApp</button></form>
}
