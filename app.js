const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const friends=[{n:'Best Friend ❤️',e:'💖',m:'Love you',t:'now',u:2},{n:'Janet',e:'🌸',m:'Thank u',t:'12m',u:1},{n:'Happiness',e:'😊',m:'Wabi',t:'1h',u:0},{n:'Ashley',e:'🎁',m:'sent a snap',t:'2h',u:1},{n:'Ladii',e:'✨',m:'Ona ajj tu',t:'3h',u:0},{n:'Elvish',e:'🔥',m:'leak freestyle',t:'yesterday',u:0}];
const stories=[['My Story','👤','linear-gradient(45deg,#fffc00,#ff8a00)'],['Best Friend','💖','linear-gradient(45deg,#ff5a8a,#7c4dff)'],['Janet','🌸','linear-gradient(45deg,#00c853,#00b0ff)'],['Ashley','🎁','linear-gradient(45deg,#ff8a00,#ff1744)'],['Happiness','😊','linear-gradient(45deg,#00bfa5,#64dd17)']];
const filters=['Original','Warm ☀️','Cool ❄️','Vivid 🌈','Mono 🖤','Golden ✨'];
let sent=0,stream=null,facing='user',timer=null,currentFilter='Original';
function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('show');setTimeout(()=>t.classList.remove('show'),2200)}
$('#stories').innerHTML=stories.map(s=>`<div class="story" data-story="${s[0]}"><div class="ring" style="background:${s[2]}">${s[1]}</div>${s[0]}</div>`).join('');
$('#filters').innerHTML=filters.map((f,i)=>`<button class="${i?'':'sel'}" data-f="${f}">${f}</button>`).join('');
function renderChats(q=''){ $('#chatList').innerHTML=friends.filter(f=>f.n.toLowerCase().includes(q.toLowerCase())).map(f=>`<li class="chat" data-name="${f.n}"><div class="avatar">${f.e}</div><div><b>${f.n}</b><span>${f.m} • ${f.t}</span></div>${f.u?`<span class="unread">${f.u} new</span>`:''}</li>`).join('')||'<p>No friends found.</p>'}
renderChats();
$('#storyGrid').innerHTML=stories.map(s=>`<div class="story-card" data-story="${s[0]}" style="background:${s[2]}">${s[1]}<span style="font-size:14px">${s[0]}</span></div>`).join('');
$$('.bottom button').forEach(b=>b.onclick=()=>{$$('.bottom button').forEach(x=>x.classList.remove('active'));b.classList.add('active');$$('.screen').forEach(s=>s.classList.remove('active'));$('#screen-'+b.dataset.screen).classList.add('active')});
async function startCam(){try{stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:facing},audio:false});const v=$('#cam');v.srcObject=stream;$('#camFallback').style.display='none'}catch(e){$('#camFallback').style.display='grid'}}
startCam();
$('#flipBtn').onclick=async()=>{facing=facing==='user'?'environment':'user';stream?.getTracks().forEach(t=>t.stop());startCam();toast('Camera flipped')};
$('#flashBtn').onclick=e=>{toast('Flash on ⚡');e.target.textContent='⚡ On'};
$('#filters').onclick=e=>{if(e.target.dataset.f){currentFilter=e.target.dataset.f;$$('#filters button').forEach(b=>b.classList.toggle('sel',b===e.target));const v=$('#cam');v.style.filter=currentFilter.includes('Mono')?'grayscale(1)':currentFilter.includes('Warm')?'sepia(.5) saturate(1.4)':currentFilter.includes('Cool')?'hue-rotate(180deg) saturate(1.2)':currentFilter.includes('Vivid')?'saturate(2)':'';toast(currentFilter)}};
function showOverlay(txt){document.querySelector('.overlay-text')?.remove();if(!txt)return;const d=document.createElement('div');d.className='overlay-text';d.textContent=txt;$('.camera-wrap').appendChild(d)}
$('#caption').oninput=e=>showOverlay(e.target.value);
$$('.draw-tools button').forEach(b=>b.onclick=()=>{if(b.dataset.tool==='text'){$('#caption').focus()}else if(b.dataset.tool==='sticker'){showOverlay('⭐✨')}else toast('Drawing: tap Capture to send ✏️')});
$('#captureBtn').onclick=()=>{sent++;$('#sentCount').textContent=sent;$('#snapScore').textContent=Number($('#snapScore').textContent)+1;toast(`Snap sent! 👻 ${currentFilter}`);showOverlay($('#caption').value||'👻');setTimeout(()=>showOverlay(''),2500)};
$('#galleryBtn').onclick=()=>toast('Gallery: no photo selected');
$('#switchMode').onclick=()=>document.querySelector('[data-screen="chat"]').click();
$('#friendSearch').oninput=e=>renderChats(e.target.value);
$('#chatList').onclick=e=>{const li=e.target.closest('.chat');if(li)openViewer(li.dataset.name,'💬')};
document.body.addEventListener('click',e=>{const s=e.target.closest('[data-story]');if(s)openViewer(s.dataset.story,'👻')});
function openViewer(name,emoji){$('#viewerName').textContent=name;$('#viewerBody').textContent=emoji;$('#viewer').hidden=false;let t=10;$('#viewerTimer').textContent=t+'s';clearInterval(timer);timer=setInterval(()=>{t--;$('#viewerTimer').textContent=t+'s';if(t<=0)closeViewer()},1000)}
function closeViewer(){$('#viewer').hidden=true;clearInterval(timer)}
$('#closeViewer').onclick=closeViewer;
$('#sendReply').onclick=()=>{if($('#replyInput').value){toast('Reply sent ➤');$('#replyInput').value=''}};
$('#replyInput').addEventListener('keydown',e=>{if(e.key==='Enter')$('#sendReply').click()});
$('#profileBtn').onclick=()=>document.querySelector('[data-screen="profile"]').click();
$('#searchBtn').onclick=()=>document.querySelector('[data-screen="chat"]').click();
$('#addStoryBtn').onclick=()=>{toast('Added to My Story 👻');$('#screen-camera')&&document.querySelector('[data-screen="camera"]').click()};
if('serviceWorker' in navigator){navigator.serviceWorker.register('sw.js').catch(()=>{})}
