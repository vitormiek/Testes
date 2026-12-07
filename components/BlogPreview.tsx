"use client";
import {useEffect,useState} from "react";
import {getPublishedPosts} from "@/lib/vimi-api";
type Post={id:string;title:string;slug:string;excerpt:string|null;category:string;cover_image_url?:string|null;published_at?:string|null};
export function BlogPreview(){const [posts,setPosts]=useState<Post[]>([]);const [status,setStatus]=useState("loading");
useEffect(()=>{let live=true;getPublishedPosts().then(data=>{if(live){setPosts((data.posts||[]).slice(0,3));setStatus("ready")}}).catch(()=>{if(live)setStatus("error")});return()=>{live=false}},[]);
if(status==="loading")return <p role="status">Carregando Vimi Insights…</p>;
if(!posts.length)return <p>{status==="error"?"Não foi possível carregar os artigos.":"Novos artigos em breve."} <a href="/insights">Acessar Insights ↗</a></p>;
return <div className="v2-editorial-feed">{posts.map((post,i)=><article key={post.id} className="v2-editorial-post"><a className="v2-editorial-image" href={"/insights/"+post.slug} aria-label={post.title}>{post.cover_image_url?<img src={post.cover_image_url} alt="" loading="lazy"/>:<span>Vimi<br/>Insights <i>↗</i></span>}</a><div className="v2-editorial-copy"><div className="v2-editorial-meta"><span>{post.category}</span>{post.published_at&&<time dateTime={post.published_at}>{new Intl.DateTimeFormat("pt-BR",{day:"2-digit",month:"short",year:"numeric"}).format(new Date(post.published_at))}</time>}</div><h3><a href={"/insights/"+post.slug}>{post.title}</a></h3>{post.excerpt&&<p>{post.excerpt}</p>}<a className="v2-link" href={"/insights/"+post.slug}>Ler artigo <span className="v2-link-arrow">↗</span></a></div></article>)}</div>}
