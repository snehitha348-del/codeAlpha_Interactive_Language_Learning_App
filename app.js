const KEY="wordpocket-v1";
let S={lang:"Spanish",known:{},days:[],scores:[]};
try{S={...S,...JSON.parse(localStorage.getItem(KEY))}}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const $=id=>document.getElementById(id);
const day=(d=new Date())=>`${d.getFullYear()}-${d.getMonth()+1}-${d.getDate()}`;
const items=()=>DATA[S.lang].c.flatMap((s,cat)=>s.split(";").map(x=>{const [w,p,t]=x.split("|");return{w,p,t,cat,id:S.lang+":"+w}}));
const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
let tab="Today",cat=-1,deck=[],i=0,flip=false,quiz=null,note="";

function el(tag,text,cls,fn){const e=document.createElement(tag);if(text!=null)e.textContent=text;if(cls)e.className=cls;if(fn)e.onclick=fn;return e}
function row(...k){const r=el("div",null,"row");r.append(...k);return r}
function speak(x){
 if(!window.speechSynthesis){note="Audio isn’t available in this browser. Use the written guide.";return render()}
 const u=new SpeechSynthesisUtterance(x.w);u.lang=DATA[S.lang].code;u.rate=.8;
 speechSynthesis.cancel();speechSynthesis.speak(u);
}
function start(){
 let pool=items().filter(x=>cat<0||x.cat===cat);
 if(tab==="Today"){
  // same order all day; unlearned cards come first
  const hash=s=>[...day()+s].reduce((h,c)=>(h*31+c.charCodeAt(0))>>>0,7);
  pool.sort((a,b)=>(!!S.known[a.id]-!!S.known[b.id])||hash(a.id)-hash(b.id));
  pool=pool.slice(0,8);
 }
 deck=pool;i=0;flip=false;quiz=null;render();
}
function mark(yes){
 const x=deck[i];if(yes)S.known[x.id]=1;else delete S.known[x.id];
 if(!S.days.includes(day()))S.days.push(day());
 save();i++;flip=false;render();
}
function chips(v){
 v.append(row(...["All",...CATS].map((n,k)=>{const b=el("button",n,"",()=>{cat=k-1;start()});b.setAttribute("aria-pressed",cat===k-1);return b})));
}
function cards(v){
 if(tab==="Practice")chips(v);
 else v.append(el("h2","Today’s lesson: 8 cards"));
 if(i>=deck.length){
  v.append(el("p","Lesson done. Take a quiz to check what stuck."),row(el("button","Take a quiz","primary",()=>go("Quiz")),el("button","Go through again","",start)));return;
 }
 const x=deck[i],c=el("button",null,"card",()=>{flip=!flip;render()});
 c.append(el("span",flip?x.t:x.w,"big"),el("span",flip?x.w+" ("+x.p+")":"Say it: "+x.p,"sub"));
 v.append(el("p",`${i+1} of ${deck.length}, ${CATS[x.cat]}. Tap the card to flip it.`),c,
  row(el("button","🔊 Listen","grow",()=>speak(x))),
  row(el("button","Still learning","grow",()=>mark(false)),el("button","I know this","grow primary",()=>mark(true))));
}
function newQuiz(){
 const all=items(),pool=all.filter(x=>cat<0||x.cat===cat);
 quiz={n:0,score:0,pick:null,qs:shuffle([...pool]).slice(0,8).map(x=>({x,opts:shuffle([x,...shuffle(all.filter(y=>y.cat===x.cat&&y!==x&&y.w!==x.w)).slice(0,3)])}))};
 render();
}
function quizView(v){
 if(!quiz){v.append(el("h2","Check your progress"),el("p","Choose a category, then answer up to 8 questions."));
  v.append(row(...["All",...CATS].map((n,k)=>{const b=el("button",n,"",()=>{cat=k-1;render()});b.setAttribute("aria-pressed",cat===k-1);return b})),el("button","Start quiz","primary",newQuiz));return}
 const q=quiz.qs[quiz.n];
 if(!q){v.append(el("h2",`You scored ${quiz.score} of ${quiz.qs.length}`),el("button","New quiz","primary",newQuiz));return}
 v.append(el("p",`Question ${quiz.n+1} of ${quiz.qs.length}. What does this mean?`),el("span",q.x.w,"big"),row(el("button","🔊 Listen","",()=>speak(q.x))));
 q.opts.forEach(o=>{
  const done=quiz.pick!==null;
  const mk=done&&o===q.x?"right":done&&o===quiz.pick?"wrong":"";
  v.append(el("button",(mk==="right"?"✓ ":mk==="wrong"?"✗ ":"")+o.t,"opt "+mk,()=>{
   if(quiz.pick!==null)return;quiz.pick=o;
   if(o===q.x)quiz.score++;else delete S.known[q.x.id];
   if(quiz.n===quiz.qs.length-1){S.scores.push({l:S.lang,d:day(),s:quiz.score,n:quiz.qs.length});if(!S.days.includes(day()))S.days.push(day())}
   save();render();
  }));
 });
 if(quiz.pick!==null)v.append(row(el("button",quiz.n===quiz.qs.length-1?"See score":"Next question","primary",()=>{quiz.n++;quiz.pick=null;render()})));
}
function progress(v){
 let d=new Date(),streak=0;
 if(!S.days.includes(day(d)))d.setDate(d.getDate()-1);
 while(S.days.includes(day(d))){streak++;d.setDate(d.getDate()-1)}
 v.append(el("h2",`${streak}-day streak`));
 CATS.forEach((n,k)=>{
  const a=items().filter(x=>x.cat===k),got=a.filter(x=>S.known[x.id]).length,p=el("progress");
  p.max=a.length;p.value=got;p.setAttribute("aria-label",n);
  v.append(el("div",`${n}: ${got} of ${a.length} learned`),p);
 });
 v.append(el("h2","Recent quizzes"));
 const l=S.scores.filter(s=>s.l===S.lang).slice(-5).reverse(),u=el("ul");
 l.forEach(s=>u.append(el("li",`${s.d}: ${s.s} of ${s.n}`)));
 v.append(l.length?u:el("p","No quizzes yet. Take one to see your scores here."),el("small","Progress is saved in this browser on this device."));
}
function go(t){tab=t;cat=-1;quiz=null;if(t==="Today"||t==="Practice")start();else render()}
function render(){
 $("nav").replaceChildren(...["Today","Practice","Quiz","Progress"].map(t=>{const b=el("button",t,"grow",()=>go(t));b.setAttribute("aria-pressed",t===tab);return b}));
 const v=$("view");v.replaceChildren();
 if(note)v.append(el("p",note));
 (tab==="Quiz"?quizView:tab==="Progress"?progress:cards)(v);
}
$("lang").append(...Object.keys(DATA).map(n=>el("option",n)));
if(!DATA[S.lang])S.lang="Spanish";
$("lang").value=S.lang;
$("lang").onchange=e=>{S.lang=e.target.value;save();go(tab)};
start();