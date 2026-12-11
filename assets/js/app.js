(function(){var t0=Date.now(),hid=false;function h(){if(hid)return;hid=true;setTimeout(function(){document.body.classList.add("ready");var sp=document.getElementById("splash");if(sp){sp.classList.add("out");setTimeout(function(){sp.remove()},700)}},Math.max(0,(document.documentElement.classList.contains("lite")?900:2600)-(Date.now()-t0)))}addEventListener("load",h);setTimeout(h,5000)})();

const $=id=>document.getElementById(id);
const LITE=document.documentElement.classList.contains("lite"),NOVID=document.documentElement.classList.contains("novid"),RB=LITE?.1:.75,RS=LITE?.06:.13;
let hvo=null,lsig="";
const P=(d)=>`<svg class="i" viewBox="0 0 24 24">${d}</svg>`;
const I={eye:P('<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>'),dl:P('<path d="M12 4v11m-5-4 5 5 5-5M5 20h14"/>'),star:P('<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>'),back:P('<path d="M19 12H5m6-6-6 6 6 6"/>'),arr:P('<path d="M5 12h14m-6-6 6 6-6 6"/>'),ext:P('<path d="M14 4h6v6m0-6-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>'),code:P('<path d="m8 8-4 4 4 4m8-8 4 4-4 4m-3-10-2 12"/>'),user:P('<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>'),ok:P('<path d="M12 3 4 6v6c0 4.5 3.4 8 8 9 4.6-1 8-4.5 8-9V6z"/><path d="m9 12 2 2 4-4"/>')};
const MF='<svg class="mf" viewBox="0 0 24 24"><rect width="24" height="24" rx="6" fill="#1299f3"/><g fill="#fff"><rect x="4.6" y="9" width="3.8" height="9" rx="1.9"/><rect x="10.1" y="5" width="3.8" height="13" rx="1.9"/><rect x="15.6" y="9" width="3.8" height="9" rx="1.9"/></g></svg>';
const seed=[
{id:1,t:"SC Bot Cpanel x Camprem",d:"Script bot Telegram untuk urus panel dan server, dengan desain dan fitur unik lainnya (contoh).",ao:"Kyno",up:"King Yoga",lang:"JavaScript",plat:"Telegram Bot",ty:"Full Plugins",k:"link",u:"https://www.mediafire.com/file/contoh/bot-cpanel.zip/file",v:22,n:16,rs:5,rc:1},
{id:2,t:"Auto Reply WhatsApp Bot",d:"Bot WhatsApp ringkas dengan balasan otomatis berdasarkan kata kunci (contoh).",ao:"Xireku",up:"Nara",lang:"JavaScript",plat:"WhatsApp Bot",ty:"Base Script",k:"link",u:"https://github.com/",v:41,n:28,rs:9,rc:2},
{id:3,t:"Downloader Rapi",d:"Muat turun banyak fail dari senarai URL dengan progres ringkas (contoh).",ao:"Dimas",up:"Rin",lang:"Python",plat:"CLI",ty:"Tool",k:"link",u:"https://www.mediafire.com/file/contoh/dl.zip/file",v:15,n:9,rs:0,rc:0}];
let data=[],q="",first=true,um="link",sel=0;
const FB={apiKey:"AIzaSyAVm02xTwM8R5QfjZWjpUcvwuJjAD6WVEc",authDomain:"xirekusource.firebaseapp.com",projectId:"xirekusource",storageBucket:"xirekusource.firebasestorage.app",messagingSenderId:"780120762173",appId:"1:780120762173:web:b0fc6a84344fc6cad24754"};
let db=null,col=null,loaded=false;const MAXF=700000,inc=n=>firebase.firestore.FieldValue.increment(n);
try{firebase.initializeApp(FB);db=firebase.firestore();col=db.collection("scripts")}catch(e){loaded=true;console.error(e);setTimeout(()=>toast("Firebase gagal dimuatkan — semak sambungan / config"),2800)}
if(col)col.onSnapshot(s=>{data=s.docs.map(d=>({...d.data(),id:d.id}));const fst=!loaded;loaded=true;if(fst){const m=location.hash.match(/^#s-([\w-]+)$/);if(m&&get(m[1]))route();else if($("list"))list(true);else route()}else if($("list"))list(false)},e=>{loaded=true;toast("Gagal sambung ke Firebase");if($("list"))list(false)});
const esc=s=>String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const get=id=>data.find(x=>x.id===id);
const avg=x=>x.rc?(x.rs/x.rc).toFixed(1):"–";
function bump(id,o){if(!col)return;const u={};for(const k in o)u[k]=inc(o[k]);col.doc(id).update(u).catch(()=>{})}
function toast(m){const t=$("toast");t.textContent=m;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2000)}
function cover(x){return x.img?`<img src="${x.img}" alt="" loading="lazy" decoding="async">`:`<div class="ph"><span>{ }</span></div>`}
function host(u){try{return new URL(u).hostname.replace(/^www\./,"")}catch(e){return""}}
const isMF=u=>/(^|\.)mediafire\.com$/.test(host(u));
function norm(u){u=u.trim();if(!/^https?:\/\//i.test(u))u="https://"+u;try{const x=new URL(u);return /^https?:$/.test(x.protocol)?x.href:null}catch(e){return null}}
let io=null,rvBase=RB;
function reveal(els){els=[...els].filter(Boolean);if(!els.length)return;
if(!("IntersectionObserver" in window)||matchMedia("(prefers-reduced-motion:reduce)").matches){els.forEach(e=>e.classList.add("in"));return}
if(!io)io=new IntersectionObserver(es=>{es.filter(e=>e.isIntersecting).sort((a,b)=>a.boundingClientRect.top-b.boundingClientRect.top||a.boundingClientRect.left-b.boundingClientRect.left).forEach((e,i)=>{e.target.style.setProperty("--d",(rvBase+i*RS)+"s");e.target.classList.add("in");io.unobserve(e.target)});rvBase=0},{threshold:.15,rootMargin:"0px 0px -5% 0px"});
els.forEach(e=>io.observe(e))}
function acc(btn){const t=btn.closest(".tut");if(!t)return;const o=t.classList.toggle("open");btn.setAttribute("aria-expanded",o);const v=t.querySelector("video");if(!o&&v)v.pause();if(o)setTimeout(()=>{t.scrollIntoView({behavior:"smooth",block:"nearest"})},650)}
function tut(){const b=$("tutbtn");if(b)acc(b)}
function fmtD(t){try{const d=t&&t.toDate?t.toDate():null;return d?d.toLocaleDateString("ms-MY",{day:"numeric",month:"short",year:"numeric"}):""}catch(e){return""}}
function vers(x){const a=Array.isArray(x.vs)&&x.vs.length?x.vs:[{v:((x.t||"").match(/v?\d+(?:\.\d+)+/i)||["1.0"])[0].replace(/^v/i,""),d:fmtD(x.c),n:x.d}];
const items=a.map((e,i)=>{const lu=e.u?norm(String(e.u)):"";return `<li class="vi" style="--i:${i}"><span class="vdot"></span><div class="vb"><div class="vh"><span class="c">v${esc(String(e.v||"?"))}</span>${i===0?'<span class="c ok">TERKINI</span>':""}<em>${esc(String(e.d||""))}</em></div><p>${esc(String(e.n||""))}</p>${lu?`<a class="vlink" href="${esc(lu)}" target="_blank" rel="noopener noreferrer" onclick="hit('${x.id}')">Download v${esc(String(e.v||""))} ↗</a>`:""}</div></li>`}).join("");
return `<section class="tut ver"><button class="tut-head" type="button" aria-expanded="false" onclick="acc(this)"><span class="tut-ic">↻</span><span class="tut-t"><b>Versi &amp; changelog</b><small>${esc(String(a[0].v?"v"+a[0].v:"-"))} · ${a.length} versi · tekan untuk lihat</small></span><span class="chev" aria-hidden="true"><svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg></span></button><div class="tut-body"><div class="tut-inner"><ul class="vlist">${items}</ul></div></div></section>`}
const HV=NOVID?'<img class="hero-video-el" src="assets/img/hero-poster.jpg" alt="" decoding="async">':'<video class="hero-video-el" autoplay muted loop playsinline webkit-playsinline disablepictureinpicture disableremoteplayback preload="metadata" poster="assets/img/hero-poster.jpg"><source src="assets/vd/hero-background.mp4" type="video/mp4"></video>';
function heroVid(){const v=document.querySelector("video.hero-video-el");if(!v)return;v.muted=true;const pl=()=>{const p=v.play();p&&p.catch&&p.catch(()=>{})};pl();if("IntersectionObserver" in window){hvo=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting?pl():v.pause()),{threshold:0});hvo.observe(v.parentNode)}}
function home(){if(io){io.disconnect();io=null}if(hvo){hvo.disconnect();hvo=null}rvBase=RB;lsig="";$("app").innerHTML=`<section class="hero hero-video a"><div class="hero-video-bg" aria-hidden="true">${HV}<div class="hero-video-shade"></div></div><div class="hero-content"><span class="hero-kicker">✳ THE SCRIPT ARCHIVE / 001</span><h1 class="a" style="animation-delay:.25s">Find your next<br>little big idea.</h1><p class="a" style="animation-delay:.4s">Tempat untuk meneroka script, tools dan resource komuniti. Setiap item mempunyai karakter tersendiri — bukan sekadar kotak biasa.</p><span class="hero-mark" aria-hidden="true">✳</span></div></section><div class="bar a" style="animation-delay:.5s"><input id="q" class="search" placeholder="Cari script atau resource…" value="${esc(q)}"></div><div id="list" class="grid"></div><section id="tut" class="tut sr"><button class="tut-head" id="tutbtn" type="button" aria-expanded="false" aria-controls="tutbody" onclick="acc(this)"><span class="tut-ic">▶</span><span class="tut-t"><b>Video Tutorial Install Bot</b><small>◉ 0:30 · tekan untuk tonton</small></span><span class="chev" aria-hidden="true"><svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M6 15l6-6 6 6"/></svg></span></button><div class="tut-body" id="tutbody"><div class="tut-inner"><div class="tut-vid"><video id="tutv" controls playsinline preload="none" poster="assets/img/tutorial-poster.jpg" src="assets/vd/tutorial.mp4"></video></div></div></div></section>`;
let tm;$("q").oninput=e=>{q=e.target.value;clearTimeout(tm);tm=setTimeout(filt,80)};list(true);heroVid();reveal([$("tut")])}
const score=x=>x.v+x.n*3+(x.rc?x.rs:0)*5;
const stats=x=>`<span>◉ ${x.v} views</span><span>↓ ${x.n} downloads</span><span>★ ${avg(x)}</span>`;
function card(x,A){return `<article class="card${A?" sr":""}" data-id="${esc(x.id)}" data-s="${esc(((x.t||"")+(x.d||"")+(x.ao||"")+(x.up||"")).toLowerCase())}" onclick="location.hash='s-${x.id}'"><div class="cover">${cover(x)}<span class="tg">${esc(x.plat||"Script")}</span></div><div class="cb"><div class="chips">${x.lang?`<span class="c">${esc(x.lang)}</span>`:""}${x.ty?`<span class="c">✳ ${esc(x.ty)}</span>`:""}</div><h3>${esc(x.t)}</h3><p>${esc(x.d)}</p><div class="sts">${stats(x)}</div><div class="foot"><span>By ${esc(x.ao||x.up)}</span><span class="arrow">↗</span></div></div></article>`}
function filt(){const L=$("list");if(!L)return;const s=q.trim().toLowerCase();let n=0;L.querySelectorAll(".card").forEach(c=>{const h=!!s&&c.dataset.s.indexOf(s)<0;c.hidden=h;if(!h)n++});const e=$("emp");if(e)e.hidden=n>0}
function list(A){const L=$("list");if(!L)return;const r=data.slice().sort((a,b)=>score(b)-score(a));
const sig=loaded+"|"+r.map(x=>[x.id,x.t,x.d,x.ao,x.up,x.lang,x.plat,x.ty,x.img?x.img.length:0].join("\u0001")).join("\u0002");
if(A||sig!==lsig||!L.firstChild){lsig=sig;L.innerHTML=r.length?r.map(x=>card(x,A)).join("")+'<div class="empty glass" id="emp" hidden>Tidak ada script ditemukan.</div>':`<div class="empty glass">${!loaded?"Memuat…":"Belum ada script."}</div>`;if(A)reveal(L.querySelectorAll(".card.sr"))}
else{const m={};L.querySelectorAll(".card").forEach(c=>m[c.dataset.id]=c);r.forEach(x=>{const c=m[x.id],e=c&&c.querySelector(".sts");if(e)e.innerHTML=stats(x)})}
filt()}
function detail(id){const x=get(id);x.v++;bump(id,{v:1});
const src=x.k==="file"?`<button class="action" onclick="dl('${x.id}')">Download ${esc(x.fn)} ↗</button>`:`<a class="action" href="${esc(x.u)}" target="_blank" rel="noopener noreferrer" onclick="hit('${x.id}')">Download resource ↗</a>`;
const rated=(()=>{try{return JSON.parse(localStorage.getItem("sh_rated")||"[]").includes(x.id)}catch(e){return false}})();sel=0;
const info=[x.ty,x.plat,x.lang].filter(Boolean).map(esc).join(" · ")||"-";
$("app").innerHTML=`<a class="back" href="#home">← Kembali ke koleksi</a><div class="dc a"><div class="dcv">${cover(x)}</div><div class="db"><div class="chips">${x.lang?`<span class="c">${esc(x.lang)}</span>`:""}${x.plat?`<span class="c">${esc(x.plat)}</span>`:""}<span class="c ok">✓ Approved</span></div><h2>${esc(x.t)}</h2><p>${esc(x.d)}</p><div class="detailrow"><b>Original Author</b><br>${esc(x.ao||"-")}</div><div class="detailrow"><b>Uploaded by</b><br>${esc(x.up||"-")}</div><div class="detailrow"><b>Resource information</b><br>${info}</div><div class="detailrow">◉ ${x.v} views &nbsp; ↓ <span id="dn">${x.n}</span> downloads &nbsp; ★ <span id="av">${avg(x)}</span> rating</div>${vers(x)}${src}</div></div>
<div class="sec a" style="animation-delay:.2s"><h3>Rate this resource</h3><p>Bagikan penilaianmu untuk membantu pengguna lain.</p><div class="stars">${[1,2,3,4,5].map(n=>`<button class="sb" onclick="star(${n})">${I.star}</button>`).join("")}</div><button id="rb" class="btn p" ${rated?"disabled style='opacity:.5'":""} onclick="rate('${x.id}')">${rated?"Sudah dinilai":"Kirim rating"}</button></div>`}
function star(n){sel=n;document.querySelectorAll(".sb").forEach((b,i)=>b.classList.toggle("on",i<n))}
function rate(id){if(!sel)return toast("Pilih bintang dulu");const x=get(id);x.rs+=sel;x.rc++;bump(id,{rs:sel,rc:1});try{const r=JSON.parse(localStorage.getItem("sh_rated")||"[]");r.push(id);localStorage.setItem("sh_rated",JSON.stringify(r))}catch(e){}$("av").textContent=avg(x);const b=$("rb");b.disabled=true;b.style.opacity=.5;b.textContent="Sudah dinilai";toast("Terima kasih atas penilaianmu")}
function hit(id){const x=get(id);x.n++;bump(id,{n:1});const d=$("dn");if(d)d.textContent=x.n}
function toBlob(u){const [h,b]=u.split(","),m=h.match(/:(.*?);/)[1],bin=atob(b),a=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)a[i]=bin.charCodeAt(i);return new Blob([a],{type:m})}
async function dl(id){if(!db)return toast("Firebase tidak bersambung");const x=get(id);toast("Memuat turun…");try{const f=await db.collection("files").doc(id).get();if(!f.exists)return toast("Fail tidak dijumpai");const bl=toBlob(f.data().b);if(window.claude&&claude.use){const d=await claude.use("downloads");if(d){await d.save({filename:x.fn,data:bl});return hit(id)}}const a=document.createElement("a");a.href=URL.createObjectURL(bl);a.download=x.fn;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),4000);hit(id)}catch(e){toast("Muat turun gagal")}}
function route(){if(hvo){hvo.disconnect();hvo=null}const m=location.hash.match(/^#s-([\w-]+)$/);scrollTo(0,0);m&&get(m[1])?detail(m[1]):home()}
function openUp(){$("mu").classList.add("open")}
function mode(m){um=m;$("ml").classList.toggle("on",m==="link");$("mf").classList.toggle("on",m==="file");$("uu").style.display=m==="link"?"block":"none";$("ufl").style.display=m==="file"?"block":"none"}
const rd=f=>new Promise(r=>{const x=new FileReader();x.onload=()=>r(x.result);x.onerror=()=>r("");x.readAsDataURL(f)});
function shrink(f){return new Promise(async res=>{const u=await rd(f),im=new Image();im.onload=()=>{const w=Math.min(720,im.width),h=im.height*w/im.width,c=document.createElement("canvas");c.width=w;c.height=h;c.getContext("2d").drawImage(im,0,0,w,h);res(c.toDataURL("image/jpeg",.72))};im.onerror=()=>res("");im.src=u})}
let busy=false;
async function save(){if(busy)return;const t=$("ut").value.trim();if(!t)return toast("Judul wajib diisi");
const o={t,d:$("ud").value.trim()||"Tanpa deskripsi",ao:$("ao").value.trim(),up:$("ua").value.trim()||"Anonim",lang:$("ul").value.trim(),plat:$("up").value.trim(),ty:$("uy").value.trim(),v:0,n:0,rs:0,rc:0,c:firebase.firestore.FieldValue.serverTimestamp()};
let b=null;
if(um==="link"){const u=norm($("uu").value);if(!$("uu").value.trim()||!u)return toast("Link tidak sah");o.k="link";o.u=u}
else{const f=$("uf").files[0];if(!f)return toast("Pilih fail dulu");if(f.size>MAXF)return toast("Fail maks 700 KB");o.k="file";o.fn=f.name;o.s=f.size;b=await rd(f)}
const ci=$("ci").files[0];if(ci)o.img=await shrink(ci);
if(!col)return toast("Firebase tidak bersambung");busy=true;toast("Sedang upload…");
try{const ref=col.doc();if(b)await db.collection("files").doc(ref.id).set({b});await ref.set(o);
["ut","ao","ua","ud","ul","up","uy","uu"].forEach(i=>$(i).value="");$("uf").value="";$("ci").value="";$("fn").textContent="Pilih fail (maks 700 KB)";$("cn").textContent="Pilih gambar cover";$("mu").classList.remove("open");location.hash="home";route();toast("Script berhasil dipublikasikan")}
catch(e){toast("Upload gagal: "+(e.code||"ralat"))}finally{busy=false}}
let ptBusy=false;
function go(cb){const pt=$("pt");if(!pt||ptBusy||matchMedia("(prefers-reduced-motion:reduce)").matches){cb();return}
ptBusy=true;pt.classList.remove("hide");
setTimeout(()=>{cb();scrollTo(0,0);setTimeout(()=>{pt.classList.add("hide");setTimeout(()=>{ptBusy=false},850)},100)},520)}
addEventListener("hashchange",()=>go(route));route();
