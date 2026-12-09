/* Binaural spatial scene: centimetres, +x listener's right, +y superior, +z anterior.
 * Original procedural teaching geometry; no external assets or calibration.
 * The physical cue model remains the responsibility of the calling lesson. */
(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.BinauralSpatial = api;
})(typeof globalThis === 'object' ? globalThis : this, function () {
  'use strict';
  const RADIUS = 8.75, SPEED = 343, DEG = Math.PI / 180;
  const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
  const add = (a,b) => a.map((x,i)=>x+b[i]);
  const sub = (a,b) => a.map((x,i)=>x-b[i]);
  const mul = (a,k) => a.map(x=>x*k);
  const dot = (a,b) => a.reduce((s,x,i)=>s+x*b[i],0);
  const cross = (a,b) => [a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
  const norm = a => mul(a,1/(Math.hypot(...a)||1));
  const mix = (a,b,t) => add(mul(a,1-t),mul(b,t));
  const P = {left:'#7fd6ff',right:'#7fe3c8',source:'#ffcf7a',muted:'#aac4ba',line:'#34574c'};
  const earAnchor = side => [side*RADIUS,0,0];
  const sourceDirection = azimuth => [Math.sin(azimuth*DEG),0,Math.cos(azimuth*DEG)];
  // This is the far-field spherical-path teaching approximation used by Module 11.
  // The reference wavefront satisfies dot(point,sourceDirection)=distance.
  // On the far side, the guide first reaches a tangent then follows the sphere.
  function acousticPath(azimuth, side, distance=19, alternate=false) {
    side = side < 0 ? -1 : 1;
    const d=sourceDirection(azimuth),ear=earAnchor(side),projection=dot(ear,d);
    if(projection >= -1e-9){
      const start=add(ear,mul(d,distance-projection));
      return {side,shadow:false,points:[start,ear],length:distance-projection};
    }
    const perp=sub(ear,mul(d,projection));
    const primaryTangent=Math.hypot(...perp)>1e-7?mul(norm(perp),RADIUS):[0,0,RADIUS];
    const tangent=alternate?mul(primaryTangent,-1):primaryTangent;
    const start=add(tangent,mul(d,distance));
    const phi=Math.acos(clamp(dot(tangent,ear)/(RADIUS*RADIUS),-1,1));
    const points=[start,tangent];
    for(let j=1;j<=32;j++){
      const t=j/32,s=Math.sin(phi)||1;
      points.push(add(mul(tangent,Math.sin((1-t)*phi)/s),mul(ear,Math.sin(t*phi)/s)));
    }
    return {side,shadow:true,points,length:distance+RADIUS*phi};
  }
  function cueModel(azimuth,frequency) {
    azimuth=Number(azimuth)||0;frequency=Math.max(1,Number(frequency)||500);
    const lateral=Math.asin(Math.sin(azimuth*DEG));
    return {itd:RADIUS/100/SPEED*(lateral+Math.sin(lateral)),ild:18*(frequency*frequency/(frequency*frequency+1500**2))*Math.sin(lateral),lambda:SPEED/frequency,lateral};
  }
  function createMesh(rows,cols,point,color) {
    const v=[],faces=[];
    for(let i=0;i<=rows;i++)for(let j=0;j<=cols;j++)v.push(point(i/rows,j/cols));
    for(let i=0;i<rows;i++)for(let j=0;j<cols;j++){
      const k=i*(cols+1)+j;faces.push([k,k+1,k+cols+2,k+cols+1]);
    }
    return {v,faces,color};
  }
  function ellipsoid(center,scale,color,rows=12,cols=24) {
    return createMesh(rows,cols,(t,s)=>{
      const a=Math.PI*(t-.5),b=2*Math.PI*s;
      return add(center,[scale[0]*Math.cos(a)*Math.sin(b),scale[1]*Math.sin(a),scale[2]*Math.cos(a)*Math.cos(b)]);
    },color);
  }
  function tube(samples,radius,color,rows=32,cols=8) {
    return createMesh(rows,cols,(t,s)=>{
      const p=samples(t),ahead=samples(Math.min(1,t+.005)),behind=samples(Math.max(0,t-.005));
      const tangent=norm(sub(ahead,behind)),axis=Math.abs(tangent[0])<.9?[1,0,0]:[0,1,0],
        n=norm(cross(tangent,axis)),b=norm(cross(tangent,n)),r=typeof radius==='function'?radius(t):radius;
      return add(p,add(mul(n,r*Math.cos(2*Math.PI*s)),mul(b,r*Math.sin(2*Math.PI*s))));
    },color);
  }
  // Entire head, nose and pinnae share the same 3D coordinate system.
  function headMeshes(){
    const head=[createMesh(36,56,(t,s)=>{
      const a=Math.PI*(t-.5),b=2*Math.PI*s,sy=Math.sin(a),r=Math.cos(a);
      const x=8.18*r*Math.sin(b)*(1+.055*sy-.28*Math.max(0,-sy)**1.6);
      let z=9.05*r*Math.cos(b);
      z+=Math.max(0,Math.cos(b))**6*(.53*Math.exp(-(((sy-.26)/.31)**2))-.64*Math.exp(-(((sy+.63)/.20)**2)));
      return [x,1.5+11.3*sy,z-.25*Math.max(0,-sy)];
    },'#799e98')];
    head.push(ellipsoid([0,.72,8.86],[1.22,2.75,1.65],'#8aaca3',16,24));
    head.push(ellipsoid([0,-.63,10.14],[1.30,1.0,1.28],'#91b0a5',14,22));
    for(const side of [-1,1]){
      const x=side;
      head.push(ellipsoid([x*.91,-1.14,9.49],[.78,.61,.8],'#87a69d',10,16));
      head.push(ellipsoid([x*.53,-1.46,10.10],[.34,.19,.23],'#45665f',7,12));
      // Shallow upper-orbital landmarks and eyelid contour; no cartoon eyeballs.
      head.push(ellipsoid([x*2.9,3.31,8.37],[1.66,.56,.68],'#8aaca4',10,18));
      head.push(tube(t=>[x*(1.66+2.68*t),2.53+.20*Math.sin(Math.PI*t),8.86-.80*t],.095,'#446963',20,6));
      // Auricle: conchal bowl, raised helix, antihelix, tragus and lobule.
      const shape=(t)=>[side*(8.48+.43*Math.sin(2*Math.PI*t)**2),.15+3.08*Math.cos(2*Math.PI*t),-.36+1.56*Math.sin(2*Math.PI*t)+.42*Math.cos(2*Math.PI*t)];
      head.push(createMesh(12,40,(t,s)=>{
        const a=2*Math.PI*s,q=shape(s);
        return [side*(8.42+.34*t*t),.25+(q[1]-.25)*t,-.13+(q[2]+.13)*t];
      },'#a7b5a4'));
      head.push(tube(shape,t=>.34+.10*Math.sin(Math.PI*t)**2,'#c2c7b1',42,10));
      head.push(tube(t=>[side*8.78,.78+1.24*Math.cos(Math.PI*t),-.18+1.02*Math.sin(Math.PI*t)],.19,'#b9c4ac',22,8));
      head.push(ellipsoid([side*8.64,-2.52,-.76],[.66,.85,.75],'#aebda7',10,16));
      head.push(ellipsoid([side*8.82,-.08,-.02],[.13,.51,.60],'#34514c',10,16));
      head.push(ellipsoid([side*8.96,.17,.69],[.22,.65,.36],'#bcc8ae',10,16));
    }
    head.push(tube(t=>[-1.97+3.94*t,-4.91+.14*Math.cos(2*Math.PI*t),7.57+.29*Math.sin(Math.PI*t)],.081,'#4e7268',28,6));
    head.push(ellipsoid([0,-10.3,-.8],[4.85,2.9,4.55],'#678b81',12,24));
    return head;
  }
  // Projection and lighting are actual 3D transforms; painter sorting permits a
  // dependency-free Canvas 2D backend without a WebGL/network requirement.
  function colorRGB(hex){return [1,3,5].map(i=>parseInt(hex.slice(i,i+2),16));}
  function prepareMeshes(){
    return headMeshes().flatMap(mesh=>{
      const rgb=colorRGB(mesh.color);
      return mesh.faces.map(face=>{
        const vertices=face.map(i=>mesh.v[i]),center=mul(vertices.reduce(add,[0,0,0]),1/vertices.length);
        const normal=norm(cross(sub(vertices[1],vertices[0]),sub(vertices[3],vertices[0])));
        return {vertices,center,normal,rgb};
      });
    });
  }
  function camera(yaw,pitch,width,height){
    const a=yaw*DEG,b=pitch*DEG,eye=[Math.sin(a)*Math.cos(b),Math.sin(b),Math.cos(a)*Math.cos(b)];
    // +x is listener-right, not viewer-right from an anterior camera.
    const right=[-Math.cos(a),0,Math.sin(a)],up=[-Math.sin(a)*Math.sin(b),Math.cos(b),-Math.cos(a)*Math.sin(b)];
    const dist=75,scale=Math.min(width/45,height/42)*.92;
    function project(p){const depth=dot(eye,p),perspective=dist/(dist-depth);return [width*.5+dot(right,p)*scale*perspective,height*.48-dot(up,p)*scale*perspective,depth];}
    return {eye,project};
  }
  function pathPoint(path,progress){
    const pts=path.points,total=pts.slice(1).reduce((s,p,i)=>s+Math.hypot(...sub(p,pts[i])),0);
    let d=total*clamp(progress,0,1);
    for(let j=1;j<pts.length;j++){
      const segment=Math.hypot(...sub(pts[j],pts[j-1]));
      if(d<=segment||j===pts.length-1)return mix(pts[j-1],pts[j],clamp(d/(segment||1),0,1));
      d-=segment;
    }
    return pts.at(-1);
  }
  function create(canvas, options={}) {
    if(!canvas||!canvas.getContext)return null;
    const ctx=canvas.getContext('2d');if(!ctx)return null;
    const mesh=prepareMeshes(),motion=options.reducedMotion ?? (typeof matchMedia==='function'&&matchMedia('(prefers-reduced-motion: reduce)').matches);
    let angle=45,frequency=500,cue=cueModel(angle,frequency),lang='mixed';
    let yaw=155,pitch=58,targetYaw=yaw,targetPitch=pitch,frame=0,pulseStart=null,drag=null;
    let observer=null,destroyed=false,w=0,h=0;
    const choose=(en,cn)=>lang==='cn'?cn:lang==='en'?en:en+' · '+cn;
    function resize(){
      const rect=canvas.getBoundingClientRect();
      if(!rect.width||!rect.height)return;
      const dpr=Math.min(1.75,window.devicePixelRatio||1);
      w=rect.width;h=rect.height;
      canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);
      ctx.setTransform(dpr,0,0,dpr,0,0);
      request();
    }
    const drawLine=(project,points,color,width=1,dash=[])=>{
      ctx.beginPath();points.map(project).forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));
      ctx.strokeStyle=color;ctx.lineWidth=width;ctx.setLineDash(dash);ctx.lineCap='round';ctx.lineJoin='round';ctx.stroke();ctx.setLineDash([]);
    };
    function circle(x,y,r,color,edge=null){ctx.beginPath();ctx.arc(x,y,r,0,2*Math.PI);ctx.fillStyle=color;ctx.fill();if(edge){ctx.strokeStyle=edge;ctx.lineWidth=1.2;ctx.stroke();}}
    function badge(x,y,text,color,center=true){
      ctx.font='600 11px system-ui, sans-serif';const tw=ctx.measureText(text).width,half=tw/2+6;
      if(center)x=clamp(x,half+3,w-half-3);else x=clamp(x,3,w-tw-15);
      y=clamp(y,14,h-14);
      const l=center?x-half:x;
      ctx.fillStyle='#0f2925e8';ctx.beginPath();if(ctx.roundRect)ctx.roundRect(l,y-10,tw+12,20,6);else ctx.rect(l,y-10,tw+12,20);ctx.fill();
      ctx.fillStyle=color;ctx.textAlign=center?'center':'left';ctx.textBaseline='middle';ctx.fillText(text,center?x:l+6,y);
    }
    function draw(now){
      frame=0;if(destroyed||!w||!h)return;
      let dy=targetYaw-yaw,dp=targetPitch-pitch;
      if(motion||Math.abs(dy)+Math.abs(dp)<.08){yaw=targetYaw;pitch=targetPitch;}
      else{yaw+=dy*.18;pitch+=dp*.18;}
      const {eye,project}=camera(yaw,pitch,w,h),p=project;
      ctx.clearRect(0,0,w,h);
      const grad=ctx.createRadialGradient(w*.48,h*.39,8,w*.5,h*.5,h*.72);
      grad.addColorStop(0,'#254b43');grad.addColorStop(1,'#0b201b');ctx.fillStyle=grad;ctx.fillRect(0,0,w,h);
      // Source orbit is carefully placed in the receiver plane; the lower ring
      // and direction ticks preserve orientation even while the camera orbits.
      const ring=Array.from({length:97},(_,j)=>[18.2*Math.sin(j/96*2*Math.PI),-12.9,18.2*Math.cos(j/96*2*Math.PI)]);
      drawLine(p,ring,'#507b6b',1,[4,5]);
      for(const a of [0,90,180,-90]){
        const d=sourceDirection(a),base=add(mul(d,17),[0,-12.9,0]),outer=add(mul(d,19.2),[0,-12.9,0]);
        drawLine(p,[base,outer],'#71998a',1.4);
        const q=p(add(mul(d,20.8),[0,-12.9,0]));
        badge(q[0],q[1],a===0?choose('FRONT','前'):a===180?choose('BACK','后'):a===90?'+90° R':'−90° L',P.muted);
      }
      // Sort shaded quad faces by camera depth. Coordinates never swap between views.
      const light=norm([-0.3,.82,.49]),faces=mesh.map(f=>({f,depth:dot(f.center,eye)})).sort((a,b)=>a.depth-b.depth);
      for(const {f} of faces){
        const vs=f.vertices.map(p);
        // The sign of face normals varies among parametric primitives, so the
        // symmetric illumination term is intentional for the schematic atlas.
        const nd=Math.abs(dot(f.normal,light)),facing=Math.abs(dot(f.normal,eye));
        const l=.48+.40*nd+.14*facing;
        const rgb=f.rgb.map(c=>Math.round(clamp(c*l+8,0,255)));
        const fill='rgb('+rgb.join(',')+')';
        ctx.beginPath();vs.forEach((v,i)=>i?ctx.lineTo(v[0],v[1]):ctx.moveTo(v[0],v[1]));ctx.closePath();
        ctx.fillStyle=fill;ctx.fill();ctx.strokeStyle=fill;ctx.lineWidth=.6;ctx.stroke();
      }
      // Analytic receiver guides in the ear plane, not rendered rays through tissue.
      const d=sourceDirection(angle), source=mul(d,19), ground=add(source,[0,-12.9,0]),s=p(source);
      drawLine(p,[ground,source],'#e2ad5d',1.1,[3,5]);
      const normal=[d[2],0,-d[0]];
      drawLine(p,[add(source,mul(normal,-10)),add(source,mul(normal,10))],'#e4c17580',1.3,[5,5]);
      const paths=[acousticPath(angle,-1),acousticPath(angle,1)];
      // At a precisely lateral source the anterior/posterior sphere detours
      // are degenerate. Fade in the nearly equal alternate around this angle.
      const lateralness=Math.abs(Math.sin(angle*DEG));
      if(lateralness>.965){
        const far=paths.find(path=>path.shadow);
        if(far){
          const other=acousticPath(angle,far.side,19,true),col=far.side<0?P.left:P.right;
          ctx.globalAlpha=.53*clamp((lateralness-.965)/.035,0,1);
          drawLine(p,other.points,col,2,[4,5]);ctx.globalAlpha=1;
        }
      }
      const earLabels=[];
      paths.forEach(path=>{
        const col=path.side<0?P.left:P.right,
          loss=path.side<0?Math.max(0,cue.ild):Math.max(0,-cue.ild),gain=Math.pow(10,-loss/20);
        ctx.globalAlpha=.28+.72*gain;
        drawLine(p,path.points,col,2.0+2*gain,path.shadow?[5,4]:[]);
        ctx.globalAlpha=1;
        const ear=p(earAnchor(path.side));circle(ear[0],ear[1],5,col,'#101f1c');circle(ear[0],ear[1],11,'transparent',col);
        const labelPoint=p(add(earAnchor(path.side),[path.side*3.0,3.0,0]));
        earLabels.push({x:labelPoint[0],y:labelPoint[1],s:path.side,t:path.side<0?choose('L ear','左耳'):choose('R ear','右耳'),col});
      });
      if(Math.abs(earLabels[0].x-earLabels[1].x)<70&&Math.abs(earLabels[0].y-earLabels[1].y)<23){
        earLabels[0].y-=12;earLabels[1].y+=12;
      }
      for(const item of earLabels)badge(item.x,item.y,item.t,item.col);
      
      // The pulse traverses the same 3D guides. The delay difference uses the
      // same path length model but the visual travel is deliberately time-expanded.
      if(pulseStart!==null){
        const elapsed=now-pulseStart,scale=42; // ms display per cm
        for(const path of paths){
          const progress=clamp(elapsed/(path.length*scale),0,1),pp=p(pathPoint(path,progress));
          const col=path.side<0?P.left:P.right;
          const loss=path.side<0?Math.max(0,cue.ild):Math.max(0,-cue.ild),gain=Math.pow(10,-loss/20);
          ctx.globalAlpha=.35+.65*gain;
          circle(pp[0],pp[1],4+4*gain,col,'#142820');ctx.globalAlpha=1;
        }
        if(elapsed>Math.max(...paths.map(x=>x.length))*scale+450)pulseStart=null;
      }
      const glow=ctx.createRadialGradient(s[0],s[1],1,s[0],s[1],17);
      glow.addColorStop(0,'#ffd18b');glow.addColorStop(.45,'#ffcf7ab0');glow.addColorStop(1,'#ffcf7a00');
      circle(s[0],s[1],17,glow);circle(s[0],s[1],6,P.source,'#ffeece');
      badge(s[0],s[1]-22,choose('Source','声源')+' '+(angle>0?'+':'')+angle+'°',P.source);
      if(pulseStart!==null||Math.abs(targetYaw-yaw)+Math.abs(targetPitch-pitch)>.08)request();
    }
    function request(){if(!frame&&!destroyed)frame=requestAnimationFrame(draw);}
    function setView(view){const presets={oblique:[155,58],top:[180,88],front:[-23,24],side:[90,15],back:[180,16]};let p=presets[view];if(!p)return;
      targetYaw=yaw+(((((p[0]-yaw)+180)%360)+360)%360)-180;targetPitch=p[1];request();}
    function orbit(dx,dy){targetYaw+=dx;targetPitch=clamp(targetPitch+dy,-15,88);request();}
    function pointerDown(e){if(e.button!==0)return;drag={id:e.pointerId,x:e.clientX,y:e.clientY,ox:targetYaw,oy:targetPitch};canvas.setPointerCapture?.(e.pointerId);}
    function pointerMove(e){if(!drag||drag.id!==e.pointerId)return;targetYaw=drag.ox+(e.clientX-drag.x)*.48;targetPitch=clamp(drag.oy-(e.clientY-drag.y)*.39,-15,88);request();}
    function pointerUp(e){if(drag&&drag.id===e.pointerId)drag=null;}
    function keydown(e){const map={ArrowLeft:[-8,0],ArrowRight:[8,0],ArrowUp:[0,5],ArrowDown:[0,-5]};if(map[e.key]){e.preventDefault();orbit(...map[e.key]);}}
    canvas.addEventListener('pointerdown',pointerDown);canvas.addEventListener('pointermove',pointerMove);
    canvas.addEventListener('pointerup',pointerUp);canvas.addEventListener('pointercancel',pointerUp);
    canvas.addEventListener('keydown',keydown);
    if(typeof ResizeObserver==='function'){observer=new ResizeObserver(resize);observer.observe(canvas);}else window.addEventListener('resize',resize);
    resize();
    return {
      setCue(a,f,c){const changed=angle!==Number(a)||frequency!==Number(f);angle=Number(a)||0;frequency=Number(f)||500;cue=c||cueModel(angle,frequency);if(changed)pulseStart=null;request();},
      setLanguage(value){lang=['en','mixed','cn'].includes(value)?value:'mixed';request();},
      setView,orbit,
      pulse(){pulseStart=performance.now();request();},
      stopPulse(){pulseStart=null;request();},
      destroy(){destroyed=true;if(frame)cancelAnimationFrame(frame);observer?.disconnect();window.removeEventListener('resize',resize);
        canvas.removeEventListener('pointerdown',pointerDown);canvas.removeEventListener('pointermove',pointerMove);canvas.removeEventListener('pointerup',pointerUp);canvas.removeEventListener('pointercancel',pointerUp);canvas.removeEventListener('keydown',keydown);}
    };
  }
  return {RADIUS,SPEED,earAnchor,sourceDirection,acousticPath,cueModel,create};
});
