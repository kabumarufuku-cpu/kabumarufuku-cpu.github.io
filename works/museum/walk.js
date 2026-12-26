const paintings=[0,1,2,3,4,5].map(n=>{let im=new Image();im.src=n+'.webp';return im})
const canvas=document.createElement('canvas')
canvas.id='walk'
document.querySelector('main').prepend(canvas)
const gl=canvas.getContext('webgl',{alpha:false,antialias:false})
const shader=`
precision highp float;
uniform sampler2D hall, corridor, target, art;
uniform float wing;
uniform vec2 res;
uniform float viewMode,heading, door, back, progress;
uniform vec3 eye;
vec2 uv(vec2 v){return vec2(.5,.70)+v*vec2(.5,.88889);}
vec2 mirror(vec2 v){return 1.-abs(mod(v,2.)-1.);}
vec3 paper(vec3 c){return mix(vec3(dot(c,vec3(.299,.587,.114))),c,.79);}
float plane(float x,float d,float w){return (sign(d)*w-x)/(abs(d)<.00001?.00001:d);}
vec3 draw(vec3 o,vec3 d){
 float floorY=.13;
 float ceilY=-.35;
 float width=.118;
 float end=2.55;
 float x=door;
 float dz=max(.00001,d.z);
 float ground=(floorY-o.y)/max(.00001,d.y);
 float roof=(ceilY-o.y)/min(-.00001,d.y);
 if(o.z<1.){
  float front=(1.-o.z)/dz;
  float side=plane(o.x,d.x,.90);
  float dist=min(min(front,ground),min(side,roof));
  vec3 p=o+d*dist;
  vec2 a=uv(p.xy/max(.01,p.z));
  if(back>.5){
   if(side==dist && d.x<0.)return paper(texture2D(target,mirror(uv(vec2(p.z,p.y)/.90))).rgb);
   if(p.z<0.)return paper(texture2D(target,mirror(uv(vec2(p.z,p.y)/max(.01,-p.x)))).rgb);
   if(ground==dist||roof==dist){
    vec3 c=texture2D(corridor,mirror(a)).rgb;
    return mix(paper(texture2D(target,mirror(uv(vec2(p.z,p.y)/max(.001,-p.x)))).rgb),c,smoothstep(-.15,.35,p.x+p.z));
   }
  }
  float dx=abs(p.x-x);
  float top=-.196-sqrt(max(0.,width*width-dx*dx));
  vec3 wall=back>.5?paper(texture2D(corridor,mirror(a)).rgb):texture2D(hall,mirror(a)).rgb;
  if(dist!=front||dx>width||p.y<top||d.z<=0.)return wall;
  if(back<.5&&progress<.001)return wall;
 }
 float tx=plane(o.x-x,d.x,width);
 float endT=(end-o.z)/dz;
 float stop=min(tx,min(ground,roof));
 if(stop<endT){
  vec3 p=o+stop*d;
  vec2 q=vec2(p.x-x,p.y);
  float z=p.z-.57;
  vec2 st=uv(q/z);
  vec3 color=paper(texture2D(corridor,mirror(st)).rgb);
  float bay=fract((p.z-1.)*2.55);
  if(stop==tx){
   float row=floor((p.z-1.)*2.55);
   float sideId=step(x,p.x);
   float idx=mod(row*2.+sideId+8.*back+(wing-1.)*5.,16.);
   float j=(p.y+.35)/.48;
   float grain=texture2D(hall,vec2(.221+bay*.04,.23+j*.032)).r;
   color=vec3(.92,.817,.65)*(.74+grain*.32);
   if(j>.783) color=texture2D(corridor,vec2(.018+.159*bay,.754+(j-.783)*.53)).rgb;
   if(j<.10)color=texture2D(hall,vec2(.23+bay*.085,.249+.50*j)).rgb;
   float mode=mod(idx*7.,5.);
   vec2 size=mode<1.?vec2(.078,.109):mode<2.?vec2(.129,.081):mode<3.?vec2(.075,.075):mode<4.?vec2(.102,.117):vec2(.113,.092);
   vec2 local=vec2((bay-.5)*.392*(1.-2.*sideId),p.y+.108+.009*sin(idx*4.));
   vec2 edge=abs(local)-size;
   float dist=max(edge.x,edge.y);
   if(dist<.020)color*=.69+.31*smoothstep(.011,.020,dist);
   if(dist<.012){
    float bevel=cos(dist*1700.);
    float beads=sin((local.x+local.y)*950.)*.065;
    color=vec3(.86,.634,.292)*(.83+.24*bevel+beads);
    if(dist>.010||dist<.0012)color*=.58;
   }
   if(dist<0.){
    vec2 st2=.5+.483*local/max(size.x,size.y);
    vec2 cell=vec2(mod(idx,4.),floor(idx/4.));
    color=texture2D(art,(cell+st2)*.25).rgb;
   }
   if(abs(local.y-size.y-.029)<.005&&abs(local.x)<.021)color=vec3(.77,.59,.30);
  }
  if(stop==ground){
   float tile=abs(fract((p.z-1.)*3.5)-.5)*2.;
   vec2 stone=vec2(.5+q.x*2.45,.858+.136*tile);
   color=mix(texture2D(hall,stone).rgb,vec3(.77,.60,.40),.13);
   color*=.87+.13*smoothstep(.0,.026,width-abs(q.x));
  }
  float light=.96+.04*cos(13.*p.z);
  float pilaster=abs(fract((p.z-1.)*2.55+.5)-.5);
  if(stop==tx&&pilaster<.047){
   float shade=.82+.13*cos(pilaster*150.);
   color=texture2D(hall,vec2(.355+pilaster*.29,.70+p.y*.91)).rgb*shade;
  }
  return color*light;
 }
 vec2 t=uv((o.xy-vec2(x,0.)+d.xy*((end+1.-o.z)/dz)));
 return back>.5?texture2D(hall,mirror(t)).rgb:paper(texture2D(target,mirror(t)).rgb);
}
void main(){
 vec2 screen=(gl_FragCoord.xy-.5*res)*2./max(res.x,res.y*1.77778);
 screen.y=-screen.y-.225;
 if(wing>3.5){
  float p=back>.5?progress:1.-progress;
  float swing=sin(p*3.141593);
  float climb=smoothstep(.28,.94,p);
  vec2 offset=vec2(.0015*sin(31.416*p),.003*sin(62.832*p))*swing;
  vec2 facade=(screen+vec2(0.,.225))*(1.-p)+offset;
  facade.y-=.225*(1.-p)*(1.-climb);
  vec3 street=texture2D(target,uv(facade)).rgb;
  vec2 opening=abs(facade-vec2(0.,.004))-vec2(.059,.079);
  float glass=1.-smoothstep(-.001,.001,max(opening.x,opening.y));
  vec3 inside=texture2D(hall,uv(screen*(1.+.4*(1.-p))+offset)).rgb;
  inside*=.46+.54*smoothstep(.73,1.,p);
  gl_FragColor=vec4(mix(street,inside,glass*smoothstep(.24,.73,p)),1.);
  return;
 }
 if(viewMode>.5){
  vec2 v=(screen+vec2(0.,.225))/viewMode;
  float sn=sin(heading),cs=cos(heading);
  float depth=cs-v.x*sn;
  vec3 dir=vec3(cs*v.x+sn,v.y-.225*depth+eye.y,depth);
  float hit=min(1./dir.z,plane(eye.x,dir.x,.57));
  hit=min(hit,.13/max(.0001,dir.y));
  hit=min(hit,-.30/min(-.0001,dir.y));
  vec3 pos=vec3(eye.x,0.,0.)+dir*hit;
  vec2 coord=uv(pos.xy/pos.z);
  vec3 rgb=paper(texture2D(target,mirror(coord)).rgb);
  gl_FragColor=vec4(rgb,1.);
  return;
 }
 float c=cos(heading),s=sin(heading);
 float level=smoothstep(.04,.39,progress)*(1.-smoothstep(.79,1.,progress));
 screen.y+=.155*level;
 screen.x*=1.+.34*level;
 vec3 ray=vec3(c*screen.x+s,screen.y,c-s*screen.x);
 vec3 col=draw(eye,ray);
 vec2 st=uv(screen);
 if(back<.5)col=mix(texture2D(hall,st).rgb,col,smoothstep(0.,.075,progress));
 gl_FragColor=vec4(col,1.);
}`
let program,textures
function setup(){
 if(!gl)return false
 program=gl.createProgram()
 for(let [type,source] of [[gl.VERTEX_SHADER,'attribute vec2 point;void main(){gl_Position=vec4(point,0.,1.);}'],[gl.FRAGMENT_SHADER,shader]]){
 let sh=gl.createShader(type);gl.shaderSource(sh,source);gl.compileShader(sh)
 if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(sh))
 gl.attachShader(program,sh)}
 gl.linkProgram(program);gl.useProgram(program)
 let b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW)
 let a=gl.getAttribLocation(program,'point');gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,2,gl.FLOAT,false,0,0)
 textures=paintings.map(im=>{let t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t)
 for(let axis of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,axis,gl.CLAMP_TO_EDGE)
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR)
 gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,im);return t})
 return true
}
const ready=Promise.all(paintings.map(im=>im.decode())).then(setup).catch(e=>{console.error(e);return false})
function drawFrame(n,back,t,look=null,focus=1){
 let k=Math.min(1.25,1200/innerWidth,devicePixelRatio)
 let w=Math.round(innerWidth*k),h=Math.round(innerHeight*k)
 if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h;gl.viewport(0,0,w,h)}
 const u=name=>gl.getUniformLocation(program,name)
 ;['hall','corridor','target','art'].forEach((name,j)=>{gl.activeTexture(gl.TEXTURE0+j);gl.bindTexture(gl.TEXTURE_2D,textures[[0,1,n===4?5:n,4][j]]);gl.uniform1i(u(name),j)})
 const smooth=v=>{v=Math.min(1,Math.max(0,v));return v*v*(3-2*v)}
 const turn=back&&n!==4?.22:0
 let f=Math.max(0,(t-turn)/(1-turn)),p=f-Math.sin(2*Math.PI*f)*.023
 let door=back||n===4?0:[0,0,-.50,.50][n]
 let z=p*2.55,phase=f*Math.PI*14,weight=Math.sin(f*Math.PI)
 let x=door*smooth(z/.91)+.006*weight*Math.sin(phase)
 let yaw=turn>0?-Math.PI/2*(1-smooth(t/turn)):door*.75*Math.sin(Math.PI*Math.min(1,z/.85))
 gl.uniform1f(u('wing'),n);gl.uniform2f(u('res'),w,h);gl.uniform1f(u('door'),door);gl.uniform1f(u('back'),+back)
 gl.uniform1f(u('progress'),p);gl.uniform1f(u('heading'),yaw+.002*weight*Math.sin(phase))
 gl.uniform3f(u('eye'),x,.0055*weight*Math.sin(2*phase),z)
 gl.uniform1f(u('viewMode'),look===null?0:1)
 if(look!==null){
  let aspect=Math.min(1,w/h/1.77778),amount=Math.abs(look)
  let yaw=look*(.235+.34*(1-aspect))
  gl.uniform1f(u('heading'),yaw)
  gl.uniform3f(u('eye'),-.032*look,-.022*look*look,0)
  let zoom=1+(.61*aspect+.12)*focus
  gl.uniform2f(u('res'),w,h)
  gl.uniform1f(u('viewMode'),zoom)
 }
 gl.drawArrays(gl.TRIANGLES,0,3)
}

