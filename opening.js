let filmScope
function closeFilm(){
 filmScope?.abort()
 $('#film video')?.pause()
 $('#film')?.remove()
 document.body.classList.remove('screening')
}
function openFilm(){
 filmScope=new AbortController()
 const signal=filmScope.signal
 page=-1
 document.body.dataset.page=-1
 document.body.classList.add('screening')
 $('#main').replaceChildren()
 const hero=document.createElement('section')
 hero.id='film'
 hero.innerHTML=`<div class="film-layer"><video playsinline disablepictureinpicture preload="auto" aria-label="歲月行舟，洪醒夫〈紙船印象〉開場影片" src="./voyage.mp4"></video></div>
 <div class="film-top"><button id="film-home">回到記憶之河</button><span>01　歲月行舟</span><button id="teach-skip">教師略過</button></div>
 <dialog id="teach-check" aria-labelledby="skip-title"><h2 id="skip-title">進入教師預覽？</h2><p>略過影片，直接進入「印象迷霧」。這次略過不會將影片記為已看完。</p><button id="teach-back">取消</button> <button id="teach-go">確認略過</button></dialog>
 <div class="film-lead"><p>洪醒夫　／　紙船印象</p><h1>歲月行舟</h1><button id="film-start">▶　播放影片</button></div>
 <div class="film-foot"><div class="film-controls"><button id="film-play">播放</button><progress max="60" value="0" aria-label="影片進度"></progress><span id="clock">0:00 / 1:00</span><button id="sound">靜音</button></div>
 <p role="status" id="film-note">請先靜心觀賞影片，開啟紙船航程</p>
 <button id="sail" disabled><svg viewBox="0 0 64 40" aria-hidden="true"><path fill="#fff4d5" d="M1 15 23 17 33 1 45 17 63 15 50 35H14Z"/><path fill="#c59147" d="m33 1 12 16-12 4zm-32 14 32 6-19 14z"/><path fill="#e2b670" d="m33 21 30-6-13 20z"/></svg>開始航行</button></div>`
 document.body.prepend(hero)
 window.scrollTo(0,0)
 const v=$('#film video'),sail=$('#sail'),note=$('#film-note'),play=$('#film-play')
 const motion=matchMedia('(prefers-reduced-motion: reduce)')
 const clock=t=>Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0')
 function reveal(){
   state.watched=true
   firstView='intro';firstFeedback='';firstSelected=-1
   page=1;render()
   document.body.classList.remove('screening')
   sail.disabled=false
   hero.classList.add('unlocked')
   note.textContent='往下滑，跟著洪醒夫，一起展開童年記憶之旅。'
   sail.onclick=()=>document.querySelector('header').scrollIntoView({behavior:motion.matches?'instant':'smooth'})
   window.addEventListener('scroll',()=>{
     if(!motion.matches)hero.style.setProperty('--drift',Math.min(scrollY,innerHeight)*.36+'px')
     if(scrollY>=hero.offsetHeight-2){
       const y=scrollY-hero.offsetHeight
       closeFilm();window.scrollTo(0,Math.max(0,y))
     }
   },{signal,passive:true})
 }
 $('#film-home').onclick=()=>go(0)
 $('#sound').onclick=e=>{v.muted=!v.muted;e.currentTarget.textContent=v.muted?'開啟聲音':'靜音'}
 const check=$('#teach-check'),start=$('#film-start')
 let resume=false,timeout,failed=false,attempt=0
 $('#teach-skip').onclick=()=>{
   resume=!v.paused&&!failed
   v.pause()
   check.showModal()
 }
 $('#teach-back').onclick=()=>check.close()
 check.onclose=()=>{if(resume&&!signal.aborted&&!failed)toggle()}
 $('#teach-go').onclick=()=>{
   resume=false
   check.close()
   preview=true
   $('#mode').textContent='切換學生航行'
   firstView='intro'
   go(1)
 }
 function fail(){
   if(signal.aborted)return
   clearTimeout(timeout)
   failed=true
   v.pause()
   hero.classList.remove('playing')
   note.textContent='影片載入異常。請檢查網路後重試，或由教師略過。'
   start.textContent='重新載入影片'
   play.textContent='重試'
 }
 function monitor(){
   clearTimeout(timeout)
   if(!failed&&!v.paused)timeout=setTimeout(()=>{if(!v.paused&&v.readyState<3)fail()},12000)
 }
 signal.addEventListener('abort',()=>clearTimeout(timeout))
 v.onwaiting=v.onplay=monitor
 function toggle(){
   if(!v.paused&&!failed&&!v.error){v.pause();return}
   const current=++attempt
   if(failed||v.error){
     failed=false
     furthest=0
     start.textContent='載入中…'
     note.textContent='正在重新載入影片…'
     v.src='./voyage.mp4?retry='+Date.now()
     v.load()
   }
   v.play().catch(err=>{
     if(signal.aborted||current!==attempt||err.name==='AbortError')return
     if(err.name==='NotAllowedError'){start.textContent='▶　點選播放';return}
     fail()
   })
 }
 $('#film-start').onclick=play.onclick=v.onclick=toggle
 v.onplaying=()=>{if(signal.aborted)return;clearTimeout(timeout);failed=false;hero.classList.add('playing');play.textContent='暫停';if(sail.disabled)note.textContent='請先靜心觀賞影片，開啟紙船航程'}
 v.onpause=()=>{clearTimeout(timeout);if(signal.aborted||failed)return;hero.classList.remove('playing');play.textContent='繼續播放';$('#film-start').textContent='▶　繼續播放'}
 v.ontimeupdate=()=>{
   if(signal.aborted)return
   const d=v.duration||60
   $('#film progress').max=d;$('#film progress').value=v.currentTime
   $('#clock').textContent=clock(v.currentTime)+' / '+clock(d)
 }
 let furthest=0
 v.addEventListener('timeupdate',()=>{if(!v.seeking&&v.currentTime<furthest+1.5)furthest=Math.max(furthest,v.currentTime)})
 v.onseeking=()=>{if(!state.watched&&v.currentTime>furthest+.3)v.currentTime=furthest}
 v.onended=()=>{
   if(signal.aborted)return
   if(sail.disabled&&(!v.played.length||v.played.start(0)>.3||v.played.end(0)<v.duration-.4)){v.currentTime=v.played.length?v.played.end(0):0;return}
   play.textContent='重播';$('#film-start').textContent='▶　再看一次'
   if(sail.disabled)reveal()
 }
 v.onerror=fail
 if(state.watched)reveal()
 else toggle()
}

