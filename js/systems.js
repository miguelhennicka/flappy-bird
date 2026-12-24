(() => {
"use strict";
const defaults={master:.8,sfx:.75,music:true,sounds:true,vibration:true,performance:false,reduceMotion:false,highContrast:false};
const skins=[
 {id:"courier",name:"Nilo, o Correio do Céu",rarity:"Raro",cost:0,desc:"Entregador das ilhas flutuantes. Nunca perde uma rota.",sprite:"assets/characters/sky-courier.png",story:"Nilo atravessa tempestades levando cartas entre cidades suspensas.",effect:"gold"},
 {id:"raven",name:"Morrow, o Corvo Lunar",rarity:"Épico",cost:80,desc:"Guardião das rotas noturnas, atento a cada estrela.",sprite:"assets/characters/moon-raven.png",story:"Morrow conhece atalhos que só aparecem depois do anoitecer.",effect:"violet"},
 {id:"ember",name:"Brasa, Raposa Solar",rarity:"Raro",cost:120,desc:"Uma pequena chama que nunca perde o rumo.",sprite:null,story:"Nascida no primeiro amanhecer do Mundo Vulcânico.",effect:"ember"},
 {id:"mistral",name:"Mistral, Gato das Nuvens",rarity:"Épico",cost:180,desc:"Leve como o vento e curioso como o céu.",sprite:null,story:"Dizem que dorme sobre nuvens e acorda em outros mundos.",effect:"mint"},
 {id:"nova",name:"Nova, Coruja Estelar",rarity:"Lendário",cost:260,desc:"Observa rotas invisíveis entre as estrelas.",sprite:null,story:"A última guardiã do mapa celeste.",effect:"cosmic"}
];
const read=(k,f)=>{try{const v=localStorage.getItem(k);return v===null?f:JSON.parse(v)}catch(_){return f}};
const write=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(_){}};
const settings=()=>({...defaults,...read("flappy_settings",{})});
const saveSettings=v=>write("flappy_settings",v);
const profile=()=>{
 const p=read("flappy_profile",{coins:0,owned:["courier"],equipped:"courier",level:1,xp:0,runs:0,totalScore:0,totalCoins:0,biomeBest:{},achievements:[]});
 if(!Array.isArray(p.owned))p.owned=["courier"];
 // Migrate old cosmetic IDs to the new, genuinely different character assets.
 if(p.owned.includes("classic")&&!p.owned.includes("courier"))p.owned.unshift("courier");
 p.owned=p.owned.filter(id=>skins.some(s=>s.id===id));
 if(!p.owned.includes("courier"))p.owned.unshift("courier");
 if(!skins.some(s=>s.id===p.equipped)||!p.owned.includes(p.equipped))p.equipped="courier";
 p.coins=Math.max(0,Number(p.coins)||0);p.xp=Math.max(0,Number(p.xp)||0);p.level=Math.max(1,Number(p.level)||1);
 p.runs=Math.max(0,Number(p.runs)||0);p.totalScore=Math.max(0,Number(p.totalScore)||0);p.totalCoins=Math.max(0,Number(p.totalCoins)||0);
 if(!p.biomeBest||typeof p.biomeBest!=="object")p.biomeBest={};if(!Array.isArray(p.achievements))p.achievements=[];
 return p;
};
const saveProfile=p=>write("flappy_profile",p);
window.GameSystems={defaults,skins,settings,saveSettings,profile,saveProfile};
})();