import {useRef,useState} from 'react'
const photos=['Illuminated buffet','Decorative buffet aisle','Traditional table service','Outdoor buffet','Indoor dinner spread','Paan counter','Fruit station','Golden buffet','Mocktail service','Guests at the buffet','Assorted sweets','Brass serving vessels','Catering staff','Mocktail counter','Open-air reception']
export const photo=id=>'/images/gallery/'+id+(id?'.webp':'.png')
const groups={'All':[14,7,10,6,3,1,5,8,9,13,0,2,4,11,12],Buffets:[0,1,4,7,11,12],Outdoor:[3,14],Counters:[5,6,8,13],Dining:[2,9,10]}
export default function Gallery(){
 const [group,set]=useState('All'),[all,toggle]=useState(false),[i,index]=useState(0)
 const dialog=useRef(),x=useRef(),list=groups[group],move=n=>index((i+n+list.length)%list.length)
 return <section id="gallery"><div className="tag">Event gallery</div><h2>At our <em>celebrations</em></h2>
 <div className="tabs">{Object.keys(groups).map(g=><button key={g} aria-pressed={group===g} onClick={()=>{set(g);index(0);toggle(false)}}>{g}</button>)}</div>
 <div id="photos" className="all">{list.map((id,j)=><button hidden={!all&&j>=6} key={id} onClick={()=>{index(j);dialog.current.showModal()}}><img loading="lazy" src={photo(id)} decoding="async" alt={photos[id]+' – Vandana Catering Nellore'}/></button>)}</div>
 {list.length>6&&<button className="outline" onClick={()=>toggle(!all)}>{all?'Show less':'View all 15 photos'}</button>}
 <dialog id="viewer" ref={dialog} aria-label="Event photographs" onKeyDown={e=>{if(e.key==='ArrowRight')move(1);if(e.key==='ArrowLeft')move(-1)}} onTouchStart={e=>x.current=e.touches[0].clientX} onTouchEnd={e=>{const d=x.current-e.changedTouches[0].clientX;if(Math.abs(d)>50)move(Math.sign(d))}}>
 <img src={photo(list[i])} alt={photos[list[i]]}/><div><button aria-label="Previous" onClick={()=>move(-1)}>‹</button><button onClick={()=>dialog.current.close()}>Close · {i+1}/{list.length}</button><button aria-label="Next" onClick={()=>move(1)}>›</button></div></dialog></section>
}
