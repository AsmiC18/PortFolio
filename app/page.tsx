'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Github, Linkedin, Mail, ExternalLink, Code2, Database, BrainCircuit, Terminal, Moon, Sun, Play, Pause, Menu, X, Sparkles, MoveUpRight } from 'lucide-react';

const nav = ['Home', 'About', 'Skills', 'Projects', 'Experience', 'Contact'];
const projects = [
  { id:'budgetbee', no:'01', type:'FULL-STACK / AI', title:'BudgetBee', subtitle:'Personal finance, made more intentional.', description:'A personal finance application for tracking transactions, budgets and goals, with an interactive dashboard and Gemini-powered monthly spending insights.', stack:['React','JavaScript','Node.js','Express','MongoDB','Gemini API'], detail:'Built reusable React components and an interactive dashboard to organise transaction, budget and financial summaries. Integrated REST APIs around four core entities: transactions, budgets, categories and goals.', tone:'lavender', mark:'BB', link:'https://github.com/AsmiC18' },
  { id:'honeypot', no:'02', type:'CLOUD / CYBERSECURITY', title:'Cloud-native honeypot', subtitle:'Turning attack signals into useful telemetry.', description:'An event-driven honeypot service that captures SSH/Telnet activity and turns raw logs into near-real-time security events.', stack:['AWS','Python','Cowrie','Lambda','DynamoDB','FastAPI'], detail:'Deployed Cowrie on AWS EC2, stored raw logs in S3, then built a two-Lambda event pipeline to parse events, persist them in DynamoDB and forward records to CloudWatch. Added DynamoDB Streams, IAM and FastAPI endpoints for monitoring.', tone:'rose', mark:'//', link:'https://github.com/AsmiC18' },
  { id:'alzheimer', no:'03', type:'MACHINE LEARNING', title:'Alzheimer’s prediction model', subtitle:'A data-led approach to early detection.', description:'A deep-learning project using medical images and patient records to explore early Alzheimer’s disease detection.', stack:['Deep Learning','Python','Feature Engineering','Evaluation'], detail:'Processed and engineered features from 5,000+ medical images and patient records. Evaluated across multiple public datasets, reaching 95% success and outperforming baseline approaches by 15%.', tone:'blue', mark:'AI', link:'https://github.com/AsmiC18' },
];
const skillGroups = [
  { label:'Languages', items:['Java','C','C++','JavaScript','TypeScript','Python','SQL'], icon:'{ }' },
  { label:'Frontend', items:['React.js','Next.js','HTML','CSS'], icon:'◫' },
  { label:'Backend & data', items:['Node.js','Express.js','REST APIs','MongoDB','Oracle SQL','DBMS'], icon:'⌘' },
  { label:'AI & engineering', items:['Gemini API','LLM integration','Prompt engineering','DSA','OOP','Debugging'], icon:'✳' },
  { label:'Tools', items:['Git','GitHub','VS Code','Postman'], icon:'↗' },
];

function usePointerVars(enabled:boolean) {
  useEffect(() => {
    const root = document.documentElement;
    let raf = 0;
    const move = (e:PointerEvent) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        root.style.setProperty('--px', `${e.clientX}px`);
        root.style.setProperty('--py', `${e.clientY}px`);
      });
    };
    if (enabled) window.addEventListener('pointermove', move, { passive:true });
    return () => { cancelAnimationFrame(raf); window.removeEventListener('pointermove', move); };
  }, [enabled]);
}

function ParticleCanvas({ dark }: { dark:boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = canvasRef.current; if (!canvas) return;
    const ctx = canvas.getContext('2d'); if (!ctx) return;
    let width=0, height=0, frame=0, raf=0;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const count = Math.min(68, Math.floor(window.innerWidth/22));
    const dots = Array.from({length:count},()=>({x:Math.random()*window.innerWidth,y:Math.random()*window.innerHeight,r:Math.random()*1.7+.45,a:Math.random()*.65+.2,phase:Math.random()*6.28,v:Math.random()*.35+.08}));
    const resize=()=>{width=canvas.width=window.innerWidth*devicePixelRatio;height=canvas.height=window.innerHeight*devicePixelRatio;canvas.style.width=`${window.innerWidth}px`;canvas.style.height=`${window.innerHeight}px`;ctx.setTransform(devicePixelRatio,0,0,devicePixelRatio,0,0)};
    const draw=()=>{ctx.clearRect(0,0,width,height);frame+=.012;
      dots.forEach((d,i)=>{d.phase+=.018;d.y-=d.v*.18;if(d.y<-10)d.y=window.innerHeight+10;const x=d.x,y=d.y;const alpha=d.a*(.55+.45*Math.sin(d.phase+d.x));ctx.beginPath();ctx.arc(x,y,d.r,0,Math.PI*2);ctx.fillStyle=dark?`rgba(222,190,231,${alpha})`:`rgba(122,38,56,${alpha*.55})`;ctx.shadowBlur=0;ctx.shadowColor=dark?'#e8c5f2':'#d9a3b2';ctx.fill();ctx.shadowBlur=0;
        if(i%13===0){ctx.strokeStyle=dark?`rgba(235,210,245,${alpha*.25})`:`rgba(122,38,56,${alpha*.14})`;ctx.lineWidth=.7;ctx.beginPath();ctx.moveTo(x-5,y);ctx.lineTo(x+5,y);ctx.moveTo(x,y-5);ctx.lineTo(x,y+5);ctx.stroke()}
      });
      if(!reduce)raf=requestAnimationFrame(draw);
    };
    resize();window.addEventListener('resize',resize);draw();
    return()=>{cancelAnimationFrame(raf);window.removeEventListener('resize',resize)};
  },[dark]);
  return <canvas ref={canvasRef} className="particle-canvas" aria-hidden="true"/>;
}


