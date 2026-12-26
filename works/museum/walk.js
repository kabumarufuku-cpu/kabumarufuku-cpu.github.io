const paintings=[1,2,3].map(n=>{let im=new Image();im.src=n+'.webp';return im})
const canvas=document.createElement('canvas')
canvas.id='view'
document.querySelector('main').prepend(canvas)
const gl=canvas.getContext('webgl',{alpha:false,antialias:false})
const shader=`
precision highp float;
uniform sampler2D target;

uniform vec2 res;
uniform float viewMode,heading;
uniform vec3 eye;
vec2 uv(vec2 v){return vec2(.5,.70)+v*vec2(.5,.88889);}
vec2 mirror(vec2 v){return 1.-abs(mod(v,2.)-1.);}
vec3 paper(vec3 c){return mix(vec3(dot(c,vec3(.299,.587,.114))),c,.79);}
float plane(float x,float d,float w){return (sign(d)*w-x)/(abs(d)<.00001?.00001:d);}
void main(){
 vec2 screen=(gl_FragCoord.xy-.5*res)*2./max(res.x,res.y*1.77778);
 screen.y=-screen.y-.225;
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
function drawFrame(n,look,focus){
 let k=Math.min(1.25,1200/innerWidth,devicePixelRatio)
 let w=Math.round(innerWidth*k),h=Math.round(innerHeight*k)
 if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h;gl.viewport(0,0,w,h)}
 const u=name=>gl.getUniformLocation(program,name)
 gl.activeTexture(gl.TEXTURE0)
 gl.bindTexture(gl.TEXTURE_2D,textures[n-1])
 gl.uniform1i(u('target'),0)
  let aspect=Math.min(1,w/h/1.77778)
  let yaw=look*(.235+.34*(1-aspect))
  gl.uniform1f(u('heading'),yaw)
  gl.uniform3f(u('eye'),-.032*look,-.022*look*look,0)
  let zoom=1+(.61*aspect+.12)*focus
  gl.uniform2f(u('res'),w,h)
  gl.uniform1f(u('viewMode'),zoom)
 gl.drawArrays(gl.TRIANGLES,0,3)
}
