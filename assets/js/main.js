// Page behaviour: folders, Facebook/Instagram posts, modal, lightbox.
// Project data lives in projects.js, which loads first.

const $ = s => document.querySelector(s);
$("#count").textContent = `${PROJECTS.length} carousels · ${PROJECTS.reduce((a,p)=>a+p.slides.length,0)} slides`;

// folders
// folder previews use the light copies in thumbs/, or the full slide if there is none
const preview = src => `<img src="${src.replace(/([^/]+)\.\w+$/,"thumbs/$1.webp")}" onerror="this.onerror=null;this.src='${src}'" alt="" loading="lazy">`;
$("#folders").innerHTML = PROJECTS.map(p => `
  <button class="folder" data-id="${p.id}" style="--c:${p.color}" aria-haspopup="dialog">
    <span class="fbox"><span class="ftab">${p.slides.length} slides</span><span class="back"></span>
      <span class="sheet s1">${preview(p.slides[1][0])}</span>
      <span class="sheet s2">${preview(p.slides[2][0])}</span>
      <span class="sheet s3">${preview(p.slides[0][0])}</span>
      <span class="front"><span><span class="fname">${p.name}</span><span class="fmeta">${p.tag}${p.ig?"":" · Facebook"}</span></span><span class="fopen">Open</span></span>
    </span>
  </button>`).join("");

const likes = {};
const icon = {
  like:'<svg viewBox="0 0 24 24"><path d="M7 10v11H3V10zm0 0 4-8c1.7 0 3 1.3 3 3v4h5.5a2 2 0 0 1 2 2.3l-1.4 8A2 2 0 0 1 18.1 21H7"/></svg>',
  comment:'<svg viewBox="0 0 24 24"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/></svg>',
  heart:'<svg viewBox="0 0 24 24"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/></svg>',
  send:'<svg viewBox="0 0 24 24"><path d="M22 3 11 13M22 3l-7 18-4-8-8-4z"/></svg>',
  save:'<svg viewBox="0 0 24 24"><path d="M6 3h12v18l-6-5-6 5z"/></svg>',
  share:'<svg viewBox="0 0 24 24"><path d="M14 4l7 7-7 7v-4c-5 0-8 1.5-11 5 1-5 4-10 11-11z"/></svg>'
};

function igHTML(p){
  return `<article class="post ig" data-id="${p.id}">
    <div class="ph"><div class="av ring"><span>Ao</span></div>
      <div><div class="pn">${p.handle}</div><div class="pt">Original audio</div></div><span class="dots3">···</span></div>
    <div class="track-wrap">
      <span class="counter">1 / ${p.slides.length}</span>
      <button class="arrow l" hidden aria-label="Previous slide">‹</button>
      <div class="track">${p.slides.map(([src,h],i)=>`
        <div class="card"><div class="img"><img src="${src}" alt="${p.name} slide ${i+1}: ${h}" loading="lazy" draggable="false"></div></div>`).join("")}
      </div>
      <button class="arrow r" aria-label="Next slide">›</button>
    </div>
    <div class="igbar"><button class="like" aria-label="Like">${icon.heart}</button><button class="cmt" aria-label="Comment">${icon.comment}</button><button class="shr" aria-label="Share">${icon.send}</button>
      <div class="igdots">${p.slides.map((_,i)=>`<i class="${i?"":"on"}"></i>`).join("")}</div><button class="save" aria-label="Save">${icon.save}</button></div>
    <p class="cap"><b>${p.handle}</b> ${p.caption}</p>
    <p class="igtime">${p.time} ago</p>
  </article>`;
}

