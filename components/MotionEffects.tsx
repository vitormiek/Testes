"use client";
import {useEffect} from "react";
export function MotionEffects(){useEffect(()=>{
 const nav=document.querySelector<HTMLElement>(".site-nav"),home=document.querySelector<HTMLElement>(".v2-home"),reduce=window.matchMedia("(prefers-reduced-motion: reduce)"),art=home?.querySelector<HTMLElement>("[data-parallax]");let frame=0;
 const update=()=>{nav?.classList.toggle("scrolled",window.scrollY>28);if(art&&!reduce.matches&&window.innerWidth>960){art.style.setProperty("--v2-parallax",Math.min(window.scrollY*.045,23)+"px")}else art?.style.removeProperty("--v2-parallax")};
 const scroll=()=>{if(frame)return;frame=requestAnimationFrame(()=>{frame=0;update()})};update();window.addEventListener("scroll",scroll,{passive:true});window.addEventListener("resize",scroll);
 let observer:IntersectionObserver|undefined;
 if(home&&!reduce.matches&&"IntersectionObserver" in window){
 observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add("v3-visible");observer?.unobserve(e.target)}}),{threshold:.06,rootMargin:"0px 0px -3% 0px"});
 const groups=[[".v2-services .v2-split>div:first-child","left"],[".v2-service-list","right"],[".v2-projects .v2-section-heading","rise"],[".v3-lab","scale"],[".v2-segments .v2-section-heading","rise"],[".home-segment-tile","image"],[".v2-ecosystem .v2-split>div:first-child","left"],[".v3-eco-flow","right"],[".v2-process .v2-section-heading","rise"],[".v3-film-panel","film"],[".v2-insights .v2-section-heading","rise"],[".diagnosis-grid>div:first-child","left"]];
 groups.forEach(([selector,mode])=>home.querySelectorAll<HTMLElement>(selector).forEach((el,i)=>{el.classList.add("v3-enter","enter-"+mode);el.style.setProperty("--enter-delay",Math.min(i*70,210)+"ms");observer?.observe(el)}));
 }
 return()=>{observer?.disconnect();home?.querySelectorAll(".v3-enter").forEach(el=>el.classList.remove("v3-enter","v3-visible"));window.removeEventListener("scroll",scroll);window.removeEventListener("resize",scroll);if(frame)cancelAnimationFrame(frame)};
 },[]);return null;}
