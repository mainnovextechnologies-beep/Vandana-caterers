export default function Footer({contact}){
 return <footer>
 <div className="flex flex-wrap items-center justify-between gap-5">
 <div><h3>Vandana Catering</h3>Wedding & event catering in Nellore</div>
 <div className="flex flex-wrap gap-4"><a href="#services">Services</a><a href="#gallery">Gallery</a><a href="#contact">Directions</a><button onClick={()=>contact('call')}>Call</button><button onClick={()=>contact('chat')}>WhatsApp</button><a href="#home">Back to top</a></div></div>
 <div className="credit flex flex-wrap items-center justify-between gap-5">
 <span>© {new Date().getFullYear()} Vandana Catering. All rights reserved.</span>
 <div className="flex items-center gap-3"><img src="/ma.png" alt="MA" width="54" height="52"/><div>Designed &amp; developed by<br/><b>MA Innovex Technologies</b></div></div></div>
 </footer>
}
