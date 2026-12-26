const KEY='kurs-v1', $=s=>document.querySelector(s);
const CATS={base:'База / Рутина',body:'Тело',sober:'Трезвость',money:'Заработок'};
const DIFF={1:[10,5,2],2:[20,10,4],3:[35,18,6]}; // XP, штраф XP, очки характеристики

const TIPS=(`Выпей стакан воды сразу после подъёма, до кофе.
Вставай в одно и то же время, включая выходные: это настраивает сон.
Выйди на дневной свет в первый час после пробуждения.
Последний кофе — не позже чем за 8 часов до сна.
Убери телефон из кровати и купи обычный будильник.
Проветри комнату перед сном, спать лучше в прохладе.
В каждый приём пищи добавь белок: яйца, творог, рыбу, курицу или бобовые.
Половина тарелки — овощи. Замороженные тоже годятся.
Не ходи в магазин голодным.
Приготовь еду на два дня вперёд.
После еды пройдись 10 минут.
Каждые 50 минут сидения вставай на 3 минуты.
20 минут ходьбы лучше отменённой часовой тренировки.
Тренируй всё тело минимум два раза в неделю.
Перед нагрузкой разминайся 5 минут.
Боль в суставе — повод остановиться и сменить упражнение.
Повышай нагрузку понемногу: по паре повторов в неделю.
Тяга обычно приходит волной. Отложи решение на 15 минут.
Проверь перед срывом: ты голоден, зол, одинок или устал?
Держи дома безалкогольный напиток, который тебе нравится.
Заранее реши, что закажешь в компании.
Медленный выдох вдвое длиннее вдоха помогает успокоиться.
Дневной сон ограничь 20–30 минутами.
За час до сна приглуши свет.
Чисти зубы дважды в день и пользуйся нитью вечером.
Правило 20-20-20: раз в 20 минут смотри вдаль 20 секунд.
Если долго нет сил или сна, сходи к врачу и сдай анализы.
Не лечи плохое настроение сладким на голодный желудок: сначала поешь.
Вечером приготовь одежду и сумку на утро.
Записывай, после чего чувствуешь себя лучше, и повторяй это.
Сначала одно главное дело дня, потом переписки.
Задачу меньше двух минут делай сразу.
Большую задачу начни с действия на 5 минут.
Пропустил день — не пропускай второй.
Обещай меньше, но выполняй всё.
Веди учёт всех расходов хотя бы месяц.
Откладывай часть дохода в день получения, а не что останется.
Собирай подушку на 3–6 месяцев расходов.
Не бери в долг на вещи, которые дешевеют.
Крупную покупку отложи на 48 часов.
Не вкладывайся в то, что не можешь объяснить за минуту.
Гарантированный быстрый доход — почти всегда обман.
Платят за решённую проблему: спроси, что у человека болит.
Покажи черновую работу сейчас, а не идеальную через полгода.
Договорённости о работе фиксируй письменно: объём, срок, цена.
Десять отправленных предложений дают больше, чем ещё один курс.
Отказ клиента — данные. Спроси причину.
Держись людей, рядом с которыми не стыдно расти.
Друг, который уважает тебя, примет ответ «не пью».
Не объясняй долго свои границы: «нет, спасибо» достаточно.
Раз в неделю напиши или позвони тому, кто тебе важен.
Проси совета у тех, кто уже сделал то, что ты хочешь.
Признай ошибку сразу и предложи, как исправить.
После ошибки запиши: что случилось, почему, что изменить.
Не принимай важных решений злым, пьяным или невыспавшимся.
Отключи все уведомления, кроме людей.
Работая, убирай телефон в другую комнату.
Одна цель по деньгам на месяц лучше пяти размытых.
Сравнивай себя с собой месяц назад.
Убери препятствия для полезного и добавь их вредному.`).split('\n');

