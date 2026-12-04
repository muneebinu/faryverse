import {useState} from 'react';
import {AnimatePresence,motion} from 'motion/react';
import {friendshipPlaces} from '../../data/places';

export default function SwabiAtlas(){
  const [active,setActive]=useState(0);
  const [failedImage,setFailedImage]=useState<string|null>(null);
  const place=friendshipPlaces[active];
  return <div className="atlas atlas-reworked">
    <div className="atlas-topline"><span>OUR THREE-STOP STORY / KPK</span><span>SWAT → SWABI → PESHAWAR</span></div>
    <div className="atlas-layout">
      <div className="atlas-map">
        <svg viewBox="0 0 600 420" role="img" aria-label="Illustrated route connecting Swat, Swabi and Islamia College Peshawar">
          <path d="M135 80 C175 130 205 170 255 205 S390 270 465 315" className="atlas-route"/>
          <path d="M30 320 Q180 245 260 315 T570 290" className="atlas-river"/>
          <path d="M60 75 Q180 20 280 85 T550 65" className="atlas-road"/>
          <circle cx="135" cy="80" r="19" className="atlas-route-halo"/><circle cx="255" cy="205" r="19" className="atlas-route-halo"/><circle cx="465" cy="315" r="19" className="atlas-route-halo"/>
        </svg>
        {friendshipPlaces.map((p,i)=><button key={p.id} aria-pressed={active===i} className={active===i?'active':''} style={{left:p.x+'%',top:p.y+'%'}} onClick={()=>setActive(i)} aria-label={'Explore '+p.name}><span>0{i+1}</span><b>{p.name}</b></button>)}
        <small className="atlas-stamp">A LITTLE ATLAS<br/>OF US</small>
        <span className="atlas-coordinate">Khyber Pakhtunkhwa · Pakistan</span>
        <span className="atlas-north">N ↑</span>
      </div>
      <div className="atlas-detail">
        <AnimatePresence mode="wait">
          <motion.article key={active} className="atlas-detail-inner" initial={{opacity:0,y:18}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-12}} transition={{type:"spring",stiffness:360,damping:30}}>
            <figure className="atlas-photo">{failedImage===place.image?<div className="atlas-photo-fallback" role="img" aria-label={place.alt}><strong>{place.name}</strong><span>PHOTO UNAVAILABLE · PLACE DETAILS BELOW</span></div>:<img src={place.image} alt={place.alt} loading="lazy" onError={()=>setFailedImage(place.image)}/>}<figcaption><span>{place.caption}</span><a href={place.creditUrl} target="_blank" rel="noreferrer">{place.credit} ↗</a></figcaption></figure>
            <small>{place.label}</small>
            <h3>{place.name}<i>.</i></h3>
            <p>{place.copy}</p>
            {place.id==='peshawar'&&<a className="atlas-campus-link" href="https://www.icp.edu.pk/" target="_blank" rel="noreferrer">VISIT ISLAMIA COLLEGE ↗</a>}
            <span className="atlas-place-coordinate">{place.coordinate}</span>
          </motion.article>
        </AnimatePresence>
      </div>
    </div>
    <div className="atlas-tabs" role="group" aria-label="Explore our places">
      {friendshipPlaces.map((p,i)=><button aria-pressed={active===i} className={active===i?'active':''} onClick={()=>setActive(i)} key={p.id}><span>0{i+1}</span><b>{p.name}</b><small>{p.short}</small><i>↗</i></button>)}
    </div>
    <p className="atlas-note">Three real places. One very unserious friendship. Tap a stop to explore it.</p>
  </div>;
}