function LiveClock() {
  const [now,setNow]=useState<Date|null>(null);
  const [visitorZone,setVisitorZone]=useState('');
  useEffect(()=>{const tick=()=>setNow(new Date());tick();const id=window.setInterval(tick,1000);setVisitorZone(Intl.DateTimeFormat().resolvedOptions().timeZone||'Your local time');return()=>clearInterval(id)},[]);
  if(!now)return <span className="clock-loading">SYNCING LOCAL TIME…</span>;
  const format=(zone:string)=>new Intl.DateTimeFormat('en-IN',{hour:'2-digit',minute:'2-digit',second:'2-digit',hour12:false,timeZone:zone}).format(now);
  const ist=new Date(now.toLocaleString('en-US',{timeZone:'Asia/Kolkata'}));
  const visitor=new Date(now.toLocaleString('en-US',{timeZone:visitorZone||'Asia/Kolkata'}));
  const diff=Math.round((visitor.getTime()-ist.getTime())/3600000*10)/10;
  const diffLabel=diff===0?'Same as IST':`${diff>0?'+':''}${diff}h vs IST`;
  return <div className="live-clock"><div className="clock-label"><span className="status-dot"/> LIVE LOCAL TIME</div><div className="clock-times"><div><strong>{format('Asia/Kolkata')}</strong><span>IST · VELLORE</span></div><div><strong>{format(visitorZone||'Asia/Kolkata')}</strong><span>YOUR TIME · {visitorZone.split('/').pop()?.replaceAll('_',' ')||'LOCAL'}</span></div></div><span className="clock-difference">{diffLabel} <i>·</i> updates every second</span></div>;
}