const BR=[
['Отказ от алкоголя',['Убрать алкоголь из дома и определить триггеры','Записать причины отказа','Выбрать человека, которому можно написать при тяге','3 дня без алкоголя|3','7 дней без алкоголя|7','14 дней без алкоголя|14','Придумать замену на вечер пятницы','30 дней без алкоголя|30','Отказ в компании без оправданий','60 дней без алкоголя|60','90 дней без алкоголя|90','Полгода без алкоголя|180','Год без алкоголя|365']],
['Тело и упражнения',['Разминка 5 минут, 3 дня подряд','Прогулка 30 минут, 5 раз за неделю','10 приседаний, 10 отжиманий от стола, планка 20 сек','10 отжиманий (можно с колен), 20 приседаний, планка 30 сек','3 тренировки за неделю по 2 круга','2 недели по 3 тренировки без пропусков','3 подхода: отжимания, приседания, выпады, планка 45 сек','Добавить тяги: турник или рюкзак с грузом','20 отжиманий подряд и планка 90 сек','Месяц тренировок с записью повторов и ростом нагрузки']],
['Заработок',['Выписать навыки и свободные часы в неделю','Выбрать одно направление на 90 дней','Найти 10 реальных вакансий или заказов и выписать требования','20 часов изучения и практики','Сделать 1 учебную работу для портфолио','Собрать 3 работы в портфолио','Составить предложение: кому, что, срок, цена','Отправить 10 откликов или предложений','Отправить ещё 20, улучшая по ответам','Выполнить первый оплаченный заказ','Получить отзыв и повторный заказ','Доход 3 месяца подряд']]];

const pad=n=>String(n).padStart(2,'0');
const key=(d=new Date())=>`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
const date=k=>{const[y,m,d]=k.split('-').map(Number);return new Date(y,m-1,d)};
const next=(k,n=1)=>{const d=date(k);d.setDate(d.getDate()+n);return key(d)};
const esc=s=>String(s).replace(/[&<>"']/g,c=>`&#${c.charCodeAt(0)};`);
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,6);
const clamp=v=>Math.max(0,Math.min(100,v));
const tipIndex=k=>{const d=date(k);return (Math.round(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5)*37)%TIPS.length};

function fresh(){
 const k=key(), t=(title,cat,diff=1)=>({id:uid(),title,cat,diff,req:true,type:'daily',from:k});
 return {name:'Я',avatar:'Я',xp:0,total:0,stats:{base:20,body:20,sober:20,money:20},
 tasks:[t('Поесть нормально','base'),t('Принять душ','base'),t('Прогулка','body'),t('Выпить воды','base'),t('Лечь спать вовремя','base',2),t('День без алкоголя (отметить вечером)','sober',3)],
 log:{},last:k,soberFrom:Date.now(),bestSober:0,streak:0,best:0,relapses:[],until:0,
 reasons:['Ясная голова по утрам','Деньги остаются у меня','Я держу слово перед собой'],
 branches:BR.map(([name,s])=>({name,steps:s.map(x=>{const[title,days]=x.split('|');return{title,days:+days||0,done:''}})}))};
}
let S,broken=false;
try{const raw=localStorage.getItem(KEY);S=raw?JSON.parse(raw):fresh()}catch(e){S=fresh();broken=true}
const save=()=>{if(broken)return;try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){alert('Не удалось сохранить. Сделай экспорт данных.')}};

const day=k=>S.log[k]||(S.log[k]={done:{},gain:0,loss:0,tip:tipIndex(k)});
const tasksFor=k=>S.tasks.filter(t=>t.type==='daily'?t.from<=k:t.type==='date'?t.date===k:!t.doneOn||t.doneOn===k);
const soberDays=()=>Math.max(0,Math.floor((Date.now()-S.soberFrom)/864e5));
const level=()=>Math.floor(S.xp/100)+1;

