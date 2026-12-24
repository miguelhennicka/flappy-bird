(() => {
"use strict";
const KEY="skyhop_progress_v1";
const DAILY=[
 {id:"daily-runs",title:"Aquecendo as asas",desc:"Jogue 3 partidas.",event:"runs",goal:3,coins:25,xp:35},
 {id:"daily-pipes",title:"Entre as nuvens",desc:"Atravesse 12 obstáculos.",event:"pipes",goal:12,coins:30,xp:40},
 {id:"daily-coins",title:"Caça ao tesouro",desc:"Colete 10 moedas em partidas.",event:"coins",goal:10,coins:35,xp:45}
];
const WEEKLY=[
 {id:"weekly-score",title:"Lenda dos céus",desc:"Some 120 pontos durante a semana.",event:"score",goal:120,coins:100,xp:130},
 {id:"weekly-runs",title:"Viajante incansável",desc:"Jogue 15 partidas durante a semana.",event:"runs",goal:15,coins:90,xp:110},
 {id:"weekly-coins",title:"Grande colecionador",desc:"Colete 50 moedas durante a semana.",event:"coins",goal:50,coins:110,xp:140}
];
const LOGIN_REWARDS=[15,20,25,30,40,55,80];
const RANKS=[
 {name:"Novato",xp:0,icon:"✦"},
 {name:"Aprendiz dos Céus",xp:100,icon:"✧"},
 {name:"Explorador",xp:250,icon:"🧭"},
 {name:"Viajante",xp:500,icon:"☁"},
 {name:"Piloto",xp:850,icon:"✈"},
 {name:"Especialista",xp:1300,icon:"★"},
 {name:"Mestre dos Ventos",xp:1900,icon:"❖"},
 {name:"Guardião dos Mundos",xp:2700,icon:"♜"},
 {name:"Lenda Celestial",xp:3700,icon:"♛"},
 {name:"Soberano Cósmico",xp:5000,icon:"✺"}
];
const read=()=>{try{return JSON.parse(localStorage.getItem(KEY))||{}}catch(_){return{}}};
const write=p=>{try{localStorage.setItem(KEY,JSON.stringify(p))}catch(_){}};
const dateKey=()=>new Date().toISOString().slice(0,10);
function weekKey(){const d=new Date();const x=new Date(Date.UTC(d.getUTCFullYear(),d.getUTCMonth(),d.getUTCDate()));x.setUTCDate(x.getUTCDate()+4-(x.getUTCDay()||7));const y=new Date(Date.UTC(x.getUTCFullYear(),0,1));const w=Math.ceil((((x-y)/86400000)+1)/7);return x.getUTCFullYear()+"-W"+String(w).padStart(2,"0")}
function fresh(){return{xp:0,coinsEarned:0,runs:0,totalScore:0,best:0,pipes:0,coins:0,unlockedRanks:["Novato"],daily:{period:dateKey(),progress:{},claimed:[]},weekly:{period:weekKey(),progress:{},claimed:[]},history:[]}}
function ensure(){const p={...fresh(),...read()};if(!p.login||typeof p.login!=="object")p.login={lastClaim:"",streak:0,totalClaims:0};if(!p.daily||p.daily.period!==dateKey())p.daily={period:dateKey(),progress:{},claimed:[]};if(!p.weekly||p.weekly.period!==weekKey())p.weekly={period:weekKey(),progress:{},claimed:[]};for(const k of ["progress","claimed"]) {if(!p.daily[k])p.daily[k]=k==="claimed"?[]:{};if(!p.weekly[k])p.weekly[k]=k==="claimed"?[]:{}}return p}
function rankFor(xp){let r=RANKS[0];for(const x of RANKS)if(xp>=x.xp)r=x;return r}
function nextRank(xp){return RANKS.find(x=>x.xp>xp)||null}
function save(p){write(p);return p}
function addEvent(event,amount=1){const p=ensure();for(const [period,defs] of [["daily",DAILY],["weekly",WEEKLY]])for(const m of defs)if(m.event===event)p[period].progress[m.id]=Math.min(m.goal,(p[period].progress[m.id]||0)+amount);save(p);return p}
function recordRun(score,coins,pipes){const p=ensure();p.runs++;p.totalScore+=Math.max(0,score);p.best=Math.max(p.best,score);p.coinsEarned+=Math.max(0,coins);p.pipes+=Math.max(0,pipes);p.xp+=Math.max(5,score*2);p.history.unshift({date:new Date().toISOString(),score,coins,pipes});p.history=p.history.slice(0,20);for(const [period,defs] of [["daily",DAILY],["weekly",WEEKLY]])for(const m of defs){let n=0;if(m.event==="runs")n=1;if(m.event==="score")n=score;if(m.event==="coins")n=coins;if(m.event==="pipes")n=pipes;p[period].progress[m.id]=Math.min(m.goal,(p[period].progress[m.id]||0)+n)}for(const r of RANKS)if(p.xp>=r.xp&&!p.unlockedRanks.includes(r.name))p.unlockedRanks.push(r.name);save(p);return p}
function claim(period,id){const p=ensure(),defs=period==="daily"?DAILY:WEEKLY,entry=defs.find(x=>x.id===id),bucket=p[period];if(!entry||bucket.claimed.includes(id)||(bucket.progress[id]||0)<entry.goal)return{ok:false,profile:p};bucket.claimed.push(id);p.coinsEarned+=entry.coins;p.xp+=entry.xp;for(const r of RANKS)if(p.xp>=r.xp&&!p.unlockedRanks.includes(r.name))p.unlockedRanks.push(r.name);save(p);return{ok:true,coins:entry.coins,xp:entry.xp,profile:p}}
function loginStatus(){const p=ensure(),today=dateKey();if(p.login.lastClaim===today)return{claimed:true,streak:p.login.streak||1,reward:0};const yesterday=new Date(Date.now()-86400000).toISOString().slice(0,10);const streak=p.login.lastClaim===yesterday?(p.login.streak||0)+1:1;return{claimed:false,streak,reward:LOGIN_REWARDS[(streak-1)%LOGIN_REWARDS.length]};}
function claimLogin(){const p=ensure(),s=loginStatus();if(s.claimed)return{ok:false,...s};p.login={lastClaim:dateKey(),streak:s.streak,totalClaims:(p.login.totalClaims||0)+1};p.coinsEarned+=s.reward;p.xp+=s.reward;for(const r of RANKS)if(p.xp>=r.xp&&!p.unlockedRanks.includes(r.name))p.unlockedRanks.push(r.name);save(p);return{ok:true,coins:s.reward,xp:s.reward,streak:s.streak,profile:p};}
function leaderboard(){const p=ensure();return[{name:"Você",score:p.best,rank:rankFor(p.xp).name,updated:"Recorde pessoal"}].sort((a,b)=>b.score-a.score).slice(0,10)}
window.SkyProgression={daily:DAILY,weekly:WEEKLY,ranks:RANKS,profile:ensure,rankFor,nextRank,addEvent,recordRun,claim,leaderboard,loginStatus,claimLogin};
})();