(() => {
"use strict";
const defaults={master:.8,sfx:.75,music:true,sounds:true,vibration:true,performance:false,language:"pt-BR"};
const skins=[
{id:"classic",name:"Clássico",rarity:"Comum",cost:0,desc:"O passarinho original.",tint:"#ffd34d",type:"classic"},
{id:"ghost",name:"Fantasma",rarity:"Raro",cost:35,desc:"Flutua entre as nuvens.",tint:"#b9f4ed",type:"ghost"},
{id:"robot",name:"Robô",rarity:"Raro",cost:55,desc:"Circuitos e precisão mecânica.",tint:"#9cc8d8",type:"robot"},
{id:"ninja",name:"Ninja",rarity:"Épico",cost:75,desc:"Silencioso e veloz.",tint:"#4b526f",type:"ninja"},
{id:"astronaut",name:"Astronauta",rarity:"Épico",cost:95,desc:"Pronto para voar pelo espaço.",tint:"#e5e8ee",type:"astronaut"},
{id:"fire",name:"Fênix",rarity:"Épico",cost:120,desc:"Renasce em uma trilha de fogo.",tint:"#f28a32",type:"fire"},
{id:"ice",name:"Glacial",rarity:"Épico",cost:140,desc:"Frio na aparência, preciso no voo.",tint:"#9eeaff",type:"ice"},
{id:"gold",name:"Dourado",rarity:"Lendário",cost:180,desc:"Um brilho digno de recordes.",tint:"#ffd84a",type:"gold"},
{id:"vampire",name:"Vampiro",rarity:"Lendário",cost:210,desc:"Dono da noite pixelada.",tint:"#b96b91",type:"vampire"},
{id:"cyber",name:"Cyber",rarity:"Lendário",cost:250,desc:"Tecnologia de outro mundo.",tint:"#53f0d0",type:"cyber"}];
const read=(k,f)=>{try{const v=localStorage.getItem(k);return v===null?f:JSON.parse(v)}catch(_){return f}};
const write=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(_){}};
const settings=()=>({...defaults,...read("flappy_settings",{})});
const saveSettings=v=>write("flappy_settings",v);
const profile=()=>{const p=read("flappy_profile",{coins:0,owned:["classic"],equipped:"classic"});if(!Array.isArray(p.owned))p.owned=["classic"];if(!p.owned.includes("classic"))p.owned.unshift("classic");if(!skins.some(s=>s.id===p.equipped)||!p.owned.includes(p.equipped))p.equipped="classic";p.coins=Math.max(0,Number(p.coins)||0);return p};
const saveProfile=p=>write("flappy_profile",p);
function spriteSheet(base,skin){const out=document.createElement("canvas");out.width=128;out.height=32;const c=out.getContext("2d");c.imageSmoothingEnabled=false;for(let f=0;f<4;f++){const x=f*32;c.drawImage(base,f*16,0,16,16,x+8,8,16,16);if(skin.id!=="classic"){c.globalCompositeOperation="source-atop";c.globalAlpha=skin.id==="ghost"?.62:.68;c.fillStyle=skin.tint;c.fillRect(x+8,8,16,16);c.globalAlpha=1;c.globalCompositeOperation="source-over"}const px=(a,b,w,h,col)=>{c.fillStyle=col;c.fillRect(x+a,b,w,h)};switch(skin.type){
case"ghost":px(12,5,9,3,"#dfffff");px(13,8,2,2,"#fff");px(20,8,2,2,"#fff");px(14,22,4,3,"#dfffff");px(21,22,4,3,"#dfffff");break;
case"robot":px(11,6,11,3,"#526b82");px(13,9,3,3,"#43fff1");px(19,9,3,3,"#43fff1");px(15,4,3,2,"#f6d65b");px(16,2,1,3,"#f6d65b");px(11,20,12,2,"#526b82");break;
case"ninja":px(9,7,17,4,"#25283a");px(23,8,7,2,"#d94b57");px(25,10,6,2,"#d94b57");px(13,10,3,2,"#fff");px(20,10,3,2,"#fff");break;
case"astronaut":px(10,5,15,3,"#fff");px(9,8,2,11,"#fff");px(24,8,2,11,"#fff");px(12,8,12,7,"#4d8da8");px(14,10,8,3,"#b8f7ff");px(12,20,12,3,"#fff");break;
case"fire":px(13,3,5,5,"#ffdf55");px(18,1,5,7,"#ff7a2f");px(11,7,4,4,"#ff7a2f");px(14,10,2,2,"#fff2a1");break;
case"ice":px(12,4,4,5,"#e9ffff");px(18,2,4,7,"#6bd9ff");px(22,6,4,5,"#e9ffff");px(13,9,2,3,"#fff");px(20,9,2,3,"#fff");break;
case"gold":px(12,4,4,5,"#fff3a0");px(15,1,3,5,"#fff3a0");px(19,4,4,5,"#fff3a0");px(12,7,12,2,"#c78a22");px(15,10,2,2,"#fff");px(21,10,2,2,"#fff");break;
case"vampire":px(10,8,17,4,"#39213e");px(9,12,5,10,"#7d294f");px(22,12,6,10,"#7d294f");px(14,13,2,3,"#fff");px(21,13,2,3,"#fff");px(18,18,2,3,"#fff");break;
case"cyber":px(10,8,17,5,"#174e60");px(12,9,12,2,"#64fff0");px(14,14,3,2,"#fff");px(21,14,3,2,"#fff");px(9,19,4,3,"#f15ad5");px(24,19,4,3,"#f15ad5");break;
}}return out}
window.GameSystems={defaults,skins,settings,saveSettings,profile,saveProfile,spriteSheet};
})();