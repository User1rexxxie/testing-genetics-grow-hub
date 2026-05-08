
import React, { useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import { motion } from "framer-motion";
import "./style.css";

function Button({ children, className = "", variant = "solid", ...props }) {
  return <button className={`btn ${variant === "outline" ? "btn-outline" : "btn-solid"} ${className}`} {...props}>{children}</button>;
}
function Card({ children, className = "" }) { return <div className={`card ${className}`}>{children}</div>; }
function Icon({ children, size = 20 }) { return <span style={{fontSize:size,lineHeight:1}}>{children}</span>; }

const strains = [
  { name:"London Mint Cake", breeder:"T.H. Seeds", type:"Hybrid", flower:"8–9 weeks", difficulty:"Medium", stretch:"Medium", terps:"Mint, gas, cream, sweet dough", note:"Loud minty dessert terps with strong bag appeal and vigorous hybrid growth. Strong tester strain for resin production and flavour tracking." },
  { name:"Pineapple Express", breeder:"G13 Labs", type:"Sativa-Leaning Hybrid", flower:"8–9 weeks", difficulty:"Easy", stretch:"Medium-High", terps:"Pineapple, tropical fruit, cedar, citrus", note:"Fast-growing tropical hybrid with energetic structure and fruity aromas. Good beginner-friendly tester for canopy management and terp retention." },
  { name:"Runtz 13", breeder:"G13 Labs", type:"Balanced Hybrid", flower:"8–10 weeks", difficulty:"Medium", stretch:"Medium", terps:"Candy, cream, gas, fruit", note:"Modern candy-style hybrid with dense flowers and heavy aroma expression. Valuable for testing resin, colour fade, and flavour consistency." },
  { name:"White Widow", breeder:"G13 Labs", type:"Hybrid", flower:"8–9 weeks", difficulty:"Easy", stretch:"Medium", terps:"Earth, pine, spice, citrus", note:"Classic resin-heavy strain known for reliability and vigorous branching. Excellent benchmark cultivar for comparing newer genetics." },
  { name:"Mango Smile Auto", breeder:"Mephisto Genetics", type:"Autoflower Sativa-Leaning", flower:"10–12 weeks from seed", difficulty:"Medium", stretch:"High", terps:"Mango, tropical fruit, haze, citrus", note:"Large autoflower with tropical terpene expression and strong vertical growth. Great for testing autoflower training response and yield potential." },
];

const resources = [
  { title:"Germination Basics", category:"Beginner", read:"4 min", summary:"Simple starter guide for getting seeds established with less guesswork." },
  { title:"Seedling Stage Checklist", category:"Early Grow", read:"5 min", summary:"Light, humidity, watering, and early warning signs for weak seedlings." },
  { title:"Veg Stage Training Notes", category:"Training", read:"6 min", summary:"Basic topping, LST, and canopy control notes for tester grows." },
  { title:"Flower Stage Environment", category:"Flower", read:"7 min", summary:"Humidity, airflow, stretch tracking, and flower development checkpoints." },
  { title:"Common Leaf Problems", category:"Troubleshooting", read:"8 min", summary:"Quick guide for burn, deficiency, overwatering, and light stress." },
  { title:"Harvest Timing Basics", category:"Harvest", read:"5 min", summary:"How to think about maturity, trichomes, fade, and drying prep." },
];

const guideContent = {
  "Germination Basics": {
    intro:"Keep the seed warm, slightly moist, oxygenated, and stable until the taproot emerges.",
    env:["22–26°C / 71–79°F","65–75% RH","Low or indirect light","Avoid cold surfaces and soaking-wet media"],
    methods:[
      ["Paper Towel Method","Place seeds between plain damp paper towels. Towels should be moist, not dripping. Keep in a container, zip-lock bag, or between plates somewhere warm and dark. Check every 12–24 hours."],
      ["Cup Of Water Method","Place seeds in room-temperature water for 12–24 hours to hydrate the shell. Do not leave submerged for days. Move to paper towel or medium once cracked/sunk."],
      ["Eazy Plugs / Jiffy Pellets","Pre-moisten so damp, not soaked. Insert seed shallowly and keep warm with humidity support. This reduces transplant stress."]
    ],
    steps:["Stabilise temperature before starting.","Choose a germination method.","Avoid over-saturation.","Plant taproot-down around 1–2cm deep.","Keep early seedlings gently lit and lightly moist."],
    mistakes:["Overwatering","Cold temperatures","Planting too deep","Using hot water","Touching taproots","Opening domes constantly"]
  },
  "Seedling Stage Checklist": {
    intro:"Seedlings need stability, patience, and gentle care. The aim is strong roots and early leaf growth without stress.",
    env:["22–26°C / 71–79°F","60–75% RH","Gentle low-intensity light","Avoid strong feed early"],
    methods:[
      ["Root Zone Care","Keep the medium lightly moist near the seedling rather than soaking the whole pot."],
      ["Humidity Dome Use","A dome can help, but vent gradually to avoid stale, wet air."],
      ["Light Distance Check","Stretching means light may be weak/far. Curling or bleaching can mean too much light."]
    ],
    steps:["Start with gentle light.","Water small amounts around the seedling.","Use mild airflow.","Delay heavy nutrients.","Watch first true leaves for stress signs."],
    mistakes:["Strong light too early","Constantly wet medium","Feeding too strong","Cold root zone","No airflow"]
  },
  "Veg Stage Training Notes": {
    intro:"Veg is where growers shape the plant before flower. The goal is structure, airflow, and an even canopy.",
    env:["22–28°C / 71–82°F","55–70% RH","Moderate to strong veg light","Only train healthy active plants"],
    methods:[
      ["Low Stress Training","Bend and tie branches to open the canopy without cutting."],
      ["Topping","Remove the main growth tip to encourage multiple tops. Only do this to healthy, established plants."],
      ["Selective Defoliation","Remove leaves only when they block light or airflow. Avoid stripping too much."]
    ],
    steps:["Let plant establish first.","Choose a training goal.","Train gradually.","Allow recovery time.","Record strain response."],
    mistakes:["Training weak plants","Snapping branches","Over-defoliating","No recovery time","No notes"]
  },
  "Flower Stage Environment": {
    intro:"Flowering is when humidity, airflow, light, and consistency matter most.",
    env:["20–27°C / 68–80°F","40–55% RH depending on flower density","Strong controlled light","Watch dense flowers closely"],
    methods:[
      ["Stretch Tracking","Measure height before flip and through early flower."],
      ["Humidity Reduction","Lower humidity as flowers thicken to reduce mould risk."],
      ["Canopy Airflow","Move air through and under the canopy without blasting flowers directly."]
    ],
    steps:["Expect stretch.","Control humidity.","Manage light distance.","Watch feed strength.","Log flower development weekly."],
    mistakes:["Humidity too high","Poor airflow","Light too close","Overfeeding bloom nutrients","Ignoring stretch"]
  },
  "Common Leaf Problems": {
    intro:"Leaf symptoms are clues, not instant diagnoses. Check environment and recent changes before reacting.",
    env:["Check canopy temperature","Compare RH to growth stage","Inspect light distance","Do not always fix with more nutrients"],
    methods:[
      ["Diagnosis Order","Check watering, then environment, then pH/feed, then pests."],
      ["Old vs New Growth","Where the symptom starts matters."],
      ["Change One Thing","Avoid changing five variables at once."]
    ],
    steps:["Yellow lower leaves can be fade, nitrogen, or root issues.","Burnt tips often point to nutrient strength.","Drooping is commonly watering/root-zone related.","Tacoing can mean heat/light stress.","Spots require checking pests, pH, and splash damage."],
    mistakes:["Diagnosing from one leaf","Adding nutrients immediately","Ignoring pH","Ignoring pests","Changing too much"]
  },
  "Harvest Timing Basics": {
    intro:"Harvest timing affects aroma, weight, texture, and final effect. Do not rely only on calendar dates.",
    env:["Prepare drying space before chop","Dry around 55–60% RH where possible","Dry in darkness","Avoid direct fan on flowers"],
    methods:[
      ["Breeder Window","Use it as a checking point, not an automatic chop date."],
      ["Trichome Inspection","Inspect flower trichomes with a loupe/microscope."],
      ["Drying Prep","Prepare clean dark space, airflow, and monitoring tools before harvest."]
    ],
    steps:["Check breeder window.","Watch pistils but don't rely only on them.","Inspect trichomes.","Monitor fade.","Prepare drying space first."],
    mistakes:["Harvesting by calendar only","No loupe","Drying too hot","Overhandling flowers","No harvest notes"]
  }
};

function loadJSON(key, fallback) {
  try { const saved = localStorage.getItem(key); return saved ? JSON.parse(saved) : fallback; } catch { return fallback; }
}
function saveJSON(key, value) { localStorage.setItem(key, JSON.stringify(value)); }
function daysAgo(ts) { if (!ts) return 999; return (Date.now() - new Date(ts).getTime()) / 86400000; }

function SectionTitle({eyebrow,title,children}) {
  return <div className="section-title"><p>{eyebrow}</p><h2>{title}</h2>{children && <span>{children}</span>}</div>
}
function StatCard({icon,label,value}) {
  return <Card><div className="stat"><span>{icon}</span><div><small>{label}</small><b>{value}</b></div></div></Card>
}

function LockScreen({onUnlock}) {
  const [code,setCode]=useState("");
  const [err,setErr]=useState("");
  function submit(){
    if(code.trim().toUpperCase()==="GENETICS01"){ localStorage.setItem("tg_unlocked","true"); onUnlock(); }
    else setErr("Wrong tester code.");
  }
  return <div className="lock-screen"><Card className="lock-card">
    <div className="logo-big">🚀</div><p className="eyebrow">Private Beta</p><h1>Testing Genetics Grow Hub</h1>
    <p>Enter your tester code to access the private grow beta.</p>
    <input value={code} onChange={e=>setCode(e.target.value)} onKeyDown={e=>e.key==="Enter"&&submit()} placeholder="Tester code"/>
    {err && <p className="warning">{err}</p>}
    <Button onClick={submit}>Unlock</Button><small>Tester code: GENETICS01</small>
  </Card></div>
}

function Shell({children,activeTab,setActiveTab,onLock}) {
  const tabs = [["home","Home","🚀"],["dashboard","Dashboard","◉"],["strains","Strains","🧪"],["journal","Journal","🌱"],["resources","Resources","📘"],["assistant","AI","🤖"]];
  return <div className="app-shell">
    <header><button className="brand" onClick={()=>setActiveTab("home")}><span>🚀</span><div><b>Testing Genetics</b><small>Grow Hub</small></div></button><button className="lock-btn" onClick={onLock}>Lock</button></header>
    <main>{children}</main>
    <nav>{tabs.map(t=><button key={t[0]} onClick={()=>setActiveTab(t[0])} className={activeTab===t[0]?"active":""}><span>{t[2]}</span><small>{t[1]}</small></button>)}</nav>
  </div>
}

function Home({setActiveTab}) {
  return <div>
    <section className="hero">
      <motion.div initial={{opacity:0,y:16}} animate={{opacity:1,y:0}}>
        <p className="pill">✦ Private grow beta</p><h1>Track your grow. <em>Test your genetics.</em></h1>
        <p>Mission-control companion for logging runs, comparing strains, reading grow resources, and asking guide-based grow questions.</p>
        <div className="actions"><Button onClick={()=>setActiveTab("dashboard")}>Enter Mission Control</Button><Button variant="outline" onClick={()=>setActiveTab("journal")}>Start A Run</Button></div>
      </motion.div>
      <Card><h3>Grower Launchpad</h3><ul><li>🌱 Log plant progress</li><li>🧪 Compare strains</li><li>📘 Read grow guides</li><li>🤖 Ask support questions</li></ul></Card>
    </section>
    <div className="stats3"><StatCard icon="🧪" label="Catalogue Strains" value="5"/><StatCard icon="📘" label="Resource Guides" value="6"/><StatCard icon="✓" label="Private Beta" value="Open"/></div>
    <Feedback/>
  </div>
}

function Dashboard({setActiveTab,refreshKey}) {
  const [view,setView]=useState(null);
  const runs=useMemo(()=>loadJSON("tg_test_runs",[]),[refreshKey]);
  const logs=useMemo(()=>loadJSON("tg_journal_logs",[]),[refreshKey]);
  const ai=useMemo(()=>Number(localStorage.getItem("tg_ai_questions")||0),[refreshKey]);
  const active=runs.filter(r=>r.status!=="Finished").length;
  const weekly=logs.filter(l=>daysAgo(l.timestamp)<=7).length;
  const healthy=runs.filter(r=>r.status==="Healthy").length;
  return <div>
    <SectionTitle eyebrow="Mission Control" title="Grow Dashboard">Active grow overview and quick actions.</SectionTitle>
    <div className="statgrid"><StatCard icon="🌱" label="Active Test Runs" value={active}/><StatCard icon="📅" label="This Week Logs" value={weekly}/><StatCard icon="🍃" label="Healthy Plants" value={healthy}/><StatCard icon="🤖" label="AI Questions" value={ai}/></div>
    <div className="two-col">
      <Card><div className="card-head"><h3>Active Test Runs</h3><Button onClick={()=>setActiveTab("journal")}>+ Start Run</Button></div>
      <div className="stack">{runs.length===0?<div className="empty">No runs yet. Create your first run from the Journal.</div>:runs.map(run=>{
        const pics=logs.filter(l=>(l.runId===run.id||l.plant===run.name)&&l.photoPreview);
        return <div className="run-card" key={run.id}><button className="run-main" onClick={()=>setActiveTab("journal")}><b>{run.name}</b><small>{run.strain}</small><span>{run.stage} • {run.status}</span></button>{pics.length>0&&<div className="thumbs">{pics.slice(0,5).map(p=><button key={p.id} onClick={()=>setView(p)}><img src={p.photoPreview}/></button>)}</div>}</div>
      })}</div></Card>
      <Card><h3>Quick Actions</h3><div className="stack"><button onClick={()=>setActiveTab("journal")}>🌱 Start or update a run →</button><button onClick={()=>setActiveTab("resources")}>📘 Search resources →</button><button onClick={()=>setActiveTab("assistant")}>🤖 Ask AI assistant →</button><button onClick={()=>setActiveTab("strains")}>🧪 View strain library →</button></div></Card>
    </div>
    {view&&<ImageModal img={view} onClose={()=>setView(null)}/>}
  </div>
}

function Strains() {
  const [q,setQ]=useState(""); const [sel,setSel]=useState(null); const [panel,setPanel]=useState("Grow Notes");
  const filtered=strains.filter(s=>`${s.name} ${s.breeder} ${s.terps}`.toLowerCase().includes(q.toLowerCase()));
  if(sel) return <div><SectionTitle eyebrow="Strain Guide" title={sel.name}>{sel.breeder} • {sel.type}</SectionTitle><Card>
    <p>{sel.note}</p><div className="statgrid"><StatCard icon="⏱" label="Flower" value={sel.flower}/><StatCard icon="⚙" label="Difficulty" value={sel.difficulty}/><StatCard icon="↕" label="Stretch" value={sel.stretch}/><StatCard icon="👃" label="Terps" value={sel.terps}/></div>
    <div className="panel-tabs">{["Grow Notes","Recommended Tracking","Tester Questions"].map(x=><button className={panel===x?"active":""} onClick={()=>setPanel(x)} key={x}>{x}</button>)}</div>
    <div className="info-box">{panel==="Grow Notes"&&["Structure","Aroma Development","Training Response","Final Notes"].map(x=><p key={x}><b>{x}:</b> Record observations during testing so this profile improves.</p>)}{panel==="Recommended Tracking"&&["Photo from same angle","Height/stretch","Water/feed amount","Training performed","Leaf colour/stress","Aroma/resin notes","Environment notes"].map(x=><p key={x}>• {x}</p>)}{panel==="Tester Questions"&&["Would you grow it again?","Was it easy or difficult?","Did terps match expectations?","How much did it stretch?","What would you tell the next tester?"].map(x=><p key={x}>• {x}</p>)}</div>
    <Button variant="outline" onClick={()=>setSel(null)}>Back To Strains</Button>
  </Card></div>
  return <div><SectionTitle eyebrow="Genetics Library" title="Strain-Specific Testing Notes">Real breeder strains loaded into the beta.</SectionTitle><input className="search" value={q} onChange={e=>setQ(e.target.value)} placeholder="Search strain, breeder, terp..."/><div className="cards">{filtered.map(s=><Card key={s.name}><small>{s.breeder}</small><h3>{s.name}</h3><p>{s.note}</p><div className="mini"><span>{s.flower}</span><span>{s.difficulty}</span><span>{s.terps}</span></div><Button onClick={()=>setSel(s)}>Open Guide</Button></Card>)}</div></div>
}

function Journal({onDataChange}) {
  const [runs,setRuns]=useState(()=>loadJSON("tg_test_runs",[]));
  const [logs,setLogs]=useState(()=>loadJSON("tg_journal_logs",[]));
  const [selected,setSelected]=useState(null);
  const [view,setView]=useState(null);
  const [pendingDelete,setPendingDelete]=useState(null);
  const [form,setForm]=useState({plant:"",strain:"",stage:"",status:"Active",note:""});
  const [message,setMessage]=useState("");
  const [photoName,setPhotoName]=useState("");
  const [photoPreview,setPhotoPreview]=useState("");
  const selectedRun=runs.find(r=>r.id===selected);
  const history=selectedRun?logs.filter(l=>l.runId===selectedRun.id||l.plant===selectedRun.name):logs;
  function loadRun(run){setSelected(run.id);setForm({plant:run.name,strain:run.strain,stage:run.stage,status:run.status,note:""});setMessage(`Editing ${run.name}`)}
  function newRun(){setSelected(null);setForm({plant:"",strain:"",stage:"",status:"Active",note:""});setPhotoName("");setPhotoPreview("");setMessage("Starting a new run.")}
  function save(){
    if(!form.plant.trim()||!form.note.trim()){setMessage("Run name and notes are required.");return;}
    const now=new Date(); const existing=selectedRun||runs.find(r=>r.name.toLowerCase()===form.plant.toLowerCase()); const id=existing?.id||`run_${Date.now()}`;
    const updated={id,name:form.plant,strain:form.strain||existing?.strain||"Unselected strain",stage:form.stage||existing?.stage||"Started",status:form.status||existing?.status||"Active",lastNote:form.note,updated:now.toLocaleString(),timestamp:now.toISOString()};
    const nextRuns=existing?runs.map(r=>r.id===existing.id?updated:r):[updated,...runs];
    const nextLogs=[{id:`log_${Date.now()}`,runId:id,...form,photoName,photoPreview,date:now.toLocaleString(),timestamp:now.toISOString()},...logs];
    setRuns(nextRuns); setLogs(nextLogs); setSelected(id); saveJSON("tg_test_runs",nextRuns); saveJSON("tg_journal_logs",nextLogs); onDataChange?.(); setMessage(existing?"Run updated.":"New run started."); setForm({...form,note:""}); setPhotoName(""); setPhotoPreview("");
  }
  function deleteRun(){ if(!pendingDelete)return; const nr=runs.filter(r=>r.id!==pendingDelete.id); const nl=logs.filter(l=>l.runId!==pendingDelete.id&&l.plant!==pendingDelete.name); setRuns(nr); setLogs(nl); saveJSON("tg_test_runs",nr); saveJSON("tg_journal_logs",nl); setSelected(null); setPendingDelete(null); onDataChange?.(); setMessage("Run deleted."); }
  function clear(){setRuns([]);setLogs([]);setSelected(null);saveJSON("tg_test_runs",[]);saveJSON("tg_journal_logs",[]);localStorage.setItem("tg_ai_questions","0");onDataChange?.();setMessage("Local data cleared.")}
  function openImage(log){ if(!log.photoPreview){setMessage("This older entry only saved the filename. Re-upload to view it in-app.");return;} setView(log); }
  return <div><SectionTitle eyebrow="Grow Journal" title="Start, Update & Review Test Runs">Select a current grow to update it and build a dated timeline.</SectionTitle>
    <div className="journal-grid">
      <Card><div className="card-head"><h3>Active Runs</h3><Button onClick={newRun}>+ New</Button></div><div className="stack">{runs.length===0?<div className="empty">No runs yet.</div>:runs.map(run=>{
        const pics=logs.filter(l=>(l.runId===run.id||l.plant===run.name)&&l.photoName);
        return <div key={run.id} className={`run-card ${selected===run.id?"selected":""}`}><button className="run-main" onClick={()=>loadRun(run)}><b>{run.name}</b><small>{run.strain}</small><span>{run.stage} • {run.status}</span></button>{pics.length>0&&<div className="thumbs">{pics.slice(0,6).map(p=><button key={p.id} onClick={()=>openImage(p)}>{p.photoPreview?<img src={p.photoPreview}/>:<span>📷</span>}</button>)}</div>}<Button variant="outline" className="danger" onClick={()=>setPendingDelete(run)}>Delete run</Button></div>
      })}</div></Card>
      <Card><h3>{selectedRun?"Update Current Run":"Start New Run"}</h3>{selectedRun&&<small>Editing: {selectedRun.name}</small>}<div className="form">
        <input value={form.plant} onChange={e=>setForm({...form,plant:e.target.value})} placeholder="Run name"/>
        <select value={form.strain} onChange={e=>setForm({...form,strain:e.target.value})}><option value="">Select strain</option>{strains.map(s=><option key={s.name}>{s.name}</option>)}</select>
        <input value={form.stage} onChange={e=>setForm({...form,stage:e.target.value})} placeholder="Stage"/>
        <select value={form.status} onChange={e=>setForm({...form,status:e.target.value})}>{["Active","Healthy","Watch","Issue","Finished"].map(x=><option key={x}>{x}</option>)}</select>
        <textarea value={form.note} onChange={e=>setForm({...form,note:e.target.value})} placeholder="Add update notes..."/>
        <label className="filebox">{photoPreview?<img src={photoPreview}/>:<span>📷</span>}<b>{photoName||"Attach grow photo"}</b><input type="file" accept="image/*" onChange={e=>{const f=e.target.files?.[0]; if(!f)return; setPhotoName(f.name); const r=new FileReader(); r.onloadend=()=>setPhotoPreview(String(r.result||"")); r.readAsDataURL(f)}}/></label>
        <Button onClick={save}>{selectedRun?"Save Update":"Start Run / Save Log"}</Button>{message&&<p className="msg">{message}</p>}<Button variant="outline" className="danger" onClick={clear}>Clear My Local Beta Data</Button>
      </div></Card>
      <Card><h3>{selectedRun?`${selectedRun.name} History`:"Recent Logs"}</h3>{history.some(x=>x.photoName)&&<div className="gallery"><p>Photo Gallery</p>{history.filter(x=>x.photoName).slice(0,9).map(log=><button key={log.id} onClick={()=>openImage(log)}>{log.photoPreview?<img src={log.photoPreview}/>:<span>📷</span>}</button>)}</div>}<div className="stack">{history.length===0?<div className="empty">No logs yet.</div>:history.map(log=><div className="log" key={log.id}><div><b>{log.plant}</b><small>{log.date}</small></div><span>{log.strain||"No strain"} • {log.stage||"No stage"} • {log.status||"Active"}</span><p>{log.note}</p>{log.photoName&&<div className="photo-card">{log.photoPreview?<img src={log.photoPreview}/>:<div>📷 Photo saved as filename only</div>}<button onClick={()=>openImage(log)}>Open Photo</button></div>}</div>)}</div></Card>
    </div>
    {pendingDelete&&<div className="modal"><div><h3>Delete {pendingDelete.name}?</h3><p>This removes the run and its saved logs/photos from this device.</p><div className="actions"><Button className="danger-solid" onClick={deleteRun}>Yes, Delete Run</Button><Button variant="outline" onClick={()=>setPendingDelete(null)}>Cancel</Button></div></div></div>}
    {view&&<ImageModal img={view} onClose={()=>setView(null)}/>}
  </div>
}

function ImageModal({img,onClose}) {
  return <div className="modal"><div className="image-modal"><div className="modal-head"><div><b>{img.photoName||img.name}</b><small>{img.date}</small></div><button onClick={onClose}>Close</button></div><img src={img.photoPreview||img.src}/>{img.note&&<p>{img.note}</p>}</div></div>
}

function Resources() {
  const [sel,setSel]=useState(null); const guide=sel?guideContent[sel]:null;
  if(guide) return <div><SectionTitle eyebrow="Resource Hub" title={sel}>Full in-app guide.</SectionTitle><Card><p>{guide.intro}</p><div className="statgrid">{guide.env.map(x=><div className="info-box" key={x}>{x}</div>)}</div><h3>Key Methods & Checks</h3>{guide.methods.map(m=><div className="info-box" key={m[0]}><b>{m[0]}</b><p>{m[1]}</p></div>)}<h3>Steps</h3>{guide.steps.map(s=><div className="info-box" key={s}>• {s}</div>)}<h3>Common Mistakes</h3><div className="mini">{guide.mistakes.map(x=><span key={x}>{x}</span>)}</div><Button variant="outline" onClick={()=>setSel(null)}>Back To Resources</Button></Card></div>
  return <div><SectionTitle eyebrow="Resource Hub" title="Grow Guides & Quick References">Every resource opens a full guide.</SectionTitle><div className="cards">{resources.map(r=><Card key={r.title}><small>{r.category} • {r.read}</small><h3>{r.title}</h3><p>{r.summary}</p><Button variant="outline" onClick={()=>setSel(r.title)}>Open Resource</Button></Card>)}</div></div>
}

function Feedback() {
  const [text,setText]=useState(localStorage.getItem("tg_feedback")||""); const [saved,setSaved]=useState(false);
  return <Card><h3>Tester Feedback</h3><p>Share what feels useful, confusing, missing, or worth improving.</p><textarea value={text} onChange={e=>{setText(e.target.value);setSaved(false)}} placeholder="What feels useful, weak, confusing, or missing?"/><Button onClick={()=>{localStorage.setItem("tg_feedback",text);setSaved(true)}}>Save Feedback</Button>{saved&&<p className="msg">Feedback saved on this device.</p>}</Card>
}

function Assistant({onDataChange}) {
  const [messages,setMessages]=useState([{role:"assistant",text:"Welcome to the Testing Genetics assistant. Ask a grow question and I’ll help you work through likely causes step by step."}]);
  const [input,setInput]=useState("");
  function send(){ if(!input.trim())return; const reply="Start by checking recent watering, medium moisture, light distance, temperature, humidity, and feed changes. Compare symptoms against the last 3–5 days of notes."; setMessages([...messages,{role:"user",text:input},{role:"assistant",text:reply}]); setInput(""); localStorage.setItem("tg_ai_questions",String(Number(localStorage.getItem("tg_ai_questions")||0)+1)); onDataChange?.(); }
  return <div><SectionTitle eyebrow="AI Assistant" title="Guide-Based Grow Support">Educational support using the built-in guide logic.</SectionTitle><div className="two-col"><Card><div className="chat">{messages.map((m,i)=><p key={i} className={m.role}>{m.text}</p>)}</div><div className="chatbar"><input value={input} onChange={e=>setInput(e.target.value)} onKeyDown={e=>e.key==="Enter"&&send()} placeholder="Ask: Why are my leaves yellow?"/><Button onClick={send}>Send</Button></div></Card><Card><h3>Assistant Scope</h3><p>🔒 Uses grow guide knowledge</p><p>🍃 Strain-specific answers</p><p>💧 Feeding and environment support</p><p className="warning">Educational support only.</p></Card></div></div>
}

function App() {
  const [activeTab,setActiveTab]=useState("home"); const [refreshKey,setRefreshKey]=useState(0);
  const [unlocked,setUnlocked]=useState(()=>localStorage.getItem("tg_unlocked")==="true");
  if(!unlocked)return <LockScreen onUnlock={()=>setUnlocked(true)}/>
  const refresh=()=>setRefreshKey(x=>x+1);
  const lock=()=>{localStorage.removeItem("tg_unlocked");setUnlocked(false)}
  const page={home:<Home setActiveTab={setActiveTab}/>,dashboard:<Dashboard setActiveTab={setActiveTab} refreshKey={refreshKey}/>,strains:<Strains/>,journal:<Journal onDataChange={refresh}/>,resources:<Resources/>,assistant:<Assistant onDataChange={refresh}/>}[activeTab];
  return <Shell activeTab={activeTab} setActiveTab={setActiveTab} onLock={lock}>{page}</Shell>
}

createRoot(document.getElementById("root")).render(<App />);
