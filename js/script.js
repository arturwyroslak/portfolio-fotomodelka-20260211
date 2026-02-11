// js/script.js - interaktywność dla landing page
(function(){
  'use strict';

  // Utility: safe query
  const $ = (s, ctx=document) => ctx.querySelector(s);
  const $$ = (s, ctx=document) => Array.from(ctx.querySelectorAll(s));

  // Reveal on scroll using IntersectionObserver
  function initReveal(){
    const items = $$('.reveal');
    if(!items.length) return;
    const obs = new IntersectionObserver((entries)=>{
      entries.forEach(entry=>{
        if(entry.isIntersecting){
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    },{threshold:0.12});
    items.forEach(i=>obs.observe(i));
  }

  // Lightbox
  function initLightbox(){
    const lightbox = $('#lightbox');
    const lbImg = $('.lightbox-img');
    const closeBtn = $('.lightbox-close');

    function open(src, alt){
      if(!lightbox || !lbImg) return;
      lbImg.src = src || '';
      lbImg.alt = alt || '';
      lightbox.style.display = 'flex';
      lightbox.setAttribute('aria-hidden','false');
      document.body.style.overflow = 'hidden';
    }
    function close(){
      if(!lightbox || !lbImg) return;
      lightbox.style.display = 'none';
      lbImg.src = '';
      lightbox.setAttribute('aria-hidden','true');
      document.body.style.overflow = '';
    }

    $$('.card-link').forEach(a=>{
      a.addEventListener('click', (e)=>{
        e.preventDefault();
        const src = a.dataset.photo || (a.querySelector('img') && a.querySelector('img').src);
        const alt = a.querySelector('img') ? a.querySelector('img').alt : '';
        open(src, alt);
      });
    });

    if(closeBtn) closeBtn.addEventListener('click', close);
    if(lightbox) lightbox.addEventListener('click', (e)=>{ if(e.target === lightbox) close(); });
    document.addEventListener('keydown', (e)=>{ if(e.key === 'Escape') close(); });
  }

  // Hamburger menu
  function initMenu(){
    const ham = $('.hamburger');
    const nav = $('.nav');
    if(!ham) return;
    ham.addEventListener('click', ()=>{
      if(!nav) return;
      const visible = nav.style.display === 'block';
      nav.style.display = visible ? '' : 'block';
      ham.setAttribute('aria-expanded', String(!visible));
    });
  }

  // Preloader safe hide (if exists)
  function initPreloader(){
    const pre = $('#preloader');
    if(!pre) return;
    window.addEventListener('load', ()=>{ pre.style.display = 'none'; });
  }

  // Contact form stub
  function initContactForm(){
    const form = $('.contact-form');
    if(!form) return;
    form.addEventListener('submit', (e)=>{
      e.preventDefault();
      // Simple UX feedback
      const btn = form.querySelector('button[type=submit]');
      if(btn){
        btn.textContent = 'Wiadomość wysłana';
        setTimeout(()=>{ btn.textContent = 'Wyślij'; },3000);
      }
    });
  }

  // DOM ready
  document.addEventListener('DOMContentLoaded', ()=>{
    initReveal();
    initLightbox();
    initMenu();
    initPreloader();
    initContactForm();
  });
})();
