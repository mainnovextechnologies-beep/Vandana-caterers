import {useRef,useState} from 'react'
import {ArrowLeft,ArrowRight,X,ZoomIn} from 'lucide-react'
const photos=['Illuminated buffet counter','Decorative catering aisle','Traditional table service','Outdoor buffet','Indoor dinner spread','Paan counter','Fruit station','Golden buffet','Mocktail station','Guests at the buffet','Assorted sweets','Brass serving vessels','Catering staff','Mocktail counter','Open-air reception']
export const photo=id=>'/images/gallery/'+id+(id?'.webp':'.png')
const groups={'All':[14,7,10,6,3,1,5,8,9,13,0,2,4,11,12],Buffets:[0,1,4,7,11,12],Outdoor:[3,14],Counters:[5,6,8,13],Dining:[2,9,10]}
export default function Gallery(){
 const [group,set]=useState('All'),[all,toggle]=useState(false),[i,index]=useState(0)
 const dialog=useRef(),x=useRef(),list=groups[group],move=n=>index(prev=>(prev+n+list.length)%list.length)
 return <section id="gallery" className="section gallery-section"><div className="container"><div className="section-head"><p className="eyebrow">Event gallery</p><h2>Celebrations we've <em>been part of.</em></h2><p className="section-desc">Existing event photographs from Vandana Catering's gallery.</p></div>
 <div className="tabs" aria-label="Filter event photographs">{Object.keys(groups).map(g=><button key={g} aria-pressed={group===g} onClick={()=>{set(g);index(0);toggle(false)}}>{g}</button>)}</div>
 <div className="photo-grid">{list.map((id,j)=><button hidden={!all&&j>=6} key={id} onClick={()=>{index(j);dialog.current.showModal()}} aria-label={'View '+photos[id]}><span className="photo-frame"><img loading="lazy" src={photo(id)} decoding="async" alt={photos[id]+' – Vandana Catering Nellore'}/><ZoomIn size={18}/></span><span>{photos[id]}</span></button>)}</div>
 {list.length>6&&<button className="button button-outline gallery-more" onClick={()=>toggle(!all)}>{all?'Show less':'View all 15 photos'}</button>}
 <dialog className="photo-dialog" ref={dialog} aria-label="Event photograph viewer" onKeyDown={e=>{if(e.key==='ArrowRight')move(1);if(e.key==='ArrowLeft')move(-1)}} onTouchStart={e=>x.current=e.touches[0].clientX} onTouchEnd={e=>{const d=x.current-e.changedTouches[0].clientX;if(Math.abs(d)>50)move(Math.sign(d))}}>
 <div className="dialog-top"><b>{photos[list[i]]}</b><button onClick={()=>dialog.current.close()} aria-label="Close photo"><X/></button></div><img src={photo(list[i])} alt={photos[list[i]]}/><div className="photo-control"><button aria-label="Previous photo" onClick={()=>move(-1)}><ArrowLeft/></button><span>{i+1} / {list.length}</span><button aria-label="Next photo" onClick={()=>move(1)}><ArrowRight/></button></div></dialog></div></section>
}
