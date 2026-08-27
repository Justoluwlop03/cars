import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowDownRight, ArrowUpRight, Menu, X } from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './style.css';

gsap.registerPlugin(ScrollTrigger);
const VIDEO = '/Luxury_sedan_showroom_presentation_202608270529.mp4';
const nav = ['Experience', 'Vehicles', 'Services', 'Auctions', 'About'];
const vehicles = [
  ['ROLLS-ROYCE', 'Cullinan', '2024', '4,800 mi', '$425,000'],
  ['RANGE ROVER', 'Autobiography', '2025', '1,240 mi', '$178,500'],
  ['MERCEDES-BENZ', 'G 63 AMG', '2024', '7,900 mi', '$214,000'],
  ['PORSCHE', '911 Carrera 4 GTS', '2025', '620 mi', '$196,000'],
];
const services = [
  ['01', 'VEHICLE SOURCING', 'Find the right vehicle from a global marketplace.'],
  ['02', 'AUCTION ACCESS', 'Explore opportunities through major vehicle auction platforms.'],
  ['03', 'VEHICLE LOGISTICS', 'Support for moving vehicles from acquisition to destination.'],
  ['04', 'AUTOMOTIVE CONSULTING', 'Guidance throughout the vehicle acquisition process.'],
];
const Label = ({ children }) => <p className="eyebrow">{children}</p>;
const Button = ({ children, href, dark = false }) => <a className={`button ${dark ? 'dark' : ''}`} href={href || '#vehicles'}>{children}<ArrowUpRight size={15}/></a>;

