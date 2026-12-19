export const steps = ['Приняли заявку', 'Подбираем товары', 'Выставили счёт', 'Готовим отгрузку'];
export const states = [
  { title: 'Заявка принята', text: 'Мы получили список товаров. Следующий шаг — подбор предложений поставщиков.', next: 'Сейчас от вас ничего не требуется.', payment: 'Счёт ещё не выставлен' },
  { title: 'Идёт подбор', text: 'Предложения по девяти товарам уже есть. По одной позиции ещё уточняем наличие и условия.', next: 'Следующий шаг: подготовим счёт по подобранным позициям. Пока действий от вас не требуется.', payment: 'Счёт ещё не выставлен' },
  { title: 'Счёт готов', text: 'Счёт выставлен на девять подобранных позиций. Десятая позиция остаётся в подборе и не включена в счёт.', next: 'Следующий шаг: скачайте счёт. В учебном режиме оплачивать его не нужно.', payment: 'Ожидает оплаты' },
  { title: 'Готовим отгрузку', text: 'Оплата за девять позиций подтверждена в этом сценарии. Готовим эти товары к отправке.', next: 'Следующий шаг: сообщим дату отгрузки. Оставшаяся позиция по-прежнему в подборе.', payment: 'Оплачено' }
];
export const money = n => n == null ? '—' : new Intl.NumberFormat('ru-RU',{style:'currency',currency:'RUB',maximumFractionDigits:n%100 ? 2 : 0}).format(n/100);
export function positions(order, phase) {
  return phase === 0 ? order.items.map(i=>({...i,supplierName:null,supplierSku:null,unitPriceKopecks:null,lineTotalKopecks:null,shippingEta:null,status:'pending'})) : order.items;
}
export function summarize(items) {
  return { total:items.reduce((n,i)=>n+(i.lineTotalKopecks??0),0), matched:items.filter(i=>i.status==='matched').length, pending:items.filter(i=>i.status==='pending').length };
}
