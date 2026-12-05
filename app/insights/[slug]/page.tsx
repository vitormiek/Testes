import type { Metadata } from "next";
import {notFound} from "next/navigation";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import {SiteNav} from "@/components/SiteNav";
import {SiteFooter} from "@/components/SiteFooter";
import {getPublishedPost} from "@/lib/vimi-api";
type Props={params:Promise<{slug:string}>};
export const dynamic="force-dynamic";
export async function generateMetadata({params}:Props):Promise<Metadata>{const {slug}=await params;try{const p=await getPublishedPost(slug);return {title:p?(p.seo_title||p.title)+" | Vimi Insights":"Vimi Insights",description:p?.seo_description||p?.excerpt||undefined};}catch{return {title:"Vimi Insights"};}}
export default async function Article({params}:Props){const {slug}=await params;const p=await getPublishedPost(slug);if(!p)notFound();return <><SiteNav/><main className="article-page"><header className="article-hero"><div className="article-heading"><a className="article-back" href="/insights">← Todos os artigos</a><span className="meta">{p.category}</span><h1>{p.title}</h1><p>{p.excerpt}</p><div className="article-meta">{p.author_name} {p.published_at?" · "+new Intl.DateTimeFormat("pt-BR",{dateStyle:"long"}).format(new Date(p.published_at)):""}</div></div>{p.cover_image_url&&<div className="article-cover"><img src={p.cover_image_url} alt=""/></div>}</header><article className="article-body"><ReactMarkdown remarkPlugins={[remarkGfm]}>{p.content||""}</ReactMarkdown></article><section className="article-end"><h2>Precisa de ajuda com seu site?</h2><a className="pill primary" href="/#diagnostico">Falar com a Vimi <span>↗</span></a></section></main><SiteFooter/></>}