function InteractiveTerminal() {
  const [input,setInput]=useState('');
  const [history,setHistory]=useState<string[]>(['TERMINAL','Type help to see available commands.']);
  const run=(raw:string)=>{
    const cleaned=raw.trim(); if(!cleaned)return;
    const lower=cleaned.toLowerCase();
    const [command,...rest]=lower.split(/\s+/); const query=rest.join(' ');
    const projectReplies:Record<string,string>={
      budgetbee:'BudgetBee: a personal finance manager for transactions, budgets and goals, with a dashboard and Gemini-powered monthly spending insights. Built with React, Node.js, Express and MongoDB.',
      'cloud-native honeypot':'Cloud-native Honeypot: an AWS event-driven service that captures SSH/Telnet activity, parses logs and exposes near-real-time security monitoring.',
      honeypot:'Cloud-native Honeypot: an AWS event-driven service that captures SSH/Telnet activity, parses logs and exposes near-real-time security monitoring.',
      'alzheimer’s prediction model':'Alzheimer’s Prediction Model: a deep-learning project evaluating medical images and patient records, with reported 95% success across multiple datasets.',
      'alzheimers prediction model':'Alzheimer’s Prediction Model: a deep-learning project evaluating medical images and patient records, with reported 95% success across multiple datasets.',
      alzheimer:'Alzheimer’s Prediction Model: a deep-learning project evaluating medical images and patient records, with reported 95% success across multiple datasets.'
    };
    const replies:Record<string,string>={help:'Commands: about · skills · projects · projects [project name] · experience · education · contact · clear',about:'I’m Asmi, an IT student who enjoys exploring technology, learning how systems work and building useful things with people.',skills:'Java · C/C++ · JavaScript · TypeScript · Python · SQL · React · Next.js · Node.js · AWS · AI/LLMs',projects:'Projects: BudgetBee · Cloud-native Honeypot · Alzheimer’s Prediction Model. Try: projects budgetbee',experience:'Web Developer Intern at Solkrit; Frontend Developer at VinnovateIT.',education:'B.Tech Information Technology, VIT (2024–2028). Class XII: 95.4%. Class X: 98.2%.',contact:'Email: asmichaudhary06@gmail.com'};
    let answer='';
    if(command==='clear'){setHistory(['Terminal cleared. Type help to begin.']);setInput('');return;}
    if(command==='projects' && query){const key=Object.keys(projectReplies).find(k=>k===query || k.includes(query) || query.includes(k));answer=key?projectReplies[key]:`I could not find “${rest.join(' ')}”. Try BudgetBee, Honeypot or Alzheimer’s.`;}
    else answer=replies[command]||`Command not found: ${command}. Type help.`;
    setHistory(old=>[...old,`asmi@portfolio:~$ ${cleaned}`,answer].slice(-16));setInput('');
  };
  return <div className="terminal-card"><div className="terminal-head"><span><i/> <i/> <i/></span><b>ASMI_TERMINAL.EXE</b><span>INTERACTIVE</span></div><div className="terminal-output" aria-live="polite">{history.map((line,i)=><div key={i} className={line.startsWith('asmi@')?'terminal-command':''}>{line}</div>)}</div><form className="terminal-input" onSubmit={e=>{e.preventDefault();run(input)}}><span>asmi@portfolio:~$</span><input aria-label="Terminal command" value={input} onChange={e=>setInput(e.target.value)} placeholder="type a command…" autoComplete="off"/><button type="submit" aria-label="Run command">↵</button></form><div className="terminal-hint">TRY: <button onClick={()=>run('projects')}>projects</button><button onClick={()=>run('projects BudgetBee')}>projects budgetbee</button><button onClick={()=>run('skills')}>skills</button></div></div>;
}

function CursorPaintCanvas({enabled}:{enabled:boolean}) {
  const ref=useRef<HTMLCanvasElement>(null);
  useEffect(()=>{const canvas=ref.current;if(!canvas||!enabled)return;const ctx=canvas.getContext('2d');if(!ctx)return;let w=0,h=0,raf=0;const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;type Stroke={x:number;y:number;px:number;py:number;life:number;max:number;hue:number;width:number;burst:boolean};const strokes:Stroke[]=[];let last=0,lastX=-1,lastY=-1;const resize=()=>{const dpr=Math.min(devicePixelRatio||1,2);w=innerWidth;h=innerHeight;canvas.width=w*dpr;canvas.height=h*dpr;canvas.style.width=`${w}px`;canvas.style.height=`${h}px`;ctx!.setTransform(dpr,0,0,dpr,0,0)};const move=(e:PointerEvent)=>{if(e.pointerType==='touch')return;const now=performance.now();const distance=lastX<0?0:Math.hypot(e.clientX-lastX,e.clientY-lastY);if(now-last<7&&distance<8)return;last=now;const speed=Math.min(28,Math.max(1,distance));const hue=[330,275,205,350,40][Math.floor(Math.random()*5)];strokes.push({x:e.clientX,y:e.clientY,px:lastX<0?e.clientX:lastX,py:lastY<0?e.clientY:lastY,life:1,max:1,hue,width:2+speed*.45,burst:false});lastX=e.clientX;lastY=e.clientY;if(strokes.length>260)strokes.splice(0,strokes.length-260)};const click=(e:PointerEvent)=>{if(e.pointerType==='touch')return;for(let i=0;i<16;i++){const a=Math.PI*2*i/16;strokes.push({x:e.clientX,y:e.clientY,px:e.clientX,py:e.clientY,life:1,max:1,hue:[330,275,205,350][i%4],width:1.5+Math.random()*3,burst:true});const s=strokes[strokes.length-1];s.x+=Math.cos(a)*(8+Math.random()*30);s.y+=Math.sin(a)*(8+Math.random()*30)}};const draw=()=>{ctx!.clearRect(0,0,w,h);ctx!.lineCap='round';ctx!.lineJoin='round';for(let i=strokes.length-1;i>=0;i--){const s=strokes[i];s.life-=s.burst?.025:.018;if(s.life<=0){strokes.splice(i,1);continue}const alpha=Math.max(0,s.life);ctx!.beginPath();ctx!.moveTo(s.px,s.py);ctx!.lineTo(s.x,s.y);ctx!.strokeStyle=`hsla(${s.hue},75%,${document.documentElement.dataset.theme==='dark'?76:48}%,${alpha*.28})`;ctx!.lineWidth=s.width*alpha;ctx!.shadowBlur=12*alpha;ctx!.shadowColor=`hsla(${s.hue},85%,65%,${alpha*.6})`;ctx!.stroke();ctx!.beginPath();ctx!.arc(s.x,s.y,Math.max(.5,s.width*.38*alpha),0,Math.PI*2);ctx!.fillStyle=`hsla(${s.hue},85%,${document.documentElement.dataset.theme==='dark'?82:55}%,${alpha*.55})`;ctx!.fill()}ctx!.shadowBlur=0;if(!reduced)raf=requestAnimationFrame(draw)};resize();window.addEventListener('resize',resize);window.addEventListener('pointermove',move,{passive:true});window.addEventListener('click',click);draw();return()=>{cancelAnimationFrame(raf);window.removeEventListener('resize',resize);window.removeEventListener('pointermove',move);window.removeEventListener('click',click)}},[enabled]);
  if(!enabled)return null;return <canvas ref={ref} className="cursor-paint" aria-hidden="true"/>;
}

