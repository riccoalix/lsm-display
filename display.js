let bs=[...document.querySelectorAll('.l')];bs.forEach(b=>{if(b.dataset.o===undefined)b.dataset.o=b.innerText;b.dataset.oid=b.dataset.id.split(' · ')[0];});
const orig={};document.querySelectorAll('.ph').forEach(ph=>{orig[ph.dataset.ph]=[...ph.querySelectorAll('.l')].map(b=>b.dataset.oid).join(',');});
const DEF='😊,☺️,🤗,😉,🥳,😔,🤔,😍,🙏🏼,👍🏼,👇🏼,👉🏼,✍🏼,💪🏼,👏🏼,🫰🏼,✨,🎉,💬,🎤,🔥,✅,⚠️,🌙';let lastB=null,lastR=null;
document.addEventListener('selectionchange',()=>{const s=getSelection();if(!s.rangeCount)return;const r=s.getRangeAt(0);const n=r.startContainer;const b=(n.nodeType===1?n:n.parentNode).closest&&(n.nodeType===1?n:n.parentNode).closest('.l');if(b&&b.isContentEditable){lastB=b;lastR=r.cloneRange();}});
document.addEventListener('pointerdown',e=>{if(!e.target.closest('.emos,.emo'))document.querySelectorAll('.emos').forEach(x=>x.remove());});
const pill=document.getElementById('pill');const rem=document.getElementById('rem');
document.getElementById('box').onclick=()=>rem.focus();[rem,...document.querySelectorAll('.cmp div')].forEach(e=>e.addEventListener('input',()=>{if(!e.innerText.trim())e.innerHTML='';}));
function live(){return bs.filter(b=>document.body.contains(b));}
function txt(b){return b.innerText.trim()!==(b.dataset.o||'').trim();}
function changed(b){return b.dataset.added||b.classList.contains('rm')||txt(b);}
function order(ph){return [...ph.querySelectorAll('.l')].filter(b=>!b.dataset.added).map(b=>b.dataset.oid).join(',');}
function moved(){return [...document.querySelectorAll('.ph')].filter(ph=>order(ph)!==orig[ph.dataset.ph]);}
function count(){let n=0;live().forEach(b=>{b.classList.toggle('ed',txt(b)&&!b.dataset.added&&!b.classList.contains('rm')&&!b.classList.contains('new'));if(changed(b))n++;});n+=moved().length;pill.textContent=n;pill.style.display=n?'inline-flex':'none';}
function renum(ph){let i=0;ph.querySelectorAll('.row').forEach(r=>{const b=r.querySelector('.l');if(!b)return;i++;r.querySelector('.n').textContent=i;const t=b.dataset.id.split(' · ')[1]||'';b.dataset.id=ph.dataset.ph+'.'+i+' · '+t;});}
function place(){document.querySelectorAll('.row').forEach(r=>{const b=r.querySelector('.l');if(!b)return;const L=Math.max(34,b.offsetLeft+b.offsetWidth-44);const s=r.querySelector('.add.sm');if(s)s.style.left=L+'px';const e=r.querySelector('.emo');if(e)e.style.left=(L-26)+'px';const p=r.querySelector('.emos');if(p&&e)p.style.left=Math.max(4,e.offsetLeft+18-p.offsetWidth)+'px';const c=r.querySelector('.ctl');if(c)c.style.marginTop=Math.max(0,(b.offsetHeight-c.offsetHeight)/2)+'px';});}
function ctlize(r){const x=r.querySelector('.x');if(!x||r.querySelector('.ctl'))return;const c=document.createElement('div');c.className='ctl';r.insertBefore(c,x);c.appendChild(x);
if(!document.querySelector('[data-copy]'))return;const k=document.createElement('button');k.className='cp';k.type='button';k.setAttribute('aria-label','Copier cette bulle');k.innerHTML='<i class="ti ti-copy" aria-hidden="true"></i>';k.addEventListener('pointerdown',e=>e.preventDefault());
k.onclick=()=>{const t=r.querySelector('.l').innerText.trim();const ok=()=>{k.innerHTML='<i class="ti ti-check" aria-hidden="true"></i>';setTimeout(()=>{k.innerHTML='<i class="ti ti-copy" aria-hidden="true"></i>';},1200);};
const fb=()=>{const a=document.createElement('textarea');a.value=t;a.style.position='fixed';a.style.opacity='0';document.body.appendChild(a);a.select();try{document.execCommand('copy');}catch(e){}a.remove();ok();};
if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(t).then(ok,fb);else fb();};c.appendChild(k);}
function ins(b,x){const t=(lastB&&document.body.contains(lastB)&&lastB.isContentEditable)?lastB:b;if(!t.isContentEditable)return;if(t===lastB&&lastR&&t.contains(lastR.startContainer)){const s=getSelection();const r=lastR;r.deleteContents();const n=document.createTextNode(x);r.insertNode(n);r.setStartAfter(n);r.collapse(true);s.removeAllRanges();s.addRange(r);lastR=r.cloneRange();}else{const v=t.innerText;t.innerText=v.includes('(emoji)')?v.replace('(emoji)',x):v.replace(/\s*$/,'')+' '+x;}count();place();}
const PB=['👩','👨','🧑','👱‍♀️','👱‍♂️','👩‍🦱','👨‍🦱','👩‍🦰'],TN=['🏻','🏼','🏽','🏾','🏿'];let TONE='🏼';
function tone(s){const c=[...s];return c[0]+TONE+c.slice(1).join('');}
function emos(r,b,m){const old=r.querySelector('.emos');document.querySelectorAll('.emos').forEach(e=>e.remove());if(old)return;const p=document.createElement('div');p.className='emos';
const add=(x,f)=>{const s=document.createElement('span');s.textContent=x;s.setAttribute('role','button');s.addEventListener('pointerdown',e=>e.preventDefault());s.onclick=f||(()=>ins(b,s.textContent));p.appendChild(s);return s;};
(b.dataset.emo||DEF).split(',').map(x=>x.trim()).filter(Boolean).slice(0,16).forEach(x=>add(x));
const ppl=(b.dataset.ppl?b.dataset.ppl.split(',').map(x=>x.trim()).filter(Boolean).slice(0,8):PB).map(x=>{const s=add(tone(x));s.dataset.base=x;return s;});
const tw=document.createElement('div');tw.className='tones';p.appendChild(tw);
TN.forEach(t=>{const s=document.createElement('span');s.textContent='✋'+t;s.setAttribute('role','button');s.setAttribute('aria-label','Couleur de peau');if(t===TONE)s.className='on';s.addEventListener('pointerdown',e=>e.preventDefault());
s.onclick=()=>{TONE=t;tw.querySelectorAll('span').forEach(z=>z.classList.toggle('on',z===s));ppl.forEach(z=>z.textContent=tone(z.dataset.base));};tw.appendChild(s);});
r.appendChild(p);place();}
function sync(ph){ph.querySelectorAll('.add.sm,.emo,.emos').forEach(e=>e.remove());ph.querySelectorAll('.row').forEach(r=>{if(!r.querySelector('.l'))return;ctlize(r);const s=document.createElement('button');s.className='add sm';s.type='button';s.setAttribute('aria-label','Ajouter une bulle ici');s.innerHTML='<i class="ti ti-plus" aria-hidden="true"></i>';s.onclick=()=>addAt(s);r.appendChild(s);const b=r.querySelector('.l');const m=document.createElement('button');m.className='emo';m.type='button';m.setAttribute('aria-label','Choisir un emoji');m.innerHTML='<i class="ti ti-mood-smile" aria-hidden="true"></i>';m.addEventListener('pointerdown',e=>e.preventDefault());m.onclick=()=>emos(r,b,m);r.appendChild(m);});place();}
function wire(b){b.addEventListener('input',()=>{count();place();});const x=b.parentNode.querySelector('.x');if(!x)return;
x.onclick=()=>{if(b.dataset.added){const ph=b.closest('.ph');b.parentNode.remove();renum(ph);sync(ph);}else{const r=b.classList.toggle('rm');if(r)b.innerText=b.dataset.o;b.contentEditable=r?'false':'true';
x.innerHTML=r?'<i class="ti ti-arrow-back-up" aria-hidden="true"></i>':'<i class="ti ti-x" aria-hidden="true"></i>';x.setAttribute('aria-label',r?'Remettre cette bulle':'Retirer cette bulle');place();}count();};}
function addAt(btn){const ph=btn.closest('.ph');const row=document.createElement('div');row.className='row';
row.innerHTML='<span class="n"></span><div class="b l new" contenteditable="true" data-id="'+ph.dataset.ph+'.0 · ajoutée" data-added="1"></div><button class="x" type="button" aria-label="Supprimer cette bulle"><i class="ti ti-x" aria-hidden="true"></i></button>';
btn.parentNode.parentNode.insertBefore(row,btn.parentNode.nextSibling);
const b=row.querySelector('.l');b.dataset.o='';bs.push(b);renum(ph);sync(ph);wire(b);b.focus();count();}
document.querySelectorAll('.ph').forEach(sync);
bs.forEach(wire);
window.addEventListener('resize',place);setTimeout(place,300);
document.getElementById('send').onclick=()=>{const ch=live().filter(changed);
const sj=document.querySelector('[data-sujet]');let m=(sj?sj.dataset.sujet:'Messenger display')+'.\n';
document.querySelectorAll('.ph').forEach(ph=>{const t=ph.parentNode.querySelector('.cmp div').innerText.trim();if(t)m+='\nTéléphone '+ph.dataset.ph+' — remarque : '+t+'\n';});
moved().forEach(ph=>{m+='\nTéléphone '+ph.dataset.ph+' — nouvel ordre, n° d\'origine : '+[...ph.querySelectorAll('.l')].map(b=>b.dataset.added?'nouvelle':b.dataset.oid).join(' → ')+'\n';});
const rt=rem.innerText.trim();
if(!ch.length&&!moved().length)m+='Aucune bulle modifiée.';
else if(ch.length){m+='Mes corrections :\n';ch.forEach(b=>{if(b.classList.contains('rm'))m+='\n'+b.dataset.id+' : retirée\n';else m+='\n'+b.dataset.id+(b.dataset.added?' (nouvelle bulle)':'')+' :\n'+b.innerText.trim()+'\n';});m+='\nLe reste est validé tel quel.';}
if(rt)m+='\n\nMes remarques :\n'+rt;
sendPrompt(m);};
count();
