(() => {
"use strict";
const palettes={
 ember:{body:"#d95b36",light:"#ffb34f",dark:"#74364a",wing:"#f58a3d",eye:"#fff4d6",beak:"#ffe07a",tail:"#a83f37"},
 mistral:{body:"#8acbd0",light:"#e1fff0",dark:"#477b91",wing:"#b7e8dc",eye:"#20364a",beak:"#f3b85d",tail:"#5c9eaa"},
 nova:{body:"#6a5ca8",light:"#c7b7ff",dark:"#302b60",wing:"#9788dc",eye:"#fff5c9",beak:"#ffd45a",tail:"#453b83"}
};
function px(c,x,y,w,h,col,s){c.fillStyle=col;c.fillRect(Math.round(x*s),Math.round(y*s),Math.ceil(w*s),Math.ceil(h*s))}
function draw(c,id,x,y,s,t,dead=false){
 const p=palettes[id]||palettes.ember,flap=dead?0:Math.sin(t/72),bob=dead?0:Math.sin(t/170)*1.4;
 c.save();c.translate(x,y+bob*s);c.imageSmoothingEnabled=false;
 // tail feathers / ears
 if(id==="ember"){px(c,-17,0,8,5,p.dark,s);px(c,-21,-3,7,5,p.light,s);px(c,-16,5,7,4,p.body,s);px(c,5,-13,5,8,p.dark,s);px(c,12,-12,5,8,p.dark,s);}
 if(id==="mistral"){px(c,-17,1,8,5,p.dark,s);px(c,-20,-3,7,5,p.light,s);px(c,-14,5,6,4,p.body,s);px(c,-10,-16,7,9,p.dark,s);px(c,7,-16,7,9,p.dark,s);}
 if(id==="nova"){px(c,-18,1,8,5,p.dark,s);px(c,-20,-3,7,5,p.light,s);px(c,-14,5,6,4,p.body,s);px(c,-9,-16,7,8,p.light,s);px(c,6,-16,7,8,p.light,s);}
 // body
 px(c,-14,-10,28,22,p.dark,s);px(c,-12,-12,25,22,p.body,s);px(c,-9,-9,18,15,p.light,s);px(c,-4,1,13,7,p.body,s);
 // animated wings
 const wy=flap>0?-12:-3,wh=flap>0?8:13;px(c,-8,wy,17,wh,p.dark,s);px(c,-7,wy+1,14,wh-3,p.wing,s);px(c,-5,wy+3+Math.max(0,flap)*2,9,3,p.light,s);
 // head, face, eye
 px(c,3,-17,17,15,p.dark,s);px(c,4,-18,15,13,p.body,s);px(c,7,-15,10,7,p.light,s);px(c,13,-13,3,4,p.eye,s);px(c,14,-12,1,2,"#17283d",s);
 px(c,19,-9,8,5,p.beak,s);px(c,20,-8,6,2,"#fff0b5",s);
 if(id==="nova"){px(c,7,-21,12,4,p.light,s);px(c,10,-25,6,4,p.beak,s);}
 if(id==="ember"){px(c,5,-22,5,5,p.light,s);px(c,14,-22,5,5,p.light,s);}
 if(id==="mistral"){px(c,4,-22,6,6,p.light,s);px(c,15,-22,6,6,p.light,s);}
 // feet
 px(c,-5,11,5,4,p.beak,s);px(c,7,11,5,4,p.beak,s);
 c.restore();
}
window.SkyCharacters={draw};
})();