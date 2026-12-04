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
      <AnimatePresence initial={false}>{open===i&&<motion.div className="timeline-expanded" initial={{gridTemplateRows:'0fr',opacity:0}} animate={{gridTemplateRows:'1fr',opacity:1}} exit={{gridTemplateRows:'0fr',opacity:0}} transition={{duration:.32,ease:[.16,1,.3,1]}}><div className="timeline-expanded-inner"><p>{item.text}</p><span className="hand">{i===2?'distance never got the last word.':'tap another chapter to keep reading.'}</span></div></motion.div>}</AnimatePresence>
    </article>)}
  </div>;
}