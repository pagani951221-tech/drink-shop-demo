// 照片版的飲料。換場：粗吸管插進杯子，飲料先被吸上來，整個畫面跟著往吸管收，左右兩邊露出下一款。
// 只用位移和縮放：兩片圓邊的板子從左右推進來，裡面的照片往反方向退同樣的距離，看起來就停在原地
function SWAP({box,a,b,W,H,copy,mv,el}){
  const c=getComputedStyle(a),X=W*c.getPropertyValue('--x'),Y=H*c.getPropertyValue('--y'),w=Math.max(46,W*.044),T1=.2,T2=.84;
  const ry=Math.max(Y,H-Y)*1.16,G=1.46,q=t=>{t=Math.max(0,Math.min(1,(t-T1)/(T2-T1)));return t*t*(3-2*t)},K=f=>Array.from({length:25},(_,i)=>({transform:f(q(i/24)),offset:i/24}));
  // 照片往吸管壓扁的速度，剛好跟著板子最上面和最下面的邊，所以不會露出縫
  const z=copy(a,box);z.style.transformOrigin=`${X}px 50%`;mv(z,K(v=>`scaleX(${Math.min(1,G*(1-v)+.012).toFixed(4)})`));
  for(const L of[1,0]){const d=(L?X:W-X)*G+2,r=(L?X:W-X)*.92,x=L?0:W-d,m=L?-1:1;
    const f=el('leaf',box,`left:${x}px;top:${Y-ry}px;width:${d}px;height:${ry*2}px;border-radius:${L?`0 ${r}px ${r}px 0/0 ${ry}px ${ry}px 0`:`${r}px 0 0 ${r}px/${ry}px 0 0 ${ry}px`}`);
    mv(f,K(v=>`translateX(${(m*(1-v)*d).toFixed(2)}px)`));mv(copy(b,f,-x,ry-Y),K(v=>`translateX(${(-m*(1-v)*d).toFixed(2)}px)`))}
  const k=Y+46,out={transform:`translateY(${-k-10}px)`},on={transform:'none'},tube=el('tube',box,`left:${X-w/2}px;top:0;width:${w}px;height:${k}px`),up=[{transform:`translateY(${k}px)`},{transform:`translateY(${-3*k}px)`}];
  mv(el('sip',tube,`height:${3*k}px;background-color:var(--d${a.className.match(/s(\d)/)[1]})`),[{...up[0],offset:0},{...up[0],offset:.13,easing:'cubic-bezier(.35,.2,.7,.85)'},{...up[1],offset:.92},{...up[1],offset:1}]);
  mv(el('straw',box,`left:${X-w/2}px;top:0;width:${w}px;height:${k}px`),[{...out,offset:0,easing:'cubic-bezier(.2,.8,.3,1)'},{...on,offset:.15},{...on,offset:.88,easing:'cubic-bezier(.6,0,.8,.4)'},{...out,offset:1}]);
  return b}
SWAP.d=1600;

const M=[['mango','芒果百香','愛文芒果打成果泥，加一匙百香果，喝得到籽。',75,'1623065422902-30a2d299bbe4','fp-x=.5&fp-y=.58&fp-z=1.5'],['matcha','抹茶拿鐵','宇治抹茶現刷，倒進冰鮮奶，微苦。',70,'1582785513054-8d1bf9d69c1a','fp-x=.45&fp-y=.64&fp-z=1.1'],['caramel','焦糖咖啡','中焙咖啡加焦糖醬，上面一層奶泡。',80,'1517701550927-30cf4ba1dba5','fp-x=.49&fp-y=.42&fp-z=1'],['berry','莓果優格','草莓、藍莓和希臘優格一起打，酸酸的。',85,'1494315153767-9c231f2dfe79','fp-x=.49&fp-y=.53&fp-z=1.6']],Q=[0,0,0,0];
// 四種杯子：杯身、飲料（由下往上疊）、杯子外面的東西。照照片裡的杯子畫
const CUPS=[['M14 20H50L46 81H18Z','<path fill="#F4B22E" d="M0 29H64V84H0Z"/>','<path d="M34 62L41 8L56 3"/>'],
  ['M9 34H55L51 81H13Z','<path fill="#EDF1DC" d="M0 38H64V84H0Z"/><path fill="#7F9E3E" d="M0 38H64V62Q46 70 32 62T0 64Z"/>','<path class="in" d="M20 54V74M32 54V74M44 54V74" stroke-width="2" stroke-opacity=".45"/>'],
  ['M20 14H44L51 24V73Q51 81 43 81H21Q13 81 13 73V24Z','<path fill="#F6E7D4" d="M0 28H64V84H0Z"/><path fill="#8A4B1F" d="M0 28H64V52Q50 66 38 54T14 62L0 54Z"/>','<path class="in" d="M22 27L33 23L37 34L26 38ZM38 36L47 33L50 42L41 45Z" stroke-width="2.4" fill="#ffffff66"/>'],
  ['M12 28H52L49 71Q48 81 38 81H26Q16 81 15 71Z','<path fill="#D2608F" d="M0 35H64V84H0Z"/>','<g fill="#3A2342" stroke-width="2"><circle cx="22" cy="23" r="6"/><circle cx="43" cy="23" r="6"/></g><circle cx="33" cy="19" r="7" fill="#C22B3C" stroke-width="2"/>']];
