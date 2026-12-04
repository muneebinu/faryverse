import {useState} from 'react';
import type {ReactNode} from 'react';
import {AnimatePresence,motion,MotionConfig} from 'motion/react';
import Arcade from './Games';
import SwabiAtlas from './components/sections/SwabiAtlas';
import {letter} from './data/birthdayLetter';
import {timeline} from './data/timeline';

const nav=[['story','Our story'],['places','The distance'],['arcade','A little game'],['letter','Your letter']] as const;
const easing=[.16,1,.3,1] as const;

function Reveal({children,delay=0}:{children:ReactNode;delay?:number}) {
  return <motion.div initial={{opacity:0,y:24}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.16}} transition={{duration:.55,delay,ease:easing}}>{children}</motion.div>;
}

export default function App(){
  const [connected,setConnected]=useState(false);
  const [voiceOpen,setVoiceOpen]=useState(false);
  const [haniaOpen,setHaniaOpen]=useState(false);
  const [letterOpen,setLetterOpen]=useState(false);
  const [wish,setWish]=useState(false);

  const answerCall=()=>{
    setConnected(true);
    window.setTimeout(()=>document.getElementById('story')?.scrollIntoView({behavior:'smooth'}),180);
  };

  return <MotionConfig reducedMotion="user">
    <div className="site-shell">
      <header className="topline">
        <a className="wordmark" href="#top">FARY<span>·</span>VERSE</a>
        <span className="line-status"><i className={connected?'is-connected':''}/>{connected?'LINE CONNECTED':'PRIVATE LINE · SWAT ↔ SWABI'}</span>
        <nav>{nav.map(([id,label])=><a href={'#'+id} key={id}>{label}</a>)}</nav>
      </header>

      <main id="top">
        <section className="opening">
          <div className="opening-copy">
            <p className="mono overline">INCOMING CALL · 22 DECEMBER 2026</p>
            <h1>Fary,<br/>pick up.<br/><span>It’s your day.</span></h1>
            <p className="opening-intro">A birthday message travelling from Swat to Swabi. It took me a few years to realise how much I had to say, so I made you a whole website instead.</p>
            <button className="answer-button" onClick={answerCall} aria-pressed={connected}>
              <span className="answer-icon">↗</span>{connected?'YOU’RE CONNECTED':'ANSWER THE CALL'}
            </button>
            <p className="handwritten opening-note">from your Muny, with an unreasonable amount of love.</p>
          </div>
          <div className="opening-portrait">
            <div className="portrait-wire" aria-hidden="true"><span/><span/><span/></div>
            <figure><img src="./images/fary-portrait-1.webp" alt="Fary, the birthday girl"/><figcaption><span>THE PERSON ON THE OTHER END</span><span>F / 001</span></figcaption></figure>
            <span className="portrait-note">yes, you. obviously.</span>
          </div>
          <div className="opening-bottom"><span>SCROLL TO HEAR THE REST</span><span>35°06′N　→　34°07′N</span></div>
        </section>

        <section className="call-intro" id="story">
          <Reveal><p className="mono overline">THE LINE HAS BEEN OPEN SINCE 2021 / 22</p>
            <h2>Some friendships<br/>start with a hello.<br/><em>Ours refused to end the call.</em></h2></Reveal>
          <div className="call-intro-bottom">
            <p>It was a random Instagram group. No dramatic beginning, no plan, no idea that a person on the other side of a screen would become part of my everyday life. But somehow we kept talking. And then kept talking some more.</p>
            <button className="listen-button" onClick={()=>setVoiceOpen(!voiceOpen)} aria-expanded={voiceOpen}><span>{voiceOpen?'−':'＋'}</span>{voiceOpen?'CLOSE THIS VOICE NOTE':'OPEN A LITTLE VOICE NOTE'}</button>
          </div>
          <AnimatePresence initial={false}>{voiceOpen&&<motion.div className="voice-transcript" initial={{opacity:0,clipPath:'inset(0 0 100% 0)'}} animate={{opacity:1,clipPath:'inset(0 0 0% 0)'}} exit={{opacity:0,clipPath:'inset(0 0 100% 0)'}} transition={{duration:.42,ease:easing}}><div className="waveform" aria-hidden="true">{Array.from({length:42},(_,i)=><i key={i} style={{height:(9+(i*17)%25)+'px'}}/>)}</div><p>Not an actual recording, just the bit I want you to remember: some of my hardest days felt lighter because I could call you. Thank you for answering, and for letting me answer too.</p><small className="mono">TRANSCRIPT · MUNY / UNSENT VOICE NOTE</small></motion.div>}</AnimatePresence>
        </section>

        <section className="memory-section">
          <div className="section-heading"><p className="mono overline">A FEW THINGS THE YEARS LEFT WITH US</p><h2>Not a scrapbook.<br/><em>Just us, in the middle of life.</em></h2></div>
          <div className="memory-thread">
            <div className="thread-wire" aria-hidden="true"/>
            {timeline.map((item,i)=><Reveal key={item.title} delay={i*.045}><article className="memory-entry"><span className="thread-dot"/><p className="mono memory-date">{item.when}</p><div><h3>{item.title}</h3><p>{item.text}</p></div></article></Reveal>)}
          </div>
          <div className="hania-interlude">
            <img src="./images/hania-files.svg" alt="The Hania Files illustration"/>
            <div><p className="mono overline">A CASE THAT WILL NEVER BE CLOSED</p><h3>And then there<br/>was the Hania incident.</h3><p>You told me your name was Hania. Later came the dramatic cousin messages, me panicking, and Moon getting contacted like an emergency service. She confirmed you were fine and literally sitting with her. I have never trusted a plot twist since.</p><button className="text-link" onClick={()=>setHaniaOpen(!haniaOpen)}>{haniaOpen?'HIDE THE EVIDENCE':'REMEMBER THE FULL CASE'} <span>↗</span></button>{haniaOpen&&<motion.p className="case-footnote" initial={{opacity:0,y:8}} animate={{opacity:1,y:0}}>Maham, aka Moon, remains the most reliable witness in this entire friendship. Case status: Fary is alive, still a Pagal Aurat, and still under investigation for emotional damages caused by that prank.</motion.p>}</div>
          </div>
          <p className="imaginary-note"><span>PS.</span> The rooftop chai we joke about is still imaginary. One day we should make that scene real.</p>
        </section>

        <section className="places-section" id="places">
          <Reveal><p className="mono overline">THREE PLACES · ONE VERY LONG CALL</p><h2>My side. Your side.<br/><em>And where life is taking you.</em></h2><p className="places-intro">I’m sending this from Swat. You’re from Swabi. And your law-school chapter is unfolding at Islamia College in Peshawar. Different dots on the map, still part of the same story.</p></Reveal>
          <SwabiAtlas/>
        </section>

        <section className="arcade-section" id="arcade">
          <Reveal><p className="mono overline">A QUICK FRIENDSHIP CHECK</p><h2>Let’s see if you<br/><em>remember us.</em></h2><p className="arcade-intro">No pressure. Although if you get these wrong, I will be bringing it up for the next five years.</p></Reveal>
          <Arcade/>
        </section>

        <section className="letter-section" id="letter">
          <div className="letter-side"><p className="mono overline">THE PART I MEAN EVERY WORD OF</p><h2>Before you<br/>hang up...</h2><p>There are things I can joke about forever, and things I should probably say properly at least once.</p><button className="unseal-button" onClick={()=>setLetterOpen(!letterOpen)} aria-expanded={letterOpen}><span>{letterOpen?'−':'＋'}</span>{letterOpen?'FOLD THE LETTER':'UNSEAL YOUR LETTER'}</button></div>
          <AnimatePresence initial={false}>{letterOpen&&<motion.article className="letter-paper" initial={{opacity:0,y:22,clipPath:'inset(0 0 100% 0)'}} animate={{opacity:1,y:0,clipPath:'inset(0 0 0% 0)'}} exit={{opacity:0,y:12,clipPath:'inset(0 0 100% 0)'}} transition={{duration:.55,ease:easing}}><p className="letter-salutation">Fary, meri Chargori,</p>{letter.paragraphs.map((p,i)=><p key={i}>{p}</p>)}<p className="letter-signoff">Your Muny. Always.</p></motion.article>}</AnimatePresence>
        </section>

        <section className="birthday-ending">
          <div className="ending-line" aria-hidden="true"/>
          <p className="mono overline">THE LINE IS YOURS, ALWAYS</p>
          <h2>Happy birthday,<br/><em>Faryal.</em></h2>
          <p>I hope the year ahead is kind to you. I hope you get everything you work for, and a few lovely surprises you never saw coming.</p>
          <div className="candle-scene"><div className="candle"><span className={wish?'flame-out':'flame'}/></div><div className="cake-line"/></div>
          <button className="wish-button" onClick={()=>setWish(true)} disabled={wish}>{wish?'WISH SENT INTO THE UNIVERSE ✨':'BLOW OUT YOUR CANDLE'}</button>
          <AnimatePresence>{wish&&<motion.div className="wish-reveal" initial={{opacity:0,y:15,scale:.94}} animate={{opacity:1,y:0,scale:1}} transition={{duration:.4,ease:easing}}>Make a wish, Pagal Aurat. Somewhere in Swat, someone is rooting for every single one of them. ♡</motion.div>}</AnimatePresence>
          <p className="ending-signature">Love you loads.<br/><span>— Muny</span></p>
        </section>
      </main>
      <footer><span>FARYVERSE · A PRIVATE LINE BETWEEN SWAT & SWABI</span><a href="#top">BACK TO THE TOP ↑</a></footer>
      <nav className="mobile-dock" aria-label="Page sections">{nav.map(([id,label])=><a href={'#'+id} key={id}>{label}</a>)}</nav>
    </div>
  </MotionConfig>;
}