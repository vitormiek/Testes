"use client";
import {useEffect,useRef,useState} from "react";
import {MotionGlyph,ProcessScene,EcosystemScene} from "@/components/HomeMotionArt";
const words=["Sites","Landing pages","CRM","WhatsApp","Analytics","SEO","Automação","Hospedagem","Conteúdo","Performance","E-commerce","Integrações"];
export function HomeTicker(){const [paused,setPaused]=useState(false);return <div className="v2-ticker"><div className="v2-ticker-window" data-paused={paused}><div className="v2-ticker-track">{[0,1,2,3].map(group=><div className="v2-ticker-group" key={group} aria-hidden={group!==0}>{words.map(w=><span key={w}>{w}<i aria-hidden="true">✳</i></span>)}</div>)}</div></div><button type="button" onClick={()=>setPaused(p=>!p)} aria-label={paused?"Retomar faixa de termos":"Pausar faixa de termos"}>{paused?"▶":"Ⅱ"}</button></div>}

const journeys=[
{label:"Captar contatos",title:"Um novo contato chega.",origin:"Pesquisa no Google",steps:[["Site","Visita à página de serviços","O visitante encontra a solução que procura."],["Formulário","Pedido de informações","Nome, interesse e origem são registrados."],["CRM","Nova oportunidade","O contato chega ao funil comercial."],["Atendimento","Contato encaminhado","A equipe recebe as informações para iniciar a conversa."]]},
{label:"Integrar vendas",title:"Uma conversa vira oportunidade.",origin:"Campanha no Instagram",steps:[["Landing page","Oferta encontrada","O visitante acessa a página da campanha."],["WhatsApp","Conversa iniciada","O interesse é encaminhado ao atendimento."],["CRM","Contexto registrado","A equipe identifica a origem e o interesse."],["Vendas","Proposta em andamento","O próximo passo é acompanhado pelo comercial."]]},
{label:"Medir resultados",title:"Da visita à análise.",origin:"Busca orgânica",steps:[["Site","Visita registrada","A origem da visita é identificada."],["Conversão","Ação registrada","Um evento indica a solicitação de contato."],["Analytics","Dados organizados","A origem e a conversão podem ser analisadas."],["Marketing","Próxima melhoria","A equipe prioriza ajustes a partir das informações."]]}
];