function rollover(){
 const today=key(); let report='';
 while(S.last<today){
  const k=S.last,l=day(k);
  l.items=tasksFor(k).map(t=>({title:t.title,cat:t.cat,req:t.req,diff:t.diff,done:!!l.done[t.id]}));
  for(const i of l.items) if(i.req&&!i.done&&!(l.rel&&i.cat==='sober')){
   const p=DIFF[i.diff][1];l.loss+=Math.min(p,S.xp);S.xp=Math.max(0,S.xp-p);S.stats[i.cat]=clamp(S.stats[i.cat]-DIFF[i.diff][2]);
  }
  const req=l.items.filter(i=>i.req), ok=req.filter(i=>i.done).length;
  l.rate=req.length?ok/req.length:1;
  if(!l.rel&&req.length&&ok===req.length){S.streak++;S.best=Math.max(S.best,S.streak)}else if(req.length||l.rel)S.streak=0;
  if(k===next(today,-1)) report=k;
  S.last=next(k);
 }
 day(today);S.bestSober=Math.max(S.bestSober,soberDays());
 S.branches[0].steps.forEach((s,i,a)=>{if(s.days&&!s.done&&soberDays()>=s.days&&(!i||a[i-1].done))complete(0,i)});
 save();
 if(report) modal(`<h2>Отчёт за вчера</h2>${summary(report)}<button class="wide main" data-a="close">Начать день</button>`);
}
function complete(b,i){
 S.branches[b].steps[i].done=key();const c=['sober','body','money'][b];
 S.xp+=30;S.total+=30;S.stats[c]=clamp(S.stats[c]+4);day(key()).gain+=30;
}
function toggle(id){
 const t=S.tasks.find(x=>x.id===id),l=day(key());if(!t||(l.rel&&t.cat==='sober'))return;
 if(l.done[id]){const[x,s]=l.done[id];S.xp=Math.max(0,S.xp-x);S.total-=x;S.stats[t.cat]=clamp(S.stats[t.cat]-s);l.gain-=x;delete l.done[id];delete t.doneOn}
 else{const[x,,p]=DIFF[t.diff],s=clamp(S.stats[t.cat]+p)-S.stats[t.cat];S.xp+=x;S.total+=x;S.stats[t.cat]+=s;l.gain+=x;l.done[id]=[x,s];if(t.type==='once')t.doneOn=key()}
}
function summary(k){
 const l=S.log[k];if(!l)return'<p class="mute">Нет записей за этот день.</p>';
 const items=l.items||tasksFor(k).map(t=>({...t,done:!!l.done[t.id]}));
 return `<p>Получено <b>+${l.gain} XP</b>, потеряно <b>−${l.loss} XP</b></p>${l.rel?`<p style="color:var(--bad)">Срыв: ${esc(l.rel)}</p>`:''}
 ${items.map(i=>`<div class="row"><span>${i.done?'✓':'✕'}</span><span class="grow">${esc(i.title)}</span><small>${i.done?'выполнено':k===key()?'в процессе':i.req?'провалено':'без штрафа'}</small></div>`).join('')}
 <p class="mute">Совет дня: ${esc(TIPS[l.tip]||'')}</p>`;
}

let tab='today',month=new Date(),shown=key();
const bar=v=>`<div class="bar"><i style="width:${clamp(v)}%"></i></div>`;
const row=(t,l)=>`<div class="row"><button class="check ${l.done[t.id]?'on':''}" data-a="tick" data-i="${esc(t.id)}" aria-label="Выполнено">${l.done[t.id]?'✓':''}</button><div class="grow"><div class="${l.done[t.id]?'done':''}">${esc(t.title)}</div><small>${CATS[t.cat]}, +${DIFF[t.diff][0]} XP${t.req?'':', по желанию'}</small></div><button class="icon" data-a="edit" data-i="${esc(t.id)}" aria-label="Изменить">•••</button></div>`;

