const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/main-CwJU7_EX.js","assets/main-CNSbqiC1.css"])))=>i.map(i=>d[i]);
import{a as e,c as t,i as n,n as r,o as i,r as a,s as o,t as s}from"./index-DpT-VQmZ.js";async function c(e){let t=await fetch(e);if(!t.ok)throw Error(`지도 데이터 연결 실패`);let n=await t.arrayBuffer();return new Uint8Array(n)[0]===31?new Response(new Blob([n]).stream().pipeThrough(new DecompressionStream(`gzip`))).arrayBuffer():n}var l=e=>new URL(`/itinerary-atlas/maps/`+e+`.bin`,location.origin).href,u,d,f=0,p=new Map;function m(e,t){return u||(u=new Worker(new URL(`/itinerary-atlas/assets/road-worker-JCtEJqHI.js`,``+import.meta.url),{type:`module`}),u.onmessage=({data:{id:e,result:t}})=>{p.get(e)?.(t)},u.onerror=()=>{for(let e of p.values())e({error:`도로 데이터 로드 실패`});u.terminate(),u=null}),new Promise((n,r)=>{t?.throwIfAborted();let i=++f,a=()=>{p.delete(i),r(t.reason)};t?.addEventListener(`abort`,a,{once:!0}),p.set(i,e=>{p.delete(i),t?.removeEventListener(`abort`,a),n(e)}),u.postMessage({id:i,data:e,file:l(`roads`)})})}async function h(e,t={}){if(e===`/api/leg`)return Response.json(await m(JSON.parse(t.body),t.signal));if(!e.startsWith(`/api/search?`))throw Error(`Unknown API`);let n=new URL(e,location.origin).searchParams.get(`q`).trim().toLowerCase();d??=c(l(`names`)).then(e=>new TextDecoder().decode(e).trim().split(`
`).map(e=>JSON.parse(e))).catch(e=>{throw d=null,e});let r=(await d).filter(([e])=>e.toLowerCase().includes(n)).sort((e,t)=>e[0].length-t[0].length).slice(0,12);return Response.json(r.map(([e,t,n,r,i])=>({name:e,lat:t,lng:n,external_id:r,address:i})))}var g=new Map;async function _(e,t,n){let r=Math.min(12,e),i=2**(e-r),a=Math.floor(t/i),o=Math.floor(n/i),s=[r,a,o].join(`-`),u=e=>Math.floor((e+180)/360*2**r),d=e=>Math.floor((1-Math.asinh(Math.tan(e*Math.PI/180))/Math.PI)/2*2**r);if(a<u(100.38)||a>u(101.23)||o<d(13.91)||o>d(12.65))return[];g.has(s)||(g.size>=12&&g.delete(g.keys().next().value),g.set(s,c(l(s)).then(e=>JSON.parse(new TextDecoder().decode(e))).catch(e=>{throw g.delete(s),e})));let f=await g.get(s);if(e<12)return f;let p=262144/i,m=t%i*p,h=n%i*p,_=[];for(let t of f){if(e<({street:14,foot:16,rail:13}[t.tags.k]||0))continue;if(!t.bounds){let e=1/0,n=-1/0,r=1/0,i=-1/0;for(let a of t.geometry)for(let[t,o]of a)e=Math.min(t,e),n=Math.max(t,n),r=Math.min(o,r),i=Math.max(o,i);t.bounds=[e,n,r,i]}let[n,r,i,a]=t.bounds;n>m+p||r<m||i>h+p||a<h||_.push({tags:t.tags,geometry:t.geometry.map(e=>e.map(([e,t])=>[(e-m)*4096/p,(t-h)*4096/p]))})}return _}var v=t([i().min(-180).max(180),i().min(-90).max(90)]).transform(([e,t])=>({lng:e,lat:t}));o({paths:e(o({distance:i().nonnegative(),time:i().nonnegative(),points:o({coordinates:e(v).min(2)}),snapped_waypoints:o({coordinates:t([v,v])})})).min(1)});function y(e){return e.lat>=12.65&&e.lat<=13.91&&e.lng>=100.38&&e.lng<=101.23}function b(e,t,n){let r=new Map(e.places.map(e=>[e.id,e])),i=e=>{let t=r.get(String(e));if(!t)return{name:`장소 미지정`};if(t.lat!=null&&t.lng!=null)return{id:t.id,name:t.name,point:{lat:t.lat,lng:t.lng},source:`일정에 저장된 핀`};let i=n[String(t.legacy_key)];return i?{id:t.id,name:t.name,point:{lat:i[0],lng:i[1]},source:i[2]}:{id:t.id,name:t.name}},a=e.routes.filter(e=>e.day_id===t).sort((e,t)=>e.seq-t.seq);if(a.length&&!a.some(e=>e.stale))return a.flatMap(t=>{let n=t.detail??{},r=n.k??``,a=n.time??``,o=i(t.from_place),s=i(t.to_place),c=String(t.mode),l;if(/항공|엘리베이터|보트|페리|MRT/.test(c)?l=`도로 계산 제외`:[`A-EB`,`EB-A`,`A-C`,`L-LR`,`U-TK`].includes(r)?l=`시설 내부 이동`:o.point&&s.point||(l=`위치 또는 픽업 지점 확인 필요`),r===`SH-Y`){let t=i(e.places.find(e=>e.legacy_key===`WS`)?.id);return[{a:o,b:t,mode:`도보 · 출구까지`,profile:`walk`,time:``},{a:t,b:s,mode:`택시 · 두 구간 합산 예산`,profile:`drive`,time:a}]}let u=l?void 0:[`도보`,`walk`].includes(c)?`walk`:/택시|전용차|Grab|픽업|투어 밴|^drive$/.test(c)?`drive`:void 0;return[{a:o,b:s,mode:c,time:a,profile:u,reason:u?void 0:l||`이동 방식 확인 필요`}]});let o=e.items.filter(e=>e.day_id===t&&e.status!==`task`).flatMap(e=>{let t=e.metadata.stops;return e.place_id?(Array.isArray(t)&&t[0]===e.place_id?t:[e.place_id]).map(i):[{name:e.title}]});return o.slice(1).map((e,t)=>{let n=o[t],r=new Set(a.filter(t=>t.from_place&&t.to_place&&t.from_place===n.id&&t.to_place===e.id).map(e=>String(e.mode))),i=r.size===1?[...r][0]:`이동 방식 선택`,s=!n.point||!e.point?void 0:[`도보`,`walk`].includes(i)?`walk`:[`drive`,`전용차`,`Grab`,`택시`].includes(i)?`drive`:void 0;return{a:n,b:e,mode:i,time:``,profile:s,reason:s?void 0:`순서 변경 · 이동 방식 확인 필요`}})}function x(e){let t=new Map(e.places.map(e=>[e.id,e])),n=e.days.map(n=>{let r=e.items.filter(e=>e.day_id===n.id&&e.status!==`task`),i=b(e,n.id,{}).map(t=>t.profile||t.mode!==`이동 방식 선택`||!t.a.point||!t.b.point?t:!y(t.a.point)||!y(t.b.point)?{...t,reason:`지도 범위 밖`}:t.a.id===t.b.id?{...t,reason:`같은 장소`}:e.routes.filter(e=>e.from_place===t.a.id&&e.to_place===t.b.id).length||e.routes.filter(e=>[e.from_place,e.to_place].some(e=>e===t.a.id||e===t.b.id)).some(e=>/항공|페리|보트|픽업|투어 밴|MRT|transit/.test(String(e.mode)))?t:{...t,profile:`drive`,reason:void 0,mode:`차량 가정`}),a=[];if(!i.length&&r.length===1){let e=t.get(r[0].place_id??``);e&&e.lat!=null&&e.lng!=null&&y({lat:e.lat,lng:e.lng})&&a.push({name:e.name,point:{lat:e.lat,lng:e.lng}})}return{date:n.local_date,legs:i,single:a}});return{revision:e.trip.revision,days:n}}var S=`<!doctype html>
<html lang="ko">
  <meta charset="utf-8" /><meta
    name="viewport"
    content="width=device-width,initial-scale=1,viewport-fit=cover"
  /><link rel="icon" href="data:," /><title>태국 여행 · 이동 동선</title>
  <body>
    <header>
      <strong>방콕 → 파타야</strong
      ><select id="date" aria-label="날짜"></select
      ><button id="fit">하루 전체</button><button id="reset">원래 동선</button>
    </header>
    <main>
      <div id="map" aria-label="도로 경로 지도"></div>
      <aside>
        <section>
          <strong id="summary" aria-live="polite"></strong>
          <small
            >도로망 추정치 · 실시간 교통, 대기, 시설 내부 이동 제외<br />핀은
            대표 위치이며 실제 승하차 지점과 다를 수 있어요.</small
          >
        </section>
        <div id="tools" hidden>
          <div id="title"></div>
          <div id="actions">
            <select id="mode" aria-label="이동 방식">
              <option value="">수단 선택</option>
              <option value="drive">차량</option>
              <option value="walk">도보</option>
            </select>
            <select id="endpoint" aria-label="위치 변경">
              <option value="a">출발지</option>
              <option value="b">도착지</option></select
            ><button id="pick">지도에서 지정</button>
          </div>
          <select id="saved" aria-label="여행 장소에서 선택"></select>
          <form>
            <input
              placeholder="영문·태국어로 장소 찾기"
              aria-label="장소 검색"
              required
            /><button>검색</button>
          </form>
          <div id="results"></div>
          <small id="hint">이 구간만 미리 봅니다. 원본은 바뀌지 않아요.</small>
        </div>
        <nav id="legs"></nav>
      </aside>
    </main>
    <script type="module" src="/main.js"><\/script>
  </body>
</html>
`,C=e=>document.getElementById(e);function w(e,t){let n=document.createElement(`button`);return n.textContent=e,n.onclick=t,n}async function T(e,t,i){let o=new DOMParser().parseFromString(S,`text/html`);document.body.replaceChildren(o.querySelector(`header`),o.querySelector(`main`)),document.querySelector(`aside`).insertAdjacentHTML(`afterbegin`,`
 <section id="collab">
 <a href="/itinerary-atlas/">내 여행</a> · <span id="sync" role="status">동기화 중</span>
 <details open><summary>공동 일정 편집</summary>
 <small>이 목록의 수정은 모든 멤버에게 저장됩니다. 아래 경로 수단과 핀 변경은 개인 미리보기입니다.</small>
 <div id="rows"></div>
 <div id="write" hidden>
 <form id="find"><input aria-label="공동 장소 검색" placeholder="영문·태국어 장소명" required><button>찾기</button></form>
 <div id="hits"></div>
 <select id="places" aria-label="저장한 장소"></select><button id="append">일정에 추가</button>
 </div>
 <button id="share" hidden>편집자 초대 링크 만들기</button>
 <input id="invitation" aria-label="초대 링크" readonly hidden><button id="copyInvite" hidden>초대 링크 복사</button>
 <div role="alert" id="error"></div>
 </details></section>`);let{applyPlan:c,clearPlan:l}=await s(async()=>{let{applyPlan:e,clearPlan:t}=await import(`./main-CwJU7_EX.js`);return{applyPlan:e,clearPlan:t}},__vite__mapDeps([0,1])),u=C(`date`),d=C(`places`),f=C(`sync`),p=C(`error`),m=!1,g=!1,_=0,v=!1,y,b;b=a(e,t,i,O,e=>{_=Object.keys(e).length,E()},e=>{v=e,E()});let T=b.replica;function E(){if(m||!b?.replica.base)return;let e=b.replica;f.textContent=(e.pending?`저장 중`:e.stale?`재동기화 중`:v?`실시간 · 접속 `+_:`재연결 중`)+` · v`+e.base.trip.revision}function D(){m||(m=!0,y?.abort(),l(),document.title=`내 여행`,document.body.innerHTML=`<a href="/itinerary-atlas/">여행 접근이 종료됐어요. 내 여행으로 돌아가기</a>`,b.close())}function O(){if(m)return;let e=T.view;if(!e){!T.stale||!document.querySelector(`#sync`)||f.dataset.loaded?D():f.textContent=`연결 재시도 중`;return}let t=e.members.find(e=>e.user_id===i)?.role;if(!t)return D();f.dataset.loaded=`1`,document.title=e.trip.title+` · 공동 지도`,document.querySelector(`header strong`).textContent=e.trip.title,E(),c(x(e));let r=t!==`viewer`&&!g&&!T.stale&&!T.pending&&!T.acknowledged;if(C(`write`).hidden=t===`viewer`,C(`share`).hidden=t!==`owner`,t!==`owner`){let e=C(`invitation`);e.value=``,e.hidden=!0,C(`copyInvite`).hidden=!0}let a=e.days.find(e=>e.local_date===u.value);if(!a)return;let o=e.items.filter(e=>e.day_id===a.id),s=C(`rows`);s.replaceChildren(),o.forEach((t,i)=>{let c=document.createElement(`div`),l=document.createElement(`span`);if(l.textContent=[[t.start_local,t.end_local].filter(Boolean).map(e=>e.slice(0,5)).join(`–`)||String(i+1)+`.`,t.title,{confirmed:`확정`,idea:`제안`,task:`할 일`}[t.status]].join(` · `),t.notes){let e=document.createElement(`details`),n=document.createElement(`summary`);n.textContent=`메모`,e.append(n,document.createTextNode(t.notes)),l.append(e)}if(c.append(l),r){let r=w(`↑`,()=>k(n(e,t.id,a.id,i-1))),s=w(`↓`,()=>k(n(e,t.id,a.id,i+1)));r.disabled=!i,s.disabled=i===o.length-1,r.ariaLabel=t.title+` 위로`,s.ariaLabel=t.title+` 아래로`;let l=document.createElement(`select`);l.ariaLabel=t.title+` 날짜 이동`;for(let t of e.days)l.add(new Option(t.local_date.slice(5),t.id));if(l.value=a.id,l.onchange=()=>k(n(e,t.id,l.value,e.items.filter(e=>e.day_id===l.value).length)),c.append(r,s,l),t.status!==`task`){let n=document.createElement(`select`);n.ariaLabel=t.title+` 장소 변경`,n.add(new Option(`장소 변경`,``));for(let r of e.places)r.lat!=null&&r.lng!=null&&r.id!==t.place_id&&n.add(new Option(r.name,r.id));n.onchange=()=>{let r=e.places.find(e=>e.id===n.value);r&&k({op:`edit`,id:t.id,version:t.version,patch:{place_id:r.id,...t.title===e.places.find(e=>e.id===t.place_id)?.name?{title:r.name}:{}}})},n.length>1&&c.append(n)}}s.append(c)});let l=d.value;d.replaceChildren(...e.places.filter(e=>e.lat!=null&&e.lng!=null).map(e=>new Option(e.name,e.id))),[...d.options].some(e=>e.value===l)&&(d.value=l),C(`append`).disabled=!r||!d.value,C(`append`).onclick=()=>{let t=e.places.find(e=>e.id===d.value);if(t)return k({op:`create`,day_id:a.id,before:null,revision:e.trip.revision,patch:{title:t.name,place_id:t.id}})}}async function k(e){if(!(m||g||T.stale)){g=!0,p.textContent=``;try{await T.change(e)}catch{p.textContent=`저장 결과를 확인하지 못했어요. 최신 순서와 연결 상태를 확인하세요.`}finally{g=!1,O()}}}u.addEventListener(`change`,O),window.addEventListener(`hashchange`,O),C(`find`).onsubmit=async e=>{e.preventDefault(),y?.abort();let t=y=new AbortController,n=document.querySelector(`#find input`).value.trim(),r=C(`hits`);r.replaceChildren();try{let e=await(await h(`/api/search?q=`+encodeURIComponent(n),{signal:t.signal})).json();if(t.signal.aborted)return;e.length||(r.textContent=`검색 결과가 없어요.`);for(let{name:t,lat:n,lng:i,external_id:a}of e)r.append(w(t+` · 여행에 저장`,async()=>{r.replaceChildren(),T.base?.places.some(e=>e.provider===`osm`&&e.external_id===a)||await k({op:`save_place`,name:t,lat:n,lng:i,provider:`osm`,external_id:a});let e=T.base?.places.find(e=>e.external_id===a);e&&(d.value=e.id)}))}catch{t.signal.aborted||(r.textContent=`지도 서버 연결을 확인하세요.`)}},C(`share`).onclick=async()=>{let n=C(`invitation`);try{let i=await r(e,t,`editor`);if(m||C(`share`).hidden)return;n.value=i.url,n.hidden=!1;let a=C(`copyInvite`);a.hidden=!1,a.textContent=`초대 링크 복사`,a.onclick=async()=>{try{await navigator.clipboard.writeText(n.value),a.textContent=`복사됨 · 48시간 내 한 번 사용`}catch{n.select()}},n.select()}catch{p.textContent=`초대 링크 생성 실패`}}}export{T as mount,_ as n,h as t};