function ScrambleTitle({ text }: { text:string }) {
  const [shown,setShown]=useState(text);
  const chars='ABCDEFGHIJKLMNOPQRSTUVWXYZ#$%&*';
  useEffect(()=>{let iteration=0;let timer:ReturnType<typeof setInterval>;const start=setTimeout(()=>{timer=setInterval(()=>{setShown(text.split('').map((c,i)=>c===' '? ' ' : i<iteration?text[i]:chars[Math.floor(Math.random()*chars.length)]).join(''));iteration+=.62;if(iteration>=text.length){clearInterval(timer);setShown(text)}},38)},300);return()=>{clearTimeout(start);if(timer)clearInterval(timer)}},[text]);
  return <span className="scramble-title">{shown}</span>;
}

function ScatterText({ children, className='' }: {children:string;className?:string}) {
  return <span className={`scatter-text ${className}`} aria-label={children}>{children.split('').map((c,i)=>{const dx=((i%2===0)?-1:1)*(8+(i%4)*3);const dy=((i%3===0)?-1:1)*(7+(i%5)*2);return <span key={i} style={{'--i':i,'--dx':`${dx}px`,'--dy':`${dy}px`,'--rot':`${(i%2===0?-1:1)*(5+i%7)}deg`} as React.CSSProperties} aria-hidden="true">{c===' '?'\u00a0':c}</span>})}</span>;
}

function Reveal({children, className='', delay=0}: {children:React.ReactNode;className?:string;delay?:number}) {
  const reduce=useReducedMotion();
  return <motion.div className={className} initial={reduce?false:{opacity:0,y:30,filter:'blur(7px)'}} whileInView={{opacity:1,y:0,filter:'blur(0px)'}} viewport={{once:false,amount:.2,margin:'-8% 0px -8% 0px'}} transition={{duration:.48,delay,ease:[.2,.8,.2,1]}}>{children}</motion.div>;
}

function Lamp({dark,onToggle}:{dark:boolean;onToggle:()=>void}) {
  return <button className={`lamp-switch ${dark?'is-off':''}`} onClick={onToggle} aria-label={dark?'Turn lights on':'Turn lights off'} title={dark?'Turn lights on':'Turn lights off'}>
    <span className="lamp-cord"/><span className="lamp-shade"/><span className="lamp-bulb"/><span className="lamp-rays"/>
    <span className="lamp-hint">{dark?'lights off · click to turn on':'lights on · click to turn off'}</span>
  </button>;
}

function SectionHeading({eyebrow,title,desc}:{eyebrow:string;title:string;desc?:string}) {
  return <div className="section-heading"><span className="eyebrow">{eyebrow}</span><h2><ScatterText>{title}</ScatterText><i className="heading-star">✳</i></h2>{desc&&<p>{desc}</p>}</div>;
}