const V={
today(){
 const l=day(key()),all=tasksFor(key()),base=all.filter(t=>t.type==='daily'&&t.cat==='base'),mine=all.filter(t=>!base.includes(t));
 const list=a=>a.length?a.map(t=>row(t,l)).join(''):'<p class="mute">Пока пусто</p>';
 return `<div class="card"><div class="days">${soberDays()}</div><div>дней без алкоголя</div>
 <div class="ruler">${Array.from({length:30},(_,i)=>`<i class="${i<soberDays()?'on':''}"></i>`).join('')}</div>
 <div class="row"><b class="grow">Уровень ${level()}</b><small>${S.xp%100} / 100 XP</small></div>${bar(S.xp%100)}
 <button class="wide red" data-a="crave">Хочу выпить / Тяга</button></div>
 <h2>Совет дня</h2><div class="card">${TIPS[l.tip]}</div>
 <h2>Базовая рутина</h2><div class="card">${list(base)}</div>
 <h2>Активные шаги веток</h2><div class="card">${S.branches.map(b=>{const s=b.steps.find(s=>!s.done);return `<div class="row"><div class="grow">${s?esc(s.title):'Все шаги пройдены'}<br><small>${esc(b.name)}</small></div><button data-a="tab" data-i="branches">Открыть</button></div>`}).join('')}</div>
 <h2>Мои привычки и задачи</h2><div class="card">${list(mine)}</div><button class="wide main" data-a="add">+ Добавить</button>`;
},
branches(){
 return '<h1>Ветки</h1>'+S.branches.map((b,n)=>{const cur=b.steps.findIndex(s=>!s.done),done=b.steps.filter(s=>s.done).length;
 return `<h2>${esc(b.name)}</h2>${n?'':`<p class="mute">${soberDays()} дн. ${Math.floor((Date.now()-S.soberFrom)/36e5)%24} ч без алкоголя</p><button class="wide red" data-a="crave">Хочу выпить / Тяга</button><br><br>`}${bar(done/b.steps.length*100)}
 <div class="card">${b.steps.map((s,i)=>`<div class="row"><div class="grow ${s.done?'done':i!==cur?'mute':''}">${i+1}. ${esc(s.title)}</div>${i===cur?(s.days?`<small>${soberDays()} / ${s.days} дн.</small>`:`<button data-a="step" data-i="${n}:${i}">Готово</button>`):s.done?'✓':'<small>закрыто</small>'}</div>`).join('')}</div>
 <button class="wide" data-a="newstep" data-i="${n}">Добавить свой шаг</button>`}).join('');
},
calendar(){
 const y=month.getFullYear(),m=month.getMonth(),skip=(new Date(y,m,1).getDay()+6)%7;let cells='<span></span>'.repeat(skip);
 for(let d=1;d<=new Date(y,m+1,0).getDate();d++){const k=key(new Date(y,m,d)),l=S.log[k];
  const c=l&&l.items?(l.rate>=.85?'g':l.rate>=.4?'y':'r'):'';
  cells+=`<button class="${c} ${l&&l.rel?'rel':''} ${k===key()?'now':''}" data-a="day" data-i="${k}">${d}</button>`}
 return `<h1>Календарь</h1><div class="row"><button data-a="month" data-i="-1">‹</button><b class="grow" style="text-align:center">${month.toLocaleDateString('ru',{month:'long',year:'numeric'})}</b><button data-a="month" data-i="1">›</button></div>
 <div class="cal">${'Пн Вт Ср Чт Пт Сб Вс'.split(' ').map(x=>`<small>${x}</small>`).join('')}${cells}</div>
 <p class="mute">Зелёный — от 85% обязательного, жёлтый — от 40%, красный — меньше. Белая рамка с красным — срыв.</p>`;
},
hero(){
 const losses=Object.keys(S.log).filter(k=>S.log[k].loss).sort().reverse().slice(0,30);
 return `<h1>${esc(S.avatar)} ${esc(S.name)}</h1><div class="card">Уровень ${level()}, всего ${S.xp} XP<br><small>За всё время заработано ${S.total} XP</small>
 <p>Серия: ${S.streak}, лучшая: ${S.best}</p><p>Трезвость: ${soberDays()} дн., лучшая: ${Math.max(S.bestSober,soberDays())} дн.</p></div>
 <div class="card">${Object.entries(CATS).map(([c,n])=>`<div>${n}: ${S.stats[c]}</div>${bar(S.stats[c])}`).join('')}</div>
 <h2>Срывы</h2><div class="card">${S.relapses.slice().reverse().map(r=>`<div class="row"><div class="grow">${esc(r.why)}<br><small>${new Date(r.at).toLocaleString('ru')}</small></div></div>`).join('')||'<p class="mute">Срывов не записано</p>'}</div>
 <h2>Потери XP</h2><div class="card">${losses.map(k=>`<div class="row"><span class="grow">${date(k).toLocaleDateString('ru')}</span><b>−${S.log[k].loss}</b></div>`).join('')||'<p class="mute">Потерь нет</p>'}</div>
 <h2>Настройки</h2>${[['profile','Имя и аватар'],['reasons','Причины отказа от алкоголя'],['since','Дата начала трезвости'],['export','Экспорт данных (JSON)'],['import','Импорт данных (JSON)'],['reset','Полный сброс прогресса']].map(([a,t])=>`<button class="wide ${a==='reset'?'red':''}" data-a="${a}">${t}</button>`).join('')}`;
}};
function render(){
 $('#view').innerHTML=(broken?'<div class="card red">Сохранённые данные не читаются. Ничего не перезаписывается. Импортируй резервную копию.</div>':'')+V[tab]();
 $('#nav').innerHTML=[['today','Сегодня'],['branches','Ветки'],['calendar','Календарь'],['hero','Персонаж']].map(([k,n])=>`<button class="${k===tab?'on':''}" data-a="tab" data-i="${k}">${n}</button>`).join('');
}
function modal(h){$('#modal').innerHTML=`<div class="sheet">${h}</div>`;$('#modal').hidden=false}
const close=()=>{$('#modal').hidden=true};
const opts=(o,v)=>Object.entries(o).map(([k,n])=>`<option value="${k}" ${k==v?'selected':''}>${n}</option>`).join('');
function form(t){
 const v=t||{title:'',cat:'base',diff:1,req:true,type:'daily',date:key()};
 modal(`<h2>${t?'Изменить':'Добавить'}</h2><input id="ft" placeholder="Название" value="${esc(v.title)}">
 <select id="fy">${opts({daily:'Ежедневная привычка',date:'Задача на дату',once:'Разовый квест (без срока и штрафа)'},v.type)}</select>
 <input type="date" id="fd" value="${v.date||key()}" min="${key()}"><select id="fc">${opts(CATS,v.cat)}</select>
 <select id="fdf">${opts({1:'Лёгкая',2:'Средняя',3:'Сложная'},v.diff)}</select>
 <select id="fr">${opts({1:'Обязательная (штраф за пропуск)',0:'Необязательная'},v.req?1:0)}</select>
 <button class="wide main" data-a="savetask" data-i="${t?esc(t.id):''}">Сохранить</button>
 ${t?`<button class="wide red" data-a="del" data-i="${esc(t.id)}">Удалить</button>`:''}<button class="wide" data-a="close">Отмена</button>`);
}
function crave(){
 modal(`<h2>Тяга пройдёт. Действуй по порядку</h2>
 ${['Выпей большой стакан воды','Поешь что-нибудь','Уйди от алкоголя и выйди пройтись','Напиши или позвони человеку, которому доверяешь','Дыши: вдох 4 сек, выдох 8 сек, 10 раз'].map(x=>`<label class="row"><input type="checkbox" style="width:24px;height:24px;margin:0"><span class="grow">${x}</span></label>`).join('')}
 <div class="days" id="timer">15:00</div><button class="wide main" data-a="timer">Запустить 15 минут</button>
 <h2>Зачем я бросаю</h2>${S.reasons.map(r=>`<p>${esc(r)}</p>`).join('')}
 <p class="mute">Если после отказа появились дрожь, сильная потливость, судороги, спутанность или галлюцинации — срочно звони 112. Это опасно.</p>
 <button class="wide" data-a="close">Я справился, закрыть</button><button class="wide red" data-a="relapse">Произошёл срыв</button>`);
 tick();
}
function tick(){const e=$('#timer');if(!e||!S.until)return;const s=Math.max(0,Math.ceil((S.until-Date.now())/1000));e.textContent=s?`${pad(Math.floor(s/60))}:${pad(s%60)}`:'Готово'}

