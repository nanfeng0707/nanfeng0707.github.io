(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),e.crossOrigin===`use-credentials`?t.credentials=`include`:e.crossOrigin===`anonymous`?t.credentials=`omit`:t.credentials=`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e={name:`南风`,titles:[`软件研发工程师`,`分享自己创建的一些项目，希望对您有所帮助。`,`路漫漫其修远兮，吾将上下而求索。`],bio:``,avatar:new URL(`/assets/avatar-DNLQAhUH.jpg`,``+import.meta.url).href,socialLinks:{email:`1025309781@qq.com`,douyin:{qrCode:new URL(`/assets/douyin-iZLhjgvh.jpg`,``+import.meta.url).href,name:`@南风知我`}}},t=[{id:1,icon:`🧟`,itemName:`我是僵尸`,title:`植物大战僵尸解谜攻略`,description:`面向《植物大战僵尸》解谜模式“我是僵尸”的通关攻略，整理各关卡思路、僵尸出场顺序与关键行动提示，帮助玩家理解解题过程。`,link:`https://nanfeng0707.github.io/i-m-zombie`}];function n(){let t=document.querySelector(`.avatar`),n=document.querySelector(`.blogger-name`),r=document.querySelector(`.blogger-titles`);t&&(t.src=e.avatar,t.alt=`${e.name}的头像`),n&&(n.textContent=e.name),r&&e.titles&&(r.innerHTML=e.titles.map(e=>`<p class="blogger-title">${e}</p>`).join(``));let i=document.querySelector(`.email-link`);i&&e.socialLinks?.email&&(i.title=e.socialLinks.email,i.href=`mailto:${e.socialLinks.email}`);let a=document.querySelector(`.douyin-link`);if(a&&e.socialLinks?.douyin){let t=a.querySelector(`.qr-code-tooltip img`),n=a.querySelector(`.qr-code-tooltip span`);t&&(t.src=e.socialLinks.douyin.qrCode),n&&(n.textContent=`抖音：${e.socialLinks.douyin.name}`)}}function r(e){let t=e.link===`#`;return`
    <a href="${e.link}" class="card ${t?`card-disabled`:``}" data-id="${e.id}">
      <div class="card-header">
        <div class="card-icon">${e.icon}</div>
        <div class="card-item-name"><h2>${e.itemName}</h2></div>
      </div>
      <h3 class="card-title">${e.title}</h3>
      <p class="card-description">${e.description}</p>
      <div class="card-link">
        ${t?`建设中`:`查看详情`}
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M5 12h14M12 5l7 7-7 7"/>
        </svg>
      </div>
    </a>
  `}function i(){let e=document.querySelector(`.cards-grid`);e&&(e.innerHTML=t.map(e=>r(e)).join(``))}function a(e){let t=document.createElement(`div`);t.className=`modal-overlay`,t.innerHTML=`
    <div class="modal">
      <div class="modal-icon">🔨</div>
      <h3 class="modal-title">建设中</h3>
      <p class="modal-message">${e}</p>
      <button class="modal-close">知道了</button>
    </div>
  `,document.body.appendChild(t);let n=t.querySelector(`.modal-close`),r=()=>{t.classList.remove(`active`),setTimeout(()=>{document.body.removeChild(t)},300)};n.addEventListener(`click`,r),t.addEventListener(`click`,e=>{e.target===t&&r()}),setTimeout(()=>{t.classList.add(`active`)},50)}function o(){document.querySelectorAll(`.card`).forEach(e=>{e.addEventListener(`click`,n=>{let r=e.dataset.id,i=t.find(e=>e.id===parseInt(r));i&&i.link===`#`&&(n.preventDefault(),a(`网站正在建设中，敬请期待！`))})})}document.addEventListener(`DOMContentLoaded`,()=>{n(),i(),o()});