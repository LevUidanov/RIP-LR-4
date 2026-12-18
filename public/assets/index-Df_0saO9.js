(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();function e(e,t){let n=t.src||`spartak.png`;e.src=/^images\/[\w.-]+$/i.test(n)||/^https?:\/\//i.test(n)?n:`spartak.png`,e.alt=t.title,e.addEventListener(`error`,()=>{e.src=`spartak.png`},{once:!0})}var t=class{constructor(e){this.parent=e}render(t,n){let r=document.createElement(`article`);r.className=`card player-card`,r.innerHTML=`
            <img class="card-img-top" alt="">
            <div class="card-body">
                <h2 class="card-title h5"></h2>
                <p class="card-text"></p>
                <button type="button" class="btn btn-primary">Подробнее</button>
            </div>
        `,e(r.querySelector(`img`),t),r.querySelector(`h2`).textContent=t.title,r.querySelector(`p`).textContent=t.position,r.querySelector(`button`).onclick=()=>n(t.id),this.parent.append(r)}},n=class{constructor(e){this.parent=e}getHTML(e){return`
                <div id="button-group" class="btn-group mb-4" role="group">${e.map((e,t)=>`<button type="button" class="btn btn-outline-light${t===0?` active`:``}" data-position="${e}">${e}</button>`).join(``)}</div>
            `}addListeners(e){document.getElementById(`button-group`).addEventListener(`click`,e)}render(e,t){let n=this.getHTML(e);this.parent.insertAdjacentHTML(`beforeend`,n),this.addListeners(t)}},r=class{constructor(e){this.parent=e}render(t,n){let r=document.createElement(`article`);r.className=`card player-details`,r.innerHTML=`
            <div class="row g-0">
                <div class="col-md-4"><img class="card-img-side" alt=""></div>
                <div class="col-md-8">
                    <div class="card-body">
                        <h1 class="h4"></h1>
                        <p class="position"></p>
                        <p class="description"></p>
                        <button type="button" class="btn btn-primary">Редактировать</button>
                    </div>
                </div>
            </div>
        `,e(r.querySelector(`img`),t),r.querySelector(`h1`).textContent=t.title,r.querySelector(`.position`).textContent=t.position,r.querySelector(`.description`).textContent=t.text,r.querySelector(`button`).onclick=n,this.parent.append(r)}},i=class{constructor(e){this.parent=e}addListeners(e){document.getElementById(`back-button`).addEventListener(`click`,e)}getHTML(){return`
                <button id="back-button" class="btn btn-primary mb-3" type="button">Назад</button>
            `}render(e){let t=this.getHTML();this.parent.insertAdjacentHTML(`beforeend`,t),this.addListeners(e)}};async function a(e,t={}){let n=await fetch(e,t),r=await n.json();if(!n.ok)throw Error(r?.error||`Ошибка API (HTTP ${n.status}).`);return r}function o(e,t,n){return a(e,{method:t,headers:{"Content-Type":`application/json`},body:JSON.stringify(n)})}var s={get:a,create:(e,t)=>o(e,`POST`,t),update:(e,t)=>o(e,`PATCH`,t)};function c(e){return e instanceof TypeError?`Не удалось связаться с API. Проверьте запуск сервера ЛР-4.`:e.message}var l=`/players`,u={list({title:e=``,position:t=``}={}){let n=new URL(l,window.location.origin);return e.trim()&&n.searchParams.set(`title`,e.trim()),t&&n.searchParams.set(`position`,t),n.pathname+n.search},byId(e){return`${l}/${encodeURIComponent(e)}`}},d=class{constructor(e,t=null){this.parent=e,this.id=t}async render(){let e=this.id!==null;this.parent.innerHTML=`
            <section class="player-form-page">
                <button id="form-back" type="button" class="btn btn-outline-light mb-3">Назад</button>
                <h1>${e?`Редактирование игрока`:`Добавление игрока`}</h1>
                <p role="status"></p>
                <form>
                    <fieldset>
                        <label class="form-label" for="form-name">Имя игрока</label>
                        <input class="form-control mb-3" id="form-name" name="title" required autocomplete="off">
                        <label class="form-label" for="form-position">Позиция</label>
                        <input class="form-control mb-3" id="form-position" name="position" required autocomplete="off">
                        <label class="form-label" for="form-photo">Путь к фотографии</label>
                        <input class="form-control mb-3" id="form-photo" name="src" required autocomplete="off">
                        <label class="form-label" for="form-description">Описание</label>
                        <textarea class="form-control" id="form-description" name="text" rows="4" required></textarea>
                        <button class="btn btn-primary mt-3" type="submit">Сохранить</button>
                    </fieldset>
                </form>
            </section>
        `;let t=this.parent.firstElementChild,n=t.querySelector(`form`),r=t.querySelector(`#form-back`),i=n.querySelector(`fieldset`),a=t.querySelector(`[role="status"]`);if(r.onclick=()=>{e?new f(this.parent,this.id).render():new p(this.parent).render()},n.onsubmit=async o=>{o.preventDefault();let l=Object.fromEntries(new FormData(n));for(let e of Object.keys(l))l[e]=l[e].trim();if(Object.values(l).some(e=>!e))a.textContent=`Заполните все поля.`;else{i.disabled=!0,r.disabled=!0,a.textContent=`Сохранение…`;try{let n=e?await s.update(u.byId(this.id),l):await s.create(u.list(),l);t.isConnected&&new f(this.parent,n.id).render()}catch(e){t.isConnected&&(a.textContent=c(e),i.disabled=!1,r.disabled=!1)}}},e){i.disabled=!0,a.textContent=`Загрузка данных для редактирования…`;try{let e=await s.get(u.byId(this.id));if(!n.isConnected)return;[`title`,`position`,`src`,`text`].forEach(t=>{n.elements.namedItem(t).value=e[t]??``}),i.disabled=!1,a.textContent=``}catch(e){t.isConnected&&(a.textContent=c(e))}}}},f=class{constructor(e,t){this.parent=e,this.id=t}async render(){this.parent.innerHTML=`<section><p role="status">Загрузка игрока…</p></section>`;let e=this.parent.firstElementChild,t=e.querySelector(`[role="status"]`);new i(e).render(()=>new p(this.parent).render()),e.prepend(e.querySelector(`#back-button`));try{let n=await s.get(u.byId(this.id));if(!e.isConnected)return;t.remove(),new r(e).render(n,()=>new d(this.parent,this.id).render())}catch(n){e.isConnected&&(t.textContent=c(n))}}},p=class{constructor(e){this.parent=e,this.position=`Все`,this.pending=null}render(){this.parent.innerHTML=`
            <section>
                <div class="roster-heading mb-3">
                    <h1>ФК Спартак Москва: основной состав</h1>
                    <button id="add-player" class="btn btn-primary" type="button">Добавить игрока</button>
                </div>
                <form id="player-filter" class="player-filter mb-3">
                    <div>
                        <label for="player-name" class="form-label">Имя игрока</label>
                        <input id="player-name" class="form-control" type="search" placeholder="Например, Максименко">
                    </div>
                    <button class="btn btn-outline-light" type="submit">Найти</button>
                </form>
                <div id="player-positions"></div>
                <p id="player-status" role="status"></p>
                <div id="cards"></div>
            </section>
        `,this.cards=this.parent.querySelector(`#cards`),this.status=this.parent.querySelector(`#player-status`),this.nameInput=this.parent.querySelector(`#player-name`),this.parent.querySelector(`#add-player`).onclick=()=>new d(this.parent).render(),this.parent.querySelector(`#player-filter`).onsubmit=e=>{e.preventDefault(),this.loadPlayers()},new n(this.parent.querySelector(`#player-positions`)).render([`Все`,`Вратарь`,`Защитник`,`Полузащитник`,`Нападающий`],e=>{let t=e.target.closest(`button[data-position]`);t&&(this.position=t.dataset.position,e.currentTarget.querySelectorAll(`button`).forEach(e=>{e.classList.toggle(`active`,e===t)}),this.loadPlayers())}),this.loadPlayers()}async loadPlayers(){this.pending?.abort();let e=new AbortController;this.pending=e,this.cards.replaceChildren(),this.status.textContent=`Загрузка состава…`;let n=u.list({title:this.nameInput.value,position:this.position===`Все`?``:this.position});try{let r=await s.get(n,{signal:e.signal});if(!this.cards.isConnected||e.signal.aborted)return;this.status.textContent=r.length?``:`Игроки не найдены.`,r.forEach(e=>{new t(this.cards).render(e,e=>new f(this.parent,e).render())})}catch(t){this.cards.isConnected&&!e.signal.aborted&&(this.status.textContent=c(t))}}};new p(document.getElementById(`root`)).render();