import {CAPACITY,ISSUE,RESERVED,INITIAL,normalize,total,paginate,change} from './model.mjs';
import {articles} from './data.mjs';
const $=s=>document.querySelector(s);
const menu=$('[data-menu]'),nav=$('[data-nav]');menu.hidden=false;menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')!=='true';menu.setAttribute('aria-expanded',String(open));nav.dataset.open=String(open)});document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.dataset.open==='true'){menu.setAttribute('aria-expanded','false');nav.dataset.open='false';menu.focus()}});
const desk=$('[data-desk]');
if(desk){
 let list=normalize(INITIAL,articles);const board=$('[data-board]'),rows=[...document.querySelectorAll('[data-row]')],status=$('[data-status]'),choice=$('#article-choice'),add=$('[data-add]');
 const getRow=id=>rows.find(row=>row.dataset.row===id);
 function render(){
  const pages=total(list),used=pages+RESERVED,positioned=paginate(list);
  $('[data-budget]').textContent=used+' / '+ISSUE+' pages';
  $('[data-remaining]').textContent=String(CAPACITY-pages)+' editorial pages available';
  $('[data-meter]').value=used;
  $('[data-empty]').hidden=list.length!==0;
  for(const r of rows)r.hidden=!list.some(row=>row.id===r.dataset.row);
  positioned.forEach((row,i)=>{const r=getRow(row.id);board.append(r);r.querySelector('[data-range]').textContent='pp. '+row.first+'–'+row.last;r.querySelector('select[data-pages]').value=String(row.pages);r.querySelector('button[data-action=up]').disabled=i===0;r.querySelector('button[data-action=down]').disabled=i===list.length-1})
  for(const opt of choice.options)if(opt.value)opt.disabled=list.some(r=>r.id===opt.value);
  const current=[...choice.options].find(o=>o.value===choice.value);
  if(!current||current.disabled){const next=[...choice.options].find(o=>o.value&&!o.disabled);choice.value=next?next.value:''}
  add.disabled=!choice.value;
 }
 function apply(action,id,value,focus){const next=change(list,action,id,articles,value);list=next.list;render();status.textContent=next.error||({add:'Article added.',remove:'Article removed.',up:'Article moved earlier.',down:'Article moved later.',pages:'Page allocation changed.'})[action];if(focus){if(focus.disabled||action==='remove')add.disabled?choice.focus():add.focus();else focus.focus()}}
 add.addEventListener('click',()=>apply('add',choice.value));choice.addEventListener('input',()=>{add.disabled=!choice.value});
 for(const row of rows){for(const button of row.querySelectorAll('button[data-action]'))button.addEventListener('click',()=>apply(button.dataset.action,row.dataset.row,undefined,button));const select=row.querySelector('select[data-pages]');select.addEventListener('input',()=>apply('pages',row.dataset.row,Number(select.value),select))}
 $('[data-reset]').addEventListener('click',()=>{list=normalize(INITIAL,articles);render();status.textContent='Original issue restored.'});render();desk.hidden=false;
}
