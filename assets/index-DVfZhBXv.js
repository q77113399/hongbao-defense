(function(){const a=document.createElement("link").relList;if(a&&a.supports&&a.supports("modulepreload"))return;for(const t of document.querySelectorAll('link[rel="modulepreload"]'))i(t);new MutationObserver(t=>{for(const s of t)if(s.type==="childList")for(const r of s.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&i(r)}).observe(document,{childList:!0,subtree:!0});function o(t){const s={};return t.integrity&&(s.integrity=t.integrity),t.referrerPolicy&&(s.referrerPolicy=t.referrerPolicy),t.crossOrigin==="use-credentials"?s.credentials="include":t.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(t){if(t.ep)return;t.ep=!0;const s=o(t);fetch(t.href,s)}})();const y=12e3,A=[{id:"musk",name:"女版老馬",tag:"火箭親戚",intro:`過年好呀，聽說你今年有領年終
火箭都比你先升空了嗎`,questions:[{prompt:"薪水多少，方便透露一下嗎",answers:[{text:"夠生活就好，數字我自己知道",delta:600,reaction:"低調可以，但發射前也是要先報預算的喔"},{text:"比去年多一點，先拿去還卡費",delta:-1200,reaction:"卡費還完，紅包也順便起飛了"},{text:"我準備辭職，把年終 all-in 副業",delta:-3e3,reaction:"勇氣可嘉，紅包先幫你加油，用飛的那種"}]},{prompt:"副業呢，有沒有在搞",answers:[{text:"有在接案，收入先存著",delta:600,reaction:"穩，這比發射失敗重來還實際"},{text:"想做，但下班只想躺平",delta:-1200,reaction:"躺平可以，紅包不會自己長腳回來"},{text:"剛買了一堆課程，還沒開始",delta:-3e3,reaction:"課程很貴，紅包先幫你繳學費了"}]}]},{id:"jensen",name:"女版老黃",tag:"黑皮衣親戚",intro:`黑皮衣一穿，問題就來了
房子跟顯示卡，你準備好了沒`,questions:[{prompt:"怎麼還沒買房",answers:[{text:"先租屋，頭期還在慢慢存",delta:600,reaction:"存頭期很乖，皮衣都為你點頭"},{text:"房價太高，我先觀望",delta:-1200,reaction:"觀望可以，紅包可不能跟著蒸發"},{text:"我把錢拿去買最新顯示卡",delta:-3e3,reaction:"畫面很順，存款畫面就比較卡了"}]},{prompt:"存款跟顯示卡，你選哪個",answers:[{text:"存款優先，卡等特價再說",delta:600,reaction:"理性，這題你過關"},{text:"舊卡還能用，先不升級",delta:-1200,reaction:"能用就好，但親戚已經幫你算過折舊了"},{text:"不買新卡我會睡不著",delta:-3e3,reaction:"睡得著的是顯示卡，睡不著的是紅包"}]}]},{id:"altman",name:"女版奧特曼",tag:"職涯親戚",intro:`最近大家都在問
AI 會不會先搶你的位子`,questions:[{prompt:"AI 會取代你的工作嗎",answers:[{text:"我會用工具，先把自己升級",delta:600,reaction:"這答案很穩，紅包幫你加分"},{text:"應該還好，我的工作很雜",delta:-1200,reaction:"雜事很多，紅包也被問得很雜"},{text:"完了，我已經在想轉職賣雞排",delta:-3e3,reaction:"雞排很香，紅包先幫你付攤位訂金"}]},{prompt:"明年職涯怎麼規劃",answers:[{text:"把本業做穩，再學新技能",delta:600,reaction:"計畫清楚，親戚暫時找不到破口"},{text:"走一步算一步，先過完年再說",delta:-1200,reaction:"過年可以放空，紅包比較難放空"},{text:"我想裸辭去環遊世界",delta:-3e3,reaction:"世界很大，紅包變得很小"}]}]},{id:"tibo",name:"女版 Tibo",tag:"額度親戚",intro:`這個月額度還夠嗎
還是已經被你用到見底`,questions:[{prompt:"這個月額度用完了沒",answers:[{text:"還有剩，我有在控管用量",delta:600,reaction:"控管得好，這題幫你重置心情"},{text:"差不多用完，月底在硬撐",delta:-1200,reaction:"硬撐可以，紅包也在硬撐"},{text:"月初就見底，我還想再要一次重置",delta:-3e3,reaction:"額度能重置，紅包比較難重置"}]},{prompt:"加班跟過勞，你還好嗎",answers:[{text:"有在休息，週末不回訊息",delta:600,reaction:"會休息的人，紅包也比較留得住"},{text:"偶爾加班，靠咖啡續命",delta:-1200,reaction:"咖啡很提神，紅包比較沒那麼提神"},{text:"我已經連續爆肝兩週了",delta:-3e3,reaction:"肝在加班，紅包在請假"}]}]}],w=[{min:14400,title:"今年淨賺",punch:"親戚問完八題，紅包還變厚了，這桌你可以坐主位"},{min:12e3,title:"小賺一筆",punch:"守住本金還多一點，過年可以多夾一塊滷肉"},{min:6e3,title:"今年小虧",punch:"紅包瘦了一圈，明年記得把答案練熟一點"},{min:0,title:"紅包見底",punch:"親戚關心完畢，紅包也關心完畢，明年再戰"}];function E(e){return w.find(a=>e>=a.min)??w[w.length-1]}function m(e){return`${e<0?"-":""}NT$${Math.abs(e).toLocaleString("en-US")}`}function H(){return A.flatMap((e,a)=>e.questions.map((o,i)=>({relative:e,relativeIndex:a,question:o,questionIndex:i})))}const C="hongbao-muted";let b=null,x=localStorage.getItem(C)==="1";function S(){if(!b){const e=window.AudioContext||window.webkitAudioContext;if(!e)return null;b=new e}return b.state==="suspended"&&b.resume().catch(()=>{}),b}function u({freq:e,duration:a,type:o="sine",gain:i=.08,slideTo:t,delay:s=0}){const r=S();if(!r||x)return;const d=r.currentTime+s,c=r.createOscillator(),l=r.createGain();c.type=o,c.frequency.setValueAtTime(e,d),t&&c.frequency.exponentialRampToValueAtTime(t,d+a),l.gain.setValueAtTime(1e-4,d),l.gain.exponentialRampToValueAtTime(i,d+.02),l.gain.exponentialRampToValueAtTime(1e-4,d+a),c.connect(l),l.connect(r.destination),c.start(d),c.stop(d+a+.02)}function P({duration:e=.18,gain:a=.05,delay:o=0}){const i=S();if(!i||x)return;const t=i.currentTime+o,s=i.createBuffer(1,Math.floor(i.sampleRate*e),i.sampleRate),r=s.getChannelData(0);for(let f=0;f<r.length;f+=1)r[f]=(Math.random()*2-1)*(1-f/r.length);const d=i.createBufferSource(),c=i.createBiquadFilter(),l=i.createGain();d.buffer=s,c.type="bandpass",c.frequency.value=1800,l.gain.setValueAtTime(a,t),l.gain.exponentialRampToValueAtTime(1e-4,t+e),d.connect(c),c.connect(l),l.connect(i.destination),d.start(t)}function T(){return x}function U(e){x=!!e,localStorage.setItem(C,x?"1":"0")}function k(){S()}function v(){u({freq:520,duration:.08,type:"triangle",gain:.04})}function M(){P({duration:.22,gain:.045}),u({freq:240,duration:.16,type:"triangle",gain:.03,slideTo:180})}function D(){u({freq:980,duration:.09,type:"square",gain:.035}),u({freq:1320,duration:.12,type:"square",gain:.03,delay:.07}),u({freq:1560,duration:.14,type:"triangle",gain:.025,delay:.14})}function F(){u({freq:740,duration:.1,type:"square",gain:.03,slideTo:420}),u({freq:520,duration:.12,type:"triangle",gain:.025,delay:.08,slideTo:280})}function N(){[392,370,349,330].forEach((a,o)=>{u({freq:a,duration:.28,type:"sawtooth",gain:.035,delay:o*.22,slideTo:a*.97})})}function j(){u({freq:523,duration:.12,type:"triangle",gain:.04}),u({freq:659,duration:.12,type:"triangle",gain:.04,delay:.1}),u({freq:784,duration:.2,type:"triangle",gain:.045,delay:.2})}function R(e){return`./avatars/${e}.png`}function I(e){return`
    <div class="avatar" data-avatar="${e.id}">
      <img
        class="avatar-photo"
        src="${R(e.id)}"
        alt="${e.name}"
        width="84"
        height="84"
      />
      <span class="avatar-label">${e.name}</span>
    </div>
  `}const p=H(),g=document.querySelector("#app"),n={screen:"start",amount:y,index:0,locked:!1,lastDelta:0,lastReaction:""};function O(){return T()?"音效關":"音效開"}function $(e){return`
    <div class="topbar">
      <div class="brand">紅包保衛戰</div>
      <button class="icon-btn" id="mute-btn" type="button" aria-label="切換音效">${O()}</button>
    </div>
    <div class="progress" aria-hidden="true"><span style="width:${e}%"></span></div>
  `}function L(){return`
    <div class="envelope-wrap">
      <div class="coin-layer" id="coin-layer"></div>
      <div class="delta-pop" id="delta-pop"></div>
      <div class="envelope" id="envelope">
        <div class="envelope-seal">福</div>
        <div class="amount" id="amount">${m(n.amount)}</div>
      </div>
    </div>
  `}function Q(){g.innerHTML=`
    <div class="phone screen-enter">
      ${$(0)}
      ${L()}
      <div class="stage">
        <div class="card hero">
          <div class="lanterns" aria-hidden="true">
            <div class="lantern"></div>
            <div class="lantern"></div>
            <div class="lantern"></div>
          </div>
          <h1>紅包保衛戰</h1>
          <div class="cast">
            ${A.map(e=>`
                  <figure>
                    <img src="${R(e.id)}" alt="${e.name}" width="56" height="56" />
                    <figcaption>${e.name}</figcaption>
                  </figure>
                `).join("")}
          </div>
          <p>過年回家，紅包先入袋<br>四位親戚即將登場<br>開局 ${m(y)}<br>純屬娛樂，不是理財建議</p>
        </div>
        <div class="stack">
          <button class="primary" id="start-btn" type="button">開始守紅包</button>
        </div>
      </div>
    </div>
  `,q(),document.querySelector("#start-btn").addEventListener("click",()=>{k(),v(),M(),n.screen="intro",n.index=0,n.amount=y,h()})}function _(){return p[n.index].relative}function G(){const e=_(),a=n.index/p.length*100;g.innerHTML=`
    <div class="phone screen-enter">
      ${$(a)}
      ${L()}
      <div class="stage">
        <div class="card">
          <div class="dialogue">
            ${I(e)}
            <div class="bubble">
              <span class="who">${e.name}，${e.tag}</span>
              <p>${e.intro}</p>
            </div>
          </div>
        </div>
        <div class="stack">
          <button class="primary" id="next-btn" type="button">聽她問</button>
        </div>
      </div>
    </div>
  `,q(),M(),document.querySelector("#next-btn").addEventListener("click",()=>{v(),n.screen="question",h()})}function K(){const e=p[n.index],{relative:a,question:o}=e,i=n.index/p.length*100,t=o.answers.map((s,r)=>`
        <button class="answer" type="button" data-answer="${r}">${s.text}</button>
      `).join("");g.innerHTML=`
    <div class="phone screen-enter">
      ${$(i)}
      ${L()}
      <div class="stage">
        <div class="card">
          <div class="dialogue">
            ${I(a)}
            <div class="bubble">
              <span class="who">${a.name}</span>
              <p>${o.prompt}</p>
            </div>
          </div>
          <div class="q-meta">第 ${n.index+1} / ${p.length} 題</div>
          <div class="answers">${t}</div>
          <div id="reaction-slot"></div>
        </div>
        <div class="stack">
          <button class="primary" id="continue-btn" type="button" hidden>繼續</button>
        </div>
      </div>
    </div>
  `,q(),g.querySelectorAll("[data-answer]").forEach(s=>{s.addEventListener("click",()=>W(Number(s.dataset.answer)))})}function W(e){if(n.locked)return;const o=p[n.index].question.answers[e];if(!o)return;n.locked=!0,k(),v();const i=n.amount,t=Math.max(0,i+o.delta),s=t-i;n.lastDelta=s,n.lastReaction=o.reaction,n.amount=t,g.querySelectorAll("[data-answer]").forEach(c=>{c.disabled=!0,Number(c.dataset.answer)===e&&c.classList.add("picked")}),Y(i,t,s);const r=document.querySelector("#reaction-slot");r.innerHTML=`<div class="reaction">${o.reaction}</div>`;const d=document.querySelector("#continue-btn");d.hidden=!1,d.addEventListener("click",X,{once:!0})}function X(){v(),n.locked=!1;const e=n.index+1;if(e>=p.length){n.screen="end",h();return}const a=p[n.index].relative.id,o=p[e].relative.id;n.index=e,n.screen=a===o?"question":"intro",h()}function Y(e,a,o){const i=document.querySelector("#envelope"),t=document.querySelector("#amount"),s=document.querySelector("#delta-pop");i.classList.remove("shake"),i.offsetWidth,i.classList.add("shake"),s.className=`delta-pop show ${o>=0?"plus":"minus"}`,s.textContent=`${o>=0?"+":""}${m(o)}`,z(o),o>0?D():o<0&&F(),o<=-3e3&&N();const r=performance.now(),d=650,c=l=>{const f=Math.min(1,(l-r)/d),B=1-(1-f)**3,V=Math.round(e+(a-e)*B);t.textContent=m(V),f<1&&requestAnimationFrame(c)};requestAnimationFrame(c)}function z(e){const a=document.querySelector("#coin-layer");if(!a)return;a.innerHTML="";const o=8;for(let i=0;i<o;i+=1){const t=document.createElement("span");t.className="coin";const s=50+(Math.random()*40-20),r=e>=0?90+Math.random()*20:40;t.style.left=`${s}%`,t.style.top=`${r}%`;const d=e>=0?`${Math.random()*20-10}px`:`${Math.random()*80-40}px`,c=e>=0?"-70px":"80px";t.style.setProperty("--dx",d),t.style.setProperty("--dy",c),t.style.animationDelay=`${i*.04}s`,a.appendChild(t)}}function J(){const e=E(n.amount);return`我玩了紅包保衛戰，最後紅包剩 ${m(n.amount)}，${e.title}，親戚八題問完，你的紅包守得住嗎`}function Z(){const e=E(n.amount);g.innerHTML=`
    <div class="phone screen-enter">
      ${$(100)}
      <div class="stage">
        <div class="card result-card" id="result-card">
          <p class="kicker">紅包保衛戰</p>
          <div class="envelope-wrap">
            <div class="envelope">
              <div class="envelope-seal">福</div>
              <div class="amount">${m(n.amount)}</div>
            </div>
          </div>
          <h2>${e.title}</h2>
          <p class="final-amount">${m(n.amount)}</p>
          <p class="punch">${e.punch}</p>
          <p class="start-note">開局 ${m(y)}，八題問完</p>
        </div>
        <div class="stack">
          <button class="share" id="share-btn" type="button">分享到 X</button>
          <button class="primary" id="replay-btn" type="button">再玩一次</button>
        </div>
      </div>
    </div>
  `,q(),n.amount>=y?j():n.amount<6e3&&N(),document.querySelector("#share-btn").addEventListener("click",()=>{v();const a=`https://x.com/intent/tweet?text=${encodeURIComponent(J())}`;window.open(a,"_blank","noopener,noreferrer")}),document.querySelector("#replay-btn").addEventListener("click",()=>{v(),M(),n.screen="start",n.amount=y,n.index=0,n.locked=!1,h()})}function q(){const e=document.querySelector("#mute-btn");e&&e.addEventListener("click",()=>{k(),U(!T()),e.textContent=O(),T()||v()})}function h(){n.screen==="start"?Q():n.screen==="intro"?G():n.screen==="question"?K():Z()}h();
