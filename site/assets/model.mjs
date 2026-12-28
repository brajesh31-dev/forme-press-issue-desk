export const CAPACITY=20,RESERVED=4,ISSUE=24;
export const INITIAL=Object.freeze([{id:'margin',pages:6},{id:'sequence',pages:4},{id:'opening',pages:4}].map(Object.freeze));
export function allowedPages(value,fallback=2){return typeof value==='number'&&Number.isInteger(value)&&value>=2&&value<=8&&value%2===0?value:fallback}
export function total(entries){return entries.reduce((sum,row)=>sum+row.pages,0)}
export function normalize(entries,articles){
 const seen=new Set(),out=[];
 for(const row of Array.isArray(entries)?entries:[]){
  if(!row||seen.has(row.id))continue;
  const article=articles.find(a=>a.id===row.id);if(!article)continue;
  const pages=allowedPages(row.pages,allowedPages(article.pages));
  if(total(out)+pages>CAPACITY)continue;
  seen.add(row.id);out.push({id:row.id,pages})
 }
 return out
}
export function change(entries,action,id,articles,value){
 const list=normalize(entries,articles),index=list.findIndex(row=>row.id===id),article=articles.find(a=>a.id===id);
 if(!article)return {list,error:'Unknown article.'};
 if(action==='add'){if(index>=0)return {list,error:'Already included.'};const pages=allowedPages(article.pages);if(total(list)+pages>CAPACITY)return {list,error:'Not enough editorial pages.'};return {list:[...list,{id,pages}],error:''}}
 if(index<0)return {list,error:'Article not included.'};
 if(action==='remove')return {list:list.filter(row=>row.id!==id),error:''};
 if(action==='pages'){const pages=allowedPages(value,list[index].pages);if(total(list)-list[index].pages+pages>CAPACITY)return {list,error:'Not enough editorial pages.'};return {list:list.map(row=>row.id===id?{id,pages}:row),error:''}}
 if(action==='up'||action==='down'){const next=index+(action==='up'?-1:1);if(next<0||next>=list.length)return {list,error:'Already at the issue boundary.'};const out=[...list];[out[index],out[next]]=[out[next],out[index]];return {list:out,error:''}}
 return {list,error:'Unknown edit.'}
}
export function paginate(list){let start=3;return list.map(row=>{const first=start,last=first+row.pages-1;start=last+1;return {...row,first,last}})}
