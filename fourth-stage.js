const journeys=[
 ['童年','rain','簷下的水道裡，紙船有時並排，有時互相追逐。我只顧著看它們能漂多遠。','接受愛','有人為我摺紙船，讓雨天也有笑聲。'],
 ['長大','hands','再想起那些漂亮的船，我也想起那雙結著厚繭的手。原來，母親當時還掛心著田裡的作物。','理解愛','我從遊戲的快樂中，讀懂母親帶著牽掛仍願意陪伴的心意。'],
 ['為人父母','golden','如今輪到我為子女想一想。我盼望自己也能像母親那樣，為孩子摺一艘經得起風雨的船。','傳承愛','我想把曾經得到的愛與教養，帶進下一代的生活。']
];
const twinBoats=[
 ['誰為誰摺船？','母親為童年的作者摺船','作者盼望為自己的子女摺船','收船的孩子長大了，也想成為摺船的人。'],
 ['船有什麼特色？','運用巧思，摺得比別人的還漂亮','未必漂亮，卻堅強、禁得住風雨','「未必」表示不一定。作者看重的是孩子面對挫折的力量。'],
 ['摺船的人有什麼心願？','讓孩子在雨天裡也有笑聲','讓子女在關愛與教養中學會迎接困難','一份關心落在眼前的快樂，一份關心伸向未來的成長。']
];
const sailQuiz=[
 ['一句話的轉折','如果要替故事換鏡頭，從簷下的遊戲轉向摺船的人，哪一句最適合當旁白？',['「或千里單騎，或比肩齊步」','「這些紙船都是有感情的」','「花色斑雜者」'],1,'「有感情」引人追問紙船承載了誰的心意，鏡頭便從紙船轉向母親。','找出一句能從外形與動作轉向情感的話。'],
 ['兩艘船的風雨','同學說：「作者一定發明了更防水的摺法。」讀到「只盼望」和「禁得住風雨」，你會怎麼回應？',['作者想讓孩子有勇氣面對挫折，這是他對教養的期許。','作者正在回憶自己已成功做出防水船。','作者認為母親當年只重外表，忽略了孩子的需要。'],0,'「只盼望」寫的是願望。「風雨」也讓人想到人生的困難，呼應父母對孩子成長的關懷。','想想「盼望」與「已經做到」有什麼不同。'],
 ['換我來摺船','弟弟參加朗讀比賽失利，說自己再也不敢上臺。哪一種陪伴最接近作者想傳下去的心意？',['替他決定以後都不參賽，免得再失望。','告訴他只有得獎才值得肯定。','先聽他說哪裡最難過，再問他願不願意一起練習最擔心的那一段。'],2,'先接住失落，再陪他找到能試的一小步。這樣既有當下的關懷，也給他面對下一次挑戰的力量。','哪個做法既理解當下的心情，又保留再次嘗試的機會？'],
 ['留下的是什麼？','班級要為兩艘紙船寫一張共同的展覽說明。哪一句最能說明親情如何延續？',['兩代人都把摺出最漂亮的紙船當成人生目標。','母親把關愛摺進童年的雨天，作者也盼以同樣的心情陪子女走過風雨。','只要學會相同的摺法，便能讓孩子一生順利。'],1,'母親與作者心中都有孩子。船的樣子可以不同，願意理解、陪伴和扶持孩子的心意，讓親情延續下去。','找出能同時照顧兩代人的願望，又不把愛限於摺船技術的說明。']
];
let fourthPart=0,fourthAt=0,fourthNote='',fourthPick=-1;
function initFourth(){
 if(!state.fourth)state.fourth={steps:[0,0,0],part:0};
}
function fourthOpen(part){
 fourthPart=part;fourthAt=Math.min(state.fourth.steps[part], [2,2,3][part]);
 fourthPick=-1;fourthNote='';state.fourth.part=part;
}
function fourthStage(){
 const n=fourthAt,p=fourthPart,s=state.fourth.steps,done=n<s[p],ready=s.join('')==='334';
 const labels=['歲月裡的紙船','兩代人的船','把愛傳下去'];
 const j=journeys[n],b=twinBoats[n],q=sailQuiz[n];
 const photo=(src,alt)=>'<img src="./assets/'+src+'.png" alt="'+alt+'">';
 const options=(list,right)=>'<div class="memory-options">'+list.map((t,i)=>'<button data-four-answer="'+i+'" '+(done?'disabled':'')+' class="'+(done&&right===i?'correct':'')+'"><b>'+'ABC'[i]+'</b><span>'+t+'</span></button>').join('')+'</div>';
 let art='',task='',why='';
 if(p===0){
 art=photo(j[1],['雨中玩船的孩子','摺紙船的雙手','金色河面上的紙船'][n])+'<div><span class="eyebrow">時光獨白 ／ 教學改寫</span><h2>'+j[0]+'</h2><p>'+j[2]+'</p></div>';
 task='<h2>這時的「我」，和愛有什麼關係？</h2>'+options([1,2,0].map(i=>journeys[i][3]),[2,0,1][n]);
 why=j[3]+'<div class="four-track">'+journeys.map((x,i)=>'<span>'+x[0]+'<br><b>'+(s[0]>i?x[3]:'待發現')+'</b></span>').join('')+'</div>';
 }else if(p===1){
 art='<div class="four-pair">'+photo('hands','母親摺船')+photo('golden','作者期盼的船，繪本意象')+'</div><div><span class="eyebrow">第四、五段 ／ 課文短摘</span><h2>母親的船</h2><p>「讓孩子在雨天裡也有笑聲」</p><h2>作者期盼的船</h2><p>「未必漂亮但卻堅強的、禁得住風雨的船」</p></div>';
 task='<h2>'+b[0]+'</h2><p>選一張文字卡，放到對應的船上。另一張會自動歸位。</p>';
 const order=n===1?[1,2]:[2,1];
 task+='<div class="memory-options">'+order.map(i=>'<button data-four-card="'+i+'" aria-pressed="'+(fourthPick===i)+'" '+(done?'disabled':'')+' class="'+(fourthPick===i?'selected':'')+'">'+b[i]+'</button>').join('')+'</div><div class="four-docks">'+[1,2].map(i=>'<button data-four-dock="'+i+'" '+(done?'disabled':'')+'><strong>'+['','母親的船','作者期盼的船'][i]+'</strong><br>'+(done?b[i]:'放入文字卡')+'</button>').join('')+'</div>';
 why=b[3];
 }else{
 art=photo(n===0?'hands':'golden','紙船承載兩代人的心願')+'<div><span class="eyebrow">閱讀挑戰 ／ '+(n===2?'生活情境':'文本推論')+'</span><h2>'+q[0]+'</h2><p>從「有人為我摺船」到「我也想為人摺船」，哪一份心意跟著紙船走到了下一代？</p></div>';
 task='<h3>'+q[1]+'</h3>'+options(q[2],q[3]);why=q[4];
 }
 const next=n+1<[3,3,4][p]?'下一題':labels[p+1];
 return '<section class="stage-heading"><div><p class="eyebrow">第五幕 ／ 記憶之河</p><h1>循愛而航</h1><p class="sub">那年，母親把船放進我的手裡。多年以後，我想把它交給誰？</p></div><span class="tag">時間推移・對照閱讀・親情傳承</span></section>'+
 '<nav class="first-nav third-nav" aria-label="第五站任務">'+labels.map((t,i)=>'<button data-four-part="'+i+'" class="'+(i===p?'active':'')+'">'+t+'　'+s[i]+'/'+[3,3,4][i]+'</button>').join('')+'</nav>'+
 '<section class="stage-grid third-grid"><div class="third-picture">'+art+'</div><section class="task-panel"><span class="task-label">'+labels[p]+'　'+(n+1)+' / '+[3,3,4][p]+'</span>'+task+
 '<div role="status">'+(done?'<div class="third-insight">'+why+'</div>':fourthNote?'<p class="memory-passage">'+fourthNote+'</p>':'')+'</div><div class="quiz-navigation"><button id="four-prev" '+(!n?'disabled':'')+'>上一題</button>'+(done&&next?'<button class="primary" id="four-next">'+next+'</button>':'')+'</div></section></section>'+
 (ready?'<section class="four-end"><h2>從接過紙船，到為人摺船</h2><p>童年，我接受愛。長大，我理解愛。為人父母，我也想把愛傳下去。</p><p>母親讓我在雨中有笑聲，我盼孩子在風雨裡有力量。兩艘船，載著同一份親情。</p><button class="primary" id="four-finish">收下時光之鏡，前往尾聲</button></section>':'<p>完成三段時光、三組紙船比較與四題挑戰，即可收下時光之鏡。</p>')+'<div class="footer-task"><button data-go="0">回到記憶之河</button></div>';
}
function fourthBind(){
 const p=fourthPart,n=fourthAt,s=state.fourth.steps;
 function move(part,index){fourthOpen(part);if(index!==undefined)fourthAt=index;render();$('.third-nav').scrollIntoView({block:'start'})}
 function answer(ok,hint){
 if(n!==s[p])return;
 if(ok){s[p]++;fourthNote='';fourthPick=-1}else fourthNote=hint;
 render();
 }
 document.querySelectorAll('[data-four-part]').forEach(b=>b.onclick=()=>move(+b.dataset.fourPart));
 document.querySelectorAll('[data-four-answer]').forEach(b=>b.onclick=()=>answer(+b.dataset.fourAnswer===(p===0?[2,0,1][n]:sailQuiz[n][3]),p===0?['想想童年的我，是誰把船交到我手中？','現在的我看懂了母親當年的什麼心情？','「盼望」把關懷帶向了哪一代？'][n]:sailQuiz[n][5]));
 document.querySelectorAll('[data-four-card]').forEach(b=>b.onclick=()=>{fourthPick=+b.dataset.fourCard;fourthNote='請選擇這張卡屬於哪一艘船。';render()});
 document.querySelectorAll('[data-four-dock]').forEach(b=>b.onclick=()=>answer(fourthPick===+b.dataset.fourDock,fourthPick<0?'先點選一張文字卡。':'再辨認這是母親當年做的事，還是作者對未來的期許。'));
 $('#four-prev').onclick=()=>move(p,n-1);
 if($('#four-next'))$('#four-next').onclick=()=>n+1<[3,3,4][p]?move(p,n+1):move(p+1);
 if($('#four-finish'))$('#four-finish').onclick=()=>{if(s.join('')==='334'){finish(4);go(5)}};
}
