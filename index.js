import{a as v,S as q,i}from"./assets/vendor-S2qh7U4E.js";(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const e of document.querySelectorAll('link[rel="modulepreload"]'))c(e);new MutationObserver(e=>{for(const r of e)if(r.type==="childList")for(const s of r.addedNodes)s.tagName==="LINK"&&s.rel==="modulepreload"&&c(s)}).observe(document,{childList:!0,subtree:!0});function n(e){const r={};return e.integrity&&(r.integrity=e.integrity),e.referrerPolicy&&(r.referrerPolicy=e.referrerPolicy),e.crossOrigin==="use-credentials"?r.credentials="include":e.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function c(e){if(e.ep)return;e.ep=!0;const r=n(e);fetch(e.href,r)}})();const P="56862945-d38f7974fafda49b408b19857",B="https://pixabay.com/api/";async function u(o,t){return(await v.get(B,{params:{key:P,q:o,image_type:"photo",orientation:"horizontal",safesearch:!0,page:t,per_page:15}})).data}const f=document.querySelector(".gallery"),m=document.querySelector(".loader"),p=document.querySelector(".load-more"),M=new q(".gallery a",{captionsData:"alt",captionDelay:250});function g(o){const t=o.map(({webformatURL:n,largeImageURL:c,tags:e,likes:r,views:s,comments:w,downloads:S})=>`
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
          <p><b>Views</b><br>${s}</p>
          <p><b>Comments</b><br>${w}</p>
          <p><b>Downloads</b><br>${S}</p>
        </div>
      </li>
    `).join("");f.insertAdjacentHTML("beforeend",t),M.refresh()}function R(){f.innerHTML=""}function h(){m.classList.remove("hidden")}function y(){m.classList.add("hidden")}function $(){p.classList.remove("hidden")}function b(){p.classList.add("hidden")}const E=document.querySelector(".form"),O=document.querySelector(".load-more");let l="",a=1,d=0;const L=15;E.addEventListener("submit",x);O.addEventListener("click",A);async function x(o){if(o.preventDefault(),l=o.target.elements["search-text"].value.trim(),!l){i.warning({message:"Please enter a search query!",position:"topRight"});return}a=1,R(),b(),h();try{const t=await u(l,a);if(d=t.totalHits,t.hits.length===0){i.error({message:"Sorry, there are no images matching your search query. Please try again!",position:"topRight"});return}g(t.hits),d>L&&$()}catch(t){i.error({message:"Something went wrong!",position:"topRight"}),console.error(t)}finally{y()}}async function A(){a++,h();try{const o=await u(l,a);g(o.hits);const t=document.querySelector(".gallery-item");if(t){const{height:n}=t.getBoundingClientRect();window.scrollBy({top:n*2,behavior:"smooth"})}a*L>=d&&(b(),i.info({message:"We're sorry, but you've reached the end of search results.",position:"topRight"}))}catch(o){i.error({message:"Something went wrong!",position:"topRight"}),console.error(o)}finally{y()}}
//# sourceMappingURL=index.js.map