function postHTML(p){
  if(p.ig) return igHTML(p);
  const n = likes[p.id] ?? (80 + p.name.length * 17);
  return `<article class="post" data-id="${p.id}">
    <div class="ph"><div class="av">Tx<i></i></div>
      <div><div class="pn">ThemeX</div><div class="pt">${p.time} · 🌐</div></div><span class="dots3">···</span></div>
    <p class="cap">${p.caption}</p>
    <div class="track-wrap">
      <span class="counter">1 / ${p.slides.length}</span>
      <button class="arrow l" hidden aria-label="Previous slide">‹</button>
      <div class="track">${p.slides.map(([src,h],i)=>`
        <div class="card"><div class="img"><img src="${src}" alt="${p.name} slide ${i+1}: ${h}" loading="lazy" draggable="false"></div>
          <div class="ft"><div><small>${p.url}</small><strong>${h}</strong></div><span>${p.cta}</span></div></div>`).join("")}
      </div>
      <button class="arrow r" aria-label="Next slide">›</button>
    </div>
    <div class="acts"><button class="like">${icon.like}Like</button><button class="cmt">${icon.comment}Comment</button><button class="shr">${icon.share}Share</button></div>
  </article>`;
}

function wire(post){
  const p = PROJECTS.find(x=>x.id===post.dataset.id);
  const track = post.querySelector(".track"), l = post.querySelector(".arrow.l"), r = post.querySelector(".arrow.r"), ctr = post.querySelector(".counter");
  const cards = [...track.children];
  const gap = parseFloat(getComputedStyle(track).columnGap)||0;
  const step = () => cards[0].offsetWidth + gap;
  const dots = [...post.querySelectorAll(".igdots i")];
  const idx = () => Math.round(track.scrollLeft / step());
  const update = () => { const i = Math.min(idx(), cards.length-1); ctr.textContent = `${i+1} / ${cards.length}`; dots.forEach((d,k)=>d.classList.toggle("on",k===i));
    l.hidden = track.scrollLeft < 10; r.hidden = track.scrollLeft > track.scrollWidth - track.clientWidth - 10; };
  track.addEventListener("scroll", update, {passive:true});
  l.onclick = () => track.scrollBy({left:-step(), behavior:"smooth"});
  r.onclick = () => track.scrollBy({left: step(), behavior:"smooth"});
  post._go = d => (d>0?r:l).click();
  // drag to swipe on desktop
  let down=false,sx=0,sl=0,moved=false;
  track.addEventListener("pointerdown",e=>{ if(e.pointerType!=="mouse")return; down=true;moved=false;sx=e.clientX;sl=track.scrollLeft;track.style.scrollSnapType="none"; });
  addEventListener("pointermove",e=>{ if(!down)return; if(Math.abs(e.clientX-sx)>5)moved=true; track.scrollLeft=sl-(e.clientX-sx); });
  addEventListener("pointerup",()=>{ if(!down)return; down=false; track.style.scrollSnapType=""; track.scrollTo({left:Math.round(track.scrollLeft/step())*step(),behavior:"smooth"}); });
  // click = lightbox, double click = like
  let t;
  cards.forEach(c=>{ const box=c.querySelector(".img");
    box.addEventListener("click",()=>{ if(moved)return; clearTimeout(t); t=setTimeout(()=>openLB(box.querySelector("img").src),250); });
    box.addEventListener("dblclick",()=>{ clearTimeout(t); setLike(post,p,true); const b=document.createElement("span"); b.className="burst"; b.textContent="❤️"; box.appendChild(b); setTimeout(()=>b.remove(),800); });
  });
  const likeBtn = post.querySelector(".like");
  if(likes[p.id+"_on"]) likeBtn.classList.add("liked");
  likeBtn.onclick = () => setLike(post,p,!likeBtn.classList.contains("liked"));
  const sv=post.querySelector(".save"); if(sv) sv.onclick=()=>{sv.classList.toggle("saved");toast(sv.classList.contains("saved")?"Saved to your collection 🔖":"Removed from saved");};
  post.querySelector(".cmt").onclick = () => toast("Comments are where clients say “send me the link” 💬");
  post.querySelector(".shr").onclick = async () => { const u = location.href.split("#")[0]+"#"+p.id;
    try{ await navigator.clipboard.writeText(u); toast("Link copied 🔗"); }catch{ toast(u); } };
  update();
}

