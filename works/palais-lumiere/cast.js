// Coordinates are in the original illustrator's 1024 x 512 panels.
// [lip centre x,y, half-width, slope, eyes, neck, face radii]
const portraits=[
 [223,181,8,-.21,[[205,159,6]],177,212,60,60],
 [216,182,9,-.30,[[198,166,6]],178,218,57,54],
 [172,111,7,-.22,[[154,94,5]],115,140,61,50],
 [276,298,11,.47,[[286,261,9]],189,329,94,85],
 [157,104,10,.37,[[154,74,6]],116,120,56,54],
 [459,191,12,-.43,[[463,161,9],[435,170,4]],505,217,76,72],
 [323,174,16,.48,[[329,136,10],[359,150,6]],258,194,85,82],
 [262,152,16,.48,[[265,114,10],[298,130,6]],207,185,79,78],
 [289,182,16,.49,[[292,144,10],[326,158,6]],231,197,78,76]
];
function strokePath(a,d,color,width){a.strokeStyle=color;a.lineWidth=width;a.lineCap='round';a.stroke(new Path2D(d))}
function fillPath(a,d,color){a.fillStyle=color;a.fill(new Path2D(d))}
function ellipse(a,x,y,w,h,col){a.beginPath();a.ellipse(x,y,w,h,0,0,Math.PI*2);a.fillStyle=col;a.fill()}
function blink(a,x,y,w,angle,f){
 if(f<.05)return;
 a.save();a.translate(x,y);a.rotate(angle);a.globalAlpha=f;
 ellipse(a,0,0,w*1.18,w*.54,'#f9b371');
 a.scale(w/10,w/10);strokePath(a,'M-11 -2 Q-1 5 10 0','#5c2615',2.2);a.restore()
}
function lips(a,p,open,smile,amount){
 if(amount<.01)return;
 const [x,y,r,angle]=p;
 a.save();a.translate(x,y);a.rotate(angle);a.scale(r/16,r/16);a.globalAlpha=amount;
 // Soft ochre around the jaw; retain the painted smile between lines.
 const wash=a.createRadialGradient(0,2,8,0,2,21);
 wash.addColorStop(0,'#ffb77b');wash.addColorStop(.58,'#ffbb7eff');wash.addColorStop(1,'#ffba7800');
 a.save();a.scale(1.12,.79);a.fillStyle=wash;a.fillRect(-23,-21,46,45);a.restore();
 const w=12.8+smile*3.1-open*2.1,corner=-1.4-smile*3.5,top=-open*6.2,low=1+open*10;
 const shape='M'+(-w)+' '+corner+' Q0 '+(top*1.9-corner*.6)+' '+w+' '+corner+' Q0 '+(low*1.8-corner*.45)+' '+(-w)+' '+corner;
 const path=new Path2D(shape);
 a.fillStyle='#641d17';a.fill(path);a.save();a.clip(path);
 ellipse(a,0,low+1,8,4.2,'#ef7150');
 if(open>.14)fillPath(a,'M-16 -10H16V-2 Q0 '+(top+7)+' -16 -2Z','#fff3d8');
 a.restore();strokePath(a,shape,'#962e1f',1.05);
 strokePath(a,'M-6 '+(low+.5)+' Q0 '+(low+2.5)+' 5 '+(low+.5),'#de6036',1.3);
 a.restore()
}
// Each contour follows a painted silhouette. Only the cut-outs move.
const motions=[
[[183,216,.034,'M171 219L169 211Q133 225 135 195L146 174L109 134Q104 119 145 101Q172 88 193 95L209 129Q235 117 221 146L231 163L227 169L233 182Q249 198 226 202L223 215L222 223Z'],
[303,246,.048,'M277 217Q314 208 373 168L393 158L402 141L418 118Q426 116 418 137L451 131L468 136L447 144L437 156L409 164L383 193L315 250L297 270Z']],
[[183,226,.039,'M178 224Q141 226 142 196L148 183Q128 159 159 145Q195 117 218 158L223 169L219 175L228 192Q237 203 212 207L212 229Z'],
[244,316,.065,'M226 296L241 290L276 253L282 227L296 210L293 229L306 228L333 215L324 230L338 222L304 254L288 264L253 323Z']],
[[122,150,.026,'M99 144Q66 134 77 102Q75 68 109 68Q147 45 162 86L179 99L176 104L188 119Q195 138 147 136L147 149Z'],
[192,196,.078,'M165 182L241 132L251 127L264 97L281 86L288 86L356 23L359 26L294 88L300 91L292 95L304 103L301 113L289 109L273 120L246 169L190 219Z']],
[[202,318,.026,'M172 299Q118 291 129 243L121 213L134 188L160 172Q160 139 202 148Q236 128 276 156Q314 160 332 198Q342 225 312 250L300 279L304 290L289 295L279 311L266 318L216 302L203 325Z'],
[224,436,.033,'M208 417L268 416L324 410L346 415L369 435L364 445L352 444L344 453L297 442L229 452L208 450Z']],
[[114,119,.041,'M91 103Q48 96 55 75Q58 36 100 20Q156 -4 184 23L204 42Q209 54 170 79L178 94L170 98L164 115L151 128L127 118L108 132Z']],
[[490,224,.033,'M448 210L435 180Q405 148 438 106Q468 78 509 93L531 107L562 147L554 167Q579 169 578 201L547 205L523 199L509 224L470 247Z']],
[[252,192,.025,'M209 140L216 109L189 139L206 99L173 79L215 69Q223 13 279 21Q351 12 385 69L399 100L371 136L354 162L334 188Q320 201 289 180L265 199L223 163Z'],
[102,350,.029,'M88 316Q114 298 154 325L237 351L274 346Q298 341 314 405L310 417L296 414L291 422L262 420L239 401L211 387L143 391L80 374Q67 349 88 316Z']],
[[205,184,.028,'M172 138Q122 134 142 87L123 92L145 72L121 43L169 11L210 1L279 1Q306 12 319 59Q359 83 313 133L302 135L286 154L266 176L239 166L217 189Z'],
[93,292,.037,'M66 286Q75 248 132 261Q189 271 254 259L296 232L318 230L340 241L350 273L340 283L320 289L295 282L268 296L178 313L98 321Q63 320 66 286Z']],
[[228,205,.027,'M188 172Q139 159 174 115L169 61Q157 19 207 10Q246 -6 299 2Q344 10 338 83Q400 109 337 155L320 176L298 197L272 194L252 210Z'],
[167,387,.027,'M145 387Q144 355 215 327L316 242L345 232Q385 236 387 284L380 290L351 284L308 301L236 375L171 409Q149 414 145 387Z']]
];
const sheetsCache={};
function sheet(name){if(!sheetsCache[name]){const im=new Image();sheetsCache[name]=im;im.src=name+'.webp'}return sheetsCache[name]}
const contours=motions.map(list=>list.map(([x,y,angle,path])=>[x,y,angle,new Path2D(path)]));
function drawCast(t,k){
 const a=actor;a.setTransform(2,0,0,2,0,0);a.clearRect(0,0,1024,512);
 if(stopped)return;
 const key=sheets[Math.floor(k/3)],image=sheet(key),plate=sheet(key+'-base'),off=(k%3)*512;
 if(!image.naturalWidth||!plate.naturalWidth)return;
 const age=t-greetingStart,nod=age>0&&age<1.25?Math.sin(age*5.03)*Math.sin(age*2.515):0;
 for(const [j,[x,y,angle,path]] of contours[k].entries()){
 a.save();a.clip(path);a.drawImage(plate,0,-off);a.restore();
 a.save();a.translate(x,y);a.rotate(angle*(j?Math.sin(t*(k===2?4.25:2.22)+k):.57*Math.sin(t*1.91+k)+nod));a.translate(-x,-y);
 a.clip(path);a.drawImage(image,0,-off);
 if(!j){
 const blinkPhase=(t+k*.31)%3.63;
 const p=portraits[k];for(const [ex,ey,ew] of p[4])blink(a,ex,ey,ew,p[3],Math.max(0,1-Math.abs(blinkPhase-1.5)/.105));
 if(age>=0&&age<.63)lips(a,p,.08,.78,.84*Math.sin(age*5))
 }
 a.restore()
 }
}
