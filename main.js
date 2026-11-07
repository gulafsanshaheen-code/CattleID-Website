const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
const menu=$('#menu'),header=$('#header'),menuButton=$('#menu-button');
function toggleMenu(open){menu.classList.toggle('open',open);menu.inert=!open;menuButton.setAttribute('aria-expanded',open);menuButton.querySelector('span').textContent=open?'CLOSE':'MENU';document.body.style.overflow=open?'hidden':'';header.classList.toggle('ink',open);}
menuButton.onclick=()=>toggleMenu(!menu.classList.contains('open'));$$('#menu a').forEach(a=>a.onclick=()=>toggleMenu(false));document.addEventListener('keydown',e=>{if(e.key==='Escape')toggleMenu(false);});
const observe=new IntersectionObserver(es=>{es.forEach(e=>{if(e.isIntersecting){e.target.classList.remove('waiting');observe.unobserve(e.target);}});},{threshold:.15});$$('.reveal').forEach(el=>{if(!reduced)el.classList.add('waiting');observe.observe(el);});
$$('.step').forEach(b=>b.onclick=()=>{$$('.step').forEach(x=>{const active=x===b;x.classList.toggle('active',active);x.setAttribute('aria-expanded',active);x.querySelector('b').textContent=active?'−':'+';});});
$$('details').forEach(d=>d.addEventListener('toggle',()=>d.querySelector('summary b').textContent=d.open?'−':'+'));
$('#buyer-view').onclick=()=>$('#sample-dialog').showModal();$('#concept-info').onclick=()=>$('#concept-dialog').showModal();$$('.close-dialog').forEach(b=>b.onclick=()=>b.closest('dialog').close());$$('dialog').forEach(d=>d.addEventListener('click',e=>{if(e.target===d){const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close();}}));
$$('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{const id=a.getAttribute('href');const target=$(id);if(target){e.preventDefault();history.replaceState(null,'',id);target.scrollIntoView({behavior:reduced?'auto':'smooth',block:'start'});}}));
import "./experience.js";

import "./maps.js";
