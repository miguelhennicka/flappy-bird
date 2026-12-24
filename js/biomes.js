(() => {
"use strict";
const BIOMES = [
 {id:"vale",name:"VALE VERDE",from:0,sky:["#75d5ef","#d5f4dd"],far:"#78aeb0",near:"#477e68",accent:"#f8d77b",pipe:"#477c55",motif:"hills"},
 {id:"cidade",name:"CIDADE PIXEL",from:10,sky:["#f39b82","#514b79"],far:"#675d83",near:"#303957",accent:"#ffe08a",pipe:"#637b83",motif:"city"},
 {id:"floresta",name:"FLORESTA ENCANTADA",from:20,sky:["#243e55","#477b68"],far:"#355f5b",near:"#183e38",accent:"#b5f18d",pipe:"#537b53",motif:"forest"},
 {id:"deserto",name:"DESERTO ANTIGO",from:30,sky:["#f4bd75","#d87958"],far:"#d49a66",near:"#9d634d",accent:"#ffe7a0",pipe:"#a77b55",motif:"desert"},
 {id:"gelo",name:"REINO CONGELADO",from:40,sky:["#8bcce5","#e2f7fa"],far:"#91c3d5",near:"#527f9a",accent:"#d8ffff",pipe:"#73aabd",motif:"snow"},
 {id:"vulcao",name:"MUNDO VULCÂNICO",from:50,sky:["#542e4c","#e36a43"],far:"#6d4350",near:"#302b3b",accent:"#ffb348",pipe:"#77505a",motif:"volcano"},
 {id:"oceano",name:"OCEANO CELESTIAL",from:60,sky:["#60c5d7","#b6e9f1"],far:"#6aabc4",near:"#427a9d",accent:"#fff0a7",pipe:"#4c8b91",motif:"islands"},
 {id:"cyber",name:"CIDADE CYBERPUNK",from:70,sky:["#171a43","#653a82"],far:"#3a376b",near:"#20264e",accent:"#ff73d4",pipe:"#497c9d",motif:"neon"},
 {id:"espaco",name:"ESPAÇO SIDERAL",from:80,sky:["#101631","#292d61"],far:"#343a70",near:"#202448",accent:"#b8c7ff",pipe:"#656a9d",motif:"space"},
 {id:"cosmico",name:"DIMENSÃO CÓSMICA",from:90,sky:["#21153f","#a34f91"],far:"#62467e",near:"#33245b",accent:"#ffe4a6",pipe:"#8d5ca4",motif:"cosmic"}
];
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
function rect(c,x,y,w,h,color){c.fillStyle=color;c.fillRect(Math.round(x),Math.round(y),Math.ceil(w),Math.ceil(h))}
function cloud(c,x,y,s,col){rect(c,x,y+5*s,30*s,8*s,col);rect(c,x+7*s,y,13*s,13*s,col);rect(c,x+18*s,y+2*s,12*s,11*s,col);rect(c,x+3*s,y+10*s,29*s,4*s,col)}
function hills(c,w,h,y,color,phase,amp){for(let x=-80;x<w+100;x+=90){const xx=x-(phase%90);rect(c,xx,y,100, h-y,color);rect(c,xx+10,y-18*amp,54,22*amp,color);rect(c,xx+29,y-30*amp,30,20*amp,color)}}
function skyline(c,w,h,y,color,phase,lit){for(let x=-50;x<w+80;x+=44){const xx=x-(phase%44),bh=60+((Math.floor((x+50)/44)*37)%115);rect(c,xx,y-bh,38,bh,color);rect(c,xx+5,y-bh-7,28,7,color);for(let wy=y-bh+12;wy<y-8;wy+=16)for(let wx=xx+8;wx<xx+32;wx+=12)rect(c,wx,wy,5,7,lit)}}
function stars(c,w,h,t,color,count=55){for(let i=0;i<count;i++){const x=(i*97.31)%w,y=(i*53.17)%Math.max(1,h*.75);const blink=((Math.floor(t/350)+i)%5===0);rect(c,x,y,blink?3:2,blink?3:2,color)}}
function draw(c,o){
 const w=o.width,h=o.height,t=o.time||0,scroll=o.scroll||0,score=o.score||0,b=BIOMES.reduce((v,x)=>score>=x.from?x:v,BIOMES[0]);
 const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,b.sky[0]);g.addColorStop(1,b.sky[1]);c.fillStyle=g;c.fillRect(0,0,w,h);
 const y=h*.79,phase=scroll*.22;
 if(["espaco","cosmico","cyber","floresta"].includes(b.motif))stars(c,w,h,t,b.accent,b.motif==="cosmic"?95:45);
 if(b.motif==="hills"){cloud(c,(w*.08-phase*.3)%(w+80)-40,h*.16,.9,"#f4fff0");cloud(c,(w*.58-phase*.22)%(w+80)-40,h*.25,.65,"#f4fff0");hills(c,w,h,y*.83,b.far,phase*.35,.8);hills(c,w,h,y,b.near,phase,.55)}
 if(b.motif==="city"){rect(c,w*.78,h*.12,48,48,"#ffdb98");skyline(c,w,h,y*.92,b.far,phase*.45,"#ffd58b");skyline(c,w,h,y,b.near,phase*.9,"#8ce0cf");}
 if(b.motif==="forest"){hills(c,w,h,y*.88,b.far,phase*.4,1.2);for(let i=0;i<16;i++){const x=((i*83-phase*.75)%(w+70)+w+70)%(w+70)-35,th=75+(i*31%85);rect(c,x+13,y-th,8,th,"#5a493f");rect(c,x,y-th-28,34,36,i%2?"#285b50":"#34745c");rect(c,x+5,y-th-45,23,25,"#3c8a69");if(i%3===0)rect(c,x+12,y-th-22,5,5,b.accent)}}
 if(b.motif==="desert"){rect(c,w*.75,h*.13,58,58,"#fff0b0");for(let i=0;i<6;i++){const x=((i*125-phase*.45)%(w+140)+w+140)%(w+140)-70;rect(c,x,y-80-(i%3)*18,100,90,b.far);rect(c,x+18,y-96-(i%3)*18,60,20,b.far)};for(let i=0;i<5;i++){const x=((i*160-phase)%(w+90)+w+90)%(w+90)-40;rect(c,x,y-55,6,55,"#39785c");rect(c,x-12,y-42,12,6,"#39785c");rect(c,x-12,y-42,6,20,"#39785c");rect(c,x+5,y-35,12,6,"#39785c");rect(c,x+11,y-35,6,18,"#39785c")}}
 if(b.motif==="snow"){hills(c,w,h,y*.9,b.far,phase*.35,1.5);for(let i=0;i<12;i++){const x=((i*100-phase*.65)%(w+50)+w+50)%(w+50)-25;rect(c,x,y-90-(i%4)*22,5,90,"#315d70");rect(c,x-18,y-75-(i%4)*22,42,27,"#e6f7f8");rect(c,x-12,y-95-(i%4)*22,30,25,"#f7ffff")}for(let i=0;i<38;i++){const x=(i*71.7+t*.025)%w,yf=(i*43.9+t*.06)%h;rect(c,x,yf,2,4,"#efffff")}}
 if(b.motif==="volcano"){hills(c,w,h,y*.95,b.far,phase*.35,1.6);rect(c,w*.56,y-190,90,190,"#40313f");rect(c,w*.56+28,y-208,36,30,"#f17b42");rect(c,w*.56+34,y-202,25,8,"#ffd05e");for(let i=0;i<22;i++){const x=(i*61+t*.018)%w,yf=(i*37+t*.07)%h;rect(c,x,yf,3,3,i%2?"#ffb24a":"#f16d43")}}
 if(b.motif==="islands"){for(let i=0;i<6;i++){const x=((i*130-phase*.35)%(w+100)+w+100)%(w+100)-50,yf=h*.27+(i%3)*h*.13;rect(c,x,yf,75,12,b.far);rect(c,x+12,yf+12,50,9,"#8c705f");rect(c,x+28,yf-18,5,18,"#397c68");rect(c,x+12,yf-28,38,16,"#66a77d");}cloud(c,(w*.22-phase*.18)%(w+70)-30,h*.12,.9,"#eaffff");cloud(c,(w*.72-phase*.12)%(w+70)-30,h*.3,.7,"#eaffff")}
 if(b.motif==="neon"){skyline(c,w,h,y*.88,b.far,phase*.45,"#ff72cb");skyline(c,w,h,y,b.near,phase,"#58f5ed");for(let i=0;i<8;i++){const x=((i*87-phase)%(w+80)+w+80)%(w+80)-40;rect(c,x,y-120-(i%4)*23,3,75,b.accent)}}
 if(b.motif==="space"){rect(c,w*.68,h*.16,72,72,"#9a83cb");rect(c,w*.68+12,h*.16+8,60,58,"#d5a0c9");rect(c,w*.68+24,h*.16+14,40,42,"#edc0d2");for(let i=0;i<3;i++){const x=(i*170+80-phase*.15)%w;rect(c,x,h*.48+i*17,34,8,b.far);rect(c,x+8,h*.48+i*17+8,18,7,b.near)}}
 if(b.motif==="cosmic"){for(let i=0;i<7;i++){const x=(i*111+phase*.08)%w,yf=h*.18+(i%4)*h*.14;rect(c,x,yf,42,5,b.accent);rect(c,x+10,yf-18,22,40,b.far);rect(c,x+16,yf-28,12,8,b.accent)}}
 // Foreground ridge stays behind the gameplay obstacles; the ground is drawn last by the game.
 rect(c,0,y,w,h-y,b.near);
 // subtle pixel bands add depth without reducing the play area
 for(let i=0;i<Math.ceil(w/32);i++){const x=i*32-(scroll*.55%32);rect(c,x,y+10,14,3,b.far);rect(c,x+17,y+24,8,3,b.far)}
 return b;
}
window.SkyBiomes={list:BIOMES,at(score){return BIOMES.reduce((v,x)=>score>=x.from?x:v,BIOMES[0])},draw};
})();