const cup=i=>`<svg class="cup" viewBox="0 0 64 84" aria-hidden="true"><clipPath id="cup${i}"><path d="${CUPS[i][0]}"/></clipPath>${i==0?CUPS[0][2]:''}<path class="gs" d="${CUPS[i][0]}"/><g clip-path="url(#cup${i})"><g class="lq">${CUPS[i][1]}</g></g><path d="${CUPS[i][0]}"/>${i?CUPS[i][2]:''}</svg>`;
$$('.cups button').forEach((b,i)=>b.insertAdjacentHTML('afterbegin',cup(i)));
$('#mu').innerHTML=M.map(([f,n,d,p,id,at])=>`<li data-f="${f}"><img src="https://images.unsplash.com/photo-${id}?auto=format&q=72&w=560&h=640&fit=crop&crop=focalpoint&${at}" alt="" loading="lazy"><div><h3>${n}</h3><p>${d}</p></div><div class="buy"><b>${p} 元</b><div class="stp" role="group" aria-label="${n}要幾杯"><button type="button" class="no" aria-label="少一杯">−</button><output>0</output><button type="button" class="yes" aria-label="多一杯">＋</button></div></div></li>`).join('');
$('#c1').innerHTML=chips('sw',['正常糖','半糖','微糖','無糖'],'radio',1);$('#c2').innerHTML=chips('ice',['正常冰','少冰','去冰'],'radio',1);$('#c3').innerHTML=chips('tm',['15 分鐘','30 分鐘','1 小時']);

const write=slip(()=>{const k=Q.reduce((s,q)=>s+q,0),sum=Q.reduce((s,q,i)=>s+q*M[i][3],0);return`您好，我要外帶：\n${k?Q.map((q,i)=>q?`${M[i][1]} ×${q}，${q*M[i][3]} 元\n`:'').join(''):'（還沒選飲料）\n'}${picked('sw')[0]}、${picked('ice')[0]}\n${k?`共 ${k} 杯，${sum} 元\n`:''}大約 ${picked('tm')[0]}後來拿。`});
// 清單一改，紙就從機器再吐出來一點
const put=()=>{write();const k=Q.reduce((s,q)=>s+q,0);$$('#mu li').forEach((e,i)=>{$('output',e).textContent=Q[i];$('.no',e).disabled=!Q[i]});
  TB.forEach((b,i)=>Q[i]?b.dataset.n=Q[i]:b.removeAttribute('data-n'));$('#add span').textContent=Q[want]?`已放 ${Q[want]} 杯，再加一杯`:'放進外帶清單';const g=$('.go');g.textContent=k?`外帶清單 ${k} 杯`:'菜單';g.hash=k?'list':'menu';
  if(!RM)$('#slip').animate([{transform:'translateY(-30px)'},{transform:'none'}],{duration:450,easing:'cubic-bezier(.16,1,.3,1)'})};
$('#add').addEventListener('click',()=>{Q[want]++;put()});
$('#mu').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const i=$$('#mu li').indexOf(b.closest('li'));Q[i]=Math.max(0,Q[i]+(b.className=='yes'?1:-1));put()});
$('#clr').addEventListener('click',()=>{Q.fill(0);$('#ok').textContent='';put()});$('#list').addEventListener('input',put);
new MutationObserver(put).observe(show,{attributeFilter:['data-i']});put();
