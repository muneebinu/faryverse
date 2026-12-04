import {useState} from 'react';
import type {ReactNode} from 'react';
import {AnimatePresence,motion,MotionConfig} from 'motion/react';
import Arcade from './Games';
import SwabiAtlas from './components/sections/SwabiAtlas';
import {letter} from './data/birthdayLetter';
import {timeline} from './data/timeline';

const nav=[['story','Our story'],['places','The map'],['arcade','The quiz'],['letter','The letter']] as const;
const ease=[.16,1,.3,1] as const;
function Reveal({children,delay=0}:{children:ReactNode;delay?:number}){
 return <motion.div initial={{opacity:0,y:22}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.14}} transition={{duration:.55,delay,ease}}>{children}</motion.div>;
}
const roles=[['Best friends','The default setting.'],['The couple act','Unnecessarily convincing, apparently.'],['Siblings','Annoying each other is a full-time job.'],['Mother & son','One gives advice. One ignores it.'],['Father & daughter','Same chaos, different department.']];

export default function App(){
 const [connected,setConnected]=useState(false);
 const [voiceOpen,setVoiceOpen]=useState(false);
 const [haniaOpen,setHaniaOpen]=useState(false);
 const [role,setRole]=useState(0);
 const [letterOpen,setLetterOpen]=useState(false);
 const [wish,setWish]=useState(false);
 const [rooftopOpen,setRooftopOpen]=useState(false);
 const answerCall=()=>{setConnected(true);document.getElementById('story')?.scrollIntoView({behavior:'smooth'});};
 return <MotionConfig reducedMotion="user">
 <div className="site-shell">
  <header className="topline"><a className="wordmark" href="#top">faryverse<span>✳</span></a><span className="line-status"><i className={connected?'is-connected':''}/>{connected?'we are connected':'a little birthday world'}</span><nav>{nav.map(([id,label])=><a href={'#'+id} key={id}>{label}</a>)}</nav></header>
  <main id="top">
   <section className="opening">
    <div className="opening-copy">
     <p className="mono overline">22 / 12 / 2026　—　MADE IN SWAT</p>
     <h1>Fary,<br/>this little<br/><em>world is yours.</em></h1>
     <p className="opening-intro">A birthday thing from your Muny. Built out of our long calls, questionable jokes, and all the miles between Swat and Swabi.</p>
     <button className="answer-button" onClick={answerCall} aria-pressed={connected}><span className="answer-icon">{connected?'✓':'↘'}</span>{connected?'YOU’RE IN':'COME ON IN'}</button>
     <p className="handwritten opening-note">For my Chargori. Obviously.</p>
    </div>
    <div className="opening-portrait">
     <div className="portrait-wire" aria-hidden="true"><span/><span/><span/></div>
     <figure><img src="./images/fary-portrait-1.webp" alt="Fary, the person this birthday world was made for"/><figcaption><span>THE MAIN CHARACTER</span><span>22.12.26</span></figcaption></figure>
     <span className="portrait-note">pagal aurat ♡</span>
    </div>
    <div className="opening-bottom"><span>SCROLL A LITTLE. THERE’S MORE.</span><span>SWAT　↔　SWABI　↔　PESHAWAR</span></div>
   </section>

   <section className="call-intro" id="story">
    <Reveal><p className="mono overline">SOMEWHERE AROUND 2021 / 22</p><h2>It started in a random group chat.<br/><em>Look at us now.</em></h2></Reveal>
    <div className="call-intro-bottom"><p>No cinematic first meeting. No grand plan. Just two people who happened to end up in the same Instagram group and somehow kept choosing the same conversation. Years later, you're still one of my favourite notifications.</p><button className="listen-button" onClick={()=>setVoiceOpen(v=>!v)} aria-expanded={voiceOpen}><span>{voiceOpen?'−':'＋'}</span>{voiceOpen?'CLOSE NOTE':'THERE’S SOMETHING I WANT YOU TO HEAR'}</button></div>
    <AnimatePresence initial={false}>{voiceOpen&&<motion.div className="voice-transcript" initial={{opacity:0,clipPath:'inset(0 0 100% 0)'}} animate={{opacity:1,clipPath:'inset(0 0 0% 0)'}} exit={{opacity:0,clipPath:'inset(0 0 100% 0)'}} transition={{duration:.4,ease}}><div className="waveform" aria-hidden="true">{Array.from({length:42},(_,i)=><i key={i} style={{height:(8+(i*17)%27)+'px'}}/>)}</div><p>Some of my hardest days felt lighter because I could call you. Thank you for staying on the line, for trusting me with your hard days too, and for making distance feel a little less loud.</p><small className="mono">A NOTE FROM MUNY · TEXT, NOT AN AUDIO RECORDING</small></motion.div>}</AnimatePresence>
   </section>

   <section className="memory-section">
    <div className="section-heading"><p className="mono overline">THE YEARS, AS I REMEMBER THEM</p><h2>Little things.<br/><em>Big place in my life.</em></h2></div>
    <div className="memory-thread"><div className="thread-wire" aria-hidden="true"/>{timeline.map((item,i)=><Reveal key={item.title} delay={i*.035}><article className="memory-entry"><span className="thread-dot"/><p className="mono memory-date">{item.when}</p><div><h3>{item.title}</h3><p>{item.text}</p></div></article></Reveal>)}</div>
    <div className="hania-interlude"><img src="./images/hania-files.svg" alt="Illustration for the legendary Hania Files"/><div><p className="mono overline">STILL THE WILDEST PLOT TWIST</p><h3>The Hania Files.</h3><p>You introduced yourself as Hania. Then came the fake-death messages from your account, supposedly from your cousin. I panicked, contacted Moon, and she confirmed you were very much alive and sitting right there with her. An absolutely normal thing to do to a friend.</p><button className="text-link" onClick={()=>setHaniaOpen(v=>!v)} aria-expanded={haniaOpen}>{haniaOpen?'CLOSE THE CASE':'OPEN THE CASE NOTES'} <span>↗</span></button>{haniaOpen&&<motion.p className="case-footnote" initial={{opacity:0,y:8}} animate={{opacity:1,y:0}}>Witness: Maham, aka Moon. Evidence: Fary was alive. Verdict: guilty of being a Pagal Aurat. Sentence: I get to bring this up forever.</motion.p>}</div></div>
    <div className="roles-section"><div><p className="mono overline">OUR RELATIONSHIP STATUS</p><h3>Pick a role.<br/>We’ve probably been it.</h3></div><div className="role-picker"><div className="role-tabs" role="tablist" aria-label="Our friendship roles">{roles.map(([name],i)=><button key={name} role="tab" aria-selected={role===i} className={role===i?'active':''} onClick={()=>setRole(i)}>{name}</button>)}</div><AnimatePresence mode="wait"><motion.p key={role} className="role-caption" initial={{opacity:0,y:10}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-8}} transition={{duration:.2}}>{roles[role][1]}</motion.p></AnimatePresence></div></div>
    <div className="rooftop-scene"><img src="./images/rooftop-memory.svg" alt="An illustrated rooftop chai scene, imagined for a day when we can meet"/><div><p className="mono overline">A SCENE WE HAVEN’T LIVED YET</p><h3>One day, actual chai.</h3><p>The rooftop is imaginary. The plan is not. One day: no screens, no pretending to be neighbours, just chai and the same nonsense in person.</p><button className="text-link" onClick={()=>setRooftopOpen(v=>!v)} aria-expanded={rooftopOpen}>{rooftopOpen?'HIDE THE PLAN':'SAVE THIS LITTLE PLAN'} <span>↗</span></button>{rooftopOpen&&<p className="case-footnote">Reserved: two cups of chai, one rooftop, unlimited bakwaas. Date: whenever geography finally cooperates.</p>}</div></div>
   </section>

   <section className="places-section" id="places"><Reveal><p className="mono overline">THREE PLACES THAT MAKE THIS US</p><h2>Different cities.<br/><em>Same side, always.</em></h2><p className="places-intro">Swat is where I’m sending this from. Swabi is home for you. Peshawar is where your law-school chapter is growing at Islamia College. Tap each place and take a little look around.</p></Reveal><SwabiAtlas/></section>

   <section className="arcade-section" id="arcade"><Reveal><p className="mono overline">A VERY SERIOUS FRIENDSHIP TEST</p><h2>How well do you<br/><em>know our lore?</em></h2><p className="arcade-intro">Four questions. No cheating. I reserve the right to make fun of your score.</p></Reveal><Arcade/></section>

   <section className="letter-section" id="letter"><div className="letter-side"><p className="mono overline">NO JOKES FOR THIS PART</p><h2>A proper<br/>little letter.</h2><p>I can tease you for hours. Saying the important things properly takes a little more courage.</p><button className="unseal-button" onClick={()=>setLetterOpen(v=>!v)} aria-expanded={letterOpen}><span>{letterOpen?'−':'＋'}</span>{letterOpen?'FOLD THE LETTER':'OPEN YOUR LETTER'}</button></div><AnimatePresence initial={false}>{letterOpen&&<motion.article className="letter-paper" initial={{opacity:0,y:20,clipPath:'inset(0 0 100% 0)'}} animate={{opacity:1,y:0,clipPath:'inset(0 0 0% 0)'}} exit={{opacity:0,y:10,clipPath:'inset(0 0 100% 0)'}} transition={{duration:.48,ease}}><p className="letter-salutation">Fary, meri Chargori,</p>{letter.paragraphs.map((p,i)=><p key={i}>{p}</p>)}<p className="letter-signoff">Your Muny. Always.</p></motion.article>}</AnimatePresence></section>

   <section className="birthday-ending"><div className="ending-line" aria-hidden="true"/><p className="mono overline">22 DECEMBER · YOUR DAY</p><h2>Happy birthday,<br/><em>Faryal.</em></h2><p>I hope this year is kind to you. I hope your hard work opens beautiful doors, your law journey takes you somewhere you’re proud of, and life gives you plenty of reasons to laugh.</p><div className="candle-scene"><div className="candle"><span className={wish?'flame-out':'flame'}/></div><div className="cake-line"/></div><button className="wish-button" onClick={()=>setWish(true)} disabled={wish}>{wish?'YOUR WISH IS OUT THERE ♡':'MAKE A WISH & BLOW'}</button><AnimatePresence>{wish&&<motion.div className="wish-reveal" initial={{opacity:0,y:15,scale:.96}} animate={{opacity:1,y:0,scale:1}} transition={{duration:.4,ease}}>Somewhere in Swat, your Muny is rooting for every single thing you wish for. Happy birthday, Pagal Aurat. ♡</motion.div>}</AnimatePresence><p className="ending-signature">Love you loads.<br/><span>— Muny</span></p></section>
  </main>
  <footer><span>FARYVERSE · MADE WITH LOVE, FROM SWAT</span><a href="#top">BACK TO THE TOP ↑</a></footer>
  <nav className="mobile-dock" aria-label="Page sections">{nav.map(([id,label])=><a href={'#'+id} key={id}>{label}</a>)}</nav>
 </div></MotionConfig>;
}
