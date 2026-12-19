import { steps, states, money, positions, summarize } from './model.js';
const get = id => document.getElementById(id);
const put = (id,text) => { get(id).textContent=text; };
function el(tag, txt, cls){const e=document.createElement(tag);if(txt!=null)e.textContent=txt;if(cls)e.className=cls;return e;}
function render(order){
  const phase = Number(get('scenario').value), state=states[phase], items=positions(order,phase), {total,matched,pending}=summarize(items);
  put('number',order.number); put('status-title',state.title); put('status-description',state.text); put('payment',state.payment); put('next',state.next);
  put('invoice-title',phase<2?'Предварительная сумма':phase===2?'К оплате':'Сумма счёта');
  put('total',matched?money(total):'—'); put('total-caption',matched?'По оценённым позициям; итог заявки может измениться.':'Сумма появится после подбора товаров.');
  put('count',String(items.length)); put('goods-summary', 'Подобрано: '+matched+' из '+items.length+' · В подборе: '+pending+'.');
  get('steps').replaceChildren(...steps.map((s,i)=>{const li=el('li',null,i===phase?'current':i<phase?'done':'');if(i===phase)li.setAttribute('aria-current','step');li.append(el('span',i<phase?'✓':String(i+1),'step-dot'),el('span',s));return li;}));
  const mode=get('filter').value, visible=items.filter(i=>mode==='all'||i.status===mode);
  get('empty').hidden=visible.length>0;get('table').hidden=visible.length===0;
  get('rows').replaceChildren(...visible.map(item=>{
    const tr=el('tr',null,item.status==='pending'?'waiting':'');
    const name=el('th');name.scope='row';name.append(el('span',item.clientName,'customer'), el('span',item.supplierName??'Подбираем предложение',item.supplierName?'supplier':'pending'),...(item.supplierSku?[el('span','Арт. '+item.supplierSku,'sku')]:[]));
    tr.append(name);
    for(const [caption,value] of [['Количество',item.quantity+' '+item.unit],['Цена за ед.',money(item.unitPriceKopecks)],['Сумма',money(item.lineTotalKopecks)],['Срок отгрузки',item.shippingEta??'Уточняется']]) {const td=el('td',value);td.dataset.label=caption;tr.append(td);}
    return tr;
  }));
}
try{
  const response=await fetch('./data/order.json'); if(!response.ok)throw Error('data');
  const order=await response.json(), p=order.payer;
  for(const [label,value] of [['Плательщик',p.name],['ИНН',p.inn],['КПП',p.kpp],['Адрес',p.address],['Эл. почта',p.email]]) get('payer').append(el('dt',label),el('dd',value));
  for(const id of ['scenario','filter'])get(id).addEventListener('change',()=>render(order));render(order);
} catch {get('error').hidden=false;}
