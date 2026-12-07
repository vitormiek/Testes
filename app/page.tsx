import { BlogPreview } from "@/components/BlogPreview";
import { LeadWizard } from "@/components/LeadWizard";
import { SiteNav } from "@/components/SiteNav";
import { SiteFooter } from "@/components/SiteFooter";
import { MotionEffects } from "@/components/MotionEffects";
import { VimiShowcase } from "@/components/VimiShowcase";
import { OpportunityLab, EcosystemFlow, ProjectTimeline, HomeTicker } from "@/components/HomeInteractions";
const homeSegments = [
  {
    title: "Serviços profissionais",
    image: "https://images.pexels.com/photos/7841456/pexels-photo-7841456.jpeg?auto=compress&cs=tinysrgb&w=1200"
  },
  {
    title: "Educação",
    image: "https://images.pexels.com/photos/8617940/pexels-photo-8617940.jpeg?auto=compress&cs=tinysrgb&w=1200"
  },
  {
    title: "Saúde & clínicas",
    image: "https://images.pexels.com/photos/5214997/pexels-photo-5214997.jpeg?auto=compress&cs=tinysrgb&w=1200"
  },
  {
    title: "Imobiliário & construção",
    image: "https://images.pexels.com/photos/8837722/pexels-photo-8837722.jpeg?auto=compress&cs=tinysrgb&w=1200"
  },
  {
    title: "Negócios locais em expansão",
    image: "https://images.pexels.com/photos/5413992/pexels-photo-5413992.jpeg?auto=compress&cs=tinysrgb&w=1200"
  },
  {
    title: "B2B & empresas em crescimento",
    image: "https://images.pexels.com/photos/7163395/pexels-photo-7163395.jpeg?auto=compress&cs=tinysrgb&w=1200"
  }
];
const services=[
["Criação de sites","Sites institucionais, landing pages e lojas virtuais.","/solucoes#criacao"],
["Integrações","Conecte formulários, CRM, WhatsApp e ferramentas de marketing.","/solucoes#integracoes"],
["Gestão contínua","Hospedagem, manutenção, conteúdo e atualizações em um só lugar.","/solucoes#gestao"],
["Performance","Acompanhe resultados e priorize melhorias com dados.","/solucoes#performance"]
];
export default function Home(){return <>
<MotionEffects/><SiteNav/>
<main id="top" className="v2-home">
<section className="v2-hero">
<div className="container v2-hero-inner">
<div className="v2-hero-copy"><p className="v2-kicker"><span/> Desenvolvimento e gestão web</p><h1>Seu site <em>sempre evoluindo</em></h1><p className="v2-intro">Criamos, hospedamos e cuidamos do site da sua empresa. Conectamos marketing e vendas para que ele continue útil depois do lançamento.</p><div className="hero-actions"><a className="pill primary v2-hero-cta" href="#diagnostico">Vamos criar seu site <span className="v2-cta-arrow"><i>↗</i><i aria-hidden="true">↗</i></span></a><a className="v2-link" href="#projetos">Conheça nossas soluções ↓</a></div></div>
<div className="v2-hero-art" data-parallax><VimiShowcase compact/></div>
</div></section><HomeTicker/>
<section className="section v2-services" id="solucoes"><div className="container v2-split"><div><p className="v2-kicker">O que fazemos</p><h2>Um site é só o começo.</h2><p>Da primeira página à manutenção diária, você tem um parceiro para organizar sua presença digital.</p><a className="v2-link" href="/solucoes">Todas as soluções <span className="v2-link-arrow" aria-hidden="true">↗</span></a></div><div className="v2-service-list">{services.map(([title,desc,url])=><a href={url} key={title}><div><h3>{title}</h3><p>{desc}</p></div><span>↗</span></a>)}</div></div></section>
<section className="section v2-projects" id="projetos"><div className="container"><div className="v2-section-heading"><div><p className="v2-kicker">Explore as possibilidades</p><h2>Seu negócio, na prática.</h2></div><p>Experimente, em tempo real, o caminho de um contato até o atendimento, da primeira visita à oportunidade comercial.</p></div><OpportunityLab/></div></section>
<section className="section v2-segments" id="segmentos"><div className="container"><div className="v2-section-heading"><div><p className="v2-kicker">Para quem é</p><h2>A estratégia muda conforme o negócio.</h2></div><a className="v2-link" href="/segmentos">Ver segmentos <span className="v2-link-arrow" aria-hidden="true">↗</span></a></div><div className="home-segment-mosaic">{homeSegments.map((s,i)=><a className={"home-segment-tile tile-"+(i+1)} href={"/segmentos#segmento-"+(i+1)} key={s.title}><img src={s.image} alt="" loading="lazy"/><div className="home-segment-overlay"/><div className="home-segment-content"><h3>{s.title}</h3><i>↗</i></div></a>)}</div></div></section>
<section className="section v2-ecosystem" id="ecossistema"><div className="container v2-split"><div><p className="v2-kicker">Ecossistema</p><h2>Tecnologia de ponta aplicada ao seu projeto</h2><p>Você escolhe as ferramentas de que precisa. Nós cuidamos de como elas se conectam.</p><a className="v2-link" href="/ecossistema">Conheça as integrações <span className="v2-link-arrow" aria-hidden="true">↗</span></a></div><EcosystemFlow/></div></section>
<section className="section v2-process" id="como"><div className="container"><div className="v2-section-heading"><div><p className="v2-kicker">Como funciona</p><h2>Da conversa ao site no ar.</h2></div><p>Um processo claro, com entregas que você pode acompanhar.</p></div><ProjectTimeline/></div></section>
<section className="section v2-insights" id="insights"><div className="container"><div className="v2-section-heading"><div><p className="v2-kicker">Vimi Insights</p><h2>Ideias para o seu negócio.</h2></div><a className="v2-link" href="/insights">Todos os artigos <span className="v2-link-arrow" aria-hidden="true">↗</span></a></div><BlogPreview/></div></section>
<section className="section dark-section" id="diagnostico"><div className="container diagnosis-grid"><div><p className="v2-kicker">Seu próximo projeto</p><h2>Vamos conversar?</h2><p>Responda em poucos passos e descubra como a Vimi pode estruturar sua presença digital para gerar mais oportunidades.</p></div><LeadWizard/></div></section>
</main><SiteFooter/></>}