'use client';
/* eslint-disable @next/next/no-img-element -- static media needs a direct onError fallback */
import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Expand, Minimize, RotateCcw, ChevronDown, CircleHelp } from 'lucide-react';
import { distanceExample, hasScene, media, scenes, universes, type SceneId, type Universe } from '@/src/universes';

type Mode = 'original' | 'alternate' | 'compare';
function Broadcast({ universe, scene, label }: { universe: Universe; scene: SceneId; label?: string }) {
  const asset = media(universe, scene);
  const [failed, setFailed] = useState('');
  const [loaded, setLoaded] = useState('');
  const [portrait, setPortrait] = useState('');
  const imageRef = useRef<HTMLImageElement>(null);
  const showVideo = Boolean(asset.video && failed !== asset.video);
  const ready = loaded === (showVideo ? asset.video : asset.image);
  useEffect(() => { const frame = requestAnimationFrame(() => { const image = imageRef.current; if (image?.complete && image.naturalWidth > 0) { setPortrait(image.naturalHeight > image.naturalWidth ? asset.image : ''); setLoaded(asset.image); } }); return () => cancelAnimationFrame(frame); }, [asset.image,showVideo]);
  return <div className="broadcast">
    {showVideo ? <video key={asset.video} src={asset.video} autoPlay muted loop playsInline onLoadedData={() => setLoaded(asset.video!)} onError={() => setFailed(asset.video!)} style={{visibility:ready?'visible':'hidden'}} /> : <img key={asset.image} ref={imageRef} className={portrait===asset.image?'portrait-media':''} src={asset.image} alt={`AI-generated ${universe.name} ${scene} scene`} onLoad={event => { setPortrait(event.currentTarget.naturalHeight > event.currentTarget.naturalWidth ? asset.image : ''); setLoaded(asset.image); }} onError={() => setFailed(asset.image)} style={{visibility:ready?'visible':'hidden'}} />}
    {!ready && <div className="no-signal" role="img" aria-label={`${universe.name} ${scene} scene awaiting transmission`}><div className="orbit orbit-one"/><div className="orbit orbit-two"/><div className="signal-core">✦</div><span className="signal-code">AX—{universe.channel} / {scene.toUpperCase()}</span><strong>SIGNAL UNAVAILABLE</strong><small>AWAITING TRANSMISSION</small></div>}
    {label && <span className="image-label">{label}</span>}
  </div>;
}

function MetricDiagram({ kind }: { kind: Universe['diagram'] }) {
  if (!['euclidean','manhattan','chebyshev'].includes(kind)) return null;
  const shape = kind === 'euclidean' ? <circle cx="80" cy="80" r="52" /> : kind === 'manhattan' ? <path d="M80 28L132 80L80 132L28 80Z"/> : <rect x="28" y="28" width="104" height="104"/>;
  return <svg className="metric-svg" viewBox="0 0 160 160" role="img" aria-label={`${kind} unit circle`}><path className="grid" d="M0 40H160M0 80H160M0 120H160M40 0V160M80 0V160M120 0V160"/><path className="axis" d="M0 80H160M80 0V160"/><g className="metric-shape">{shape}</g><circle cx="80" cy="80" r="3" fill="currentColor"/><text x="137" y="76">x</text><text x="84" y="13">y</text></svg>;
}

function ScienceDiagram({ universe }: { universe: Universe }) {
  if (['euclidean','manhattan','chebyshev'].includes(universe.diagram)) return <MetricDiagram kind={universe.diagram}/>;
  if (universe.diagram === 'gravity') return <div className="science-visual gravity-visual"><div className="drop-track"><span className="fall earth-fall">●</span><span className="fall feather-fall">●</span></div><span>1g</span><span>0.2g</span></div>;
  if (universe.diagram === 'sphere') return <svg className="metric-svg" viewBox="0 0 160 160" role="img" aria-label="Spherical geodesic triangle with three 90 degree angles"><circle cx="80" cy="80" r="60" fill="none" stroke="currentColor" opacity=".35"/><ellipse cx="80" cy="80" rx="60" ry="18" fill="none" stroke="currentColor" opacity=".5"/><path d="M80 20 Q51 51 20 80 Q80 98 80 80 Z" fill="currentColor" opacity=".2" stroke="currentColor"/><text x="70" y="16">90°</text><text x="4" y="88">90°</text><text x="83" y="89">90°</text></svg>;
  return <div className={`science-visual ${universe.diagram}-visual`} aria-hidden="true"><i/><i/><i/></div>;
}

