const one=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)];
const menu=one('#menu'),nav=one('#nav');
function toggleMenu(open){nav.classList.toggle('open',open);menu.setAttribute('aria-expanded',open);menu.textContent=open?'Fechar':'Menu'}
menu.onclick=()=>toggleMenu(!nav.classList.contains('open'));
nav.onclick=()=>toggleMenu(false);
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){toggleMenu(false);menu.focus()}});
const covers=['hero','interior','comercial'];let slide=0;
function showSlide(delta){slide=(slide+delta+covers.length)%covers.length;one('#cover').src='/img/'+covers[slide]+'.webp';one('#cover').srcset='/img/'+covers[slide]+'-640.webp 640w, /img/'+covers[slide]+'.webp 1600w';one('#count').textContent='0'+(slide+1)+' / 03'}
one('#next').onclick=()=>showSlide(1);one('#prev').onclick=()=>showSlide(-1);
const form=one('form');
all('[data-service]').forEach(a=>a.onclick=()=>{form.elements.servico.value=a.dataset.service});
form.onsubmit=e=>{e.preventDefault();const f=form.elements;for(const field of [f.nome,f.cidade,f.descricao]){field.value=field.value.trim()}const digits=f.telefone.value.replace(/\D/g,'');f.telefone.setCustomValidity(/^\+?[\d ()-]+$/.test(f.telefone.value)&&digits.length>=10&&digits.length<=15?'':'Informe o WhatsApp com DDD.');if(!form.reportValidity())return;const msg=['Olá! Gostaria de solicitar um orçamento.','','Nome: '+f.nome.value,'WhatsApp: '+f.telefone.value,'Cidade: '+f.cidade.value,'Serviço: '+f.servico.value,'Descrição do projeto: '+f.descricao.value].join('\n');location.assign('https://wa.me/'+form.dataset.phone+'?text='+encodeURIComponent(msg))};
form.elements.telefone.oninput=e=>e.target.setCustomValidity('');
all('[data-filter]').forEach(b=>b.onclick=()=>{all('[data-filter]').forEach(x=>x.setAttribute('aria-pressed',x===b));all('.project').forEach(x=>x.hidden=b.dataset.filter!=='Todos'&&b.dataset.filter!==x.dataset.category)});
const dialog=one('dialog'),body=one('#dialogBody');
function openDialog(title,content){one('#dialogTitle').textContent=title;body.replaceChildren(content);dialog.showModal()}
all('.project').forEach(b=>b.onclick=()=>{const img=b.querySelector('img').cloneNode();img.loading='eager';openDialog(img.alt,img)});
one('#privacy').onclick=()=>openDialog('Política de privacidade',document.createTextNode('Os dados do formulário ficam no navegador até você continuar no WhatsApp. Ao abrir o WhatsApp, o nome, o telefone, a cidade e os detalhes informados seguem no link para revisão e envio. Este site não mantém um banco de dados de solicitações nem usa cookies de publicidade. A hospedagem pode tratar registros técnicos de acesso. WhatsApp e Instagram aplicam suas próprias políticas de privacidade. Para tratar dos seus dados com a G&D, utilize o contato indicado no rodapé.'));
one('#close').onclick=()=>dialog.close();
new IntersectionObserver(([e])=>one('.mobileCta').hidden=e.isIntersecting).observe(one('#contato'));
function onScroll(){const height=document.documentElement.scrollHeight-innerHeight;one('#progress').style.transform='scaleX('+Math.max(0,scrollY/height)+')';const active=all('main section[id]').filter(s=>s.getBoundingClientRect().top<innerHeight*.45).at(-1);all('nav a').forEach(a=>a.classList.toggle('current',a.hash==='#'+active?.id))}
addEventListener('scroll',onScroll,{passive:true});onScroll();
