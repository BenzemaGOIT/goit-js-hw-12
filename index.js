import{a as q,S as P,i as s}from"./assets/vendor-S2qh7U4E.js";(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const e of document.querySelectorAll('link[rel="modulepreload"]'))c(e);new MutationObserver(e=>{for(const r of e)if(r.type==="childList")for(const i of r.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&c(i)}).observe(document,{childList:!0,subtree:!0});function n(e){const r={};return e.integrity&&(r.integrity=e.integrity),e.referrerPolicy&&(r.referrerPolicy=e.referrerPolicy),e.crossOrigin==="use-credentials"?r.credentials="include":e.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function c(e){if(e.ep)return;e.ep=!0;const r=n(e);fetch(e.href,r)}})();const R="56862945-d38f7974fafda49b408b19857",B="https://pixabay.com/api/";async function f(o,t){return(await q.get(B,{params:{key:R,q:o,image_type:"photo",orientation:"horizontal",safesearch:!0,page:t,per_page:15}})).data}const m=document.querySelector(".gallery"),h=document.querySelector(".loader"),p=document.querySelector(".load-more"),M=new P(".gallery a",{captionsData:"alt",captionDelay:250});function g(o){const t=o.map(({webformatURL:n,largeImageURL:c,tags:e,likes:r,views:i,comments:S,downloads:v})=>`
      <li class="gallery-item">
        <a class="gallery-link" href="${c}">
          <img
            class="gallery-image"
            src="${n}"
            alt="${e}"
            loading="lazy"
          />
        </a>

        <div class="info">
          <p><b>Likes</b><br>${r}</p>
          <p><b>Views</b><br>${i}</p>
          <p><b>Comments</b><br>${S}</p>
          <p><b>Downloads</b><br>${v}</p>
        </div>
      </li>
    `).join("");m.insertAdjacentHTML("beforeend",t),M.refresh()}function $(){m.innerHTML=""}function y(){h.classList.remove("hidden")}function b(){h.classList.add("hidden")}function L(){p.classList.remove("hidden")}function u(){p.classList.add("hidden")}const E=document.querySelector(".form"),O=document.querySelector(".load-more");let l="",a=1,d=0;const w=15;E.addEventListener("submit",x);O.addEventListener("click",A);async function x(o){if(o.preventDefault(),l=o.target.elements["search-text"].value.trim(),!l){s.warning({message:"Please enter a search query!",position:"topRight"});return}a=1,d=0,$(),u(),y();try{const t=await f(l,a);if(d=t.totalHits,t.hits.length===0){s.error({message:"Sorry, there are no images matching your search query. Please try again!",position:"topRight"});return}g(t.hits),d>w?L():(u(),s.info({message:"We're sorry, but you've reached the end of search results.",position:"topRight"}))}catch(t){s.error({message:"Something went wrong!",position:"topRight"}),console.error(t)}finally{b()}}async function A(){a++,u(),y();try{const o=await f(l,a);g(o.hits);const t=document.querySelector(".gallery-item");if(t){const{height:n}=t.getBoundingClientRect();window.scrollBy({top:n*2,behavior:"smooth"})}a*w>=d?(u(),s.info({message:"We're sorry, but you've reached the end of search results.",position:"topRight"})):L()}catch(o){s.error({message:"Something went wrong!",position:"topRight"}),console.error(o)}finally{b()}}
//# sourceMappingURL=index.js.map