function Diagnostics({ universe }: { universe: Universe }) {
  const [height, setHeight] = useState(2);
  const g = 9.81;
  return <section className="diagnostics" aria-label="Behind the mathematics and physics"><div className="diag-head"><span>SCIENCE / SIGNAL ANALYSIS</span><span>REF. AX-{universe.channel}</span></div><div className="diag-grid"><div className="diag-copy"><span className="eyebrow">CHANGED RULE</span><h2>{universe.rule}</h2><p>{universe.explanation}</p><div className="data-lines"><div><span>ORIGINAL</span><strong>{universe.original}</strong></div>{universe.formula && <div><span>RELATION</span><strong>{universe.formula}</strong></div>}{['euclidean','manhattan','chebyshev'].includes(universe.diagram) && <div><span>EXAMPLE</span><strong>From (0,0) to (3,4): {universe.diagram === 'manhattan' ? distanceExample.manhattan : universe.diagram === 'chebyshev' ? distanceExample.chebyshev : distanceExample.euclidean} units</strong></div>}{universe.diagram === 'gravity' && <div><span>FREE FALL</span><strong>{height} m: {(Math.sqrt(2*height/g)).toFixed(2)} s on Earth · {(Math.sqrt(2*height/(g*0.2))).toFixed(2)} s here</strong></div>}{universe.diagram === 'gravity' && <div><span>WEIGHT</span><strong>1 kg mass: 9.81 N on Earth · 1.96 N here</strong></div>}{universe.diagram === 'sphere' && <div><span>EXAMPLE</span><strong>90° + 90° + 90° = 270°</strong></div>}</div>{universe.diagram === 'gravity' && <label className="height-control">DROP HEIGHT: {height} M<input type="range" min="1" max="10" value={height} onChange={e=>setHeight(Number(e.target.value))}/></label>}</div><div className="diag-side"><ScienceDiagram universe={universe}/><div className="fact-note"><span>INTERPRETATION NOTE</span><p>{universe.interpretation}</p></div></div></div></section>;
}

function RoomArt() {
  return <div className="room-art" aria-hidden="true">
    <div className="room-portal"><span/><span/><span/></div>
    <svg className="wall-print wall-print-one" viewBox="0 0 126 156"><rect x="3" y="3" width="120" height="150" rx="4" fill="#96a78f" stroke="#283534" strokeWidth="5"/><rect x="17" y="17" width="92" height="122" fill="#f8dfaa" stroke="#283534" strokeWidth="3"/><path d="M63 42c-20 18-21 46 0 68 22-22 20-50 0-68Z" fill="#a7e6c3" stroke="#33473d" strokeWidth="3"/><path d="M63 50c9 18 8 33 0 52M63 68l-15-8M63 79l14-10" fill="none" stroke="#33473d" strokeWidth="2"/><circle cx="63" cy="119" r="3" fill="#33473d"/></svg>
    <svg className="wall-print wall-print-two" viewBox="0 0 130 125"><rect x="3" y="3" width="124" height="119" rx="4" fill="#91a88f" stroke="#283534" strokeWidth="5"/><rect x="16" y="16" width="98" height="93" fill="#d8c5ec" stroke="#283534" strokeWidth="3"/><circle cx="65" cy="63" r="28" fill="#77d5a2" stroke="#315243" strokeWidth="3"/><ellipse cx="65" cy="63" rx="39" ry="13" fill="none" stroke="#315243" strokeWidth="3" transform="rotate(-25 65 63)"/><circle cx="89" cy="38" r="5" fill="#f0a86c" stroke="#315243" strokeWidth="2"/></svg>
    <div className="room-baseboard"/><div className="room-floor"/>
  </div>;
}