const glyphs=["web","form","lead","headset","landing","chat","context","proposal","visit","target","analytics","marketing"];
export function OpportunityLab(){
 const root=useRef<HTMLDivElement>(null);
 const [index,setIndex]=useState(0);
 const [playing,setPlaying]=useState(true);
 const [inView,setInView]=useState(false);
 const [reduced,setReduced]=useState(false);
 const [documentVisible,setDocumentVisible]=useState(true);
 const scenario=Math.floor(index/4),step=index%4,j=journeys[scenario];
 useEffect(()=>{
  const mq=window.matchMedia("(prefers-reduced-motion: reduce)");const motion=()=>setReduced(mq.matches);motion();mq.addEventListener("change",motion);
  const visibility=()=>setDocumentVisible(!document.hidden);visibility();document.addEventListener("visibilitychange",visibility);
  const element=root.current;let observer:IntersectionObserver|undefined;
  if(element&&"IntersectionObserver" in window){observer=new IntersectionObserver(([entry])=>setInView(entry.isIntersecting),{threshold:.25});observer.observe(element)}else setInView(true);
  return()=>{observer?.disconnect();mq.removeEventListener("change",motion);document.removeEventListener("visibilitychange",visibility)};
 },[]);
 const running=playing&&inView&&documentVisible&&!reduced;
 useEffect(()=>{if(!running)return;const timer=window.setTimeout(()=>setIndex(i=>(i+1)%12),step===3?3000:2450);return()=>window.clearTimeout(timer)},[running,index,step]);
 function select(n:number){setIndex(n);setPlaying(false)}
 return <div ref={root} className="v2-lab v3-lab" data-running={running}>
  <div className="v3-lab-head">
   <div className="v3-macro" role="group" aria-label="Etapas do simulador">{journeys.map((x,i)=><button key={x.label} type="button" aria-pressed={scenario===i} className={i===scenario?"active":i<scenario?"done":""} onClick={()=>select(i*4)}><span className="v3-macro-no">{i<scenario?"✓":String(i+1).padStart(2,"0")}</span><span>{x.label}<span className="v3-macro-track"><i style={{width:i<scenario?"100%":i>scenario?"0%":((step+1)/4*100)+"%"}}/></span></span>{i<2&&<span className="v3-macro-connector" aria-hidden="true">→</span>}</button>)}</div>
   <button className="v3-play" type="button" onClick={()=>setPlaying(p=>!p)} disabled={reduced} aria-label={reduced?"Reprodução automática desativada pela preferência de movimento reduzido":playing?"Pausar simulação":"Reproduzir simulação"}>{playing&&!reduced?<svg viewBox="0 0 20 20"><path d="M7 4v12M13 4v12"/></svg>:<svg viewBox="0 0 20 20"><path d="m7 4 9 6-9 6Z"/></svg>}</button>
  </div>
  <div className="v3-lab-body">
   <div className="v3-lab-story" key={scenario}><span>ORIGEM DO CONTATO</span><h3>{j.origin}</h3><p>{j.title}</p></div>
   <div className="v3-lab-path" role="group" aria-label="Microetapas">{j.steps.map(([name,event],i)=><button key={scenario+":"+i} type="button" className={step===i?"active":step>i?"done":""} onClick={()=>select(scenario*4+i)} aria-pressed={step===i}><span className="v3-node-icon"><MotionGlyph kind={glyphs[scenario*4+i]}/></span><span className="v3-node-name">{name}</span><small>{event}</small><span className="v3-node-state">{step>i?"✓":String(i+1).padStart(2,"0")}</span></button>)}</div>
   <div className="v3-lab-event" key={index}><div className="v3-event-art"><MotionGlyph kind={glyphs[index]} large/></div><div className="v3-event-copy"><span>0{scenario+1} / 0{step+1}</span><h3>{j.steps[step][1]}</h3><p>{j.steps[step][2]}</p></div><div className="v3-event-pulse" aria-hidden="true"><span/><span/><span/></div></div>
  </div>
  <div className="v3-lab-foot"><span>Simulador de integração</span><div className="v3-segments" aria-hidden="true">{glyphs.map((_,i)=><i key={i} className={i<index?"done":i===index?"active":""}/>)}</div><span>{String(index+1).padStart(2,"0")} / 12</span></div>
 </div>
}
const ecosystem=[
 {title:"Seu site",sub:"Visitas e contatos",tools:"Site · Landing pages · Formulários",kind:"site"},
 {title:"Marketing e CRM",sub:"Origem e interesse",tools:"Analytics · CRM · Automação",kind:"crm"},
 {title:"Equipe comercial",sub:"Oportunidades e atendimento",tools:"WhatsApp · Vendas · Relacionamento",kind:"sales"}
];
export function EcosystemFlow(){
 const [active,setActive]=useState(0);
 return <div className="v3-eco-flow" aria-label="Explore as conexões do ecossistema">
  <div className="v3-eco-rail" aria-hidden="true"><span/><span/><span/><i/></div>
  {ecosystem.map((item,i)=><button key={item.kind} type="button" className={"v3-eco-card"+(active===i?" active":"")} aria-pressed={active===i} onClick={()=>setActive(i)}><div className="v3-eco-art"><EcosystemScene kind={item.kind}/></div><div className="v3-eco-copy"><span>0{i+1}</span><h3>{item.title}</h3><p>{item.sub}</p><small>{item.tools}</small></div><span className="v3-eco-arrow" aria-hidden="true">↗</span></button>)}
 </div>
}
const process=[
["Descoberta","Alinhamos objetivos, público e necessidades.","Mapa do projeto","Objetivos, público, conteúdo e integrações necessárias."],
["Criação","Desenhamos a experiência e desenvolvemos o site.","Primeira versão navegável","Layout, páginas e experiência responsiva para avaliação."],
["Publicação","Validamos o funcionamento e colocamos o projeto no ar.","Site publicado","Revisão técnica, domínio, formulários e mensuração."],
["Gestão","Acompanhamos o site e planejamos os próximos ajustes.","Plano de evolução","Rotina de manutenção, conteúdo e melhorias priorizadas."]
];

export function ProjectTimeline(){return <div className="v3-process-film"><div className="v3-film-route" aria-hidden="true"><svg viewBox="0 0 1000 90" preserveAspectRatio="none"><path d="M0 45H160Q190 45 190 70T220 90H420Q450 90 450 45T480 5H700Q730 5 730 45T760 45H1000"/></svg></div>{process.map(([title,desc,deliverable,details],i)=><article className={"v3-film-panel film-"+i} key={title}><div className="v3-film-art"><ProcessScene step={i}/><span className="v3-film-index">0{i+1}</span></div><div className="v3-film-copy"><h3>{title}</h3><p>{desc}</p><div className="v3-film-delivery"><span>Entrega</span><b>{deliverable}</b><small>{details}</small></div></div></article>)}</div>}