function setLike(post,p,on){
  const base = likes[p.id] ?? (80 + p.name.length*17);
  const was = !!likes[p.id+"_on"];
  if(on===was) return;
  likes[p.id] = base + (on?1:-1); likes[p.id+"_on"] = on;
  document.querySelectorAll(`.post[data-id="${p.id}"]`).forEach(el=>{
    el.querySelector(".like").classList.toggle("liked",on); });
}

// feed view
function renderFeed(){ $("#feed").innerHTML = PROJECTS.map(postHTML).join(""); document.querySelectorAll("#feed .post").forEach(wire); }
renderFeed();

document.querySelectorAll(".toggle button").forEach(b=>b.onclick=()=>{
  document.querySelectorAll(".toggle button").forEach(x=>{x.classList.toggle("on",x===b);x.setAttribute("aria-pressed",x===b)});
  const feed = b.dataset.view==="feed";
  $("#feed").classList.toggle("on",feed); $("#folders").classList.toggle("off",feed);
  if(feed) document.querySelectorAll("#feed .post").forEach(el=>el.querySelector(".track").dispatchEvent(new Event("scroll")));
});

// modal
const modal = $("#modal"), inner = $("#modalInner");
let current = null, opener = null;
function openPost(id){
  const p = PROJECTS.find(x=>x.id===id); if(!p) return;
  opener = document.querySelector(`.folder[data-id="${id}"]`); opener.classList.add("open");
  modal.setAttribute("aria-label", p.name + " carousel"); $("#page").inert = $("#bar").inert = true;
  inner.innerHTML = postHTML(p) + `<p class="hint">← → to swipe · double-click to like · esc to close</p>`;
  current = inner.querySelector(".post"); wire(current);
  modal.classList.add("on"); modal.setAttribute("aria-hidden","false"); document.body.style.overflow="hidden";
  history.replaceState(null,"","#"+id);
  modal.querySelector(".close").focus();
}
function closePost(){ modal.classList.remove("on"); modal.setAttribute("aria-hidden","true"); document.body.style.overflow=""; current=null; history.replaceState(null,"",location.pathname);
  $("#page").inert = $("#bar").inert = false; opener.classList.remove("open"); opener.focus({preventScroll:true}); }
document.querySelectorAll(".folder[data-id]").forEach(f=>f.onclick=()=>openPost(f.dataset.id));
modal.querySelector(".close").onclick = closePost;
modal.addEventListener("click",e=>{ if(e.target===modal) closePost(); });

// lightbox
const lb = $("#lb");
function openLB(src){ lb.querySelector("img").src = src; lb.classList.add("on"); }
lb.onclick = () => lb.classList.remove("on");

addEventListener("keydown",e=>{
  if(e.key==="Escape"){ if(lb.classList.contains("on")) lb.classList.remove("on"); else if(current) closePost(); }
  if(current && !lb.classList.contains("on") && (e.key==="ArrowRight"||e.key==="ArrowLeft")) current._go(e.key==="ArrowRight"?1:-1);
});

function toast(msg){ const t=$("#toast"); t.textContent=msg; t.classList.add("on"); clearTimeout(t._h); t._h=setTimeout(()=>t.classList.remove("on"),2200); }

if(location.hash) openPost(location.hash.slice(1));

// navigation: mark the section being read
const links = [...document.querySelectorAll('.bar li a[href^="#"]')];
const parts = links.map(a => document.querySelector(a.getAttribute("href")));
function mark(){
  const at = scrollY + innerHeight >= document.documentElement.scrollHeight - 4 ? parts.length-1
    : parts.reduce((n,s,i)=>s.getBoundingClientRect().top < innerHeight*.4 ? i : n, -1);
  links.forEach((a,i)=>i===at ? a.setAttribute("aria-current","true") : a.removeAttribute("aria-current"));
}
addEventListener("scroll", mark, {passive:true}); addEventListener("resize", mark); mark();
