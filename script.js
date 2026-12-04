const $=s=>document.querySelector(s);
const page=document.body.dataset.page;
const history=[
 {y:"1942",t:"Рождение завода",d:"3 апреля 1942 года Государственный комитет обороны принимает решение о строительстве завода на базе эвакуированного Мариупольского трубного. 20 октября завод выпускает первую продукцию."},
 {y:"1963",t:"Трубы большого диаметра",d:"Завод осваивает выпуск труб большого диаметра из двух полуцилиндров — технологии, которая позволила строить магистральные газопроводы."},
 {y:"1967",t:"Холоднокатаные трубы и вертолёты",d:"Начат выпуск холоднокатаных труб повышенной прочности и точности размеров, а также лонжеронов лопастей для вертолёта Ми-26."},
 {y:"1970–1980",t:"Мировой масштаб",d:"По данным открытых источников, ЧТПЗ становится крупнейшим в мире трубным предприятием: до 3,5 млн тонн труб в год."},
 {y:"2004–2008",t:"Расширение",d:"Завод приобретает Первоуральский новотрубный завод: сначала 57% акций, а в 2008 году — все оставшиеся."},
 {y:"Сегодня",t:"Современный ЧТПЗ",d:"Предприятие модернизирует цеха, внедряет автоматизацию и выпускает трубы для нефтегазовой отрасли, энергетики и строительства."}
];
const modes=[
 {n:"Бесшовная труба",s:[
  ["Заготовка","Стальную заготовку нагревают в печи до ковочной температуры, чтобы металл стал пластичным."],
  ["Прошивка","На прошивном стане в раскалённой заготовке образуется отверстие — получается толстостенная гильза."],
  ["Прокатка","Гильзу раскатывают на оправке, она вытягивается в трубу нужной длины и толщины стенки."],
  ["Калибровка","Калибровочный стан задаёт точный наружный диаметр трубы."],
  ["Контроль","Трубу проверяют ультразвуком и гидроиспытанием: она должна выдержать высокое давление."]]},
 {n:"Труба большого диаметра",s:[
  ["Стальной лист","Берут прочный листовой прокат, который прошёл входной контроль."],
  ["Формовка","Лист на прессе изгибают в цилиндр (или в два полуцилиндра, как с 1963 года)."],
  ["Сварка","Продольные швы заваривают автоматической сваркой под слоем флюса."],
  ["Экспандирование","Трубу расширяют изнутри — геометрия становится точной, а напряжения снимаются."],
  ["Контроль и покрытие","Швы просвечивают и проверяют ультразвуком, затем наносят антикоррозионное покрытие."]]}
];
const quiz=[
 {q:"В каком году основан ЧТПЗ?",a:["1932","1942","1963"],c:1},
 {q:"На базе какого завода создан ЧТПЗ?",a:["Мариупольского трубного","Магнитогорского комбината","Миасского автозавода"],c:0},
 {q:"Для какого вертолёта завод делал лонжероны лопастей?",a:["Ка-52","Ми-8","Ми-26"],c:2}
];

// Меню
const burger=$(".burger"),nav=$("#nav");
burger.onclick=()=>{const o=nav.classList.toggle("open");burger.setAttribute("aria-expanded",o);burger.textContent=o?"✕":"☰";document.body.style.overflow=o?"hidden":""};

// Вкладки
function tabs(box,items,label,out,render,cb){
 box.innerHTML="";
 items.forEach((it,i)=>{
  const b=document.createElement("button");
  b.textContent=label(it,i);
  b.onclick=()=>{[...box.children].forEach(x=>x.classList.remove("on"));b.classList.add("on");
   b.scrollIntoView({block:"nearest",inline:"center",behavior:"smooth"});
   out.innerHTML=render(it);cb&&cb(i)};
  box.appendChild(b);
 });
 box.children[0].click();
}
if(page==="history")tabs($("#tl-tabs"),history,h=>h.y,$("#tl-text"),h=>`<h3>${h.t}</h3><p>${h.d}</p>`);
if(page==="process")tabs($("#modes"),modes,m=>m.n,$("#step-text"),()=>"",i=>{
 tabs($("#steps"),modes[i].s,(s,k)=>`${k+1}. ${s[0]}`,$("#step-text"),s=>`<h3>${s[0]}</h3><p>${s[1]}</p>`,
  k=>$("#bar-fill").style.width=((k+1)/modes[i].s.length*100)+"%");
});

// Квиз
let qi=0,score=0;
function showQ(){
 const box=$("#quiz-box");
 if(qi>=quiz.length){
  box.innerHTML=`<h3>Результат: ${score} из ${quiz.length}</h3><p>${score===quiz.length?"Отлично, вы знаток ЧТПЗ!":"Загляните в раздел «История» и попробуйте ещё раз."}</p><br><button class="btn" id="again">Пройти заново</button>`;
  $("#again").onclick=()=>{qi=0;score=0;showQ()};return;
 }
 const q=quiz[qi];
 box.innerHTML=`<h3>Вопрос ${qi+1} из ${quiz.length}</h3><p>${q.q}</p>`;
 q.a.forEach((t,i)=>{
  const b=document.createElement("button");b.className="opt";b.textContent=t;
  b.onclick=()=>{
   box.querySelectorAll(".opt").forEach((o,j)=>{o.disabled=true;if(j===q.c)o.classList.add("ok")});
   if(i===q.c)score++;else b.classList.add("bad");
   setTimeout(()=>{qi++;showQ()},1100);
  };
  box.appendChild(b);
 });
}
if(page==="quiz")showQ();

// Счётчики и появление блоков
function count(el){
 const to=+el.dataset.count,plus=el.dataset.plus;let n=0;
 const step=Math.max(1,Math.ceil(to/60));
 const t=setInterval(()=>{n=Math.min(to,n+step);el.textContent=n+(n===to&&plus?"+":"");if(n===to)clearInterval(t)},25);
}
const io=new IntersectionObserver(es=>es.forEach(e=>{
 if(!e.isIntersecting)return;
 e.target.classList.add("in");
 e.target.querySelectorAll("[data-count]").forEach(count);
 io.unobserve(e.target);
}),{threshold:.15});
document.querySelectorAll(".sec").forEach(s=>{s.classList.add("rv");io.observe(s)});