const A={
 tab:i=>{tab=i;scrollTo(0,0)}, tick:toggle, close,
 add:()=>form(), edit:i=>form(S.tasks.find(t=>t.id===i)),
 savetask:i=>{const title=$('#ft').value.trim();if(!title)return alert('Введи название');
  const type=$('#fy').value,l=day(key());if(i&&l.done[i])toggle(i);
  let t=S.tasks.find(x=>x.id===i);if(!t)S.tasks.push(t={id:uid(),from:key()});
  Object.assign(t,{title,type,date:$('#fd').value||key(),cat:$('#fc').value,diff:+$('#fdf').value,req:type!=='once'&&$('#fr').value==='1'});close()},
 del:i=>{if(confirm('Удалить задачу?')){S.tasks=S.tasks.filter(t=>t.id!==i);close()}},
 step:i=>{const[b,n]=i.split(':').map(Number);if(confirm('Шаг действительно выполнен?'))complete(b,n)},
 newstep:i=>{const title=(prompt('Название шага')||'').trim();if(title)S.branches[i].steps.push({title,days:0,done:''})},
 month:i=>{month=new Date(month.getFullYear(),month.getMonth()+ +i,1)},
 day:i=>modal(`<h2>${date(i).toLocaleDateString('ru',{day:'numeric',month:'long'})}</h2>${summary(i)}<button class="wide" data-a="close">Закрыть</button>`),
 crave,
 timer:()=>{S.until=Date.now()+9e5;tick()},
 relapse:()=>modal(`<h2>Запиши, что произошло</h2><p class="mute">Это не конец пути. Причина поможет увидеть триггер.</p><textarea id="why" rows="3" placeholder="Где, с кем, что чувствовал"></textarea><button class="wide red" data-a="confirmrel">Записать срыв</button><button class="wide" data-a="close">Отмена</button>`),
 confirmrel:()=>{const why=$('#why').value.trim();if(!why)return alert('Напиши причину хотя бы парой слов');
  const k=key(),l=day(k);tasksFor(k).forEach(t=>{if(t.cat==='sober'&&l.done[t.id])toggle(t.id)});
  S.bestSober=Math.max(S.bestSober,soberDays());S.soberFrom=Date.now();S.streak=0;
  l.loss+=Math.min(150,S.xp);S.xp=Math.max(0,S.xp-150);S.stats.sober=clamp(S.stats.sober-30);
  l.rel=l.rel?l.rel+'; '+why:why;S.relapses.push({at:Date.now(),why});close()},
 profile:()=>{const n=prompt('Имя',S.name);if(n)S.name=n.slice(0,30);const a=prompt('Эмодзи или инициалы',S.avatar);if(a)S.avatar=a.slice(0,4)},
 reasons:()=>modal(`<h2>Причины, по одной на строку</h2><textarea id="rs" rows="7">${esc(S.reasons.join('\n'))}</textarea><button class="wide main" data-a="savereasons">Сохранить</button><button class="wide" data-a="close">Отмена</button>`),
 savereasons:()=>{S.reasons=$('#rs').value.split('\n').filter(x=>x.trim());close()},
 since:()=>modal(`<h2>С какого дня не пьёшь</h2><input type="date" id="sd" max="${key()}" value="${key(new Date(S.soberFrom))}"><button class="wide main" data-a="savesince">Сохранить</button><button class="wide" data-a="close">Отмена</button>`),
 savesince:()=>{const v=$('#sd').value;if(v&&v<=key()){S.soberFrom=v===key()?Date.now():date(v).getTime();close()}},
 export:()=>{const f=new File([JSON.stringify(S,null,1)],`kurs-${key()}.json`,{type:'application/json'});
  if(navigator.canShare&&navigator.canShare({files:[f]}))navigator.share({files:[f]}).catch(()=>{});
  else{const a=document.createElement('a');a.href=URL.createObjectURL(f);a.download=f.name;a.click()}},
 import:()=>$('#file').click(),
 reset:()=>{if(confirm('Удалить весь прогресс?')&&prompt('Напиши СБРОС для подтверждения')==='СБРОС'){S=fresh();broken=false}}
};
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b)return;const a=b.dataset.a;
 if(!['close','timer','crave'].includes(a)&&key()!==shown){shown=key();close();rollover();render();return}
 A[a](b.dataset.i);
 if(!['timer','export','import','close','crave'].includes(a)){rollover_light();save();render()}else save()});
// автозакрытие шагов по дням после изменений даты трезвости
function rollover_light(){S.branches[0].steps.forEach((s,i,a)=>{if(s.days&&!s.done&&soberDays()>=s.days&&(!i||a[i-1].done))complete(0,i)})}
$('#file').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;
 try{const d=JSON.parse(await f.text());
  if(!d.stats||!Array.isArray(d.tasks)||!d.log||!Array.isArray(d.branches)||!d.last)throw 0;
  if(!confirm('Заменить текущие данные?'))return;S=d;broken=false;save();rollover();render()}
 catch(x){alert('Это не резервная копия приложения')}};
function wake(){if(key()!==shown){shown=key();close();rollover();render()}tick()}
document.addEventListener('visibilitychange',wake);setInterval(wake,1000);
rollover();render();
if('serviceWorker'in navigator)navigator.serviceWorker.register('sw.js');
