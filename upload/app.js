(function(){var t0=Date.now(),hid=false;function h(){if(hid)return;hid=true;setTimeout(function(){document.body.classList.add("ready");var sp=document.getElementById("splash");if(sp){sp.classList.add("out");setTimeout(function(){sp.remove()},700)}},Math.max(0,2600-(Date.now()-t0)))}addEventListener("load",h);setTimeout(h,5000)})();

const $=id=>document.getElementById(id);
const P=(d)=>`<svg class="i" viewBox="0 0 24 24">${d}</svg>`;
const I={eye:P('<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>'),dl:P('<path d="M12 4v11m-5-4 5 5 5-5M5 20h14"/>'),star:P('<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>'),back:P('<path d="M19 12H5m6-6-6 6 6 6"/>'),arr:P('<path d="M5 12h14m-6-6 6 6-6 6"/>'),ext:P('<path d="M14 4h6v6m0-6-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>'),code:P('<path d="m8 8-4 4 4 4m8-8 4 4-4 4m-3-10-2 12"/>'),user:P('<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>'),pen:P('<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>'),ok:P('<path d="M12 3 4 6v6c0 4.5 3.4 8 8 9 4.6-1 8-4.5 8-9V6z"/><path d="m9 12 2 2 4-4"/>')};
const MF='<svg class="mf" viewBox="0 0 24 24"><rect width="24" height="24" rx="6" fill="#1299f3"/><g fill="#fff"><rect x="4.6" y="9" width="3.8" height="9" rx="1.9"/><rect x="10.1" y="5" width="3.8" height="13" rx="1.9"/><rect x="15.6" y="9" width="3.8" height="9" rx="1.9"/></g></svg>';
const seed=[
{id:1,t:"SC Bot Cpanel x Camprem",d:"Script bot Telegram untuk urus panel dan server, dengan desain dan fitur unik lainnya (contoh).",ao:"Kyno",up:"King Yoga",lang:"JavaScript",plat:"Telegram Bot",ty:"Full Plugins",k:"link",u:"https://www.mediafire.com/file/contoh/bot-cpanel.zip/file",v:22,n:16,rs:5,rc:1},
{id:2,t:"Auto Reply WhatsApp Bot",d:"Bot WhatsApp ringkas dengan balasan otomatis berdasarkan kata kunci (contoh).",ao:"Xireku",up:"Nara",lang:"JavaScript",plat:"WhatsApp Bot",ty:"Base Script",k:"link",u:"https://github.com/",v:41,n:28,rs:9,rc:2},
{id:3,t:"Downloader Rapi",d:"Muat turun banyak fail dari senarai URL dengan progres ringkas (contoh).",ao:"Dimas",up:"Rin",lang:"Python",plat:"CLI",ty:"Tool",k:"link",u:"https://www.mediafire.com/file/contoh/dl.zip/file",v:15,n:9,rs:0,rc:0}];
let data=[],q="",first=true,um="link",sel=0;
const FB={apiKey:"AIzaSyAVm02xTwM8R5QfjZWjpUcvwuJjAD6WVEc",authDomain:"xirekusource.firebaseapp.com",projectId:"xirekusource",storageBucket:"xirekusource.firebasestorage.app",messagingSenderId:"780120762173",appId:"1:780120762173:web:b0fc6a84344fc6cad24754"};
let db=null,col=null,loaded=false;const MAXF=700000,inc=n=>firebase.firestore.FieldValue.increment(n);
try{firebase.initializeApp(FB);db=firebase.firestore();col=db.collection("scripts")}catch(e){loaded=true;console.error(e);setTimeout(()=>toast("Firebase gagal dimuatkan — semak sambungan / config"),2800)}
if(col)col.onSnapshot(s=>{data=s.docs.map(d=>({...d.data(),id:d.id}));const fst=!loaded;loaded=true;if(fst)route();else if($("list"))list(false)},e=>{loaded=true;toast("Gagal sambung ke Firebase");if($("list"))list(false)});
const esc=s=>String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const get=id=>data.find(x=>x.id===id);
const avg=x=>x.rc?(x.rs/x.rc).toFixed(1):"–";
function bump(id,o){if(!col)return;const u={};for(const k in o)u[k]=inc(o[k]);col.doc(id).update(u).catch(()=>{})}
function toast(m){const t=$("toast");t.textContent=m;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2000)}
function cover(x){return x.img?`<img src="${x.img}" alt="" loading="lazy" decoding="async">`:`<div class="ph" style="background:linear-gradient(135deg,#2e2e31,#0e0e10)">${esc(x.t.trim()[0]||"S").toUpperCase()}</div>`}
function host(u){try{return new URL(u).hostname.replace(/^www\./,"")}catch(e){return""}}
const isMF=u=>/(^|\.)mediafire\.com$/.test(host(u));
function norm(u){u=u.trim();if(!/^https?:\/\//i.test(u))u="https://"+u;try{const x=new URL(u);return /^https?:$/.test(x.protocol)?x.href:null}catch(e){return null}}
function home(){$("app").innerHTML=`<section class="hero"><h1 class="a" style="animation-delay:.25s">Temukan Script di XirekuSource</h1><p class="a" style="animation-delay:.4s">Resource populer berdasarkan views, downloads, dan rating.</p></section><div class="bar a" style="animation-delay:.5s"><input id="q" class="search" placeholder="Cari script…" value="${esc(q)}"></div><div id="list" class="grid"></div>`;
let tm;$("q").oninput=e=>{q=e.target.value;clearTimeout(tm);tm=setTimeout(()=>list(false),120)};list(true)}
function list(A){const s=q.toLowerCase();const r=data.filter(x=>(x.t+x.d+x.ao+x.up).toLowerCase().includes(s)).sort((a,b)=>(b.v+b.n*3+(b.rc?b.rs:0)*5)-(a.v+a.n*3+(a.rc?a.rs:0)*5));
$("list").innerHTML=r.length?r.map((x,i)=>`<article class="card glass${A?" a":""}" style="animation-delay:${A?.6+Math.min(i,8)*.08:0}s" onclick="location.hash='s-${x.id}'"><div class="cover">${cover(x)}<span class="tg">${I.code}Script</span></div><div class="cb"><div class="chips">${x.lang?`<span class="c">${esc(x.lang)}</span>`:""}<span class="c st">${I.star}${avg(x)}</span></div><h3>${esc(x.t)}</h3><p>${esc(x.d)}</p><div class="sts"><span>${I.eye}${x.v}</span><span>${I.dl}${x.n}</span></div><div class="foot"><span>Oleh ${esc(x.ao||x.up)}</span><b>Lihat ${I.arr}</b></div></div></article>`).join(""):`<div class="empty glass">${!loaded?"Memuat…":data.length?"Tidak ada script ditemukan.":"Belum ada script. Tekan + Upload untuk menambah."}</div>`}
function detail(id,nv){const x=get(id);if(!nv){x.v++;bump(id,{v:1})}
let src=x.k==="file"?`<button class="lrow" onclick="dl('${x.id}')"><span class="ib">${I.dl}</span><div><b>${esc(x.fn)}</b><br><small>Fail • ${Math.max(1,Math.round(x.s/1024))} KB</small></div>${I.ext}</button>`
:`<a class="lrow" href="${esc(x.u)}" target="_blank" rel="noopener noreferrer" onclick="hit('${x.id}')"><span class="ib">${isMF(x.u)?MF:I.dl}</span><div><b>${isMF(x.u)?"MediaFire":esc(host(x.u))}</b><br><small>Download resource</small></div>${I.ext}</a>`;
const rated=(()=>{try{return JSON.parse(localStorage.getItem("sh_rated")||"[]").includes(x.id)}catch(e){return false}})();sel=0;
const ch=(l,v)=>v?`<span class="c">${l}: ${esc(v)}</span>`:"";
$("app").innerHTML=`<div class="tb"><a class="back" href="#home">${I.back}Kembali ke Script</a><button class="btn" onclick="openEd('${x.id}')">${I.pen}Edit</button></div><div class="dc glass a"><div class="dcv">${cover(x)}<div class="chips"><span class="c">${I.code}Script</span>${x.lang?`<span class="c">${esc(x.lang)}</span>`:""}<span class="c ok">${I.ok}Approved</span></div></div><div class="db"><h2>${esc(x.t)}</h2><p>${esc(x.d)}</p>
<div class="ic"><span class="ib">${I.user}</span><div><small>Original Author</small><b>${esc(x.ao||"-")}</b></div></div><div class="ic"><span class="ib">${I.user}</span><div><small>Uploaded by</small><b>${esc(x.up||"-")}</b></div></div>
<div class="chips">${ch("Type",x.ty)}${ch("Platform",x.plat)}${ch("Language",x.lang)}</div>
<div class="stats"><div class="stat"><small>${I.star}Rating</small><b id="av">${avg(x)}</b></div><div class="stat"><small>${I.dl}Downloads</small><b id="dn">${x.n}</b></div><div class="stat"><small>${I.eye}Views</small><b>${x.v}</b></div></div></div></div>
<div class="sec glass a" style="animation-delay:.1s"><h3>Download & Links</h3><p>Pilih sumber resmi yang disediakan oleh uploader.</p>${src}</div>
<div class="sec glass a" style="animation-delay:.2s"><h3>Rate this resource</h3><p>Bagikan penilaianmu untuk membantu pengguna lain.</p><div class="stars">${[1,2,3,4,5].map(n=>`<button class="sb" onclick="star(${n})">${I.star}</button>`).join("")}</div><button id="rb" class="btn p" ${rated?"disabled style='opacity:.5'":""} onclick="rate('${x.id}')">${rated?"Sudah dinilai":"Kirim rating"}</button></div>`}
function star(n){sel=n;document.querySelectorAll(".sb").forEach((b,i)=>b.classList.toggle("on",i<n))}
function rate(id){if(!sel)return toast("Pilih bintang dulu");const x=get(id);x.rs+=sel;x.rc++;bump(id,{rs:sel,rc:1});try{const r=JSON.parse(localStorage.getItem("sh_rated")||"[]");r.push(id);localStorage.setItem("sh_rated",JSON.stringify(r))}catch(e){}$("av").textContent=avg(x);const b=$("rb");b.disabled=true;b.style.opacity=.5;b.textContent="Sudah dinilai";toast("Terima kasih atas penilaianmu")}
function hit(id){const x=get(id);x.n++;bump(id,{n:1});const d=$("dn");if(d)d.textContent=x.n}
function toBlob(u){const [h,b]=u.split(","),m=h.match(/:(.*?);/)[1],bin=atob(b),a=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)a[i]=bin.charCodeAt(i);return new Blob([a],{type:m})}
async function dl(id){if(!db)return toast("Firebase tidak bersambung");const x=get(id);toast("Memuat turun…");try{const f=await db.collection("files").doc(id).get();if(!f.exists)return toast("Fail tidak dijumpai");const bl=toBlob(f.data().b);if(window.claude&&claude.use){const d=await claude.use("downloads");if(d){await d.save({filename:x.fn,data:bl});return hit(id)}}const a=document.createElement("a");a.href=URL.createObjectURL(bl);a.download=x.fn;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),4000);hit(id)}catch(e){toast("Muat turun gagal")}}
function route(){const m=location.hash.match(/^#s-([\w-]+)$/);scrollTo(0,0);m&&get(m[1])?detail(m[1]):home()}
function resetForm(){["ut","ao","ua","ud","ul","up","uy","uu"].forEach(i=>$(i).value="");$("uf").value="";$("ci").value="";$("fn").textContent="Pilih fail (maks 700 KB)";$("cn").textContent="Pilih gambar cover";mode("link")}
function setTitle(){$("mt").textContent=eid?"Edit Script":"Upload Script";$("sv").textContent=eid?"Simpan perubahan":"Publikasikan"}
function openUp(){if(eid){eid=null;resetForm()}setTitle();$("mu").classList.add("open")}
function openEd(id){const x=get(id);if(!x)return;eid=id;resetForm();$("ut").value=x.t||"";$("ao").value=x.ao||"";$("ua").value=x.up||"";$("ud").value=x.d==="Tanpa deskripsi"?"":(x.d||"");$("ul").value=x.lang||"";$("up").value=x.plat||"";$("uy").value=x.ty||"";
if(x.k==="file"){mode("file");$("fn").textContent=(x.fn||"fail")+" (saat ini — pilih lagi untuk ganti)"}else{mode("link");$("uu").value=x.u||""}
if(x.img)$("cn").textContent="Ganti gambar cover (kosongkan = tetap)";setTitle();$("mu").classList.add("open")}
function mode(m){um=m;$("ml").classList.toggle("on",m==="link");$("mf").classList.toggle("on",m==="file");$("uu").style.display=m==="link"?"block":"none";$("ufl").style.display=m==="file"?"block":"none"}
const rd=f=>new Promise(r=>{const x=new FileReader();x.onload=()=>r(x.result);x.onerror=()=>r("");x.readAsDataURL(f)});
function shrink(f){return new Promise(async res=>{const u=await rd(f),im=new Image();im.onload=()=>{const w=Math.min(720,im.width),h=im.height*w/im.width,c=document.createElement("canvas");c.width=w;c.height=h;c.getContext("2d").drawImage(im,0,0,w,h);res(c.toDataURL("image/jpeg",.72))};im.onerror=()=>res("");im.src=u})}
let busy=false,eid=null;
async function save(){if(busy)return;const t=$("ut").value.trim();if(!t)return toast("Judul wajib diisi");
if(!col)return toast("Firebase tidak bersambung");
const FV=firebase.firestore.FieldValue,old=eid?get(eid):null;if(eid&&!old)return toast("Script tidak dijumpai");
const o={t,d:$("ud").value.trim()||"Tanpa deskripsi",ao:$("ao").value.trim(),up:$("ua").value.trim()||"Anonim",lang:$("ul").value.trim(),plat:$("up").value.trim(),ty:$("uy").value.trim()};
if(!eid){o.v=0;o.n=0;o.rs=0;o.rc=0;o.c=FV.serverTimestamp()}
let b=null,dropFile=false;const dels=[];
if(um==="link"){const u=norm($("uu").value);if(!$("uu").value.trim()||!u)return toast("Link tidak sah");o.k="link";o.u=u;if(old&&old.k==="file"){dels.push("fn","s");dropFile=true}}
else{const f=$("uf").files[0];
if(f){if(f.size>MAXF)return toast("Fail maks 700 KB");o.k="file";o.fn=f.name;o.s=f.size;b=await rd(f);if(old&&old.k!=="file")dels.push("u")}
else if(!(old&&old.k==="file"))return toast("Pilih fail dulu")}
const ci=$("ci").files[0];if(ci)o.img=await shrink(ci);
const patch={...o};dels.forEach(k=>patch[k]=FV.delete());
busy=true;toast(eid?"Menyimpan…":"Sedang upload…");
try{
if(eid){const id=eid;if(b)await db.collection("files").doc(id).set({b});await col.doc(id).update(patch);if(dropFile)await db.collection("files").doc(id).delete().catch(()=>{});
const x=get(id);if(x){Object.assign(x,o);dels.forEach(k=>delete x[k])}
eid=null;resetForm();setTitle();$("mu").classList.remove("open");detail(id,true);toast("Perubahan disimpan")}
else{const ref=col.doc();if(b)await db.collection("files").doc(ref.id).set({b});await ref.set(o);
resetForm();$("mu").classList.remove("open");location.hash="home";route();toast("Script berhasil dipublikasikan")}}
catch(e){toast((eid?"Simpan gagal: ":"Upload gagal: ")+(e.code||"ralat"))}finally{busy=false}}
addEventListener("hashchange",route);route();
