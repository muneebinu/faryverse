import {useState} from 'react';
import {AnimatePresence,motion} from 'motion/react';
import {timeline} from '../../data/timeline';

export default function FriendshipTimeline(){
  const [open,setOpen]=useState(0);
  return <div className="friend-timeline">
    <div className="timeline-index"><span>THE STORY SO FAR</span><span>01 — 05</span></div>
    {timeline.map((item,i)=><article className={'timeline interactive-timeline '+(open===i?'is-open':'')} key={item.title}>
      <button className="timeline-trigger" onClick={()=>setOpen(open===i?-1:i)} aria-expanded={open===i}>
        <small>{item.when}</small><span><b>{item.title}</b><i>{open===i?'−':'+'}</i></span>
      </button>
      <AnimatePresence initial={false}>{open===i&&<motion.div className="timeline-expanded" initial={{height:0,opacity:0}} animate={{height:'auto',opacity:1}} exit={{height:0,opacity:0}} transition={{duration:.3}}><p>{item.text}</p><span className="hand">{i===2?'distance never got the last word.':'tap another chapter to keep reading.'}</span></motion.div>}</AnimatePresence>
    </article>)}
  </div>;
}