export default function Home() {
  const [dark,setDark]=useState(false);
  const [active,setActive]=useState('Home');
  const [menuOpen,setMenuOpen]=useState(false);
  const [transitioning,setTransitioning]=useState(false);
  const [transitionText,setTransitionText]=useState('');

const [playing,setPlaying]=useState(false);
const audioRef=useRef<AudioContext|null>(null);
const oscillatorsRef=useRef<OscillatorNode[]>([]);

const playChime = () => {
  try {
    const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioCtx) return;

    const ctx = audioRef.current || (audioRef.current = new AudioCtx());

    if (ctx.state === "suspended") void ctx.resume();

    const notes = [
      261.63, 329.63, 392, 493.88,
      392, 329.63, 293.66, 349.23,
      392, 440, 493.88, 440,
      392, 349.23, 329.63, 293.66,
    ];

    const noteDuration = 0.45;
    const repetitions = 12;
    const start = ctx.currentTime + 0.04;

    for (let loop = 0; loop < repetitions; loop++) {
      notes.forEach((hz, i) => {
        const noteStart = start + (loop * notes.length + i) * noteDuration;

        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = "sine";
        osc.frequency.value = hz;

        gain.gain.setValueAtTime(0.0001, noteStart);
        gain.gain.exponentialRampToValueAtTime(0.045, noteStart + 0.035);
        gain.gain.exponentialRampToValueAtTime(0.0001, noteStart + noteDuration - 0.02);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start(noteStart);
        osc.stop(noteStart + noteDuration);

        oscillatorsRef.current.push(osc);

        osc.onended = () => {
          oscillatorsRef.current = oscillatorsRef.current.filter(node => node !== osc);
        };
      });
    }
  } catch {}
};

const stopChime = () => {
  oscillatorsRef.current.forEach(osc => {
    try { osc.stop(); } catch {}
  });
  oscillatorsRef.current = [];
};
  
 const [paintEnabled,setPaintEnabled]=useState(true);
  const [educationSide,setEducationSide]=useState<'vit'|'amity'|'mayoor'>('vit');
  const [filter,setFilter]=useState('All');
  const [expanded,setExpanded]=useState<string|null>(null);
  usePointerVars(true);
  useEffect(()=>{const saved=localStorage.getItem('asmi-theme');if(saved==='dark')setDark(true)},[]);
  useEffect(()=>{document.documentElement.dataset.theme=dark?'dark':'light';localStorage.setItem('asmi-theme',dark?'dark':'light')},[dark]);
  useEffect(()=>{const ids=nav.map(n=>document.getElementById(n.toLowerCase())).filter(Boolean) as HTMLElement[];const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting)setActive(nav.find(n=>n.toLowerCase()===entry.target.id)||'Home')}),{rootMargin:'-35% 0px -55% 0px'});ids.forEach(el=>observer.observe(el));return()=>observer.disconnect()},[]);
  const visibleProjects=useMemo(()=>filter==='All'?projects:projects.filter(p=>p.type.toLowerCase().includes(filter.toLowerCase())),[filter]);
  const scrollTo=(id:string)=>{setTransitionText(id.toUpperCase());setTransitioning(true);setMenuOpen(false);window.setTimeout(()=>{document.getElementById(id.toLowerCase())?.scrollIntoView({behavior:'smooth'});window.setTimeout(()=>setTransitioning(false),520)},110)};
  return <main className={dark?'site dark':'site'}>
    <ParticleCanvas dark={dark}/>
    <CursorPaintCanvas enabled={paintEnabled}/>
    <div className="ambient-glow" aria-hidden="true"/>
    <AnimatePresence>{transitioning&&<motion.div className="page-transition" initial={{scaleY:0,transformOrigin:'bottom'}} animate={{scaleY:1,transformOrigin:'bottom'}} exit={{scaleY:0,transformOrigin:'top'}} transition={{duration:.38,ease:[.76,0,.24,1]}}><div className="transition-wave"/><div className="transition-copy"><span>NOW ENTERING</span><strong>{transitionText}</strong></div><div className="transition-dots">{Array.from({length:24},(_,i)=><i key={i} style={{'--n':i} as React.CSSProperties}/>)}</div></motion.div>}</AnimatePresence>
    <aside className="side-rail"><div className="rail-line"/>{nav.map((n,i)=><button key={n} className={active===n?'current':''} onClick={()=>scrollTo(n)}><span className="rail-dot"/><span>{n}</span></button>)}</aside>

    <aside className="mobile-section-nav">{nav.map((n,i)=><button key={n} className={active===n?'current':''} onClick={()=>scrollTo(n)} aria-label={`Go to ${n}`}><span className="nav-mark"/></button>)}</aside>

    <section id="home" className="hero section-anchor">
      <motion.div className="hero-copy" initial="hidden" whileInView="show" viewport={{once:false,amount:.3}} variants={{hidden:{opacity:1},show:{transition:{staggerChildren:.12,delayChildren:.12}}}}><motion.div className="hero-kicker" variants={{hidden:{opacity:0,x:-70,filter:"blur(8px)"},show:{opacity:1,x:0,filter:"blur(0px)"}}}><span className="status-dot"/> OPEN TO INTERESTING COLLABORATIONS</motion.div>
        <motion.h1 className="hero-title" variants={{hidden:{opacity:0,scale:.88,y:35,filter:"blur(12px)"},show:{opacity:1,scale:1,y:0,filter:"blur(0px)"}}}><span><ScrambleTitle text="Asmi"/></span><span><ScrambleTitle text="Chaudhary"/></span><svg className="orbit orbit-one" viewBox="0 0 650 220" fill="none" aria-hidden="true"><path d="M8 150C70 15 560 -30 620 100C670 215 150 250 20 175" stroke="currentColor" strokeWidth="1.4"/><circle cx="560" cy="36" r="4" fill="currentColor"/></svg></motion.h1>
        {/* <motion.div className="hero-role" variants={{hidden:{opacity:0,y:20},show:{opacity:1,y:0}}}>TECH EXPLORER <span>/</span> BUILDER <span>/</span> CURIOUS MIND</motion.div> */}
