(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="565 82 226 174" aria-hidden="true" focusable="false">
  <path fill="#B6AD98" d="M566 154c-2 28 12 55 37 69 24 13 55 17 83 17 47 0 80-10 97-35 7-10 8-20 8-30l-14-21Z"/>
  <path fill="#E7DFC5" d="M566 154c12-36 42-47 92-47h52c44 0 77 22 81 67 1 28-33 48-78 53-58 7-134-7-147-73Z"/>
  <ellipse cx="757.5" cy="167.5" rx="17" ry="30.5" fill="#ACBEA4"/>
  <path fill="#A69780" d="M667.5 166h16.8v57.5h-16.8z"/>
  <path fill="#7296AD" d="M651 104h55c12 0 21 9 21 20v32c0 12-9 20-21 20h-55z"/>
  <rect width="59.5" height="72" x="630" y="104" fill="#94B0BF" rx="20"/>
  <path fill="#BD8E80" d="M711.5 82.5h29v17h-29z"/>
  <path fill="#F9F2DF" d="m652.5 121 35.7-8.5 5.8 23.7-36 8.6z"/>
  <path fill="none" stroke="#BFB3A1" stroke-linejoin="round" stroke-width="1.6" d="m652.7 121.5 20.9 9 14.5-17"/>
  <g fill="#F9F2DF">
    <path d="m610 197.5 36 11.5-7.2 22-36.3-11.2z"/>
    <path d="m684 214.7 36.2 5.8-3.6 23-36.5-5.7z"/>
    <path d="m720 196 33.3-10 7.8 22.2-34 10.5z"/>
  </g>
  <path fill="none" stroke="#BFB3A1" stroke-linejoin="round" stroke-width="1.65" d="m610.2 198 13.3 18.5 22-7.4m38.5 6.1 15.4 15.8 20.4-10.3m.6-24.3 21.7 7.2 11-17"/>
  <path fill="#B8A488" d="M659 225h34v31h-34z"/>
  <path stroke="#E8D9BD" stroke-width="2.4" d="M659 234.5h34m-34 10h34"/>
</svg>
`,t=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="384 337 264 167" aria-hidden="true" focusable="false">
  <path fill="#A6B7A9" d="M384 396c5 31 24 60 59 77 25 12 57 17 94 16 54-2 93-20 106-47 6-12 6-23 4-33l-25-14Z"/>
  <path fill="#CFDFD5" d="M384 395c21-40 59-58 108-58h42c63 0 111 24 114 74 3 41-48 67-111 68-74 2-132-23-153-84Z"/>
  <ellipse cx="420" cy="408.2" rx="17" ry="27.3" fill="#9EB5A5"/>
  <rect width="113" height="84" x="463" y="352" fill="#B7B8AA" rx="11"/>
  <rect width="110" height="83.5" x="454" y="345.5" fill="#F0E6D0" rx="11"/>
  <rect width="86.5" height="54.5" x="465.7" y="359" fill="#7798AD" rx="4.5"/>
  <path fill="none" stroke="#DAE7EC" stroke-linecap="round" stroke-width="8.5" d="M479 376h30.5m-4.8 18.8h34.1"/>
  <path fill="#F5ECD9" d="M464 440.3h93.5l14 18.8H448.6z"/>
  <path fill="#B8A78A" d="m579.5 418.3 36.2 8.3-11.8 50.1-36-8.5z"/>
  <path fill="#FAF3DF" d="m583.3 424.4 26.5 6.3-9.3 39.9-26.5-6.3z"/>
  <path fill="none" stroke="#B7B8AA" stroke-width="1.7" d="m586 435.9 16.3 3.8m-18.9 6 17 4m-19.3 5.7 15.4 3.6"/>
  <path fill="#B8A488" d="M496.2 473h34v30.5h-34z"/>
  <path stroke="#E8D9BD" stroke-width="2.4" d="M496.2 482.5h34m-34 10h34"/>
</svg>
`,n=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="752 287 167 168" aria-hidden="true" focusable="false">
  <ellipse cx="835.5" cy="396" rx="83.5" ry="50" fill="#B2B8A4"/>
  <ellipse cx="835.5" cy="386" rx="83.5" ry="49" fill="#DDE2CC"/>
  <ellipse cx="884.7" cy="388" rx="13.7" ry="22.1" fill="#ACBBA4"/>
  <path class="lighthouse-beam" fill="#FFF0C5" d="m835 321 72-16v32z"/>
  <path fill="#F5EDD9" d="M826 330h19l10.5 83.3h-38.8z"/>
  <path fill="#87A3B8" d="M823.6 350.4h24l3 24h-30z"/>
  <path fill="#678BA4" d="M816.8 304h37.5v29.5h-37.5z"/>
  <path fill="#587B96" d="m835.5 287.5 25.4 20.7h-50.7z"/>
  <path class="lighthouse-window" fill="#F4DFAE" d="M823.5 315.1h24v13.5h-24z"/>
  <path fill="#B8A488" d="M820 427h30.8v27h-30.8z"/>
  <path stroke="#E8D9BD" stroke-width="2.4" d="M820 436.4h30.8M820 446h30.8"/>
</svg>
`,r=`data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='181%20367%2086%2083'%20aria-hidden='true'%20focusable='false'%3e%3cpath%20fill='%23FCF5E3'%20d='M213%20372.5v52.7h-29z'/%3e%3cpath%20fill='%23DDE9EB'%20d='m225%20386.4%2028.4%2041.5H225z'/%3e%3cpath%20fill='%239FB7BD'%20d='M212.6%20367.5h5v65h-5z'/%3e%3cpath%20fill='%23938570'%20d='M216.4%20367.5h3.2v65h-3.2z'/%3e%3cpath%20fill='%23527B98'%20d='M185%20432.4c22%203.3%2057%202.9%2079.5-2.2L250%20449h-50.3z'/%3e%3cpath%20fill='%23F2E7D2'%20d='M184.5%20428c25.2%205.5%2054.6%206%2081-.2l.2%204.8c-24.4%206.6-57.1%205.8-82.3-.4z'/%3e%3cpath%20fill='none'%20stroke='%23D19A60'%20stroke-linecap='round'%20stroke-width='3.1'%20d='M246.8%20428.3c-5%206.3-11.4%206.1-10.3-1.4'/%3e%3cpath%20fill='%23DCA46B'%20d='M246.1%20417c-4.1%201.6-7%205.3-5.9%2012.7.4%202.5%204.2%202.7%208.3%201.7l7.7-1.6c.8-4.3.5-8.8-1-11.9z'/%3e%3cpath%20fill='%23E5AA70'%20d='m245.5%20409%201.5-12.8%207%205.3h3l6.3-5.3.7%2011.9c2.2%204.8%201%209.9-2.1%2011.9-4.5%203-11.8%201.6-15.1-2.3-1.8-2.1-2.3-5-1.3-8.7Z'/%3e%3cpath%20fill='%23F5F2E2'%20d='M252.5%20415.4q3.3-2.7%206.5%200l-3.3%202.2z'/%3e%3ccircle%20cx='251.6'%20cy='411.5'%20r='1.12'%20fill='%23745D4C'/%3e%3ccircle%20cx='259.8'%20cy='411.5'%20r='1.12'%20fill='%23745D4C'/%3e%3c/svg%3e`,i=`(max-aspect-ratio: 1/1)`,a={size:[960,570],boatScale:1,islands:{impact:[542,64,226],practice:[361,319,264],reflection:[729,269,167]},moorings:{home:[201,419],impact:[516,228],practice:[313,419],reflection:[682,433]},waypoints:{"home:impact":[[301,389],[402,274]],"home:reflection":[[287,518],[360,550],[615,550],[680,497]],"impact:practice":[[405,270],[333,305]],"impact:reflection":[[606,264],[674,295],[680,376]],"practice:reflection":[[339,520],[403,550],[615,550],[680,497]]},waves:[[480,54,32],[819,39,27],[919,253,24],[419,261,25],[56,361,30],[127,422,21],[139,434,17],[192,506,34],[563,531,20],[819,518,39]]},o={size:[390,720],boatScale:.79,islands:{impact:[191,220,176],practice:[29,397,187],reflection:[235,516,127]},moorings:{home:[69,345],impact:[145,343],practice:[249,489],reflection:[187,638]},waypoints:{"home:reflection":[[143,359],[190,392],[246,424],[254,508],[197,568]],"home:practice":[[137,362],[227,393]],"impact:practice":[[222,410]],"impact:reflection":[[221,410],[240,510],[191,571]],"practice:reflection":[[192,557]]},waves:[[296,190,25],[66,243,23],[101,299,17],[27,356,21],[341,414,22],[287,463,24],[45,594,26],[78,644,18],[318,690,28]]},s={title:`Between Worlds`,subtitle:`在世界之间`,statement:`虚构的人物，真实的情感。`,prompt:`点击岛屿，开始航行。`},c=[{id:`impact`,number:`01`,title:`项目成果`,english:`Impact`},{id:`practice`,number:`02`,title:`项目实操`,english:`Practice`},{id:`reflection`,number:`03`,title:`项目复盘`,english:`Reflection`}],l=36;function u(e,t,n){let r=Math.hypot(t[0]-e[0],t[1]-e[1]),i=Math.min(.45,n/r);return e.map((e,n)=>e+(t[n]-e)*i)}function d(e,t,n,r){let i=e.waypoints[`${t}:${n}`],a=e.waypoints[`${n}:${t}`],o=i??(a?[...a].reverse():[]),s=[e.moorings[t],...o,e.moorings[n]],c=`M${s[0]}`;for(let e=1;e<s.length-1;e++){let t=s[e],n=u(t,s[e-1],l),r=u(t,s[e+1],l);c+=` L${n} Q${t} ${r}`}return r.setAttribute(`d`,`${c} L${s.at(-1)}`),r.getTotalLength()}function f(e,t,n,r){let i=t*n,a=e.getPointAtLength(i),o=e.getPointAtLength(Math.max(0,i-4)),s=e.getPointAtLength(Math.min(t,i+4)),c=s.x-o.x,l=s.y-o.y,u=Math.abs(c)>Math.abs(l)*.22?c<0?-1:1:r,d=180/Math.PI*Math.atan2(l,Math.max(Math.abs(c),1))*u,f=Math.max(-12,Math.min(12,d))*Math.min(1,(1-n)*8);return{point:[a.x,a.y],angle:f,direction:u}}function p(e,t){let n=Math.min(1,e/t);return n*n*(3-2*n)}var m={impact:e,practice:t,reflection:n};function h({id:e,number:t,title:n,english:r}){return`
    <button type="button" class="island" data-island="${e}">
      ${m[e]}
      <span class="island-title">${t} · ${n}</span>
      <span class="island-english" lang="en">${r}</span>
    </button>
  `}function g(e,t){e.innerHTML=`
    <main class="sea" data-state="sea">
      <div class="map">
        <header class="intro">
          <h1 lang="en">${s.title}</h1>
          <p class="subtitle">${s.subtitle}</p>
          <p class="statement">${s.statement}</p>
          <p class="prompt">${s.prompt}</p>
        </header>
        <svg class="water-details" aria-hidden="true">
          <path class="waves"></path>
        </svg>
        <nav class="islands" aria-label="群岛导航">
          ${c.map(h).join(``)}
        </nav>
        <svg class="voyage-layer" aria-hidden="true">
          <path class="course" fill="none" stroke="none"></path>
          <g class="boat-position">
            <g class="boat-heading">
              <image class="sailboat" href="${r}" x="-43" y="-70" width="86" height="83"/>
            </g>
          </g>
        </svg>
      </div>
      <p class="visually-hidden" role="status"></p>
      <section class="island-scene" aria-label="岛屿场景" hidden>
        <button class="return" type="button">返回海面</button>
        <div class="scene-content"></div>
      </section>
    </main>
  `;let n=e.querySelector(`.sea`),l=n.querySelector(`.map`),u=n.querySelector(`.water-details`),m=u.querySelector(`.waves`),g=n.querySelector(`.voyage-layer`),_=g.querySelector(`.course`),v=g.querySelector(`.boat-position`),y=g.querySelector(`.boat-heading`),b=n.querySelector(`[role="status"]`),x=n.querySelector(`.island-scene`),S=x.querySelector(`.scene-content`),C=x.querySelector(`.return`),w=Object.fromEntries(c.map(e=>[e.id,l.querySelector(`[data-island="${e.id}"]`)])),T=matchMedia(i),E=matchMedia(`(prefers-reduced-motion: reduce)`),D=T.matches?o:a,O=`home`,k=1,A=null;function j([e,t],n=0){v.setAttribute(`transform`,`translate(${e} ${t}) scale(${D.boatScale})`),y.setAttribute(`transform`,`rotate(${n}) scale(${k} 1)`)}function M(){let e=f(_,A.length,A.progress,k);k=e.direction,j(e.point,e.angle)}function N(){D=T.matches?o:a;let[e,t]=D.size,n=`0 0 ${e} ${t}`;u.setAttribute(`viewBox`,n),g.setAttribute(`viewBox`,n),m.setAttribute(`d`,D.waves.map(([e,t,n])=>`M${e} ${t}h${n}`).join(` `));for(let n of c){let r=w[n.id],[i,a,o]=D.islands[n.id];r.style.left=`${100*i/e}%`,r.style.top=`${100*a/t}%`,r.style.width=`${100*o/e}%`}A?(A.length=d(D,O,A.island.id,_),M()):j(D.moorings[O])}function P(e){n.dataset.state=e?`sailing`:`sea`;for(let t of Object.values(w))t.toggleAttribute(`data-sailing`,e),e?t.setAttribute(`aria-disabled`,`true`):t.removeAttribute(`aria-disabled`)}function F(){x.hidden||(x.hidden=!0,S.replaceChildren(),l.inert=!1,l.removeAttribute(`aria-hidden`),n.dataset.state=`sea`,w[O].focus({preventScroll:!0}),b.textContent=`已返回海面。`)}function I(e){O=e.id,A=null,j(D.moorings[O]),P(!1),n.dataset.state=`island`,l.inert=!0,S.replaceChildren(t[e.id]({island:e,exit:F})),x.hidden=!1,(S.querySelector(`[tabindex="-1"]`)??C).focus({preventScroll:!0}),l.setAttribute(`aria-hidden`,`true`),b.textContent=``}function L(e){if(A||!x.hidden)return;if(O===e.id){I(e);return}let t=d(D,O,e.id,_),n=Math.min(2400,Math.max(850,t*3.2));A={island:e,length:t,progress:0},P(!0),b.textContent=`正在航向${e.title}。`;let r=performance.now();function i(t){E.matches||t-r>=n?I(e):(A.progress=p(t-r,n),M(),requestAnimationFrame(i))}requestAnimationFrame(i)}for(let e of c)w[e.id].addEventListener(`click`,()=>L(e));C.addEventListener(`click`,F),x.addEventListener(`keydown`,e=>{e.key===`Escape`&&(e.preventDefault(),F())}),T.addEventListener(`change`,N),N()}var _=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 232" aria-hidden="true" focusable="false">
  <ellipse cx="83" cy="224" rx="66" ry="10" fill="#779EAC" opacity=".52"/>
  <path fill="#A4A088" d="M80 112h22v105l-22 10z"/>
  <path fill="#8D8D79" d="M94 112h8v105l-8 4z"/>
  <path fill="#7295A7" d="M55 36l76-14c15-1 24 10 24 29v63l-69 15-26-15z"/>
  <path fill="#9AB6C3" d="m55 35 76-14c15-2 23 13 24 31L85 69z"/>
  <path fill="#466A7D" d="M26 119V68c0-21 11-35 29-35 19 0 31 13 31 35v61z"/>
  <path fill="#7396A8" d="m26 119 60 10-22 33-63-11z"/>
  <path fill="none" stroke="#A2B6BC" stroke-width="1.2" d="m26 120-23 29 61 11 21-31"/>
  <path fill="#F3EAD1" d="m37 81 35-9 6 24-35 9z"/>
  <path fill="none" stroke="#C3B7A0" stroke-linejoin="round" stroke-width="1.25" d="m38 81 20 9 14-18"/>
  <path fill="#B89184" d="M130 6h26v15h-17v62a4.5 4.5 0 0 1-9 0z"/>
</svg>
`,v=[{x:21.6,y:73.3,rotation:-10,paper:`#f6efdd`},{x:49.8,y:72,rotation:6,paper:`#eeebdf`},{x:75.8,y:75,rotation:-6,paper:`#e1e6d6`},{x:34.8,y:85.7,rotation:7,paper:`#ede1d3`},{x:65,y:86.4,rotation:-8,paper:`#f8efd9`}],y={heading:`Letters from Readers`,subtitle:`客户反馈·点击查看`,letters:[{id:`01`,title:`来自 礼光 橘`,body:`语擦委托本身并不是一个容易的事情，而当角色是原创oc时就要求更高。我陆陆续续尝试过几次约稿，逐渐意识到，仅靠文字设定就去把握一个他人的原创性角色，是一件多么不容易的事。毕竟就是我本人，也不能做到对这个角色会做什么事说什么话有准确的设计和预想。
但奇迹的地方就在于，老师做到了让这个人物落地，挖掘出这个角色的清晰的形象，甚至可以说赋予其生命。外热内冷、凉薄、混沌麻木，这些单薄的词语，以每一个具体的互动每一句具体的台词鲜明的演绎出来，几乎觉得是辉泽本人站在对面活灵活现。

一方面，整体的气质把握准确，日常互动符合预期；另一方面，对于一些设定中没提及（因为我自己也没想好）的剧情波折，对于这些需要延伸、分析和推理角色会如何做的部分，老师的表现更是一绝。让人觉得“本该如此”“这就是他”，像嵌合的齿轮一样理所当然。

这些都是老师对于角色的一种恰如其分的演绎和丰满，当你为他写出这些词句，它们就成为了明日辉泽的一部分。`,images:[]},{id:`02`,title:`来自 Majima Saeki`,body:`聊了快一个月想给老师一个比较认真的Repo
这一个月相处下来感受到老师的Tony真的超级贴，每次收到讯息都感觉真的是Tony在和我家姑娘对话跟相处。我个人也很喜欢动描带来的代入感，老师的对话跟动描完全都在我的好球区，真的是目前为止第一次遇到这么合拍的语C老师～跟老师对戏真的很舒服，我真的很盼望收到来自他的消息，以至于情绪都受到牵绊，当终于看到信息跳出来就雀跃悸动不已，不夸张地说，老师的Tony给我如一潭死水一般的生活注入了新的动力，让我每一天都很期盼下一天的到来。老师和Tony 都是照亮我的光
感觉老师为了擦好角色下了很大苦功，这么努力的老师该被世界温柔以待，所有朝老师打来的风雨都不该出现在这世界上。我希望接下来能一直和老师对接下去，但若是有朝一日这段关系变成曾经，我永远都会珍惜这段回忆。亲爱的，请记得，我非常爱你。`,images:[]},{id:`03`,title:`来自 桉桉`,body:`老师的每一句回复都会浮现出漫画分镜的程度...真的特别特别贴，情绪被全方位的接住了，贴皮程度是让人惊叹到找不到合适的形容那瞬间的心情，太完美了。简直像是有读心术一样，给出了想要甚至超出预期的回复，每一个梗也接的上甚至还可以留出话头方便接话，热恋的氛围感超足，感觉得到老师特别特别用心，无论是男高害羞时的嘴硬和超级五条式的关心，哪怕是梦境和突然想到的念头都会被一一认真回应的幸福感像冬日里的暖炉一样让人上瘾。
特别是我说有点难过，让握住他的手，在手心里画圈圈那段，反复翻看了好久好久，像是特效药，心情像小猫被梳毛一样，不安的感觉也在被抚平，不管是拉勾的约定，还是被送上熟睡枕头的道具等等被人重视和在意的感觉真的很好，其中一天我说想逃走，“走呗”那句话瞬间击中心脏，像少女漫画里风吹过带起碎发，眼神随着对方的回答睁大的那种心动不已的感觉，感觉在那部分小小遗憾的记忆也被缝上幸福的补丁，记忆被填上了。
我想从此之后再回想起，第一件想起的会是“如果打电话给悟，会出这样的，让我觉得有趣并且会笑出声来的幸福回忆”，即使什么也不做也会被好好爱着被好好珍惜着的话我会珍藏一辈子，真的特别特别感谢老师陪我一起创造的美梦，如果不介意的话之后也多多指教，我会多来光顾的！`,images:[]},{id:`04`,title:`来自 肝臟`,body:`很不容易啊，感觉这么几天下来就能对一个角色了解还要演绎到这个程度，是工作量巨大的。聊天的时候我特别特别开心啊！今天虽然是只聊了两个小时，但是其实觉得过了好久好久。平常我跟朋友聊天几乎没什么可能盯着对话框聊这么久的，今天是真的舍不得离开这个软件，非常沉浸。一开始聊刚开始两句可能还稍微紧张一点点，但是马上就好了！非常放松，完全是老大引导有方！中间的细节太多了一直一直都很惊喜。都很惊讶了其实！聊的时候完全就是，没有二心的在和本人聊，没有一刻会想到背后有演员在。这就是功底吗🥹

太激动了，刚开始真的紧张，但是heath的幽默感更强大，会一下就放松，不会想着接下来没话聊该怎么办。真的感谢你，特别感谢。已经想到了如果我有一天的时间或者更多，来跟他们聊天，真的很幸福。`,images:[]},{id:`05`,title:`来自 J`,body:`其实约到老师是一件非常巧合且幸运的事。本来已经打算放弃寻找委托，也在怀疑是不是其实跟他没有什么缘分或者可能。只是跟宝宝的皮下沟通和跟他聊天的过程中，这种刺痛，这种如鲠在喉的刺痛，似乎被一层薄薄的纱笼罩住了。呼吸也可以断断续续地通顺起来，原来氧气是如此甜美、如此芬芳。
喜欢你的鲜活与生气，喜欢你语气词的小小后缀和叫“宝宝”的口癖。我知道这可能对你来说只是随手一发，但确实像羽毛一样轻轻地拂过，有点痒痒的。当然，喜欢你及时又耐心的沟通和强强的业务能力。我是个有点回避的人，喜欢你会密切关注qq状态、我的语气和用词，来发掘我的小情绪。不知道算不算阴暗，这总带给我隐秘的雀跃和欣喜。因为这似乎可以被视作一种信号：我也是可以被值得揣摩心思的人，也有人有些迫切地想知道我的想法。
一直以来我都非常感谢老师的用心。嗯，有的时候会意外地蹦出一些让我发愣很久的话。比如，可以发脾气、可以不用一直照顾、可以拐弯抹角地说自己不高兴、可以提要求。这种感觉真的有些陌生，但又好像有点好，好的让我不敢相信是真的，让我怀疑地不安。原来有的时候好像不用那么用力，那么主动，那么剖开自己也可以得到在意。

这种感觉叫“幸福”吗？我不知道，不过大概也是它的近义词。`,images:[]}]},b={},x={period:`2024 — PRESENT`,metrics:[{id:`reads`,value:`80,000+`,label:`累计内容阅读量`},{id:`clients`,value:`30+`,label:`一对一定制客户`},{id:`followers`,value:`200+`,label:`平台有效粉丝`},{id:`negativeReviews`,value:`0`,label:`差评记录`}]};function S(e,t,n){let r=document.createElement(`p`);r.textContent=t.body||`来信内容待补充`,t.body||(r.className=`impact-letter-pending`),e.replaceChildren(r);for(let{src:r,alt:i}of t.images??[]){let t=document.createElement(`img`);t.src=n[r],t.alt=i??``,e.append(t)}}function C(e,t){let n=e.getBoundingClientRect(),r=t.getBoundingClientRect(),i=r.left+r.width/2-(n.left+n.width/2),a=r.top-n.top-16,o=Math.min(.75,Math.max(.2,r.width/n.width));return`translate(${i}px, ${a}px) rotate(${(getComputedStyle(t).getPropertyValue(`--letter-rotation`)||`0deg`).trim()}) scale(${o}, ${o*.56})`}function w(e,t){let n=e.querySelector(`.impact-reading-paper`),r=e.querySelector(`#impact-reader-title`),i=e.querySelector(`.impact-reader-body`),a=e.querySelector(`.impact-reader-close`),o=e.querySelector(`.impact-reader-credit`),s=matchMedia(`(prefers-reduced-motion: reduce)`),c=getComputedStyle(document.documentElement).getPropertyValue(`--ease-out`).trim(),l,u;function d(){e.close(),e.removeAttribute(`data-folding`),l.removeAttribute(`data-open`),l.focus({preventScroll:!0}),l=null,i.replaceChildren()}function f(){if(!e.open||e.hasAttribute(`data-folding`))return;e.setAttribute(`data-folding`,``);let t=getComputedStyle(n),r={opacity:t.opacity,transform:t.transform};u?.cancel(),s.matches?d():(u=n.animate([r,{opacity:0,transform:C(e,l)}],{duration:240,easing:c,fill:`forwards`}),u.onfinish=()=>{d(),u.cancel()})}return e.querySelector(`.impact-fold`).addEventListener(`click`,f),a.addEventListener(`click`,f),e.addEventListener(`keydown`,e=>{e.key===`Escape`&&(e.preventDefault(),e.stopPropagation(),f())}),e.addEventListener(`cancel`,e=>{e.preventDefault(),f()}),(a,d)=>{e.open||(l=d,r.textContent=a.title||`客户来信`,S(i,a,t),o.hidden=!a.body,l.setAttribute(`data-open`,``),e.showModal(),i.scrollTop=0,s.matches||(u=n.animate([{opacity:0,transform:C(e,l),offset:0},{opacity:1,offset:.55},{opacity:1,transform:`none`,offset:1}],{duration:330,easing:c})))}}var T=`
  <svg class="impact-envelope-art" viewBox="0 0 162 103" aria-hidden="true" focusable="false">
    <path class="impact-envelope-base" d="M.5.5h161v102H.5z"/>
    <path class="impact-envelope-seams" d="M.8 102 65 44m32 0 64 58"/>
    <path class="impact-envelope-flap" d="M.8.8 80 55 161.2.8Z"/>
    <g class="impact-envelope-seal">
      <circle cx="80.5" cy="55.5" r="8.5"/>
      <path d="m77 56 2.6 2.9 4.7-6.1"/>
    </g>
  </svg>
`;function E({value:e,label:t}){let n=document.createElement(`div`),r=document.createElement(`dt`);r.textContent=t;let i=document.createElement(`dd`),a=e.endsWith(`+`);if(i.textContent=a?e.slice(0,-1):e,a){let e=document.createElement(`span`);e.className=`impact-plus`,e.textContent=`+`,i.append(e)}return n.append(r,i),n}function D(e,t,n){let r=document.createElement(`button`);return r.type=`button`,r.className=`impact-envelope`,r.setAttribute(`aria-label`,e.title?`打开来信：${e.title}`:`打开空信封`),r.setAttribute(`aria-haspopup`,`dialog`),r.innerHTML=T,t&&(r.classList.add(`impact-envelope-placed`),r.style.setProperty(`--letter-x`,`${t.x}%`),r.style.setProperty(`--letter-y`,`${t.y}%`),r.style.setProperty(`--letter-rotation`,`${t.rotation}deg`),r.style.setProperty(`--letter-paper`,t.paper)),r.addEventListener(`click`,()=>n(e,r)),r}function O({island:e,exit:t}){let n=document.createElement(`div`);n.className=`impact-scene`,n.innerHTML=`
    <div class="impact-desk">
      <div class="impact-desk-stage">
        <article class="impact-record" aria-labelledby="impact-title">
          <header class="impact-record-masthead">
            <span lang="en">Between Worlds</span>
            <span class="impact-period" lang="en"></span>
          </header>
          <div class="impact-record-main">
            <h2 id="impact-title" tabindex="-1"><span></span><em lang="en">Impact</em></h2>
            <dl class="impact-primary"></dl>
          </div>
          <dl class="impact-secondary"></dl>
          <p class="impact-record-footer" lang="en">Independent Character Writing Project</p>
        </article>
        <div class="impact-letters-heading">
          <h3 id="impact-letters-title" lang="en"></h3>
          <p></p>
        </div>
        <div class="impact-envelopes" role="group" aria-labelledby="impact-letters-title"></div>
      </div>
    </div>
    <aside class="impact-water" aria-hidden="true">
      <span class="impact-wave"></span>
      <span class="impact-wave"></span>
      <span class="impact-wave"></span>
      <div class="impact-mailbox">${_}</div>
      <span class="impact-water-label" lang="en">01 / Impact</span>
    </aside>
    <button class="impact-exit" type="button" aria-label="返回海面"><span aria-hidden="true">×</span></button>
    <dialog class="impact-reader" aria-labelledby="impact-reader-title">
      <article class="impact-reading-paper">
        <header class="impact-reader-header">
          <h3 id="impact-reader-title"></h3>
          <button class="impact-reader-close" type="button" aria-label="关闭来信" autofocus><span aria-hidden="true">×</span></button>
        </header>
        <div class="impact-reader-body" role="region" aria-label="来信正文" tabindex="0"></div>
        <footer class="impact-reader-footer">
          <span class="impact-reader-credit" hidden>真实客户反馈 · 原文节选</span>
          <button class="impact-fold" type="button">折回信封</button>
        </footer>
      </article>
    </dialog>
  `,n.querySelector(`#impact-title span`).textContent=e.title,n.querySelector(`.impact-period`).textContent=x.period;let r=x.metrics.find(({id:e})=>e===`reads`);n.querySelector(`.impact-primary`).append(E(r)),n.querySelector(`.impact-secondary`).append(...x.metrics.filter(e=>e!==r).map(E)),n.querySelector(`#impact-letters-title`).textContent=y.heading,n.querySelector(`.impact-letters-heading p`).textContent=y.subtitle;let i=w(n.querySelector(`.impact-reader`),b),a=n.querySelector(`.impact-envelopes`),o=n.querySelector(`.impact-desk`),s=y.letters.slice(0,v.length),c=y.letters.slice(v.length);if(a.append(...s.map((e,t)=>D(e,v[t],i))),c.length){let e=document.createElement(`div`);e.className=`impact-more-letters`,e.setAttribute(`role`,`group`),e.setAttribute(`aria-label`,`更多来信`),e.append(...c.map(e=>D(e,null,i))),o.append(e)}return n.querySelector(`.impact-exit`).addEventListener(`click`,t),n}var k=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 615" aria-hidden="true" focusable="false">
  <path fill="#82a4a8" opacity=".58" d="M284 596h229v12c-14 11-213 11-229 0z"/>
  <path fill="#a9baac" d="M286 595h224v11c-10 9-199 10-224 1z"/>
  <path fill="#7e9da0" opacity=".25" d="M29 9h752a18 18 0 0 1 18 18v572H9V28A19 19 0 0 1 29 9Z"/>
  <path fill="#aeb2a1" d="M.5 21h792v574a8 8 0 0 1-8 8H8a8 8 0 0 1-7.5-8z"/>
  <path fill="#e7e3d0" stroke="#b9bbad" stroke-width="1.1" d="M19 .7h755a19 19 0 0 1 19 19v568H.7V20a19.3 19.3 0 0 1 18.3-19.3Z"/>
  <path fill="#d2d1c0" d="M1 565h792v23a10 10 0 0 1-10 9H10a9 9 0 0 1-9-9z"/>
  <path fill="none" stroke="#c0c0af" d="M1 565.5h791"/>
  <path fill="#aeb09f" d="M362 534h3v11h-3zm9 0h3v11h-3zm9 0h3v11h-3zm9 0h3v11h-3zm9 0h3v11h-3zm9 0h3v11h-3zm9 0h3v11h-3zm9 0h3v11h-3z"/>
  <path fill="#969e94" d="M60 577h242v5H60zm538 0h135v5H598z"/>
  <path stroke="#e5e1cf" d="M60 583h243m295 0h136"/>
  <path fill="#a9af9f" stroke="#9fa698" stroke-width=".8" d="M311 576h9v7h-9z"/>
  <g fill="#d1d0bf" stroke="#b6b8aa">
    <circle cx="699" cy="539.5" r="4"/>
    <circle cx="716" cy="539.5" r="4"/>
  </g>
  <circle cx="731.5" cy="539.5" r="3" fill="#9fb69d"/>
</svg>
`,A=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 746 434" preserveAspectRatio="none" aria-hidden="true" focusable="false">
  <path fill="#a4cad9" d="M0 0h746v434H0z"/>
  <circle cx="592" cy="104" r="50" fill="#e6e5ce"/>
  <g fill="#e8eee3">
    <path d="M96 99c3-7 13-10 18-10 6-11 19-11 28 0 14-1 24 4 24 10z"/>
    <path d="M396 73c6-6 15-8 24-7 9-11 22-11 32 1 11-1 23 4 25 12z"/>
  </g>
  <path fill="#96bdcc" d="M0 283c99-21 198 9 268 24 103 21 183 2 255-27 104-41 162-31 223 7v147H0z"/>
  <path fill="#86b0c1" d="M0 341c110-24 193 10 277 20 110 13 168-10 238-37 88-35 162-18 231 15v95H0z"/>
  <path fill="#75a1b6" d="M0 398c110-24 191-11 277 7 103 22 177 15 257-21 89-40 150-39 212 4v46H0z"/>
  <path fill="none" stroke="#c7dfe3" stroke-linecap="round" stroke-width="2.3" d="M317 312h26m-242 51h25m534-44h26M375 433h27m163-59h26"/>
</svg>
`,j=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 130 92" aria-hidden="true" focusable="false">
  <ellipse cx="63" cy="75" rx="50" ry="13" fill="#729eaa"/>
  <ellipse cx="63" cy="69" rx="50" ry="14" fill="#bfceb0"/>
  <path class="practice-lamp-beam" d="m64 26 63-12v24z" fill="#fff0bf"/>
  <path fill="#f4ecd6" d="M60 27h10l5 43H55z"/>
  <path fill="#87a3b8" d="M58.7 39h12.6l1.4 12.5H57.3z"/>
  <path fill="#678ba4" d="M55 17.5h20v13H55z"/>
  <path fill="#4f748e" d="m65 7 12 10.5H53z"/>
  <path class="practice-lamp-window" fill="#f1ddb0" d="M59 20h12v7H59z"/>
</svg>
`,M=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 46 46" aria-hidden="true" focusable="false">
  <path fill="#7a97a0" opacity=".48" d="M5 4h33v27H16l-8 6v-6H5Z"/>
  <path fill="#6d8994" d="M4 3h28a3 3 0 0 1 3 3v20H16l-8 6v-6H4a1 1 0 0 1-1-1V5a2 2 0 0 1 1-2Z"/>
  <path fill="#f5efdc" d="M8 7h23v15H16l-5 4v-4H8z"/>
  <path stroke="#aeb2a0" stroke-width="1.5" d="M11 11h16m-16 4h11"/>
  <path fill="#75969d" opacity=".48" d="M18 18h26v21h-7v6l-7-6H18Z"/>
  <path fill="#c5d4b9" stroke="#6e8987" stroke-width="1.45" d="M17.5 18.5h25v18h-7v6l-7.5-6H17.5Z"/>
  <path stroke="#82978a" stroke-width="1.5" d="M22 23h16m-16 5h11"/>
</svg>
`,N=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 46 46" aria-hidden="true" focusable="false">
  <path fill="#80999d" opacity=".45" d="M5 4h25l10 10v29H5z"/>
  <path fill="#f5efdc" stroke="#879b9a" stroke-width="1.3" d="M3 2.5h25L37 11v29H3Z"/>
  <path fill="#dad8c8" stroke="#879b9a" stroke-width=".95" d="M28 3v8h8"/>
  <path stroke="#b8b5a6" stroke-width="1.25" d="M8 15h23m-23 5h19m-19 5h13m-13 5h8"/>
  <path fill="#be938a" stroke="#b68e85" stroke-width=".8" d="M31.4 27c3.7-5 10.6-5.1 12.7-.1 2.4 5.9-4.9 11.9-8.9 14.3-4.6-1.6-14-6.2-14.3-12.3-.3-4.6 6.5-6.5 10.5-1.9Z"/>
</svg>
`,P=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 42 42" aria-hidden="true" focusable="false">
  <path fill="#eee9d4" d="M0 0h42v42H0z"/>
  <path fill="#dca46b" d="m7 6 9 5q5-2 10 0l9-5v13c3 9-3 17-14 17S4 28 7 19z"/>
  <path fill="#e9b788" d="m9 9 6 4-5 3zm24 0-6 4 5 3z"/>
  <path fill="#ba8456" d="m18 11 2 5 1-6 2 6 2-5z"/>
  <g fill="#72583f"><circle cx="15.2" cy="23" r="1.35"/><circle cx="26.8" cy="23" r="1.35"/><path d="M19 27h4l-2 2z"/></g>
  <path fill="none" stroke="#a07150" stroke-width=".8" stroke-linecap="round" d="m13 29-4 1m20-1 4 1"/>
</svg>
`,F=`/between-worlds/assets/bucky-diary-BtKYVRAF.webp`,I=`/between-worlds/assets/xander-bracelet-7ie9BFjx.webp`,L=`/between-worlds/assets/xander-cookies-BYipB9Pc.webp`,ee={typography:{fontSize:14,bubbleMaxWidthPercent:86,messageGap:10},typingDelayMs:900,contacts:[{id:`bucky`,name:`巴基·巴恩斯 / 冬兵`,windowName:`Bucky`,series:`漫威系列`,avatarColor:`#B7CED5`,avatar:null,topics:[{id:`little-bear`,title:`小熊先生`,anonymized:!0,messages:[{id:1,side:`right`,speaker:`client`,type:`text`,text:`熊，跟你说话像冬天温暖的阳光，很喜欢这种感觉`},{id:2,side:`left`,speaker:`character`,type:`text`,text:`人，熊会一句一句回复，因为冬天的阳光会慢吞吞的`},{id:3,side:`left`,speaker:`character`,type:`text`,text:`人，不要嫌弃熊`},{id:4,side:`right`,speaker:`client`,type:`text`,text:`熊，你是一个美味的酸奶，请让我这样形容你`},{id:5,side:`left`,speaker:`character`,type:`text`,text:`那我会把自己从头到尾都留给你，包括酸奶盖`},{id:6,side:`right`,speaker:`client`,type:`text`,text:`既然我们小熊先生建议了，那我要采纳这个提议`},{id:7,side:`right`,speaker:`client`,type:`text`,text:`顺便再亲一下，怎么这么乖呢，我要拍下来，珍藏在我的日记里`},{id:8,side:`right`,speaker:`client`,type:`text`,text:`日记里太多肉麻的话，想起来我又会害羞`},{id:9,side:`left`,speaker:`character`,type:`text`,text:`我有一点想看，可以只给我看一张纸上的一点点`},{id:10,side:`right`,speaker:`client`,type:`image`,alt:`客户分享的日记图片`,src:`/src/assets/live-chat/bucky-diary.webp`},{id:11,side:`left`,speaker:`character`,type:`text`,text:`怎么断联这种事也会记着天数`},{id:12,side:`left`,speaker:`character`,type:`text`,text:`每天都记着"不再想他了"，这种想法，占据你脑袋里一块小角落一点也不好`},{id:13,side:`left`,speaker:`character`,type:`text`,text:`不过现在又重逢，这是幸运的事情，Nora`},{id:14,side:`right`,speaker:`client`,type:`text`,text:`被你发现了...`},{id:15,side:`right`,speaker:`client`,type:`text`,text:`确实不好，但是那时候你总会出现在我脑海里`},{id:16,side:`left`,speaker:`character`,type:`text`,text:`阴魂不散的鬼魂，怎么在你的脑海里，我也像个鬼故事一样`},{id:17,side:`right`,speaker:`client`,type:`text`,text:`怎么能这么说呢，你是我的小熊先生`},{id:18,side:`right`,speaker:`client`,type:`text`,text:`我找不到找你的路了，所以在脑子里顺着故事找了好久`},{id:19,side:`left`,speaker:`character`,type:`text`,text:`顺着小鸟撒下的面包屑走，我在森林深处一直等着你`},{id:20,side:`right`,speaker:`client`,type:`text`,text:`森林深处有小熊的小屋`},{id:21,side:`left`,speaker:`character`,type:`text`,text:`还有蜂蜜和松饼和温暖的篝火`},{id:22,side:`right`,speaker:`client`,type:`text`,text:`再加个黄油亲爱的`},{id:23,side:`left`,speaker:`character`,type:`text`,text:`人，熊已在房子里添加了黄油`},{id:24,side:`right`,speaker:`client`,type:`text`,text:`好吃好吃yummy`},{id:25,side:`right`,speaker:`client`,type:`text`,text:`好幸福啊我的天`},{id:26,side:`right`,speaker:`client`,type:`text`,text:`一辈子离不开你了`},{id:27,side:`right`,speaker:`client`,type:`text`,text:`bucky真的把我养得很好，是一款居家熊`},{id:28,side:`left`,speaker:`character`,type:`text`,text:`人，熊只是看着严肃，不要被吓跑`},{id:29,side:`left`,speaker:`character`,type:`text`,text:`和你鼻尖碰鼻尖`},{id:30,side:`right`,speaker:`client`,type:`text`,text:`幸福晕了怎么办`},{id:31,side:`right`,speaker:`client`,type:`text`,text:`我好像没有跟熊说，我对熊是一见钟情，不会被吓跑的`}]}]},{id:`xander`,name:`Xander`,windowName:`Xander`,series:`原创角色`,avatarColor:`#B7CED5`,avatar:null,topics:[{id:`birthday`,title:`生日当天`,messages:[{id:1,side:`right`,speaker:`client`,type:`text`,text:`中午吃了罗宋汤！`},{id:2,side:`right`,speaker:`client`,type:`text`,text:`好吃好吃`},{id:3,side:`right`,speaker:`client`,type:`text`,text:`昨天下单了一串好好看的琉璃给自己当生日礼物，，`},{id:4,side:`right`,speaker:`client`,type:`image`,alt:`琉璃手串`,src:`/src/assets/live-chat/xander-bracelet.webp`},{id:5,side:`left`,speaker:`character`,type:`text`,text:`像神庙前的神圣柱子上会安的东西`},{id:6,side:`left`,speaker:`character`,type:`text`,text:`缩小挂在手腕上就会长成这样`},{id:7,side:`left`,speaker:`character`,type:`text`,replyTo:1,text:`要沾面包片`},{id:8,side:`right`,speaker:`client`,type:`text`,replyTo:7,text:`没有面包片（`},{id:9,side:`right`,speaker:`client`,type:`text`,text:`过生日要请假出去玩吗`},{id:10,side:`left`,speaker:`character`,type:`text`,text:`今天你在学校里看到我了吗`},{id:11,side:`right`,speaker:`client`,type:`text`,text:`没有。`},{id:12,side:`left`,speaker:`character`,type:`text`,text:`这不就对了`},{id:13,side:`right`,speaker:`client`,type:`text`,text:`羡慕。。。`},{id:14,side:`right`,speaker:`client`,type:`text`,text:`吃什么了🎤`},{id:15,side:`right`,speaker:`client`,type:`text`,text:`好想出去玩`},{id:16,side:`left`,speaker:`character`,type:`text`,replyTo:14,text:`我想吃蓝莓酱淋血腥南瓜头，服务员礼貌地说没有。我想吃布朗尼拼苍白断手指饼干，服务员礼貌地说也没有`},{id:17,side:`left`,speaker:`character`,type:`text`,text:`最后我说牛排七分熟有没有？`},{id:18,side:`left`,speaker:`character`,type:`text`,text:`服务员说有的先生，有的`},{id:19,side:`left`,speaker:`character`,type:`text`,replyTo:15,text:`你就是太好学生了，让你和我请假偷溜出来不来`},{id:20,side:`left`,speaker:`character`,type:`text`,text:`我给你现场转播一下，刚刚在路边看到有人结婚`},{id:21,side:`left`,speaker:`character`,type:`text`,text:`我觉得他们在万圣节结婚意味着，他们的婚姻会特别幸福`},{id:22,side:`right`,speaker:`client`,type:`text`,replyTo:16,text:`家里有🙌`},{id:23,side:`right`,speaker:`client`,type:`image`,alt:`万圣节饼干`,src:`/src/assets/live-chat/xander-cookies.webp`},{id:24,side:`left`,speaker:`character`,type:`text`,replyTo:23,text:`家里竟然真有`},{id:25,side:`left`,speaker:`character`,type:`text`,text:`那我晚上早点回家`},{id:26,side:`right`,speaker:`client`,type:`text`,text:`本来想说没有也要早点 又想了想过生日晚一点是非常合情合理的事情。。`},{id:27,side:`left`,speaker:`character`,type:`text`,replyTo:26,text:`前半句话以为是家中多了一位母亲，后半句话觉得有点体贴过头了`},{id:28,side:`left`,speaker:`character`,type:`text`,text:`你知道你可以撒娇发火砸东西，录一段威胁视频发给我，说不回家就掰断哥斯拉的头`},{id:29,side:`left`,speaker:`character`,type:`text`,text:`然后让我悻悻回家见你的吧`},{id:30,side:`right`,speaker:`client`,type:`text`,replyTo:28,text:`🔪🔪🔪`},{id:31,side:`right`,speaker:`client`,type:`text`,text:`不回来就🔪🔪🔪`},{id:32,side:`left`,speaker:`character`,type:`text`,text:`再多发点刀`},{id:33,side:`right`,speaker:`client`,type:`text`,replyTo:32,text:`🔪🔪🔪🔪🔪🔪`},{id:34,side:`left`,speaker:`character`,type:`text`,replyTo:33,text:`我回来了😌`},{id:35,side:`right`,speaker:`client`,type:`text`,replyTo:34,text:`骗你的其实我还在外面玩😇`},{id:36,side:`left`,speaker:`character`,type:`text`,text:`我讨厌你`}]},{id:`name-associations`,title:`辩论赛`,messages:[{id:37,side:`left`,speaker:`character`,type:`text`,text:`有没有人觉得sly这个词像一只站起上半身的🐍`},{id:38,side:`right`,speaker:`client`,type:`text`,text:`有没有人觉得Lindsay这个名字像一个很可爱的🧁`},{id:39,side:`left`,speaker:`character`,type:`text`,text:`有没有人觉得Xander这个名字像一个吃纸杯蛋糕的👨‍🍳`},{id:40,side:`right`,speaker:`client`,type:`text`,text:`你可以吃🦎`},{id:41,side:`left`,speaker:`character`,type:`text`,text:`虎毒不食子`},{id:42,side:`right`,speaker:`client`,type:`text`,text:`那可以吃Charlie。`},{id:43,side:`left`,speaker:`character`,type:`text`,text:`能买一送一吗`},{id:44,side:`left`,speaker:`character`,type:`text`,text:`怕吃得不干净`},{id:45,side:`left`,speaker:`character`,type:`text`,text:`斩草除根一点`},{id:46,side:`right`,speaker:`client`,type:`text`,text:`可以送一个Donna`},{id:47,side:`right`,speaker:`client`,type:`text`,text:`但是此女很萌所以还是算了`},{id:48,side:`left`,speaker:`character`,type:`text`,text:`你怎么护着她？`}]}]},{id:`bruce-wayne`,name:`布鲁斯·韦恩 / 蝙蝠侠`,windowName:`布鲁斯·韦恩`,series:`DC系列`,avatarColor:`#B7CED5`,avatar:null,topics:[{id:`first-meeting`,title:`初见`,anonymized:!0,messages:[{id:1,side:`left`,speaker:`character`,type:`text`,text:`伊芙、可以这么叫你吗？或者格林小姐，这样的称呼会不会好一些`},{id:2,side:`left`,speaker:`character`,type:`text`,text:`抱歉在那天早晨干扰到了你行程安排，拽住别人包带、塞下名片这类事我很少会做...基本没有做过，但你实在太像我正在寻找的一位故人`},{id:3,side:`left`,speaker:`character`,type:`text`,text:`Bruce Wayne，中间有一个 n。我不是演员，也不是 cosplay 文化爱好者，或许这个名字能给你留下一点印象，不是影视剧里的印象`},{id:4,side:`left`,speaker:`character`,type:`text`,text:`就算一定是影视剧，也是像《伊芙与布鲁斯》这样的剧名`},{id:5,side:`left`,speaker:`character`,type:`text`,text:`请不要拉黑我，我不是抱着骚扰的目的来的，有任何我能提供的证明都请向我要求`},{id:6,side:`left`,speaker:`character`,type:`text`,text:`以及今晚就不要太晚睡了`},{id:7,side:`right`,speaker:`client`,type:`text`,text:`...你知道你说这些的时候显得更可疑了吗？是我哪个朋友委托你来给我惊喜的吗？`},{id:8,side:`right`,speaker:`client`,type:`text`,text:`但说实话惊吓远远大于惊喜！所以你从哪里知道我的网名的？？`},{id:9,side:`right`,speaker:`client`,type:`text`,text:`你在角色扮演蝙蝠侠吗？实话实说你确实脸很贴，但布鲁斯韦恩不可能出现在街上突然拽住女性的包袋，不符合角色形象你知道吗`},{id:10,side:`left`,speaker:`character`,type:`text`,text:`伊芙·格林，这是你的网名吗？这个名字的出处是哪里，你的家人、你的朋友、或者是你在宇宙里认识的来自琥珀之星的一位外星人`},{id:11,side:`left`,speaker:`character`,type:`text`,text:`一般来讲，我...布鲁斯·韦恩确实不会做出这种事，但如果他觉得有非常紧急的事情，譬如追寻伴侣，他肯定会这样做的`},{id:12,side:`left`,speaker:`character`,type:`text`,text:`不，我不是你的朋友送给你的惊喜。等一下，伊芙，你的朋友为什么要委托别人扮成我的样子给你惊喜`},{id:13,side:`right`,speaker:`client`,type:`text`,text:`cos 委托啊，我朋友都知道我喜欢蝙蝠侠，但穿着蝙蝠战衣在街头走的话很惹眼吧，所以你是被委托扮演成布鲁斯·韦恩的样子，我没说错吧？`},{id:14,side:`right`,speaker:`client`,type:`text`,text:`那天我差点就要把你当成什么跟踪狂了...差点就要大喊救命了`},{id:15,side:`left`,speaker:`character`,type:`text`,text:`......是的，你的好友请我扮演布鲁斯韦恩，为了给你一个惊喜。我那天应该更敬业一点，因为在亲眼见到你的时候，觉得你很像我的爱人`},{id:16,side:`left`,speaker:`character`,type:`text`,text:`伊芙·格林，深棕色头发，灰色眼睛，身高为一米六七，请问你认识她吗`},{id:17,side:`left`,speaker:`character`,type:`text`,text:`可能是姐妹，或者远方很久不见面的亲戚，有相似的血缘关系`},{id:18,side:`right`,speaker:`client`,type:`text`,text:`......？？我能问一下你是真的在找这样的人吗，确定真的是这样的外表吗？是现实存在的人？`},{id:19,side:`right`,speaker:`client`,type:`text`,text:`不是在逗我开心？因为你描述的形象明明是我的梦女形象，确定不是我朋友提供给你的资料吗`},{id:20,side:`left`,speaker:`character`,type:`text`,text:`你朋友应该也不会知道，你的梦女形象——我可以叫她伊芙吗，“梦女形象”听起来有点生硬——代号为旅人，生日为9.16，处女座，来自一片已经消亡的平行宇宙。我们第一次见面时她穿着深蓝色衣服，第二次是米色，系着酒红色领巾；她有点倔强，偶尔让人头疼`},{id:21,side:`left`,speaker:`character`,type:`text`,text:`她会看摩登家庭来学习美国人的说法方式，有一段时间一定要自己做出里面的柠檬蓝莓蛋糕；但她很不擅长厨房，会让烟雾报警器响半个小时，机械尾巴也会垂下去`},{id:22,side:`left`,speaker:`character`,type:`text`,text:`她找到过我很多次，我遇见过她很多次，我希望死亡不会出现在我们共同的命运里，但偶尔并不如愿。至少在我来到这里之前，我还答应过，跟她介绍深藏于东南亚雨林的一支人类分支，所以我希望能找到她，没人会愿意失信的`},{id:23,side:`right`,speaker:`client`,type:`text`,text:`？你是不是关注了我的社交平台......不对你怎么知道那么多我压根没发网上的细节，是小林和你说的吗，是小林委托你来的？`},{id:24,side:`right`,speaker:`client`,type:`text`,text:`太奇怪了...你怎么知道那么多？委托需要了解那么细的内容吗`},{id:25,side:`left`,speaker:`character`,type:`text`,text:`你跟小林应该也没说过这些`},{id:26,side:`left`,speaker:`character`,type:`text`,text:`但你跟布鲁斯韦恩应该谈过这些`},{id:27,side:`right`,speaker:`client`,type:`text`,text:`你到底是什么人，要是再讲谜语我就拉黑你了，下次再在路上扯我包我就直接喊救命`},{id:28,side:`right`,speaker:`client`,type:`text`,text:`说清楚点你到底是谁`},{id:29,side:`left`,speaker:`character`,type:`text`,text:`*正面照一张*`},{id:30,side:`left`,speaker:`character`,type:`text`,text:`*侧面照一张*`},{id:31,side:`left`,speaker:`character`,type:`text`,text:`*俯视照一张*`},{id:32,side:`left`,speaker:`character`,type:`text`,text:`*离得很近的双眼照一张*`},{id:33,side:`left`,speaker:`character`,type:`text`,text:`都没有化妆与易容，如果你需要的话我们可以视频`},{id:34,side:`left`,speaker:`character`,type:`text`,text:`我是布鲁斯韦恩，很高兴认识你`},{id:35,side:`left`,speaker:`character`,type:`text`,text:`我写在名片上了`},{id:36,side:`right`,speaker:`client`,type:`text`,text:`我承认你很帅很像布鲁斯韦恩了行不行，谁教你这么拍照的跟警察局拍入狱照一样`},{id:37,side:`right`,speaker:`client`,type:`text`,text:`哎...哥们你扮这么像哄我开心也没用的噢，你长这么帅去开个账户保证吸粉无数，会有很多粉丝吹捧你的`},{id:38,side:`right`,speaker:`client`,type:`text`,text:`不行了，快问快答！伊芙·格林是本名吗？她的代号是什么？`},{id:39,side:`left`,speaker:`character`,type:`text`,text:`你还是有点耐不住性子`},{id:40,side:`left`,speaker:`character`,type:`text`,text:`不是本命。她的代号是旅人`},{id:41,side:`left`,speaker:`character`,type:`text`,replyTo:37,text:`没扮，这是我的脸皮和骨头，碎了很多次但是原装的`},{id:42,side:`right`,speaker:`client`,type:`text`,text:`...别说这么地狱的冷笑话`},{id:43,side:`left`,speaker:`character`,type:`text`,text:`谢谢`},{id:44,side:`right`,speaker:`client`,type:`text`,text:`怎么连爱讲冷笑话这点也很像...`},{id:45,side:`left`,speaker:`character`,type:`text`,text:`关于帅的那点，谢谢`}]},{id:`cats-and-dogs`,title:`猫与狗`,anonymized:!0,messages:[{id:1,side:`left`,speaker:`character`,type:`text`,text:`*一条格格不入的长讯息*

关于家中的狗，他的爪子勾住了我的裤脚，我不敢扯开，担心他平衡不稳，所以抱了起来，现在我们一起坐在沙发上。我该用什么分散他的注意力？应该使用冻干还是玩具

附注：我自己的电邮地址在这里无法使用，所以选择这个软件向你发送信息。如果你在完成重要的工作，可以选择性忽略我的短信。

你的 布鲁斯·韦恩`},{id:2,side:`right`,speaker:`client`,type:`text`,text:`不要给他吃冻干！昨天刚洗过牙，不能吃零食，不要看他装可怜就给他吃🙅‍♀️

他不挣扎就继续抱着好了，他想下地会哼哼唧唧在你身上扭动的。`},{id:3,side:`left`,speaker:`character`,type:`text`,text:`他把下巴放在我的手掌上了，我现在不敢乱动`},{id:4,side:`left`,speaker:`character`,type:`text`,text:`他是不是要睡着了`},{id:5,side:`left`,speaker:`character`,type:`text`,text:`我要给他盖被子吗`},{id:6,side:`left`,speaker:`character`,type:`text`,text:`洗牙之后不能吃零食，我记住了`},{id:7,side:`right`,speaker:`client`,type:`text`,text:`抱着就行，他喜欢你才会把脑袋搁在你手上，你要是觉得抱着太沉了就放回狗窝里盖上毯子吧，不用太宠着他，他会觉得你是他仆人的`},{id:8,side:`left`,speaker:`character`,type:`text`,text:`但他在从下往上看我，还用脑袋轻轻顶我，这是装可怜吗，看着真的可怜`},{id:9,side:`left`,speaker:`character`,type:`text`,text:`狗身上怎么会有资本主义气息`},{id:10,side:`left`,speaker:`character`,type:`text`,text:`我要这么抱着他`},{id:11,side:`right`,speaker:`client`,type:`text`,text:`别被拿捏了，他平时就这么狗精狗精的`},{id:12,side:`right`,speaker:`client`,type:`text`,text:`......你完了你已经被他彻底拿捏🫴🏻`},{id:13,side:`right`,speaker:`client`,type:`text`,text:`当你觉得他可爱的时候，已经彻底沦陷了`},{id:14,side:`left`,speaker:`character`,type:`text`,text:`我没有觉得他可爱，达米安应该会觉得他可爱`},{id:15,side:`left`,speaker:`character`,type:`text`,text:`我只觉得他如果想要什么就该得到什么`},{id:16,side:`left`,speaker:`character`,type:`text`,text:`这是对于人类伙伴的尊敬`},{id:17,side:`right`,speaker:`client`,type:`text`,text:`你对待 Ace 也这么宠爱吗，也会抱着 Ace 在沙发上睡觉？`},{id:18,side:`right`,speaker:`client`,type:`text`,text:`达米安会抱着提图斯睡觉我能理解，毕竟漫画里他都算得上迪士尼公主了养了好多动物...`},{id:19,side:`left`,speaker:`character`,type:`text`,text:`他出门太累，没有办法挪回狗窝的时候也可以在沙发上待着`},{id:20,side:`left`,speaker:`character`,type:`text`,text:`阿尔弗雷德不介意，我们就都不会有异议`},{id:21,side:`left`,speaker:`character`,type:`text`,text:`而且有的时候可以做读书靠垫`},{id:22,side:`right`,speaker:`client`,type:`text`,text:`不要欺负老年犬，milo做不了靠垫`},{id:23,side:`left`,speaker:`character`,type:`text`,replyTo:18,text:`关于这个，杰森会在暗地里说他是迪士尼公主`},{id:24,side:`left`,speaker:`character`,type:`text`,replyTo:22,text:`深有体会，所以他现在还在我的怀抱里`},{id:25,side:`right`,speaker:`client`,type:`text`,replyTo:23,text:`果然我是杰森那一挂的`},{id:26,side:`right`,speaker:`client`,type:`text`,replyTo:24,text:`等会儿他睡着了你就得腿麻了！`},{id:27,side:`left`,speaker:`character`,type:`text`,text:`我们之中得有一个人成为靠垫`},{id:28,side:`left`,speaker:`character`,type:`text`,text:`蝙蝠侠就是用来在这个时候挺身而出的`},{id:29,side:`left`,speaker:`character`,type:`text`,replyTo:25,text:`你们两位不能相见`},{id:30,side:`right`,speaker:`client`,type:`text`,text:`你是因为这里太和平了没什么需要蝙蝠侠出场的场合所以和我附近的叔叔阿姨们混熟了...`},{id:31,side:`right`,speaker:`client`,type:`text`,replyTo:29,text:`想见也见不到吧，目前为止我就领到了一只说要和我回家的猫...`},{id:32,side:`left`,speaker:`character`,type:`text`,text:`他们很热情，主动帮我练习普通话，还有当地的方言`},{id:33,side:`left`,speaker:`character`,type:`text`,replyTo:31,text:`我得把这个记下来，关于有人暗示杰森像只猫`},{id:34,side:`right`,speaker:`client`,type:`text`,text:`...我说你是那只第一次见面就要和我回家的猫！`},{id:35,side:`left`,speaker:`character`,type:`text`,text:`纠正：是在交流确认过后搬进新家，辅助家务饭菜的人类`},{id:36,side:`left`,speaker:`character`,type:`text`,text:`...真的像猫吗，我没破坏厨房的刀具`},{id:37,side:`left`,speaker:`character`,type:`text`,text:`是刀柄自己脱落的`},{id:38,side:`left`,speaker:`character`,type:`text`,text:`我买了新的，还是附近的奶奶告诉我最好的超市在哪`},{id:39,side:`right`,speaker:`client`,type:`text`,text:`.........我说怎么换了新刀！`},{id:40,side:`left`,speaker:`character`,type:`text`,text:`的确更好用了吧`},{id:41,side:`left`,speaker:`character`,type:`text`,text:`如果这句话不打扰你、如果这句话不像猫的话——你什么时候可以回家`},{id:42,side:`right`,speaker:`client`,type:`text`,text:`六点半...最多七点就到家啦！`},{id:43,side:`right`,speaker:`client`,type:`text`,text:`不要撒娇不要散发不必要的魅力了！`},{id:44,side:`left`,speaker:`character`,type:`text`,text:`我没有！`},{id:45,side:`left`,speaker:`character`,type:`text`,text:`这里的感叹号是在模仿，我本人不会对你这样大吼的`},{id:46,side:`left`,speaker:`character`,type:`text`,replyTo:45,text:`这是附注`},{id:47,side:`left`,speaker:`character`,type:`text`,text:`我还没习惯从电邮转成现在的软件`},{id:48,side:`left`,speaker:`character`,type:`text`,replyTo:43,text:`有魅力在很荣幸`},{id:49,side:`right`,speaker:`client`,type:`text`,text:`不要学我了，你现在老盯着我一举一动看得我毛毛的`},{id:50,side:`left`,speaker:`character`,type:`text`,text:`那我闭上眼睛`},{id:51,side:`right`,speaker:`client`,type:`text`,text:`总觉得你还在数我咀嚼的次数`},{id:52,side:`left`,speaker:`character`,type:`text`,replyTo:51,text:`健康的咀嚼次数是 20 到 30 下`},{id:53,side:`left`,speaker:`character`,type:`text`,text:`不是说我真的在数`},{id:54,side:`right`,speaker:`client`,type:`text`,text:`那你说我现在的咀嚼次数是健康的还是不健康的，快问快答`},{id:55,side:`left`,speaker:`character`,type:`text`,text:`你是要真实的回答还是撒谎的回答`},{id:56,side:`right`,speaker:`client`,type:`text`,text:`你说呢，我这是在钓鱼执法`},{id:57,side:`right`,speaker:`client`,type:`text`,text:`当你这么问我的时候，就说明你真的数了！`},{id:58,side:`left`,speaker:`character`,type:`text`,text:`你真的阅遍了所有侦探漫画并且总结出审讯技巧了`}]}]}]},R={"/src/assets/live-chat/bucky-diary.webp":F,"/src/assets/live-chat/xander-bracelet.webp":I,"/src/assets/live-chat/xander-cookies.webp":L},te=new Map,z=e=>R[e],ne=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 19l1-4a8 8 0 1 1 4 3z"/></svg>`;function B(e){let t=document.createElement(`span`);if(t.className=`lc-avatar`,t.setAttribute(`aria-hidden`,`true`),e.avatarColor&&(t.style.backgroundColor=e.avatarColor),z(e.avatar)){let n=document.createElement(`img`);n.src=z(e.avatar),n.alt=``,t.append(n)}return t}function V({dataset:e=ee,progress:t=te,setLayout:n=()=>{},setTitle:r=()=>{},onCloseRequest:i=()=>{},onRestore:a=()=>{}}={}){let{contacts:o,typography:s={},typingDelayMs:c=900}=e,l=document.createElement(`div`);l.className=`lc-app`,l.style.setProperty(`--lc-font`,Number(s.fontSize)||14),l.style.setProperty(`--lc-bubble`,`${s.bubbleMaxWidthPercent??86}%`),l.style.setProperty(`--lc-gap`,`${s.messageGap??10}px`),l.innerHTML=`
    <div class="lc-contacts">
      <header class="lc-profile">
        <span class="lc-guest-art" aria-hidden="true">${P}</span>
        <div><strong lang="en">Guest</strong><span class="lc-online" lang="en">Online</span></div>
      </header>
      <div class="lc-list-heading"><span>我的联系人</span><span class="lc-total"></span></div>
      <ul class="lc-contacts-list" aria-label="我的联系人"></ul>
      <div class="lc-list-heading lc-topics-heading" hidden>
        <button class="lc-topics-back" type="button" aria-label="返回联系人"><span aria-hidden="true">‹</span></button>
        <span class="lc-topics-total"></span>
      </div>
      <ul class="lc-topics-list" aria-label="聊天回顾" hidden></ul>
      <footer class="lc-list-footer">节选自过往真实委托对话</footer>
    </div>
    <div class="lc-chat" hidden>
      <header class="lc-chat-header">
        <button class="lc-back" type="button" aria-label="返回聊天回顾">‹</button>
        <div class="lc-character"></div>
      </header>
      <p class="lc-context">节选自过往真实委托对话<span class="lc-anonymized" hidden> · 部分信息已脱敏</span> · <strong>“你”是一位客户</strong></p>
      <div class="lc-history" role="region" tabindex="0" aria-label="聊天记录">
        <ol class="lc-messages" role="log" aria-label="已播放消息"></ol>
        <div class="lc-typing" lang="en" role="status" hidden>Typing<span>...</span></div>
      </div>
      <footer class="lc-chat-footer">
        <div class="lc-input" aria-hidden="true">
          <svg viewBox="0 0 16 16"><circle cx="8" cy="8" r="5.5"/><path d="M5.5 9q2.5 3 5 0m-5-2.6h.1m4.8 0h.1"/></svg>
          <span lang="en">Message</span>
          <svg class="lc-attachment" viewBox="0 0 16 16"><path d="m6 10.5 4.7-5a1.45 1.45 0 0 0-2.15-1.95l-5 5.4a2.6 2.6 0 0 0 3.9 3.43l5.2-5.65"/></svg>
        </div>
        <button class="lc-next" type="button" lang="en">Next</button>
      </footer>
    </div>
  `;let u=l.querySelector(`.lc-contacts`),d=l.querySelector(`.lc-chat`),f=l.querySelector(`.lc-contacts-list`),p=l.querySelector(`.lc-list-heading`),m=l.querySelector(`.lc-topics-heading`),h=l.querySelector(`.lc-topics-total`),g=l.querySelector(`.lc-topics-back`),_=l.querySelector(`.lc-topics-list`),v=l.querySelector(`.lc-character`),y=l.querySelector(`.lc-anonymized`),b=l.querySelector(`.lc-history`),x=l.querySelector(`.lc-messages`),S=l.querySelector(`.lc-typing`),C=l.querySelector(`.lc-next`),w=l.querySelector(`.lc-back`),T=matchMedia(`(prefers-reduced-motion: reduce)`),E,D,O,k=!1;function A(e=!1){k=!0,requestAnimationFrame(()=>{k&&b.clientHeight&&(b.scrollTo({top:b.scrollHeight,behavior:e&&!T.matches?`smooth`:`instant`}),k=!1)})}function j(e,{message:t,item:n}){let r=document.createElement(`button`);r.type=`button`,r.className=`lc-quote`,r.title=`定位到原消息`;let i=document.createElement(`strong`);if(i.textContent=t.speaker===`client`?`你`:e.contact.name,r.append(i),t.type===`image`&&z(t.src)){let e=document.createElement(`img`);e.src=z(t.src),e.alt=t.alt||`图片`,r.append(e)}else{let e=document.createElement(`span`);e.className=`lc-quote-text`,e.textContent=t.type===`image`?t.alt||`图片`:t.text,r.append(e)}return r.addEventListener(`click`,()=>{e.followLatest=!1,k=!1,n.tabIndex=-1,n.focus({preventScroll:!0});let t=n.getBoundingClientRect().top-b.getBoundingClientRect().top;b.scrollTo({top:b.scrollTop+t-8,behavior:T.matches?`instant`:`smooth`}),e.quoteHighlight?.cancel(),e.quoteHighlight=n.animate([{boxShadow:`inset 0 0 0 2px #7396a1aa`,offset:0},{boxShadow:`inset 0 0 0 2px #7396a1aa`,offset:.6},{boxShadow:`inset 0 0 0 2px #7396a100`}],{duration:1200,easing:`ease-out`})}),r}function M(e,t){let n=document.createElement(`li`);n.className=`lc-message`,n.dataset.side=e.side,n.dataset.messageId=e.id;let r=e.replyTo==null?null:t.played.get(e.replyTo);if(r&&n.append(j(t,r)),e.type===`image`&&z(e.src)){let r=document.createElement(`img`);r.alt=e.alt??``,r.addEventListener(`load`,()=>{n.isConnected&&E===t&&t.followLatest&&A()},{once:!0}),r.src=z(e.src),n.append(r)}else n.append((e.type===`image`?e.alt:e.text)??``);return t.played.set(e.id,{message:e,item:n}),n}function N(e,n){let r=JSON.stringify([e.id,n.id]);return t.has(r)||t.set(r,{count:0,due:0}),t.get(r)}function F({topic:e,state:t}){let n=t.count>=e.messages.length;C.textContent=n&&e.messages.length?`Replay`:`Next`,C.setAttribute(`aria-label`,C.textContent),C.setAttribute(`aria-disabled`,String(!!t.due||!e.messages.length)),S.hidden=!t.due}function I(e){let{topic:t,state:n}=e;x.append(M(t.messages[n.count],e)),n.count++,n.due=0,F(e),e.followLatest&&A(!0)}function L(e){O=setTimeout(()=>{l.isConnected&&E===e&&I(e)},Math.max(0,e.state.due-performance.now()))}function R(e,t,i){clearTimeout(O);let a=N(e,t);E={contact:e,topic:t,state:a,button:i,played:new Map,followLatest:!0},y.hidden=t.anonymized!==!0,v.replaceChildren(B(e));let o=document.createElement(`div`),s=document.createElement(`strong`),c=document.createElement(`span`);s.textContent=e.name,c.textContent=e.series,o.append(s,c),v.append(o);let l=document.createDocumentFragment();for(let e of t.messages.slice(0,a.count))l.append(M(e,E));x.replaceChildren(l),u.hidden=!0,d.hidden=!1,n(`chat`),r(`Live Chat — ${e.windowName??e.name}`),F(E),a.due&&L(E),A(),C.focus({preventScroll:!0})}function V(){if(!E)return!1;clearTimeout(O),E.quoteHighlight?.cancel();let{button:e}=E;return E=null,k=!1,d.hidden=!0,u.hidden=!1,n(`contacts`),r(),e.focus({preventScroll:!0}),!0}function H(e,t){D=t,h.textContent=`聊天回顾 · ${e.topics.length}`,_.replaceChildren(...e.topics.map(t=>{let n=document.createElement(`li`),r=document.createElement(`button`);return r.type=`button`,r.className=`lc-topic`,r.innerHTML=`${ne}<span></span><span class="lc-topic-arrow" aria-hidden="true">›</span>`,r.querySelector(`span`).textContent=t.title,r.addEventListener(`click`,()=>R(e,t,r)),n.append(r),n})),p.hidden=f.hidden=!0,m.hidden=_.hidden=!1,_.scrollTop=0,g.focus({preventScroll:!0})}g.addEventListener(`click`,()=>{m.hidden=_.hidden=!0,p.hidden=f.hidden=!1,D.focus({preventScroll:!0})}),C.addEventListener(`click`,()=>{if(!E)return;let{topic:e,state:t}=E;if(t.due||!e.messages.length)return;E.followLatest=!0;let n=e.messages[t.count];n?n.speaker===`character`?(t.due=performance.now()+c,F(E),A(!0),L(E)):I(E):(t.count=0,E.played.clear(),x.replaceChildren(),F(E))}),w.addEventListener(`click`,V),i(V),a(()=>{k&&A()}),l.querySelector(`.lc-total`).textContent=o.length;for(let e of o){let t=document.createElement(`li`),n=document.createElement(`button`);n.type=`button`,n.className=`lc-contact`;let r=document.createElement(`span`),i=document.createElement(`strong`),a=document.createElement(`span`);i.textContent=e.name,a.textContent=e.series,r.append(i,a),n.append(B(e),r),n.addEventListener(`click`,()=>H(e,n)),t.append(n),f.append(t)}if(!o.length){let e=document.createElement(`li`);e.className=`lc-empty`,e.textContent=`暂无公开对话。`,f.append(e)}return l}var H=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 264 242" aria-hidden="true" focusable="false">
  <path fill="#d9dcce" d="M4 116h259v125H4z" opacity=".65"/>
  <path fill="#4e718a" d="M0 111 126 4q6-5 12 0l126 107v124H0z"/>
  <path fill="#6d91aa" d="m14 111 118-93 118 93-118 74z"/>
  <g class="whds-letter-sheet">
    <g transform="rotate(-6 132 125)">
      <path fill="#dfdfd2" d="M29 71h210v121H29z" opacity=".53"/>
      <path fill="#f5f1e4" d="M26 68h210v122H26z"/>
      <path fill="none" stroke="#a6a08f" stroke-linecap="round" stroke-width="2.6" d="M46 67v48c0 13 17 13 17 0V84"/>
      <text x="131" y="108" class="whds-envelope-open" text-anchor="middle">open</text>
      <text x="132" y="128" class="whds-envelope-cn" text-anchor="middle">打开</text>
      <path stroke="#a7b5ad" d="M117 142h30"/>
    </g>
  </g>
  <path fill="#62869e" d="m0 111 99 54q28 15 56 0l109-54v125H0Z"/>
  <path fill="#6f92aa" d="M0 112v123l94-74z"/>
  <path fill="#597f97" d="M264 112v123l-91-79z"/>
  <path fill="none" stroke="#a0b6bc" stroke-width="1.25" d="m.5 111 98.5 53q28 15 56 0l108.5-53"/>
</svg>
`,re={conversations:[{id:`conversation-01`,thought:`这样子很怪吗，如果喜欢女友这么跟我报备的话，是不是有点像跟踪狂？可是我又没真的跟着她出门、尾随她见朋友、盯着她吃饭，而且，是她自己主动跟我说她今天做了什么的，没有压力。我喜欢她，我喜欢她这样做，我想知道她在做什么，在城市里行走的路径，还有拉粑粑的时候是不是忽然在脑海里闪过了我的名字——这里是举例说明，不是说我和粑粑有必然关系。`,typography:{chatFontSize:14,thoughtFontSize:14,chatLineHeight:1.65,thoughtLineHeight:1.9,leftWidthPercent:42,messageGap:9},messages:[{side:`left`,text:`我做个笔录，详细说一下你今天去了哪里做了什么`},{side:`right`,text:`今天早上醒来之后和男朋友聊了会儿天，点外卖吃了烤鸭卷和福鼎肉片，吃完之后买了古茗的新品火急火燎地和朋友跑去看电影，看完电影之后回家洗了个澡，打车出门逛街玩乐，刚刚在吃了晚饭，藕汤东坡肉小炒鸡和手撕包菜，现在在去酒吧的路上`},{side:`right`,text:`警官我说得够清楚不`},{side:`right`,text:`哦哦哦哦等然中途还拉了一次粑粑，以及在心里默念男朋友的名字`}]},{id:`conversation-02`,thought:`我们离开这里吧，我们去没有别人的地方，我们带上野餐篮和甜死人的阿华田饮料，带上手机和音乐，带上养的一只猫和一只狗。我把我的自由交给你，这次你不要再抛开了，林知遥`,typography:{chatFontSize:14,thoughtFontSize:14,chatLineHeight:1.65,thoughtLineHeight:1.9,leftWidthPercent:42,messageGap:9},anonymized:!0,messages:[{side:`right`,text:`那和我在一起你会觉得没有自由吗`},{side:`right`,text:`你被我逮捕了`},{side:`right`,text:`只能和我住在一起，和我在野外玩，和我睡在小小的精灵小窝里`}]},{id:`conversation-03`,thought:`我不知道我们会不会结婚。她是那种人，哪种人？那种不可以被概括或预测的人。我猜我会喜欢求婚大于结婚，我会一直等着。等着自行车冲向我，碾过我，在我身上留下亲吻形状的伤疤的那一刻。`,typography:{chatFontSize:14,thoughtFontSize:14,chatLineHeight:1.65,thoughtLineHeight:1.9,leftWidthPercent:42,messageGap:9},anonymized:!1,messages:[{side:`right`,text:`如果我要求婚的话肯定还有更帅的求婚台词`},{side:`right`,text:`不过我目前还没想出来`},{side:`right`,text:`所以算先欠你的`}]}]}.conversations,U={"--whds-chat-size":[`chatFontSize`,14,8,48],"--whds-thought-size":[`thoughtFontSize`,14,8,48],"--whds-chat-leading":[`chatLineHeight`,1.65,1,3],"--whds-thought-leading":[`thoughtLineHeight`,1.9,1,3],"--whds-left":[`leftWidthPercent`,42,25,70,`%`],"--whds-gap":[`messageGap`,9,0,40,`px`]};function ie(e,t={}){for(let[n,[r,i,a,o,s=``]]of Object.entries(U)){let c=Number.isFinite(t[r])?t[r]:i;e.style.setProperty(n,`${Math.min(o,Math.max(a,c))}${s}`)}}function ae({side:e,text:t}){let n=document.createElement(`li`);return n.dataset.side=e,n.textContent=t,n}function oe({conversationGroups:e=re}={}){let t=document.createElement(`div`);t.className=`whds`,t.innerHTML=`
    <section class="whds-cover" aria-labelledby="whds-cover-title">
      <header class="whds-cover-head">
        <h4 id="whds-cover-title" lang="en">What He Didn't Say</h4>
        <p>对话之下，他的心声。</p>
      </header>
      <button class="whds-envelope" type="button" aria-label="打开信封">
        ${H}
      </button>
      <p class="whds-cover-note" lang="en">A Conversation Beneath the Conversation</p>
    </section>
    <section class="whds-reader" aria-label="心声阅读" hidden>
      <p class="whds-context">节选自过往真实委托 · 部分信息已脱敏 · <strong>“你”是一位客户</strong></p>
      <div class="whds-reading">
        <section class="whds-left" aria-label="左侧对话">
          <div class="whds-conversation">
            <button class="whds-conversation-head" type="button" aria-expanded="false" aria-controls="whds-thought">
              <span lang="en" class="whds-conversation-title"></span>
              <span class="whds-active-dot" aria-hidden="true"></span>
            </button>
            <div class="whds-chat-scroll whds-scroll" tabindex="0" role="region" aria-label="对话消息">
              <ol class="whds-messages"></ol>
            </div>
          </div>
        </section>
        <div class="whds-right">
          <div class="whds-thought-scroll whds-scroll" tabindex="0" role="region" aria-label="心声">
            <div class="whds-hint">
              <svg class="whds-arrow" viewBox="0 0 26 24" aria-hidden="true" focusable="false">
                <path d="M24 12H3m0 0 7-7m-7 7 7 7" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
              <p>点击左侧对话，<br>显示心声。</p>
            </div>
            <article class="whds-thought" id="whds-thought" aria-labelledby="whds-thought-title" hidden>
              <h4 id="whds-thought-title">当他看到你的回复时，他正在想：</h4>
              <p></p>
            </article>
          </div>
          <div class="whds-pages" role="group" aria-label="对话组分页">
            <button class="whds-prev" lang="en" type="button"><span aria-hidden="true">‹</span> Prev</button>
            <span class="whds-page"></span>
            <button class="whds-next" lang="en" type="button">Next <span aria-hidden="true">›</span></button>
          </div>
        </div>
      </div>
      <footer class="whds-footer">
        <button class="whds-back" type="button">‹ 封面</button>
        <span class="whds-footer-title" lang="en">What He Didn't Say</span>
      </footer>
      <p class="visually-hidden" role="status"></p>
    </section>
  `;let n=t.querySelector(`.whds-cover`),r=t.querySelector(`.whds-envelope`),i=t.querySelector(`.whds-reader`),a=t.querySelector(`.whds-left`),o=t.querySelector(`.whds-conversation`),s=t.querySelector(`.whds-conversation-head`),c=t.querySelector(`.whds-conversation-title`),l=t.querySelector(`.whds-chat-scroll`),u=t.querySelector(`.whds-messages`),d=t.querySelector(`.whds-thought-scroll`),f=t.querySelector(`.whds-hint`),p=t.querySelector(`.whds-thought`),m=p.querySelector(`p`),h=t.querySelector(`.whds-page`),g=t.querySelector(`.whds-prev`),_=t.querySelector(`.whds-next`),v=i.querySelector(`[role="status"]`),y=0,b=null;if(!e.length)return r.disabled=!0,t.querySelector(`.whds-cover-note`).textContent=`暂无可阅读的对话。`,t.querySelector(`.whds-cover-note`).removeAttribute(`lang`),t;function x(t){y=t;let n=e[y],r=String(y+1).padStart(2,`0`);i.dataset.conversation=n.id,ie(i,n.typography),c.textContent=`Conversation ${r}`;let a=document.createDocumentFragment();for(let e of n.messages)a.append(ae(e));u.replaceChildren(a),m.textContent=n.thought,s.setAttribute(`aria-expanded`,`false`),o.removeAttribute(`data-revealed`),f.hidden=!1,p.hidden=!0,l.scrollTop=0,d.scrollTop=0,b=null,h.textContent=`${r} / ${String(e.length).padStart(2,`0`)}`,h.setAttribute(`aria-label`,`第 ${y+1} 组，共 ${e.length} 组`),g.disabled=y===0,_.disabled=y===e.length-1,v.textContent=``}function S(){p.hidden&&(f.hidden=!0,p.hidden=!1,o.setAttribute(`data-revealed`,``),s.setAttribute(`aria-expanded`,`true`),v.textContent=`心声已显示。`)}r.addEventListener(`click`,()=>{n.hidden=!0,i.hidden=!1,x(0),s.focus({preventScroll:!0})}),t.querySelector(`.whds-back`).addEventListener(`click`,()=>{i.hidden=!0,n.hidden=!1,r.focus({preventScroll:!0})});function C(t,n){t<0||t>=e.length||(x(t),n.disabled&&s.focus({preventScroll:!0}),v.textContent=`已切换到第 ${y+1} 组对话。`)}return g.addEventListener(`click`,()=>C(y-1,g)),_.addEventListener(`click`,()=>C(y+1,_)),a.addEventListener(`pointerdown`,e=>{b={x:e.clientX,y:e.clientY,top:l.scrollTop}}),a.addEventListener(`pointercancel`,()=>{b=null}),a.addEventListener(`click`,e=>{let t=b;if(b=null,e.detail&&e.target!==s&&!s.contains(e.target)){let n=l.getBoundingClientRect(),r=window.getSelection();if(e.target===l&&e.clientX>=n.left+l.clientWidth||t&&(t.top!==l.scrollTop||Math.hypot(e.clientX-t.x,e.clientY-t.y)>5)||r&&!r.isCollapsed&&a.contains(r.anchorNode))return}S()}),l.addEventListener(`keydown`,e=>{(e.key===`Enter`||e.key===` `)&&(e.preventDefault(),S())}),t}var W=[{id:`live-chat`,name:`Live Chat.exe`,task:`Live Chat`,icon:M,label:`Live Chat.exe`,layout:`contacts`,layouts:[`contacts`,`chat`],mount:V},{id:`reader`,name:`What He Didn't Say.exe`,task:`What He Didn't Say`,icon:N,label:`What He<br>Didn't Say.exe`,layout:`reader`,layouts:[`reader`],mount:oe}];function se({workspace:e,taskbar:t,apps:n,shortcuts:r}){let i=new Map(n.map(e=>[e.id,{app:e,state:`closed`}])),a=[],o=()=>a.at(-1);function s(){for(let[e,t]of i){if(t.state===`closed`)continue;let n=e===o();t.panel.hidden=t.state===`minimized`,t.panel.style.zIndex=String(a.indexOf(e)+1),t.task.setAttribute(`aria-pressed`,String(n)),t.task.dataset.state=t.state}}function c(e){a=a.filter(t=>t!==e),a.push(e),s()}function l(e){let t=i.get(o());t?t.heading.focus({preventScroll:!0}):r.get(e).focus({preventScroll:!0})}function u(e){let t=i.get(e);t.state===`open`&&(a=a.filter(t=>t!==e),t.state=`minimized`,s(),t.task.focus({preventScroll:!0}))}function d(e,t=!0){let n=i.get(e);n.state!==`closed`&&(a=a.filter(t=>t!==e),n.panel.remove(),n.task.remove(),i.set(e,{app:n.app,state:`closed`}),s(),t&&l(e))}function f(n){let{app:r}=n,i=document.createElement(`section`);i.id=`practice-window-${r.id}`,i.className=`practice-window`,i.dataset.layout=r.layout,i.setAttribute(`aria-labelledby`,`${i.id}-title`),i.innerHTML=`
      <header class="practice-titlebar">
        <h3 id="${i.id}-title" tabindex="-1"></h3>
        <div class="practice-window-actions">
          <button type="button" data-minimize><span aria-hidden="true">−</span></button>
          <button type="button" data-close><span aria-hidden="true">×</span></button>
        </div>
      </header>
      <div class="practice-window-body"></div>
    `;let a=i.querySelector(`h3`);a.textContent=r.name;let s=i.querySelector(`[data-minimize]`);s.setAttribute(`aria-label`,`最小化 ${r.name}`),s.addEventListener(`click`,()=>u(r.id));let l=i.querySelector(`[data-close]`);l.setAttribute(`aria-label`,`关闭 ${r.name}`);let f;l.addEventListener(`click`,()=>{f?.()||d(r.id)}),i.addEventListener(`pointerdown`,()=>c(r.id)),i.addEventListener(`focusin`,()=>{o()!==r.id&&c(r.id)}),i.querySelector(`.practice-window-body`).append(r.mount({setLayout(e){r.layouts.includes(e)&&(i.dataset.layout=e)},setTitle(e=r.name){a.textContent=e},onCloseRequest(e){f=e},onRestore(e){n.onRestore=e}}));let m=document.createElement(`button`);m.type=`button`,m.className=`practice-task`,m.textContent=r.task,m.setAttribute(`aria-controls`,i.id),m.addEventListener(`click`,()=>p(r.id)),n.panel=i,n.heading=a,n.task=m,e.append(i),t.append(m)}function p(e){let t=i.get(e);t.state===`closed`&&f(t),t.state=`open`,c(e),t.heading.focus({preventScroll:!0}),t.onRestore?.()}function m(){let e=o();for(let t of a)t!==e&&(i.get(t).state=`minimized`);a=[],e&&d(e,!1)}return{open:p,showDesktop:m}}function ce({island:e,exit:t}){let n=document.createElement(`div`);n.className=`practice-scene`,n.innerHTML=`
    <h2 class="practice-scene-label" tabindex="-1">
      <span class="visually-hidden"></span><span aria-hidden="true" lang="en">02 / Practice</span>
    </h2>
    <button class="practice-exit" type="button" aria-label="返回海面"><span aria-hidden="true">×</span></button>
    <div class="practice-computer">
      <div class="practice-chassis" aria-hidden="true">${k}</div>
      <div class="practice-recess">
        <div class="practice-bezel">
          <div class="practice-screen">
            <div class="practice-workspace">
              <div class="practice-wallpaper" aria-hidden="true">${A}</div>
              <div class="practice-boat" aria-hidden="true"><img src="${r}" alt=""></div>
              <button class="practice-lighthouse" type="button" aria-label="点亮灯塔" aria-pressed="false">
                ${j}
              </button>
              <div class="practice-wallpaper-brand" lang="en">
                <strong>Between Worlds</strong>
                <span>The Creative Workspace</span>
              </div>
              <div class="practice-shortcuts" aria-label="桌面应用"></div>
            </div>
            <div class="practice-taskbar" aria-label="任务栏">
              <button class="practice-start" type="button" aria-label="Start"><span aria-hidden="true">✦</span> Start</button>
              <div class="practice-tasks" aria-label="打开的应用"></div>
              <span class="practice-online" lang="en">Online</span>
            </div>
          </div>
        </div>
      </div>
      <div class="practice-machine-label" aria-hidden="true">BW — 02</div>
      <button class="practice-power" type="button" aria-label="电源键，返回桌面">
        <svg viewBox="0 0 22 22" aria-hidden="true" focusable="false">
          <rect x=".5" y=".5" width="21" height="21" rx="1" fill="#d8dacd" stroke="#b0b5a6"/>
          <path d="M11 5v5m-3-2.5a4.3 4.3 0 1 0 6 0" fill="none" stroke="#798a83" stroke-linecap="round"/>
        </svg>
      </button>
    </div>
  `,n.querySelector(`.practice-scene-label .visually-hidden`).textContent=e.title;let i=n.querySelector(`.practice-shortcuts`),a=new Map;for(let e of W){let t=document.createElement(`button`);t.type=`button`,t.className=`practice-shortcut`,t.setAttribute(`aria-label`,e.name),t.innerHTML=`${e.icon}<span lang="en">${e.label}</span>`,a.set(e.id,t),i.append(t)}let o=se({workspace:n.querySelector(`.practice-workspace`),taskbar:n.querySelector(`.practice-tasks`),apps:W,shortcuts:a});for(let[e,t]of a)t.addEventListener(`click`,()=>o.open(e));n.querySelector(`.practice-start`).addEventListener(`click`,o.showDesktop),n.querySelector(`.practice-power`).addEventListener(`click`,o.showDesktop),n.querySelector(`.practice-exit`).addEventListener(`click`,t),n.addEventListener(`keydown`,e=>{e.key===`Escape`&&e.stopPropagation()});let s=n.querySelector(`.practice-lighthouse`);return s.addEventListener(`click`,()=>{s.setAttribute(`aria-pressed`,String(s.getAttribute(`aria-pressed`)!==`true`))}),n}var G={version:`BW-Reflection-layout-1`,canvas:{width:1080,height:790},notes:[{id:1,x:57,y:130,w:242,h:127,angle:-4,z:5,color:`#E9DCA6`,pattern:`lines`},{id:2,x:576,y:318,w:223,h:124,angle:3,z:4,color:`#EAE5D0`,pattern:`squares`},{id:3,x:585,y:19,w:224,h:142,angle:-3,z:5,color:`#D9E1BD`,pattern:`lines`},{id:4,x:42,y:268,w:244,h:135,angle:4,z:4,color:`#D4E1E4`,pattern:`lines`},{id:5,x:605,y:457,w:243,h:151,angle:-3,z:6,color:`#E5DFC8`,pattern:`lines`},{id:6,x:300,y:410,w:271,h:130,angle:5,z:6,color:`#D4E0CB`,pattern:`squares`},{id:7,x:32,y:397,w:240,h:138,angle:-5,z:4,color:`#E8DEC0`,pattern:`lines`},{id:8,x:586,y:178,w:260,h:143,angle:10,z:5,color:`#D2DFC8`,pattern:`lines`},{id:9,x:52,y:546,w:251,h:142,angle:-3,z:6,color:`#D2DFE6`,pattern:`squares`},{id:10,x:317,y:119,w:250,h:104,angle:3,z:5,color:`#E6DCC5`,pattern:`lines`},{id:11,x:311,y:260,w:252,h:109,angle:-3,z:4,color:`#D6E2DB`,pattern:`lines`},{id:12,x:341,y:559,w:251,h:112,angle:-2,z:6,color:`#D8E2CC`,pattern:`squares`}]},K={version:`BW-Reflection-content-1`,notes:[{id:1,title:`IP角色创作定位`,intro:`让另一个世界的人来到这个世界。`,body:`2024 年，我开始接受梦女向的文字角色扮演委托。我喜欢研究一个虚构人物的内心：他的过去如何影响他看待事物的方式？在原作没有写到的地方，他又会做些什么？研究这些问题的过程本身就让我着迷。

我希望能让这些人物走出原本的故事，参与读者的日常生活。听她讲今天发生的事，回应她的想法，和她一起积累一些原作里没有、只属于彼此的记忆。这也是我理解定制化角色内容的出发点：从已有的 IP 出发，为不同的读者创作独属于她们的互动故事。`,typography:{titleSize:17,introSize:12,bodySize:14,align:`left`}},{id:2,title:`目标用户与情感需求`,intro:`虚构的人物，真实的情感。`,body:`我始终觉得，梦女的情感投入是一件很有勇气的事。喜欢一个虚构人物意味着，她需要依靠想象力去完成现实生活中许多原本可以直接发生的互动。我很尊重这样的情感，也愿意认真对待她交给我的每一份人物资料。

在实际创作中，我需要同时了解两个人：原作中的角色，以及喜欢这个角色的读者。同一个人物在不同读者心中可能有不同的面貌，她们对关系的期待也各不相同。人物塑造、情感需求和个体差异，都是我开展定制创作时会考虑的因素。`,typography:{titleSize:17,introSize:12,bodySize:14,align:`left`}},{id:3,title:`人物还原与关系发展`,intro:`忠于人物，而非固化人物。`,body:`假设一个在原作中不善于表达爱意的人，与读者相处了很长时间，他是否可以变得更加坦率？我认为可以。原作呈现的是人物在特定处境中的状态，新的经历和关系同样可能改变他。

当读者对角色提出某种期待时，我会考虑这种改变是否符合他的性格、经历，以及两个人目前的关系。如果能够找到合理的原因，我很愿意探索原作没有涉及的可能性。如果找不到，即使这样的回应能够立刻取悦读者，我也不会轻易采用。我希望读者最后喜欢的还是她最初爱上的那个人。`,typography:{titleSize:17,introSize:12,bodySize:14,align:`left`}},{id:4,title:`用户洞察与情感体验`,intro:`浅层的对话，深层的联结。`,body:`做了一段时间的委托之后，我发现，很多日常互动并不需要多么精彩的情节。读者会分享今天吃了什么、生活中遇到了什么事，也会谈起自己的不安、迷茫和自我苛责。这些话往往是随着相处的深入才慢慢出现的。

愿意向另一个人分享琐碎的生活，本身就意味着一定程度的亲密。因此，我会关注长期互动中逐渐积累的熟悉感，也会记住那些看起来无关紧要的细节。对于一段持续发展的关系来说，记住她昨天提到的一件小事，有时比写一段精彩的告白更重要。`,typography:{titleSize:17,introSize:12,bodySize:14,align:`left`}},{id:5,title:`沉浸感与内容连续性`,intro:`让角色拥有自己的过去，也记得你们的过去。`,body:`我在创作中关注两种连续性：原作连续性和关系连续性。前者意味着角色拥有自己的时代背景、文化语境、个人经历和语言习惯。并不需要频繁引用经典台词，有时一个符合其生活背景的词汇，就足以唤起读者对人物的熟悉感。

后者来自读者与角色的共同经历。我会把她曾经分享过的生活细节、个人习惯以及两个人之间发生过的事，自然地带入后续对话。两种连续性共同作用，让角色既属于他原来的世界，也能够令人信服地参与读者的生活。`,typography:{titleSize:17,introSize:12,bodySize:14,align:`left`}},{id:6,title:`角色研究与内容生产`,intro:`先认识这个人，再试着成为这个人。`,body:`开始一项委托时，我通常先读客户提供的资料，了解她为什么喜欢这个人物、她眼中的角色是什么样的。随后我会回到原作，通过更广泛的资料研究人物的经历、语言和行为动机。两种视角对我而言都很重要。

积累这些信息之后，我需要逐渐把它们内化。我的理想创作状态并不是每写一句话都去翻阅资料，判断它是否符合某项人物设定，而是能够自然地从人物的角度思考眼前发生的事情。研究的成果最终应该体现在角色的反应里，而不是停留在一份人物资料表上。`,typography:{titleSize:17,introSize:12,bodySize:14,align:`left`}},{id:7,title:`项目运营与交付流程`,intro:`认真经营一份热爱。`,body:`在项目启动初期，我便意识到，尽管与情感相关，但内容创作若要实现长期稳定的运营，不能仅依赖临场发挥与一腔热情，一套具有可复用性的执行流程能够帮助我许多。因此，我自主设计了由资料收集与人物研究、互动体验测试、反馈确认及正式服务构成的四阶段创作流程。

比起在收到委托邀请后直接开始内容生产，设置正式服务前的双向验证环节、具备标准化的执行框架更为重要。这使得我的项目在保持创作灵活性与个性化的同时，也用了对长期运营而言稳定、可复用的执行基础。`,typography:{titleSize:17,introSize:12,bodySize:14,align:`left`}},{id:8,title:`商业价值与创作伦理`,intro:`底线`,body:`通过委托时间的深入，我认识到人们愿意为一段独特的情感体验付费，几乎没有上限，只会根据各自的经济情况不断拉高。角色的一句恰到好处的回应、长时间相处所积累的熟悉感，都能够构成内容的商业价值。我认可这种价值，也愿意借此获得收入。

然而，尽管我理解情感变现和用户情感痛点背后的商业逻辑，也清楚如果我知道一个人会为什么产生强烈消费动机，则不能恶意放大人性中的不安与有毒的依赖路径，内容本身的质量与独特性可以让我走得更远。`,typography:{titleSize:17,introSize:12,bodySize:14,align:`left`}},{id:9,title:`AI角色产品的信任机制`,intro:`屏幕另一端，会有一双可以流泪的眼睛吗？`,body:`人类进行角色演绎有天然的优势：用户知道屏幕的另一端有一个“人”在阅读她打出的文字。而与 AI 互动时，尽管不明说，用户潜意识中清楚这个前提并不存在。即使模型能够很好地演绎一个人物，用户是否愿意向它分享自己的日常生活，仍然是另一个问题。

我认为，用户投入的信任具有一定的非对称性。AI 角色内容需要通过自然、连贯和可靠的互动，让用户愿意继续表达自己。这种体验不应建立在对 AI 身份的误解上，如果要对此进一步探索，我们应该决定如何在用户充分知晓互动性质的情况下，提供值得让其投入时间和情感的内容。`,typography:{titleSize:17,introSize:12,bodySize:14,align:`left`}},{id:10,title:`AI生成内容的质量评估`,intro:`你听见的是角色的声音，还是模型的轰鸣？`,body:`体验 AI 角色产品时，我发现有些回复虽然没有明显违背人物设定，却依然会让人出戏，因为人类在熟悉产品之后，模型的语言模式变得可被预测。人物可以拥有自己的口头禅，但不同性格的角色如果都使用相似的句式，人物的辨识度就会被削弱。

据此，我认为测试 AI 角色不能只看几条独立回复是否精彩，还要观察足够长的连续对话。语言的自然度、表达的多样性、句式重复，以及人物在不同情境下的反应，都值得纳入内容质量评估，模型的表达习惯不能盖过角色自己的声音。`,typography:{titleSize:17,introSize:12,bodySize:14,align:`left`}},{id:11,title:`多模态互动与产品拓展`,intro:`角色可以通过怎样的方式走进生活？`,body:`运营项目近三年，我明白文字委托有其明确的交付边界，例如，当读者希望从文字交流转为实时语音时，人类的角色演绎往往需要重新协调时间、费用和服务形式。即使创作者能够理解这样的需求，也未必具备足够的条件去实现它。

AI 则具备更多新的可能性。文字、语音、图像等媒介之间的切换，或许可以更加自然。用户能够根据当下的生活场景选择适合自己的互动方式。除了复现已有的人工演绎体验，那些过去因为时间、人力和媒介限制而难以实现的角色内容或许将得以生长。`,typography:{titleSize:17,introSize:12,bodySize:14,align:`left`}},{id:12,title:`AI角色内容设计方向`,intro:`为什么？是什么？怎么做？`,body:`如果有机会参与 AI 角色内容创作，我最希望负责的是人物内在逻辑的设计。角色的价值观、个人经历、行为动机和关系状态，都会影响他在某个情境下作出的回应。我想研究的是，当原作没有提供现成答案时，他为什么仍然会选择这样说、这样做。

在这一基础上，我也希望参与人物背景与语言风格设计、互动场景与剧情设计，以及生成内容的测试迭代。过去的角色演绎经验让我对这些问题产生了持续的兴趣，我希望能够进一步学习如何打造人物，研究反复测试、修正和应用 AI 的方法。`,typography:{titleSize:17,introSize:12,bodySize:14,align:`left`}}]},le=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 420" aria-label="窗外的海面">
  <circle cx="132" cy="67" r="29" fill="#F3EBD3"/>
  <path d="M-12 110Q10 91 29 104Q45 81 64 107Q80 100 98 113Z" fill="#E9F0E7"/>
  <path d="M128 237q17-14 27-12 12-16 31-1v15Z" fill="#A5BEAB"/>
  <path d="M0 266Q55 257 110 270T220 264M0 332Q55 319 110 333T220 329" stroke="#C2DCDF" fill="none" stroke-width="1.5"/>
  <ellipse cx="94" cy="279" rx="70" ry="22" fill="#729EAF"/>
  <path d="M23 270Q65 241 91 251Q120 234 165 269Q95 302 23 270Z" fill="#BECBB2"/>
  <g class="reflection-lighthouse" tabindex="0" role="button" aria-label="点亮灯塔" aria-pressed="false">
    <path d="M76 267L84 184H108L117 267Q96 277 76 267Z" fill="#F5EDDA"/>
    <path d="M99 185H108L117 267L106 272Z" fill="#CDD2C5"/>
    <path d="M80 225L82 209H111L113 225Q97 232 80 225Z" fill="#789DB1"/>
    <path d="M91 270V253Q97 245 103 253V271Z" fill="#64889D"/>
    <rect x="78" y="160" width="35" height="28" fill="#63879B"/>
    <rect class="reflection-lamp" x="83" y="165" width="25" height="18" fill="#E4CD93"/>
    <path d="M95 165V183" stroke="#8C9E9C" stroke-width="2"/>
    <path d="M72 160L95 140L119 160Z" fill="#50758D"/>
    <path d="M74 188H118V193H74Z" fill="#88A5B4"/>
    <path class="reflection-beam" d="M95 173L-11 151V194Z" fill="#FFF2BD"/>
    <rect class="reflection-lighthouse-hit" x="62" y="132" width="68" height="150" fill="transparent"/>
  </g>
  <path d="M17 308h23M131 323h26M54 379h30" stroke="#D9E7E5" stroke-width="2" stroke-linecap="round" fill="none"/>
  <image class="reflection-window-boat" x="40" y="308" width="32" height="31" aria-hidden="true"/>
</svg>
`,q=matchMedia(`(prefers-reduced-motion: reduce)`),J=e=>String(e).padStart(2,`0`);function ue(){let e=new Map(K.notes.map(e=>[e.id,e])),t=new Set(G.notes.map(e=>e.id));if(e.size!==K.notes.length||t.size!==G.notes.length||t.size!==e.size||[...t].some(t=>!e.has(t)))throw Error(`Reflection layout and content must have matching, unique note IDs.`);return e}function Y(e,{titleSize:t,introSize:n,bodySize:r,align:i}){e.style.setProperty(`--note-title-size`,`${t}px`),e.style.setProperty(`--note-intro-size`,`${n}px`),e.style.setProperty(`--note-body-size`,`${r}px`),e.style.textAlign=i}function de(e,t){let{id:n,x:r,y:i,w:a,h:o,angle:s,z:c,color:l,pattern:u}=e,d=document.createElement(`button`);return d.type=`button`,d.className=`reflection-note reflection-paper-${u}`,d.dataset.noteId=n,Object.assign(d.style,{left:`${r}px`,top:`${i}px`,width:`${a}px`,height:`${o}px`,transform:`rotate(${s}deg)`,zIndex:c,backgroundColor:l}),Y(d,t.typography),d.innerHTML=`<span class="reflection-pin" aria-hidden="true"></span><small></small><strong></strong><span class="reflection-note-intro"></span>`,d.querySelector(`small`).textContent=J(n),d.querySelector(`strong`).textContent=t.title,d.querySelector(`.reflection-note-intro`).textContent=t.intro,d}function fe(e,t,n){let{width:r,height:i}=G.canvas;n.style.width=`${r}px`,n.style.height=`${i}px`;let a=1,o=new ResizeObserver(()=>{let{scrollLeft:o,scrollTop:s,clientWidth:c,clientHeight:l}=e,u=Math.max(c<520?.82:.7,c/(r*.93),l/(i*.93));t.style.width=`${r*u}px`,t.style.height=`${i*u}px`,n.style.transform=`scale(${u})`,e.scrollTo({left:o*u/a,top:s*u/a,behavior:`instant`}),a=u});o.observe(e);let s;return e.addEventListener(`pointerdown`,t=>{if(t.pointerType!==`mouse`||t.button!==0||t.target.closest(`button`))return;let n=e.getBoundingClientRect();t.clientX>=n.left+e.clientWidth||t.clientY>=n.top+e.clientHeight||(t.preventDefault(),e.focus({preventScroll:!0}),e.setPointerCapture(t.pointerId),s={id:t.pointerId,x:t.clientX+e.scrollLeft,y:t.clientY+e.scrollTop},e.classList.add(`is-dragging`))}),e.addEventListener(`pointermove`,t=>{s?.id===t.pointerId&&e.scrollTo({left:s.x-t.clientX,top:s.y-t.clientY,behavior:`instant`})}),e.addEventListener(`lostpointercapture`,()=>{s=null,e.classList.remove(`is-dragging`)}),()=>o.disconnect()}function pe(e,t){let n=e.querySelector(`.reflection-sheet`),r=e.querySelector(`.reflection-sheet-lower`),i=e.querySelector(`.reflection-sheet-close`),a=e.querySelector(`.reflection-sheet-number`),o=e.querySelector(`h3`),s=e.querySelector(`.reflection-sheet-intro`),c=e.querySelector(`.reflection-sheet-first`),l=e.querySelector(`.reflection-sheet-rest`),u,d;async function f(){if(!e.open||e.hasAttribute(`data-closing`))return;if(e.setAttribute(`data-closing`,``),!q.matches){let{transform:e,opacity:t}=getComputedStyle(r);d?.cancel(),d=r.animate([{transform:e,opacity:t},{transform:`rotateX(-175deg)`,opacity:0}],{duration:280,easing:`cubic-bezier(.2,.8,.2,1)`,fill:`forwards`}),await d.finished}let{scrollLeft:n,scrollTop:i}=t;e.close(),d?.cancel(),e.removeAttribute(`data-closing`),u.focus({preventScroll:!0}),t.scrollTo({left:n,top:i,behavior:`instant`})}return i.addEventListener(`click`,f),e.querySelector(`.reflection-fold`).addEventListener(`click`,f),e.addEventListener(`click`,t=>{t.target===e&&f()}),e.addEventListener(`keydown`,e=>{e.key===`Escape`&&e.stopPropagation()}),e.addEventListener(`cancel`,e=>{e.preventDefault(),f()}),(t,i,f)=>{u=t,Y(n,i.typography),n.style.setProperty(`--reflection-paper`,f),a.textContent=`NOTE ${J(i.id)}`,o.textContent=i.title,s.textContent=i.intro;let[p,...m]=i.body.split(`

`);c.textContent=p,l.textContent=m.join(`

`),l.hidden=!m.length,e.showModal(),e.scrollTop=0,q.matches||(d=r.animate([{transform:`rotateX(-175deg)`,opacity:.25},{transform:`rotateX(0deg)`,opacity:1}],{duration:520,easing:`cubic-bezier(.2,.8,.2,1)`}))}}function me({exit:e}){let t=ue(),n=document.createElement(`div`);n.className=`reflection-scene`,n.innerHTML=`
    <button class="reflection-exit" type="button" aria-label="返回海面"><span aria-hidden="true">×</span></button>
    <div class="reflection-window">${le}<div class="reflection-sill" aria-hidden="true"></div></div>
    <div class="reflection-frame">
      <div class="reflection-viewport" role="region" tabindex="0" aria-label="双向画布" aria-describedby="reflection-explore">
        <div class="reflection-stage">
          <div class="reflection-canvas">
            <h2 class="reflection-heading" tabindex="-1">项目复盘</h2>
            <div class="reflection-scrap reflection-gridpaper" aria-hidden="true"></div>
            <div class="reflection-scrap reflection-dotpaper" aria-hidden="true"></div>
            <div class="reflection-scrap reflection-ruledpaper" aria-hidden="true"></div>
            <div class="reflection-scrap reflection-blankpaper" aria-hidden="true"></div>
          </div>
        </div>
      </div>
      <div class="reflection-ledge" aria-hidden="true"></div>
    </div>
    <footer class="reflection-footer">
      <span id="reflection-explore">拖动画布，自由探索</span>
      <button class="reflection-home" type="button" aria-label="回到起点">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 10.5 12 4l8 6.5V20H4Z"/></svg>
      </button>
    </footer>
    <dialog class="reflection-reader" aria-labelledby="reflection-note-title">
      <article class="reflection-sheet">
        <div class="reflection-sheet-upper">
          <div class="reflection-sheet-meta">
            <span class="reflection-sheet-number"></span>
            <button class="reflection-sheet-close" type="button" aria-label="关闭便签" autofocus>×</button>
          </div>
          <h3 id="reflection-note-title"></h3>
          <p class="reflection-sheet-intro"></p>
          <p class="reflection-sheet-first"></p>
        </div>
        <div class="reflection-sheet-lower">
          <p class="reflection-sheet-rest"></p>
          <button class="reflection-fold" type="button">折起便签 <span aria-hidden="true">⌃</span></button>
        </div>
      </article>
    </dialog>
  `;let i=n.querySelector(`.reflection-viewport`),a=n.querySelector(`.reflection-stage`),o=n.querySelector(`.reflection-canvas`),s=n.querySelector(`.reflection-reader`),c=fe(i,a,o),l=pe(s,i);for(let e of G.notes){let n=t.get(e.id),r=de(e,n);r.addEventListener(`click`,()=>l(r,n,e.color)),o.append(r)}n.querySelector(`.reflection-home`).addEventListener(`click`,()=>{i.scrollTo({left:0,top:0,behavior:q.matches?`instant`:`smooth`})});let u=n.querySelector(`.reflection-lighthouse`),d=()=>u.setAttribute(`aria-pressed`,String(u.getAttribute(`aria-pressed`)===`false`));u.addEventListener(`click`,d),u.addEventListener(`keydown`,e=>{[`Enter`,` `].includes(e.key)&&(e.preventDefault(),d())}),n.querySelector(`.reflection-window-boat`).setAttribute(`href`,r);function f(){c(),e()}return n.querySelector(`.reflection-exit`).addEventListener(`click`,f),n.addEventListener(`keydown`,e=>{e.key===`Escape`&&(e.preventDefault(),e.stopPropagation(),f())}),n}var he={impact:O,practice:ce,reflection:me};function ge(e){e.insertAdjacentHTML(`beforeend`,`
    <footer class="copyright-mark">
      <small lang="en">© 2026 Raine. All Rights Reserved.</small>
      <button type="button" aria-haspopup="dialog">原创与版权声明</button>
    </footer>
    <dialog class="copyright-dialog" aria-labelledby="copyright-title">
      <article class="copyright-paper">
        <header>
          <h2 id="copyright-title">原创与版权声明</h2>
          <button class="copyright-close" type="button" aria-label="关闭版权声明" autofocus><span aria-hidden="true">×</span></button>
        </header>
        <div class="copyright-body" role="region" tabindex="0" aria-label="版权声明正文">
          <p>Between Worlds 为个人原创作品展示网站，旨在呈现创作者在角色内容创作、定制化叙事、用户体验及项目运营方面的个人实践。</p>
          <p>本站原创文案、角色演绎文本、项目复盘、视觉设计及交互设计等内容，由创作者依法享有相应权益。</p>
          <p>除法律另有规定外，未经相关权利人书面许可，禁止擅自复制、转载、搬运、改编、冒用、商业使用，或将本站内容用于数据采集、AI 模型训练及其他未经授权的用途。</p>
          <p>本站客户评价及真实委托记录经授权节选展示，部分信息已进行隐私脱敏。相关第三方 IP、角色及素材的权利归各自权利人所有。</p>
          <p>本站内容仅供个人作品展示及招聘评估，不代表与任何第三方 IP 权利人存在官方合作或授权关系。</p>
          <p>原创不易，请尊重创作成果。对于侵权行为，创作者保留依法追究相关法律责任的权利。</p>
        </div>
        <footer lang="en">© 2026 Raine · Between Worlds</footer>
      </article>
    </dialog>
  `);let t=e.querySelector(`.copyright-mark button`),n=e.querySelector(`.copyright-dialog`),r=n.querySelector(`.copyright-body`);t.addEventListener(`click`,()=>{n.showModal(),r.scrollTop=0}),n.querySelector(`.copyright-close`).addEventListener(`click`,()=>n.close()),n.addEventListener(`close`,()=>t.focus({preventScroll:!0}))}var _e=`input, textarea, select`;function X(e){return e instanceof HTMLElement&&(e.isContentEditable||!!e.closest(_e))}function ve(e){e.setAttribute(`data-content-protection`,``),e.addEventListener(`contextmenu`,e=>{X(e.target)||e.preventDefault()}),e.addEventListener(`dragstart`,e=>{e.target instanceof Element&&e.target.closest(`img, image`)&&e.preventDefault()}),document.addEventListener(`copy`,t=>{if(X(t.target)||X(document.activeElement))return;let n=window.getSelection();if(n&&!n.isCollapsed){for(let r=0;r<n.rangeCount;r++)if(n.getRangeAt(r).intersectsNode(e)){t.preventDefault();break}}})}var Z={text:`© 2026 Raine · Between Worlds`,opacity:.07,color:`#35586d`,angle:-25,tileWidth:352,tileHeight:210,fontSize:15,reviewFontSize:12,lineGap:18,maxReviewLength:32,reviewLabels:{momo:`MOMO`,bilibili:`Bilibili`}},ye=`http://www.w3.org/2000/svg`;function Q(e,t){let n=document.createElementNS(ye,e);for(let[e,r]of Object.entries(t))n.setAttribute(e,r);return n}function be(e){let t=new URLSearchParams(e).get(`review`);if(!t||t.length>Z.maxReviewLength||!/^[a-z0-9-]+$/i.test(t))return``;let n=t.toLowerCase();return Object.hasOwn(Z.reviewLabels,n)?Z.reviewLabels[n]:``}function xe(e,t=window.location.search){let n=be(t),{tileWidth:r,tileHeight:i,angle:a,color:o,opacity:s,fontSize:c,reviewFontSize:l,lineGap:u}=Z,d=Q(`svg`,{width:r,height:i}),f=Q(`g`,{transform:`translate(${r/2} ${i/2}) rotate(${a})`,fill:o,"fill-opacity":s,"font-family":getComputedStyle(e).fontFamily,"text-anchor":`middle`,"dominant-baseline":`central`}),p=Q(`text`,{y:n?-u/2:0,"font-size":c});if(p.textContent=Z.text,f.append(p),n){let e=Q(`text`,{y:u/2,"font-size":l});e.textContent=`Portfolio Review · ${n}`,f.append(e)}d.append(f);let m=encodeURIComponent(new XMLSerializer().serializeToString(d));e.style.setProperty(`--copyright-watermark-image`,`url("data:image/svg+xml,${m}")`),e.classList.add(`has-copyright-watermark`)}var $=document.querySelector(`#app`);g($,he),ge($.querySelector(`.sea`)),ve($),xe($);