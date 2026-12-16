import { esc } from "./util.js";

export function packFilename(pack) {
  const base = `${pack.exam || "quire"}-${pack.title || "study"}`
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
  return `${base || "quire-study"}.html`;
}

export function standaloneHtml(pack) {
  const data = JSON.stringify(pack).replace(/</g, "\\u003c");
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(pack.title)} · Quire</title>
<style>
:root{--paper:#f3efe4;--ink:#1c1915;--muted:#5e584c;--line:#d9d0c0;--card:#fffdf8;--accent:#7c2d12;--ok:#145c38;--bad:#8f1d1d}
*{box-sizing:border-box}body{margin:0;background:var(--paper);color:var(--ink);font:16px/1.5 system-ui,sans-serif}
main{max-width:42rem;margin:0 auto;padding:1.25rem 1rem 3rem}
h1{font-family:Georgia,serif;font-weight:500;font-size:1.8rem;margin:0 0 .25rem}
.nav{display:flex;gap:.4rem;flex-wrap:wrap;margin:1rem 0}
button{font:inherit;border:1px solid var(--line);background:var(--card);border-radius:6px;padding:.45rem .75rem;cursor:pointer}
button[aria-current="true"]{background:var(--accent);color:#fff;border-color:var(--accent)}
.card{background:var(--card);border:1px solid var(--line);border-radius:8px;padding:1rem;margin:.8rem 0}
.opt{display:block;width:100%;text-align:left;margin:.4rem 0}
.ok{border-color:var(--ok);background:#e5f4ec}.bad{border-color:var(--bad);background:#fdecec}
.muted{color:var(--muted)}
</style>
</head>
<body>
<main>
<p class="muted">Quire · saved study file</p>
<h1 id="title"></h1>
<p id="about" class="muted"></p>
<div class="nav" role="tablist">
<button type="button" data-tab="guide" aria-current="true">Guide</button>
<button type="button" data-tab="cards">Cards</button>
<button type="button" data-tab="practice">Practice</button>
</div>
<div id="panel"></div>
<p class="muted">Original practice or your own notes. Not an official paper.</p>
</main>
<script>
const PACK = ${data};
const title = document.getElementById("title");
const about = document.getElementById("about");
const panel = document.getElementById("panel");
title.textContent = PACK.title || "Study";
about.textContent = [PACK.exam, PACK.about].filter(Boolean).join(" · ");
let tab = "guide";
let card = 0;
let face = "front";
let qi = 0;
let locked = false;
function esc(s){return String(s??"").replace(/[&<>]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;"}[c]));}
function draw(){
  document.querySelectorAll("[data-tab]").forEach(b=>b.setAttribute("aria-current", b.dataset.tab===tab ? "true":"false"));
  if(tab==="guide"){
    panel.innerHTML = (PACK.guide||[]).map(g=>'<section class="card"><h2>'+esc(g.topic)+'</h2><ul>'+(g.points||[]).map(p=>'<li>'+esc(p)+'</li>').join("")+'</ul></section>').join("") || "<p>No guide in this file.</p>";
  } else if(tab==="cards"){
    const cards = PACK.cards||[];
    const item = cards[card];
    panel.innerHTML = item ? '<article class="card"><p class="muted">'+(card+1)+" / "+cards.length+" · "+esc(item.topic)+'</p><h2>'+esc(face==="front"?item.front:item.back)+'</h2><p><button type="button" data-act="flip">'+(face==="front"?"Show answer":"Show term")+'</button> <button type="button" data-act="prev">Previous</button> <button type="button" data-act="next">Next</button></p></article>' : "<p>No cards.</p>";
  } else {
    const qs = (PACK.questions||[]).filter(q=>q.choices);
    const q = qs[qi];
    if(!q){ panel.innerHTML = "<p>No questions.</p>"; return; }
    panel.innerHTML = '<article class="card"><p class="muted">Question '+(qi+1)+" of "+qs.length+'</p><h2>'+esc(q.q)+'</h2>'+(q.passage?'<p class="muted">'+esc(q.passage)+'</p>':"")+(q.choices||[]).map((c,i)=>'<button type="button" class="opt" data-choice="'+i+'">'+esc(c)+'</button>').join("")+'<p id="why"></p><p><button type="button" data-act="prev">Previous</button> <button type="button" data-act="next">Next</button></p></article>';
  }
}
document.body.addEventListener("click", (event)=>{
  const tabBtn = event.target.closest("[data-tab]");
  if(tabBtn){ tab = tabBtn.dataset.tab; card=0; face="front"; qi=0; locked=false; draw(); return; }
  const act = event.target.closest("[data-act]");
  if(act){
    const cards = PACK.cards||[];
    const qs = (PACK.questions||[]).filter(q=>q.choices);
    if(act.dataset.act==="flip") face = face==="front"?"back":"front";
    if(act.dataset.act==="next"){ if(tab==="cards") card = Math.min(cards.length-1, card+1); else { qi = Math.min(qs.length-1, qi+1); locked=false; } face="front"; }
    if(act.dataset.act==="prev"){ if(tab==="cards") card = Math.max(0, card-1); else { qi = Math.max(0, qi-1); locked=false; } face="front"; }
    draw();
    return;
  }
  const choice = event.target.closest("[data-choice]");
  if(choice && tab==="practice" && !locked){
    const qs = (PACK.questions||[]).filter(q=>q.choices);
    const q = qs[qi];
    const picked = Number(choice.dataset.choice);
    locked = true;
    choice.classList.add(picked===q.answer?"ok":"bad");
    document.querySelectorAll("[data-choice]").forEach(btn=>{ if(Number(btn.dataset.choice)===q.answer) btn.classList.add("ok"); });
    const why = document.getElementById("why");
    if(why) why.textContent = (picked===q.answer?"Correct. ":"Not this one. ")+(q.why||"");
  }
});
draw();
</script>
</body>
</html>`;
}