function ViewerArt() {
  return <svg className="viewer-art" viewBox="0 0 1000 240" preserveAspectRatio="none" aria-hidden="true">
    <path d="M0 215Q120 188 226 221Q470 202 720 219Q850 193 1000 216V240H0Z" fill="#9acdb1" stroke="#253c38" strokeWidth="5"/>
    <path d="M0 235Q90 214 155 226Q208 237 275 225Q500 239 717 224Q824 238 907 225Q963 215 1000 230" fill="none" stroke="#517f6b" strokeWidth="4"/>
    <path d="M-10 185Q7 153 42 141L65 134L88 136Q132 149 158 185L173 221H-10Z" fill="#f6f5eb" stroke="#253c38" strokeWidth="5"/>
    <path d="M49 138L67 161L84 139L93 180L67 205L41 180Z" fill="#83c7d5" stroke="#253c38" strokeWidth="4"/>
    <path d="M22 154L43 142L55 176L76 217M112 151L91 143L83 177L67 205" fill="none" stroke="#82959a" strokeWidth="4"/>
    <path d="M46 132Q29 111 35 76Q41 47 77 42Q115 42 124 79Q129 111 109 134Z" fill="#e7c3a6" stroke="#253c38" strokeWidth="5"/>
    <path d="M35 100L15 97L33 82L8 70L36 62L24 43L51 50L47 22L70 35L78 4L95 34L122 17L117 47L147 37L130 63L151 77L121 87L134 106L105 101Q75 87 53 105Z" fill="#afe7f5" stroke="#253c38" strokeWidth="5" strokeLinejoin="round"/>
    <path d="M84 136Q75 166 97 185" fill="none" stroke="#b08a75" strokeWidth="4"/>
    <path d="M828 221Q839 155 873 140Q917 119 955 141Q988 159 1012 221Z" fill="#f1d357" stroke="#253c38" strokeWidth="5"/>
    <path d="M884 138Q864 112 871 69Q878 33 922 29Q969 29 980 70Q987 109 950 140Z" fill="#f2ca9f" stroke="#253c38" strokeWidth="5"/>
    <path d="M868 90Q860 60 876 41Q889 21 924 19Q955 18 974 42Q989 61 981 90Q964 68 949 63Q923 70 900 61Q884 72 868 90Z" fill="#82513a" stroke="#253c38" strokeWidth="5"/>
    <path d="M924 141Q936 165 929 187" fill="none" stroke="#b98c72" strokeWidth="4"/>
    <path d="M0 218Q210 198 402 223Q500 212 606 223Q829 202 1000 218V240H0Z" fill="#acd8b7" stroke="#253c38" strokeWidth="5"/>
  </svg>;
}