<motion.p className="hero-description" variants={{hidden:{opacity:0,y:22},show:{opacity:1,y:0}}}>
  I build web experiences, explore new technologies, and turn ideas into working projects.
</motion.p>
        <motion.div className="hero-actions" variants={{hidden:{opacity:0,y:20},show:{opacity:1,y:0}}}><button className="pill-button magnetic" onClick={()=>scrollTo('Projects')}>Explore my work <ArrowUpRight size={17}/></button><button className="text-link" onClick={()=>scrollTo('About')}>A little about me <ArrowDown size={15}/></button></motion.div>
        {/* <motion.div className="hero-footnote" variants={{hidden:{opacity:0},show:{opacity:1}}}><span className="scroll-line"/></motion.div> */}
      </motion.div>
      <div className="hero-art" aria-hidden="true"><div className="art-wave wave-top"/><div className="art-wave wave-bottom"/><div className="vinyl"><div className="vinyl-label"><span>AC</span></div></div><div className="star star-a">✳</div><div className="star star-b">✧</div><div className="star star-c">✦</div><div className="star star-d">✳</div><div className="cursor-orbit"><span/></div><div className="orbit-line orbit-line-a"/><div className="orbit-line orbit-line-b"/><div className="cassette-wrap"><button className={`cassette ${playing?'playing':''}`} onClick={() => {
  if (playing) {
    stopChime();
    setPlaying(false);
  } else {
    setPlaying(true);
    playChime();
  }
}} aria-label={playing?'Pause portfolio theme':'Play portfolio theme'}><span className="cassette-top">NOW PLAYING <b>{playing?'Ⅱ':'▶'}</b></span><span className="cassette-window"><i/><i/><em>{playing?'ON REPEAT':'SIDE A · ASMI'}</em></span><span className="cassette-bottom"><b>PORTFOLIO MIX</b><span>ORIGINAL MIX</span></span></button><span className="cassette-note">{playing?'a little soundtrack for the scroll':'click to play / pause'}</span></div><div className="art-caption">A SMALL UNIVERSE OF IDEAS <span>✳</span></div></div>
      <Lamp dark={dark} onToggle={()=>setDark(v=>!v)}/>
      <div className="hero-bottom-rule"/>
    </section>

    <section id="about" className="about section-pad section-anchor"><Reveal><SectionHeading eyebrow="A LITTLE CONTEXT" title="About me" desc="Interested in how technology works, what it can make possible and who it can help."/></Reveal><div className="about-grid"><Reveal className="about-intro"><p className="large-copy">I’m drawn to the space between <em>“what if?”</em> and “it works.”</p><p>I’m Asmi, an Information Technology student at VIT who has always liked pulling at a question until I understand what is happening underneath. I’m interested in technology broadly, from the way people interact with a product to the systems and ideas that make it possible.</p><p>I like learning unfamiliar things, connecting ideas across areas and turning that learning into something real. Building is one part of it. I also enjoy collaborating, contributing to projects that people genuinely find useful and getting a little better with every iteration. I’m still figuring out which problems I want to spend years solving, and I think that is part of the fun.</p><div className="about-links"><a href="/asmi-chaudhary-resume.pdf" target="_blank" rel="noreferrer"><ExternalLink size={16}/> Resume <ArrowUpRight size={14}/></a></div></Reveal><Reveal className="about-card" delay={.12}><div className="about-card-top"><span>FIELD NOTES / 2026</span><span>✳</span></div><div className="about-graphic"><div className="graphic-orbit g1"/><div className="graphic-orbit g2"/><div className="graphic-core">A<span>.</span></div><span className="graphic-tag tag-one">BUILD</span><span className="graphic-tag tag-two">LEARN</span><span className="graphic-tag tag-three">REPEAT</span></div><div className="about-card-bottom"><span>Currently studying</span><strong>B.Tech · Information Technology</strong><span>Vellore Institute of Technology · 2024–2028</span></div></Reveal></div></section>

    <section id="skills" className="skills section-pad section-anchor"><Reveal><SectionHeading eyebrow="THE TOOLKIT" title="Things I work with" desc="Tools I’ve learned by experimenting, building and solving problems."/></Reveal><div className="skills-layout"><Reveal className="skills-note"><span className="note-index">HOW I BUILD</span><h3>Curiosity leads the way. Thoughtful work brings ideas to life.</h3><p>From interface details to data flows, I like understanding the whole system and making each part work well together.</p><div className="skills-stamp"><Code2 size={22}/><span>DESIGN<br/>THINK<br/>BUILD</span></div></Reveal><div className="skill-groups">{skillGroups.map((g,i)=><Reveal key={g.label} delay={i*.06} className="skill-group"><div className="skill-group-icon">{g.icon}</div><div><h3>{g.label}</h3><div className="skill-chips">{g.items.map(s=><span key={s}>{s}</span>)}</div></div><span className="skill-count">{String(g.items.length).padStart(2,'0')}</span></Reveal>)}</div><div className="terminal-section"><div><span className="eyebrow">A LITTLE SOMETHING EXTRA</span><h3>Take the<br/><em>command line.</em></h3><p>Explore this portfolio the developer way. Try a command.</p></div><InteractiveTerminal/></div></div></section>

    <section id="projects" className="projects section-pad section-anchor"><Reveal><SectionHeading eyebrow="SELECTED WORK" title="Made with intent" desc="A few projects where I explored an idea, solved a problem and learned something along the way."/></Reveal><div className="project-toolbar"><span>A FEW THINGS I’VE BUILT</span><div className="filter-row">{['All','Full-stack','Cloud','Machine'].map(f=><button key={f} className={filter===f?'selected':''} onClick={()=>setFilter(f)}>{f}</button>)}</div></div><div className="project-grid">{visibleProjects.map((p,i)=><Reveal key={p.id} delay={i*.08} className="project-card-wrap"><article className={`project-card tone-${p.tone}`}><div className="project-visual"><span className="project-no">PROJECT</span><span className="project-monogram">{p.mark}</span><span className="project-visual-label">{p.type}</span><div className="project-visual-lines"><i/><i/><i/></div><span className="project-open"><ArrowUpRight size={20}/></span></div><div className="project-info"><div className="project-meta"><span>{p.type}</span><span>2025 - 2026</span></div><h3>{p.title}</h3><p className="project-subtitle">{p.subtitle}</p><p>{p.description}</p><div className="project-stack">{p.stack.slice(0,4).map(s=><span key={s}>{s}</span>)}</div><button className="project-detail-link" onClick={()=>setExpanded(expanded===p.id?null:p.id)}>{expanded===p.id?'Close case study':'Explore case study'} <ArrowUpRight size={15}/></button>{expanded===p.id&&<motion.div className="project-expanded" initial={{opacity:0,height:0}} animate={{opacity:1,height:'auto'}}><p>{p.detail}</p><a href={p.link} target="_blank" rel="noreferrer">View GitHub <ExternalLink size={13}/></a></motion.div>}</div></article></Reveal>)}</div><div className="projects-foot"><span>MORE EXPERIMENTS, ITERATIONS & IDEAS IN PROGRESS</span><span>DETAILS INSIDE EACH CASE STUDY</span></div></section>

    <section id="experience" className="experience section-pad section-anchor"><Reveal><SectionHeading eyebrow="THE JOURNEY" title="Where I’ve been" desc="A few places where I’ve learned by building with other people."/></Reveal><div className="experience-layout"><div className="experience-list"><Reveal className="experience-item"><div className="experience-date">SEP 2026 - NOW</div><div className="experience-marker"><i/></div><div className="experience-content"><span className="experience-type">INTERNSHIP / DEVELOPMENT</span><h3>Web Developer Intern</h3><h4>Solkrit · VITTBI, VIT Vellore</h4><p>Developing React features for a hospital management system covering patient, scheduling and clinical workflows. Building reusable components and responsive interfaces in collaboration with the project team.</p><div className="experience-tags"><span>React</span><span>UI engineering</span><span>Team collaboration</span></div></div></Reveal><Reveal className="experience-item" delay={.12}><div className="experience-date">MAY 2025 - JUN 2025</div><div className="experience-marker"><i/></div><div className="experience-content"><span className="experience-type">CLUB / FRONTEND</span><h3>Frontend Developer</h3><h4>VinnovateIT Club · VIT Vellore</h4><p>Developed responsive layouts and UI components for the club website, integrated visual assets and collaborated with developers using Git and GitHub.</p><div className="experience-tags"><span>React</span><span>Responsive design</span><span>Git & GitHub</span></div></div></Reveal></div><Reveal className="education-card education-flip-wrap" delay={.18}><AnimatePresence mode="wait"><motion.div key={educationSide} className="education-sheet" role="button" tabIndex={0} onClick={()=>setEducationSide(v=>v==='vit'?'amity':v==='amity'?'mayoor':'vit')} onKeyDown={e=>{if(e.key==='Enter'||e.key===' ')setEducationSide(v=>v==='vit'?'amity':v==='amity'?'mayoor':'vit')}} initial={{opacity:0,rotateY:educationSide!=='vit'?-78:78,rotateZ:educationSide!=='vit'?5:-5,x:educationSide!=='vit'?38:-38,scale:.96}} animate={{opacity:1,rotateY:0,rotateZ:0,x:0,scale:1}} exit={{opacity:0,rotateY:educationSide!=='vit'?78:-78,rotateZ:educationSide!=='vit'?-7:7,x:educationSide!=='vit'?-45:45,scale:.94}} transition={{duration:.62,ease:[.2,.75,.25,1]}}><span className="eyebrow">EDUCATION</span>{educationSide==='vit'?<><div className="education-seal">VIT<span>V</span></div><h3>Vellore Institute of Technology, Vellore</h3><p>Bachelor of Technology<br/>Information Technology</p><div className="education-stat"><strong>9.05</strong><span>Current CGPA</span></div><div className="education-bottom"><span>Vellore, Tamil Nadu · 2024–2028</span><span>Tap to turn</span></div></>:educationSide==='amity'?<><div className="education-seal school-seal">XII</div><h3>Amity International School , Mayur Vihar</h3><div className="education-stat"><strong>95.4%</strong><span>Class XII · 2024</span></div><div className="education-bottom"><span>Physics · Chemistry · Mathematics (CBSE) </span><span>Tap to turn</span></div></>:<><div className="education-seal school-seal">X</div><h3>Mayoor School Noida</h3><div className="education-stat"><strong>98.2%</strong><span>Class X · 2022</span></div><div className="education-bottom"><span> Secondary Education (CBSE) </span><span>Tap to turn</span></div></>}</motion.div></AnimatePresence></Reveal></div></section>


    <section id="contact" className="contact section-pad section-anchor"><Reveal><SectionHeading eyebrow="OPEN CHANNEL" title="Have something in mind?" desc="A role, a collaboration, an interesting problem - I’d like to hear about it."/></Reveal><div className="contact-layout"><Reveal className="contact-copy"><p className="contact-big">Let’s make<br/><em>something useful.</em></p><p>I’m interested in opportunities where I can keep learning, work with thoughtful people and contribute to products that make something easier, clearer or more possible.</p><a className="email-link" href="mailto:asmichaudhary06@gmail.com">asmichaudhary06@gmail.com <ArrowUpRight size={18}/></a><div className="social-links"><a href="https://github.com/AsmiC18" target="_blank" rel="noreferrer"><Github size={17}/> GitHub <ArrowUpRight size={13}/></a><a href="https://linkedin.com/in/asmichaudhary06" target="_blank" rel="noreferrer"><Linkedin size={17}/> LinkedIn <ArrowUpRight size={13}/></a></div></Reveal><Reveal className="contact-card" delay={.12}><div className="contact-card-head"><span>WRITE A NOTE</span><span>✳</span></div><form onSubmit={e=>{e.preventDefault();const data=new FormData(e.currentTarget);const subject=encodeURIComponent(`Portfolio note from ${String(data.get('name')||'visitor')}`);const body=encodeURIComponent(`Name: ${data.get('name')}\nEmail: ${data.get('email')}\n\n${data.get('message')}`);window.location.href=`mailto:asmichaudhary06@gmail.com?subject=${subject}&body=${body}`}}><label>Name<input name="name" placeholder="Your name" required/></label><label>Email<input name="email" type="email" placeholder="you@example.com" required/></label><label>What’s on your mind?<textarea name="message" rows={4} placeholder="Tell me a little about it..." required/></label><button className="pill-button" type="submit">Open email draft <ArrowUpRight size={16}/></button></form><span className="form-note"></span></Reveal></div><div className="contact-clock"><LiveClock/></div></section>


    <div className="cursor-halo" aria-hidden="true"/><div className={`paint-widget ${paintEnabled?'on':'off'}`}><span className="paint-widget-dot"/><span>CANVAS</span><button onClick={()=>setPaintEnabled(v=>!v)} aria-label={paintEnabled?'Turn cursor painting off':'Turn cursor painting on'}>{paintEnabled?'ON':'OFF'}</button></div>
  </main>;
}
