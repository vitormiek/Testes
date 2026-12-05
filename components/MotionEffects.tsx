"use client";
import {useEffect} from "react";
export function MotionEffects(){useEffect(()=>{const nav=document.querySelector<HTMLElement>(".site-nav");const update=()=>nav?.classList.toggle("scrolled",window.scrollY>28);update();window.addEventListener("scroll",update,{passive:true});return()=>window.removeEventListener("scroll",update)},[]);return null;}