function Navigation() {
 const [open, setOpen] = useState(false); const [scrolled, setScrolled] = useState(false);
 useEffect(()=>{const f=()=>setScrolled(scrollY>32); addEventListener('scroll',f); return()=>removeEventListener('scroll',f)},[]);
 return <><header className={`nav ${scrolled?'nav--solid':''}`}><a href="#top" className="wordmark">HOYAT<span>GLOBAL SERVICE</span></a><nav>{nav.map(n=><a key={n} href={`#${n.toLowerCase()}`}>{n}</a>)}</nav><button className="menu" aria-label="Open menu" onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button></header><div className={`mobile-nav ${open?'open':''}`}>{nav.map(n=><a onClick={()=>setOpen(false)} key={n} href={`#${n.toLowerCase()}`}>{n}</a>)}</div></>;
}
function LoadingScreen(){const [done,setDone]=useState(false); const [pct,setPct]=useState(0); useEffect(()=>{let n=0; const t=setInterval(()=>{n+=Math.ceil((100-n)/9);setPct(Math.min(n,100));if(n>=100){clearInterval(t);setTimeout(()=>setDone(true),320)}},90);return()=>clearInterval(t)},[]); return !done&&<div className="loader"><div><div className="loader-logo">HOYAT <span>GLOBAL SERVICE</span></div><p>AN AUTOMOTIVE EXPERIENCE</p></div><div className="load-meter"><span style={{width:`${pct}%`}}/><b>{String(pct).padStart(2,'0')}%</b></div></div>}
function Video({className='', muted=true}) { return <video className={className} autoPlay muted={muted} loop playsInline preload="metadata" src={VIDEO}/> }
function Hero(){return <section className="hero" id="top"><Video className="hero-video"/><div className="shade"/><div className="hero-copy"><Label>HOYAT GLOBAL SERVICE</Label><h1>THE ART<br/>OF THE <i>DRIVE.</i></h1><p>Premium vehicles. Global access. A service built around the way you move.</p><div className="button-row"><Button>EXPLORE THE COLLECTION</Button><Button>AUCTIONS</Button></div></div><a href="#experience" className="scroll">SCROLL TO EXPLORE <ArrowDownRight size={16}/></a><p className="hero-index">01 <span>/</span> 07</p></section>}
function Intro(){return <section className="intro section" id="experience"><div className="intro-heading"><Label>01 / THE VEHICLE</Label><h2>BUILT TO<br/>COMMAND <i>ATTENTION.</i></h2></div><div className="visual-wrap"><Video/><div className="visual-mark">H</div></div><p className="intro-copy">Every vehicle tells a story through proportion, precision, performance, and presence.</p></section>}
function Experience(){return <section className="experience section"><Label>02 / THE EXPERIENCE</Label><h2>MORE THAN<br/>A VEHICLE.</h2><p>From sourcing to acquisition, Hoyat connects clients with opportunities across the global automotive marketplace.</p><div className="statements">{['DISCOVER','SOURCE','DRIVE'].map((x,i)=><div className="statement" key={x}><span>0{i+1}</span><b>{x}</b><ArrowDownRight/></div>)}</div></section>}
function Showcase(){return <section className="showcase"><div className="showcase-pin"><Video/><div className="showcase-overlay"/><div className="showcase-title"><Label>THE AUTOMOTIVE EXPERIENCE</Label><h2>FORM,<br/><i>IN MOTION.</i></h2></div><div className="traits">{['DESIGN','CRAFT','PERFORMANCE','PRESENCE'].map((x,i)=><span key={x}>0{i+1} {x}</span>)}</div></div></section>}
function Collection(){return <section className="collection section" id="vehicles"><div className="collection-top"><div><Label>03 / THE COLLECTION</Label><h2>CURATED FOR<br/>THE ROAD <i>AHEAD.</i></h2></div><p>A considered selection of exceptional vehicles — chosen for the road, and the story, ahead.</p></div><div className="vehicle-list">{vehicles.map((v,i)=><article className="vehicle" key={v[1]}><div className="number">0{i+1}</div><div><h3>{v[0]}<br/><i>{v[1]}</i></h3></div><div className="vehicle-meta"><span>{v[2]}</span><span>{v[3]}</span><span>{v[4]}</span></div><a href="#contact" aria-label={`View ${v[0]} ${v[1]}`}><ArrowUpRight/></a></article>)}</div></section>}
function Auctions(){return <section className="auctions section" id="auctions"><Label>04 / GLOBAL ACCESS</Label><h2>THE WORLD<br/>IS YOUR <i>INVENTORY.</i></h2><p>Access the vehicles you want through the world's leading automotive marketplaces.</p><div className="auction-title">ACCESS THE <i>AUCTION.</i></div><div className="auction-grid"><a href="https://www.iaai.com/" target="_blank" rel="noopener noreferrer" className="auction iaa"><span>01</span><div><h3>IAA</h3><h4>IAA AUTO AUCTIONS</h4><p>Explore a global marketplace of vehicles through IAA.</p></div><ArrowUpRight/></a><a href="https://www.copart.com/" target="_blank" rel="noopener noreferrer" className="auction copart"><span>02</span><div><h3>COPART</h3><h4>COPART</h4><p>Discover thousands of vehicles through one of the world's largest online vehicle auction marketplaces.</p></div><ArrowUpRight/></a></div></section>}
function Services(){return <section className="services section" id="services"><div className="services-head"><Label>05 / THE SERVICE</Label><h2>BUILT AROUND<br/><i>YOUR JOURNEY.</i></h2></div><div>{services.map(s=><article className="service" key={s[0]}><span>{s[0]}</span><h3>{s[1]}</h3><p>{s[2]}</p></article>)}</div></section>}
function About(){return <section className="about" id="about"><Video/><div className="about-content"><Label>06 / THE HOYAT STANDARD</Label><h2>PRECISION<br/>WITHOUT <i>COMPROMISE.</i></h2><p>Hoyat Global Service combines automotive expertise, global access, and a commitment to delivering an experience worthy of every vehicle.</p></div></section>}
function Final(){return <><section className="final" id="contact"><Video/><div className="shade"/><div><Label>HOYAT GLOBAL SERVICE</Label><h2>YOUR NEXT<br/><i>DRIVE</i> STARTS HERE.</h2><p>Discover the vehicle. Access the marketplace. Begin the journey.</p><div className="button-row"><Button>EXPLORE VEHICLES</Button><Button>ACCESS AUCTIONS</Button></div></div></section><footer><div className="wordmark">HOYAT<span>GLOBAL SERVICE</span></div><p>GLOBAL AUTOMOTIVE SERVICES.</p><div><a href="https://www.iaai.com/" target="_blank" rel="noopener noreferrer">IAA</a><a href="https://www.copart.com/" target="_blank" rel="noopener noreferrer">COPART</a></div><small>© 2026 HOYAT GLOBAL SERVICE &nbsp; ALL RIGHTS RESERVED.</small></footer></>}
function App(){const root=useRef();useEffect(()=>{const ctx=gsap.context(()=>{gsap.utils.toArray('.section h2, .section .eyebrow').forEach(el=>gsap.from(el,{y:55,opacity:0,duration:1.1,ease:'power3.out',scrollTrigger:{trigger:el,start:'top 86%'}}));gsap.utils.toArray('.vehicle,.service,.statement').forEach((el,i)=>gsap.from(el,{y:36,opacity:0,duration:.8,delay:i*.08,scrollTrigger:{trigger:el,start:'top 92%'}}));gsap.to('.visual-wrap video',{scale:1.13,scrollTrigger:{trigger:'.intro',start:'top bottom',end:'bottom top',scrub:true}});ScrollTrigger.create({trigger:'.showcase',start:'top top',end:'+=115%',pin:'.showcase-pin',pinSpacing:true});},root);return()=>ctx.revert()},[]);return <main ref={root}><LoadingScreen/><Navigation/><Hero/><Intro/><Experience/><Showcase/><Collection/><Auctions/><Services/><About/><Final/></main>};
createRoot(document.getElementById('root')).render(<App/>);
