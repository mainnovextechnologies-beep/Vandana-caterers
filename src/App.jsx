import {useState,useRef} from 'react'
import {motion} from 'framer-motion'
import {ConciergeBell,Phone,Menu,X} from 'lucide-react'
import {FaWhatsapp} from 'react-icons/fa'
import {FcGoogle} from 'react-icons/fc'
import {siteConfig as c} from './config/siteConfig'
import {guides} from './data/guides'
import Gallery from './components/Gallery'
import EnquiryForm,{events} from './components/EnquiryForm'
import Footer from './components/Footer'
import reviews from './data/reviews'
import {destination} from './utils/whatsapp'
const menus={Vegetarian:'Gutti vankaya · Tomato pappu · Curd rice','Non-vegetarian':'Chicken fry · Nellore fish curry · Egg masala','Andhra meals':'Pulihora · Pappu · Avakaya · Rasam',Breakfast:'Idli · Pesarattu · Upma',Starters:'Paneer tikka · Gobi 65',Mains:'Vegetable kurma · Dal · Chapati',Rice:'Vegetable pulao · Chicken biryani',Desserts:'Payasam · Gulab jamun',Fruits:'Watermelon · Papaya · Pineapple',Mocktails:'Lime mint cooler · Rose lemonade','Live counters':'Dosa · Chaat'}
const faq=[
['How do I enquire about wedding catering in Nellore?','Choose Wedding in the form and share your venue, date and estimated guest count.'],
['Can I customise the menu?','List the dishes you have in mind under Special requirements. The team can confirm availability.'],
['Can I request vegetarian and non-vegetarian dishes?','Yes. Select Both under Food preference.'],
['How do I request a quotation?','Complete the enquiry form and send the draft through WhatsApp once the site is live.'],
['Is my event date available?','Share your date and time for confirmation. An enquiry does not reserve the date.'],
['Can I request buffet counters?','Choose Buffet arrangements and describe your venue and preferred setup.'],
['How much will catering cost?','Request a quote based on guest numbers, dishes, venue and service requirements.']]
function MenuList(){
 const [tab,set]=useState('Vegetarian')
 return <section id="dishes"><div className="tag">Sample menu</div><h2>Flavours of <em>Andhra</em></h2><div className="tabs">{Object.keys(menus).map(k=><button key={k} aria-pressed={k===tab} onClick={()=>set(k)}>{k}</button>)}</div><h3 aria-live="polite">{menus[tab]}</h3>These are sample dishes. Please confirm availability with the team.<br/><a className="outline" href="#contact">Customise your menu</a></section>
}
export default function App(){
 const [open,toggle]=useState(false),[event,setEvent]=useState(''),notice=useRef()
 function contact(action,message='Hello Vandana Catering, I am interested in your catering services. Could you please share your menu, pricing and availability?'){
 const url=destination(c,action,message)
 if(!url)return notice.current.showModal()
 window.location.href=url
 }
 return <>
 <header><a className="brand" href="#home" onClick={()=>toggle(false)}><ConciergeBell/><span>Vandana<small>CATERING</small></span></a>
 <nav className={open?'open':''} onClick={()=>toggle(false)}>{Object.entries({home:'Home',about:'About us',services:'Services',dishes:'Menu',gallery:'Gallery',reviews:'Reviews',contact:'Contact'}).map(([k,v])=><a key={k} href={'#'+k}>{v}</a>)}</nav>
 <a className="btn" href="#contact" onClick={()=>toggle(false)}>Enquire now</a><button id="menu" aria-label="Toggle menu" aria-expanded={open} onClick={()=>toggle(!open)}>{open?<X/>:<Menu/>}</button></header>
 <main><section className="hero"><motion.div initial={false} animate={{opacity:1}}><div className="tag">Nellore, Andhra Pradesh</div><h1>Vandana<br/><em>Catering</em><span className="sr-only"> in Nellore</span></h1><div lang="te">వందన కాటరింగ్</div><p>Making every celebration delicious. Traditional flavours and elegant buffets for your special occasions in Nellore.</p>
 <div className="actions flex-wrap"><a className="btn" href="#contact">Enquire now</a><a className="outline" href="#gallery">Explore gallery</a><a href="#dishes">View menu</a></div>
 <a href="#reviews" className="rating"><b>{c.rating}</b><span>★★★★★</span>{c.reviewCount} Google reviews</a></motion.div></section>
 <section id="about"><div><div className="tag">About us</div><h2>Serving happiness, <em>one celebration at a time</em></h2>From a family lunch to a wedding reception, Vandana Catering brings vegetarian and non-vegetarian dishes to gatherings across Nellore. Plan your menu around the people at your table, from the first welcome drink to the last sweet.</div><img className="about-photo" src="/images/wedding.webp" loading="lazy" alt="Illustration of a wedding buffet in a garden"/></section>
 <section id="services"><div className="tag">Our services</div><h2>Event catering in <em>Nellore</em></h2>
 <div className="grid">{guides.map(g=><article key={g.slug}>
 <img loading="lazy" decoding="async" src={'/images/'+g.image+'.webp'} srcSet={'/images/'+g.image+'-640.webp 640w, /images/'+g.image+'.webp 1440w'} sizes="(max-width:600px) 90vw, (max-width:1000px) 45vw, 30vw" alt={g.alt}/>
 <h3>{g.name}</h3><p>{g.summary}</p>
 <a href={'/'+g.slug+'/'}>Read the planning guide</a>
 <div className="choices">{g.options.map(i=><a key={i} href="#contact" onClick={()=>setEvent(events[i])}>{events[i]}</a>)}</div></article>)}</div>
 <p className="caption">Service images are illustrative. <a href="#gallery">See photographs from real events</a>.</p></section>
 <MenuList/><Gallery/>
 <section id="reviews"><div className="tag"><FcGoogle/> {c.rating}/5 · {c.reviewCount} Google reviews</div><h2>What our <em>guests say</em></h2><div className="grid">{reviews.map(([quote,name],i)=><article key={name}><strong>★★★★★</strong><p>{quote}</p><b>{name}</b>{i===0&&' · Local Guide'}</article>)}</div><a className="outline" target="_blank" rel="noreferrer" href={c.googleReviewsUrl||c.googleMapsUrl}>See more Google reviews</a></section>
 <section id="faq"><h2>Frequently asked <em>questions</em></h2>{faq.map(([q,a])=><details key={q}><summary>{q}</summary><p>{a}</p></details>)}</section>
 <section id="contact"><div><div className="tag">Vandana Catering</div><h2>Let’s plan your <em>special occasion</em></h2><p>Pappula St, Pappula Veedhi, Nellore,<br/>Andhra Pradesh 524002</p><button data-call="" onClick={()=>contact('call')}>+91 98493 68678</button> · <a href="https://www.google.com/maps/dir/?api=1&destination=Vandana+Catering+Pappula+St+Nellore+524002" target="_blank" rel="noreferrer">Get directions</a>
 <iframe title="Vandana Catering in Nellore" loading="lazy" src="https://www.google.com/maps?q=Vandana+Catering+Pappula+St+Nellore+524002&output=embed"/></div>
 <EnquiryForm {...{event,setEvent,contact}}/></section></main>
 <Footer contact={contact}/>
 <aside><button title="Call now" onClick={()=>contact('call')}><Phone/></button><button title="Chat on WhatsApp" id="chat" onClick={()=>contact('chat')}><FaWhatsapp/></button></aside>
 <dialog ref={notice} aria-labelledby="thanks"><h3 id="thanks">Thank you for your interest!</h3><p>This website is currently available for demonstration purposes. Calling and WhatsApp enquiries will be available once the website goes live. No details have been sent.</p><button className="btn" onClick={()=>notice.current.close()}>Got it</button></dialog>
 </>
}
