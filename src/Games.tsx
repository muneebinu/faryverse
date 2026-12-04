import {useState} from 'react';
import {AnimatePresence,motion} from 'motion/react';
import {knowsBetter,verdict} from './data/quiz';
const ease=[.16,1,.3,1] as const;
export default function Arcade(){
 const [index,setIndex]=useState(0),[answer,setAnswer]=useState<number|null>(null),[score,setScore]=useState(0),[finished,setFinished]=useState(false);
 const q=knowsBetter[index];
 const choose=(n:number)=>{if(answer!==null)return;setAnswer(n);if(n===q.answer)setScore(s=>s+1)};
 const next=()=>{if(index===knowsBetter.length-1)setFinished(true);else{setIndex(i=>i+1);setAnswer(null)}};
 const reset=()=>{setIndex(0);setAnswer(null);setScore(0);setFinished(false)};
 return <div className="arcade" aria-live="polite">
  <div className="arcade-top"><span className="mono">MUNY’S VERY UNOFFICIAL QUIZ</span><span className="mono">{finished?'FINISHED':String(index+1).padStart(2,'0')+' / '+String(knowsBetter.length).padStart(2,'0')}</span></div>
  <div className="arcade-progress"><i style={{transform:'scaleX('+(finished?1:(index+(answer!==null?1:0))/knowsBetter.length)+')'}}/></div>
  <AnimatePresence mode="wait">
   {finished?<motion.div key="result" className="arcade-result" initial={{opacity:0,y:16}} animate={{opacity:1,y:0}} exit={{opacity:0}} transition={{duration:.35,ease}}>
    <p className="mono">YOUR FRIENDSHIP REPORT</p><h3>{score} / {knowsBetter.length}</h3><p>{verdict(score,knowsBetter.length)}</p><button className="game-next" onClick={reset}>PLAY AGAIN ↗</button>
   </motion.div>:<motion.div key={index} className="arcade-question" initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-10}} transition={{duration:.3,ease}}>
    <p className="mono">QUESTION {String(index+1).padStart(2,'0')}</p><h3>{q.q}</h3><div className="game-options">{q.options.map((option,i)=><button key={option} className={'game-option '+(answer===i?(i===q.answer?'correct':'incorrect'):'')+(answer!==null&&i===q.answer?' reveal-correct':'')} onClick={()=>choose(i)} disabled={answer!==null}>{String.fromCharCode(65+i)} <span>{option}</span>{answer!==null&&i===q.answer&&<b>✓</b>}</button>)}</div>
    <div className="game-feedback">{answer===null?<span>Choose your answer.</span>:<><span>{answer===q.answer?'You know us. Unfortunately.':'MUNY WILL REMEMBER THIS.'}</span><button className="game-next" onClick={next}>{index===knowsBetter.length-1?'SEE YOUR RESULT':'NEXT QUESTION →'}</button></>}</div>
   </motion.div>}
  </AnimatePresence>
 </div>;
}