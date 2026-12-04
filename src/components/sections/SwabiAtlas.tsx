import {useState} from 'react';
import {AnimatePresence,motion} from 'motion/react';
import {friendshipPlaces} from '../../data/places';

export default function SwabiAtlas(){
  const [active,setActive]=useState(0);
  const place=friendshipPlaces[active];
  return <div className="atlas atlas-reworked">
    <div className="atlas-topline"><span>FIELD NOTES / 01—03</span><span>SWABI ↔ PESHAWAR</span></div>
    <div className="atlas-layout">
      <div className="atlas-map">
        <svg viewBox="0 0 600 420" aria-label="Illustrated connection between Swabi and Peshawar">
          <path d="M130 120 C240 40 330 330 450 275" className="atlas-route"/>
          <path d="M30 320 Q180 245 260 315 T570 290" className="atlas-river"/>
          <path d="M60 75 Q180 20 280 85 T550 65" className="atlas-road"/>
        </svg>
        {friendshipPlaces.map((p,i)=><button key={p.name} className={active===i?'active':''} style={{left:p.x+'%',top:p.y+'%'}} onClick={()=>setActive(i)} aria-label={'Explore '+p.name}><span>0{i+1}</span><b>{p.name}</b></button>)}
        <small className="atlas-stamp">A LITTLE ATLAS<br/>OF US</small>
        <span className="atlas-coordinate">34°07′N / 72°28′E</span>
      </div>
      <div className="atlas-detail">
        <AnimatePresence mode="wait">
          <motion.article key={active} className="atlas-detail-inner" initial={{opacity:0,y:18}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-12}} transition={{duration:.35}}>
            {place.image ? <figure className="atlas-photo"><img src={place.image} alt={place.alt} loading="lazy"/><figcaption><span>{place.caption}</span><a href={place.creditUrl} target="_blank" rel="noreferrer">{place.credit} ↗</a></figcaption></figure> : <div className="atlas-voice-art" aria-label="Illustration of a voice note connecting two cities"><span className="voice-dot">●</span><div className="voice-wave">{Array.from({length:25},(_,i)=><i key={i} style={{height:(10+((i*17)%34))+'px'}}/>)}</div><span className="voice-time">00:47 · STILL TALKING</span><b>somewhere<br/>in between.</b></div>}
            <small>{place.label}</small>
            <h3>{place.name}<i>.</i></h3>
            <p>{place.copy}</p>
          </motion.article>
        </AnimatePresence>
      </div>
    </div>
    <div className="atlas-tabs" role="tablist" aria-label="Explore places">
      {friendshipPlaces.map((p,i)=><button role="tab" aria-selected={active===i} className={active===i?'active':''} onClick={()=>setActive(i)} key={p.name}><span>0{i+1}</span>{p.name}<b>↗</b></button>)}
    </div>
    <p className="atlas-note">A personal atlas, not a navigation map. The third stop is a feeling, not a real location.</p>
  </div>;
}