export default function Home() {
  const [channel, setChannel] = useState(0);
  const [sceneIndex, setSceneIndex] = useState(0);
  const [mode, setMode] = useState<Mode>('alternate');
  const [split, setSplit] = useState(50);
  const [transition, setTransition] = useState(false);
  const [diagnostics, setDiagnostics] = useState(false);
  const [fullscreen, setFullscreen] = useState(false);
  const shellRef = useRef<HTMLElement>(null);
  const dragRef = useRef(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const universe = universes[channel];
  const scene = scenes[sceneIndex];
  const changeChannel = useCallback((next: number) => { const index = (next + universes.length) % universes.length; if (index === channel) return; if (timerRef.current) clearTimeout(timerRef.current); setTransition(true); timerRef.current = setTimeout(() => { if (!hasScene(universes[index], scenes[sceneIndex].id)) setSceneIndex(0); setChannel(index); setTransition(false); }, 190); }, [channel,sceneIndex]);
  const changeScene = useCallback((direction: number) => { const indices = scenes.flatMap((s,i) => hasScene(universes[channel],s.id) ? [i] : []); const position = indices.indexOf(sceneIndex); setSceneIndex(indices[(position + direction + indices.length) % indices.length]); }, [channel,sceneIndex]);
  useEffect(() => { const onKey = (e: KeyboardEvent) => { if (e.target instanceof HTMLInputElement) return; if (e.key === 'ArrowRight') { e.preventDefault(); changeChannel(channel+1); } if (e.key === 'ArrowLeft') { e.preventDefault(); changeChannel(channel-1); } if (e.key === 'ArrowDown') { e.preventDefault(); changeScene(1); } if (e.key === 'ArrowUp') { e.preventDefault(); changeScene(-1); } }; window.addEventListener('keydown', onKey); return () => window.removeEventListener('keydown', onKey); }, [channel,changeChannel,changeScene]);
  useEffect(() => { const urls = new Set([...universes.filter(u => hasScene(u,scene.id)).map(u => media(u,scene.id).image), ...scenes.filter(s => hasScene(universe,s.id)).map(s => media(universe,s.id).image)]); const timer = window.setTimeout(() => { urls.forEach(src => { const image = new window.Image(); image.src = src; }); }, 0); return () => window.clearTimeout(timer); }, [scene,universe]);
  useEffect(() => { const sync = () => setFullscreen(Boolean(document.fullscreenElement)); document.addEventListener('fullscreenchange',sync); return () => document.removeEventListener('fullscreenchange',sync); }, []);
  const toggleFullscreen = async () => { if (!document.fullscreenElement) await shellRef.current?.requestFullscreen(); else await document.exitFullscreen(); };
  const updateSplit = (clientX: number, node: HTMLElement) => { const rect = node.getBoundingClientRect(); setSplit(Math.max(3,Math.min(97,Math.round((clientX-rect.left)/rect.width*100)))); };
  return <main className="app-shell theme-cartoon" ref={shellRef} style={{'--accent':universe.accent} as React.CSSProperties}><RoomArt/>
    <header className="topbar"><div className="brand"><div className="brand-symbol"><span/><span/><span/></div><div><div className="wordmark">AXIOM<span>™</span></div><div className="brand-sub">INTERDIMENSIONAL BROADCAST SYSTEM</div></div></div><div className="top-right"><span className="status"><i/> RECEIVER ONLINE <span className="status-freq">· 48.6 THz</span></span><button className="top-button" onClick={toggleFullscreen} aria-label={fullscreen?'Exit fullscreen':'Enter fullscreen'}>{fullscreen?<Minimize size={15}/>:<Expand size={15}/>}<span>{fullscreen?'EXIT FULLSCREEN':'PRESENTATION MODE'}</span></button></div></header>
    <div className="experience"><div className="main-column"><div className="tv-unit"><div className="tv-top"><span>AXIOM / XR–07</span><div className="top-grill"/><span>INTERDIMENSIONAL RECEIVER</span></div><div className="tv-bezel"><div className="screen" aria-label={`${universe.name} ${scene.name} broadcast`}><div className="screen-content">{mode === 'original' ? <Broadcast universe={universes[0]} scene={scene.id}/> : mode === 'alternate' ? <Broadcast universe={universe} scene={scene.id}/> : <div className="compare" onPointerMove={e=>{if(dragRef.current) updateSplit(e.clientX,e.currentTarget)}} onPointerUp={e=>{dragRef.current=false;e.currentTarget.releasePointerCapture(e.pointerId)}}><Broadcast universe={universe} scene={scene.id} label="ALTERNATE"/><div className="compare-original" style={{clipPath:`inset(0 ${100-split}% 0 0)`}}><Broadcast universe={universes[0]} scene={scene.id} label="ORIGINAL"/></div><div className="split-line" style={{left:`${split}%`}}><span><ArrowLeft size={12}/><ArrowRight size={12}/></span></div><input className="compare-range" aria-label="Original and alternate comparison position" type="range" min="3" max="97" value={split} onChange={e=>setSplit(Number(e.target.value))} onPointerDown={e=>{dragRef.current=true;e.currentTarget.parentElement?.setPointerCapture(e.pointerId)}}/></div>}</div><div className="crt-scanlines"/><div className="crt-vignette"/><div className={`static-layer ${transition?'active':''}`} aria-hidden="true"/><div className="broadcast-hud"><span><b>CH {universe.channel}</b> / {universe.name.toUpperCase()}</span><span className="live-dot"><i/> AI-GENERATED · RECORDED DEMO</span></div><div className="scene-hud"><span>NOW TRANSMITTING</span><strong>{scene.name.toUpperCase()} <em>— {scene.description}</em></strong></div></div></div><div className="tv-lower"><div className="speaker-grill"/><div className="tv-mark">AXIOM <small>RECEIVER SYSTEM 07</small></div><div className="power-area"><i/> POWER</div></div></div><ViewerArt/><div className="view-strip"><div className="strip-title">VIEW SIGNAL <span>—</span></div><div className="segmented" role="group" aria-label="Viewing mode">{(['original','alternate','compare'] as Mode[]).map(m=><button key={m} className={mode===m?'selected':''} onClick={()=>setMode(m)} aria-pressed={mode===m}>{m.toUpperCase()}</button>)}</div><span className="view-hint">{mode==='compare'?'DRAG TO COMPARE REALITIES':'PRE-RECORDED SIMULATION'}</span></div></div>
    <aside className="control-console"><div className="console-heading"><div><span className="eyebrow">CONTROL UNIT / AX–01</span><h1>Reality, tuned.</h1></div><div className="console-led"><i/> ON AIR</div></div><p className="console-intro">Select a rule. Receive a different world.</p><div className="current-channel"><div><span className="eyebrow">CURRENT FREQUENCY</span><strong>CH {universe.channel} <span>/ {universe.name.toUpperCase()}</span></strong><small>{universe.rule}</small></div><div className="frequency-waves">⌁</div></div><div className="channel-nav"><button onClick={()=>changeChannel(channel-1)} aria-label="Previous universe"><ArrowLeft size={18}/></button><div><span>CHANNEL</span><strong>{universe.channel}</strong><small>OF {String(universes.length-1).padStart(2,'0')}</small></div><button onClick={()=>changeChannel(channel+1)} aria-label="Next universe"><ArrowRight size={18}/></button></div><div className="rule-group"><div className="group-title"><span>01 / MATHEMATICS</span><i/></div><button className={`rule ${channel===0?'active':''}`} onClick={()=>changeChannel(0)}><span className="rule-led"/><span><strong>Euclidean geometry</strong><small>Earth · default</small></span><em>00</em></button>{universes.filter(u=>u.category==='Mathematics').map(u=><button key={u.id} className={`rule ${universe.id===u.id?'active':''}`} onClick={()=>changeChannel(universes.indexOf(u))}><span className="rule-led"/><span><strong>{u.rule}</strong><small>{u.name}</small></span><em>{u.channel}</em></button>)}</div><div className="rule-group"><div className="group-title"><span>02 / PHYSICS</span><i/></div><button className={`rule ${channel===0?'active':''}`} onClick={()=>changeChannel(0)}><span className="rule-led"/><span><strong>Normal physics</strong><small>Earth · default</small></span><em>00</em></button>{universes.filter(u=>u.category==='Physics').map(u=><button key={u.id} className={`rule ${universe.id===u.id?'active':''}`} onClick={()=>changeChannel(universes.indexOf(u))}><span className="rule-led"/><span><strong>{u.rule}</strong><small>{u.name}</small></span><em>{u.channel}</em></button>)}</div><div className="console-actions"><button onClick={()=>{changeChannel(0);setMode('alternate')}}><RotateCcw size={14}/> RESET TO EARTH</button></div></aside></div>
    <div className="bottom-panel"><div className="scene-panel"><div className="scene-label"><span>SCENE SELECTOR</span><small>SAME MOMENT. DIFFERENT RULES.</small></div><div className="scene-list">{scenes.map((s,i)=>hasScene(universe,s.id)&&<button key={s.id} className={sceneIndex===i?'selected':''} onClick={()=>setSceneIndex(i)} aria-pressed={sceneIndex===i}><span>{s.code}</span>{s.name}</button>)}</div></div><button className="science-toggle" onClick={()=>setDiagnostics(!diagnostics)} aria-expanded={diagnostics}><CircleHelp size={16}/><span>BEHIND THE {universe.category==='Mathematics'?'MATHEMATICS':'PHYSICS'}</span><ChevronDown size={15} className={diagnostics?'open':''}/></button></div>
    {diagnostics && <Diagnostics universe={universe}/>}<footer className="footer"><span>AXIOM EXPERIMENTAL SIGNAL LAB</span><span>CHANGE THE RULES. SEE THE WORLD. UNDERSTAND WHY.</span><span>← → CHANNEL&nbsp;&nbsp; ↑ ↓ SCENE <ArrowUpRight size={12}/></span><small className="fan-credit">Unofficial fan project inspired by Rick and Morty.</small></footer>
  </main>;
}
