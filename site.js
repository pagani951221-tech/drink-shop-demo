// 四款飲料的影片疊在一起：選哪一款，就從上面倒下來蓋過前一款，同時從頭開始做
const M=[["mango", "芒果百香", "愛文芒果打成果泥，加一匙百香果，喝得到籽。", 75], ["matcha", "抹茶拿鐵", "宇治抹茶現刷，倒進冰鮮奶，微苦。", 70], ["caramel", "焦糖咖啡", "中焙咖啡加焦糖醬，上面一層奶泡。", 80], ["berry", "莓果優格", "草莓、藍莓和希臘優格一起打，酸酸的。", 85]],box=$('.films'),V=M.map(m=>{const v=clip('m/'+m[0]);box.append(v);return v}),h=$('#name');let cur=-1,tm=0;
const end=v=>{const f=()=>v.currentTime=1e3;v.readyState?f():v.addEventListener('loadedmetadata',f,{once:true})};
// 大字：兩個字一行，一個字一個字升上來
const word=n=>{h.classList.remove('sw');h.innerHTML=[n.slice(0,2),n.slice(2)].map((a,j)=>`<span class="w">${[...a].map((c,k)=>`<i style="--k:${j*2+k}">${c}</i>`).join('')}</span>`).join('');h.offsetWidth;h.classList.add('sw')};
function go(i){i=(i+4)%4;const v=V[i],m=M[i];if(i!=cur){const o=V[cur];clearTimeout(tm);V.forEach(e=>e.classList.remove('on','was','in'));o?.classList.add('was');v.classList.add('on');if(o&&!RM)v.classList.add('in');tm=setTimeout(()=>{o?.classList.remove('was');o?.pause()},1000);const first=cur<0;cur=i;
    document.body.dataset.f=m[0];if(!first){word(m[1]);$('#desc').innerHTML=m[2].replace(/[^，。]+[，。]/g,'<span class="c">$&</span>');$('#price').textContent=m[3]+' 元'}$$('.pick button').forEach((b,k)=>b.setAttribute('aria-pressed',k==i))}
  load(v);if(RM)return end(v);v.currentTime=0;play(v)}
$('.pick').addEventListener('click',e=>{const b=e.target.closest('button');if(b)go($$('.pick button').indexOf(b))});box.addEventListener('click',()=>go(cur));
addEventListener('keydown',e=>{if(scrollY<innerHeight*.6&&(e.key=='ArrowRight'||e.key=='ArrowLeft'))go(cur+(e.key=='ArrowRight'?1:-1))});
let sx=null;$('.hero').addEventListener('touchstart',e=>sx=e.touches[0].clientX,{passive:true});$('.hero').addEventListener('touchend',e=>{const d=e.changedTouches[0].clientX-sx;if(Math.abs(d)>60)go(cur+(d<0?1:-1))});
go(0);addEventListener('load',()=>setTimeout(()=>V.forEach(load),600)); // 其他三款先載好，切換才不會等
// 菜單：滑過去就在格子裡做一次；點一下回到最上面看
$$('.menu li button').forEach((b,i)=>{let v;const pic=$('.pic',b);b.addEventListener('pointerenter',e=>{if(e.pointerType!='mouse'||RM)return;if(!v){v=Object.assign(document.createElement('video'),{muted:true,playsInline:true,src:`m/${M[i][0]}-s.mp4`});pic.append(v);v.addEventListener('playing',()=>v.classList.add('on'))}v.currentTime=0;play(v)});
  b.addEventListener('click',()=>{window.lenis?lenis.scrollTo(0):scrollTo({top:0,behavior:RM?'auto':'smooth'});setTimeout(()=>go(i),RM?0:350)})});
// 外帶清單
const n=[0,0,0,0],bag=$('#bag'),show=()=>{const s=n.reduce((a,c,i)=>a+c*M[i][3],0);bag.hidden=!s;$('span',bag).innerHTML=n.map((c,i)=>c?`<span class="c">${M[i][1]} ×${c}`:'').filter(Boolean).join('、</span>')+`</span>　<span class="c">共 ${s} 元</span>`;document.body.style.setProperty('--b',s?bag.offsetHeight+16+'px':'0px')};
$('#add').addEventListener('click',()=>{n[cur]++;show()});$('button',bag).addEventListener('click',()=>{n.fill(0);show()});