// CSS perspective hallway for browsers without a working WebGL context.
function corridorFallback(n,back,t){
 const room=document.querySelector('.room')
 let stage=document.getElementById('passage')
 if(n===4){
  if(!stage){
   stage=document.createElement('div');stage.id='passage'
   stage.style.cssText='position:absolute;inset:0;background:center/cover url(0.webp);pointer-events:none'
   document.querySelector('main').prepend(stage)
  }
  const p=back?t:1-t,step=p*10*Math.PI
  room.style.backgroundImage='url(5.webp)'
  room.style.transformOrigin='50% 70%'
  room.style.transform='translateY('+(-20*p)+'%) translate('+Math.sin(step)*3+'px,'+Math.sin(step*2)*5+'px) scale('+(1/(1-.94*p))+')'
  room.style.opacity=Math.min(1,(1-p)*6)
  stage.style.transform='scale('+(1+.12*(p-1))+')'
  return
 }
 if(!stage){
  stage=document.createElement('div');stage.id='passage'
  stage.style.cssText='position:absolute;inset:0;overflow:hidden;pointer-events:none;background:#e6cfaa;perspective:650px;perspective-origin:50% 56%'
  stage.innerHTML='<div style="position:absolute;left:50%;top:56%;transform-style:preserve-3d"></div>'
  document.querySelector('main').prepend(stage)
  const plane=(css,html='')=>{let el=document.createElement('div');el.style.cssText='position:absolute;backface-visibility:visible;'+css;el.innerHTML=html;stage.firstChild.append(el)}
  for(let side of [-1,1]){
   let html=''
   for(let j=0;j<6;j++){
    let id=(2*j+(side>0?1:0)+n*3+(back?7:0))%16
    html+='<div style="position:absolute;left:'+((side>0?j:5-j)*620+118)+'px;top:'+(145+j%3*34)+'px;width:'+(345-38*(j%3))+'px;height:'+(292+j%2*68)+'px;background:url(4.webp) '+(id%4*100/3)+'% '+(Math.floor(id/4)*100/3)+'%/400% 400%;border:15px ridge #b38b51;box-shadow:0 9px 22px #59371577"></div>'
   }
   plane('width:3720px;height:800px;left:-1860px;top:-510px;transform:translate3d('+(side*420)+'px,0,-1860px) rotateY('+(side*90)+'deg);background:repeating-linear-gradient(90deg,#ad8865,#fff2cf 24px,#dfc7a0 45px,#f4e5ce 280px,#e1c69b 620px)',html)
  }
  for(let y of [-510,290])plane('width:842px;height:3720px;left:-421px;top:-1860px;transform:translate3d(0,'+y+'px,-1860px) rotateX(90deg);background:'+(y>0?'repeating-conic-gradient(#b69a79 0 25%,#f6e6c8 0 50%) 0 0/190px 190px':'repeating-linear-gradient(#b49167,#f7e7cc 25px,#e4c492 310px)'))
  plane('width:844px;height:802px;top:-511px;left:-422px;transform:translateZ(-3720px);background:center/cover url('+(back?0:n===4?5:n)+'.webp)')
 }
 const file=n===4?5:n
 const weight=Math.sin(t*Math.PI)
 const phase=t*14*Math.PI
 const dir=back?0:[0,0,1,-1][n]
 const drift=dir*75*Math.sin(Math.min(t*3.5,1)*Math.PI)
 const scale=Math.min(innerWidth/1050,innerHeight/680,1.35)
 stage.style.perspective=(scale*650)+'px'
 stage.firstChild.style.transform='scale3d('+scale+','+scale+','+scale+') translate3d('+(drift+Math.sin(phase)*11*weight)+'px,'+Math.cos(phase*2)*8*weight+'px,'+(-570+4620*t)+'px)'
 room.style.backgroundImage='url('+(t<.5?(back?file:0):(back?0:file))+'.webp)'
 room.style.transformOrigin=t<.5?((50-dir*25)+'% 65%'):'50% 60%'
 room.style.transform=t<.5?'translate('+dir*t*52+'%,'+(-t*13)+'%) scale('+(1+t*t*18)+')':'scale('+(1+.16*(t-.78))+')'
 room.style.opacity=Math.min(1,Math.max(0,(.265-t)/.115,(t-.81)/.13))
}
