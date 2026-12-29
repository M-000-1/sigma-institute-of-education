(async()=>{ try { const THREE = await import('https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js');
const canvas = document.querySelector('#campus3d');
if (canvas) {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x172c55);
  scene.fog = new THREE.FogExp2(0x293b60, 0.012);

  const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 180);
  camera.position.set(21, 14, 27);

  const isMobile = window.matchMedia('(max-width: 800px), (pointer: coarse)').matches;
  const renderer = new THREE.WebGLRenderer({canvas, alpha:false, antialias:!isMobile, powerPreference:'low-power'});
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1 : 1.35));
  renderer.shadowMap.enabled = !isMobile;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.18;

  // Cinematic dusk sky, warm sunset and cool architectural fill.
  scene.add(new THREE.HemisphereLight(0xb8d9ff, 0x17213a, 1.65));
  const sun = new THREE.DirectionalLight(0xffc987, 4.1);
  sun.position.set(-13, 18, 9);
  sun.castShadow = !isMobile;
  sun.shadow.mapSize.set(isMobile ? 512 : 1024, isMobile ? 512 : 1024);
  sun.shadow.camera.left = -22; sun.shadow.camera.right = 22;
  sun.shadow.camera.top = 22; sun.shadow.camera.bottom = -22;
  sun.shadow.bias = -0.00025;
  scene.add(sun);
  const blueFill = new THREE.PointLight(0x4c9fff, 38, 45);
  blueFill.position.set(12,8,-10); scene.add(blueFill);
  const warmRim = new THREE.PointLight(0xffa45d, 24, 38);
  warmRim.position.set(-12,5,-4); scene.add(warmRim);

  const material = (color, metalness=0.1, roughness=0.55, extra={}) =>
    new THREE.MeshStandardMaterial({color,metalness,roughness,...extra});
  const navy = material(0x102d55,.35,.34);
  const blue = material(0x1c5285,.28,.3);
  const stone = material(0xd5d9dc,.12,.72);
  const gold = material(0xe9b95f,.72,.24);
  const glass = material(0x6bbce5,.72,.14,{emissive:0x17466b,emissiveIntensity:.5});
  const darkGlass = material(0x153c61,.65,.2,{emissive:0x0a2948,emissiveIntensity:.25});
  const groundMat = material(0x263b4c,.08,.92);

  const campus = new THREE.Group(); scene.add(campus);
  const box = (w,h,d,mat,x,y,z,parent=campus) => {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat);
    mesh.position.set(x,y,z); mesh.castShadow=!isMobile; mesh.receiveShadow=!isMobile; parent.add(mesh); return mesh;
  };
  const sphere = (r,mat,x,y,z,parent=campus) => {
    const mesh = new THREE.Mesh(new THREE.SphereGeometry(r,20,14),mat);
    mesh.position.set(x,y,z); parent.add(mesh); return mesh;
  };

  // Wide landscaped campus plinth and a curved-looking arrival forecourt.
  box(36,.55,27,groundMat,0,-.48,0);
  box(31,.12,23,material(0x355365,.05,.95),0,-.12,0);
  box(5,.07,13,material(0xb5b5a9,.05,.9),0,-.025,7.2);
  box(13,.08,3.3,material(0x8b9da6,.05,.85),0,-.01,3.7);

  // Main academic building: central glass atrium and two stepped wings.
  box(10.5,5.2,4.1,navy,0,2.55,-2.7);
  box(11,.24,4.55,gold,0,5.2,-2.7);
  box(4.3,7.2,4.6,blue,0,3.6,-.15);
  box(4.55,.25,4.85,gold,0,7.25,-.15);
  box(3.45,5.9,.16,glass,0,3.9,2.18);
  box(1.15,2.7,.18,gold,0,1.4,2.29);
  // Tall atrium mullions.
  for(let x=-1.55;x<=1.56;x+=.78) box(.055,5.65,.12,gold,x,3.9,2.31);
  for(let y=1.35;y<=6.25;y+=1.2) box(3.5,.055,.12,gold,0,y,2.31);

  // Side wings, repeated windows and illuminated floors.
  for(const side of [-1,1]){
    box(5.2,3.8,4.1,blue,side*7.75,1.9,-2.8);
    box(5.45,.22,4.35,gold,side*7.75,3.85,-2.8);
    for(let floor=0;floor<3;floor++){
      for(let col=0;col<5;col++){
        const x=side*7.75+(col-2)*.91;
        box(.61,.82,.1,(floor+col)%3===0?glass:darkGlass,x,.72+floor*1.05,-.68);
        box(.68,.07,.12,gold,x,.29+floor*1.05,-.61);
      }
    }
  }

  // Main entrance identity plaque with Sigma Institute lettering.
  const signCanvas=document.createElement('canvas');
  signCanvas.width=1200; signCanvas.height=240;
  const signCtx=signCanvas.getContext('2d');
  signCtx.fillStyle='#071a3a'; signCtx.fillRect(0,0,1200,240);
  signCtx.strokeStyle='#d4af37'; signCtx.lineWidth=8; signCtx.strokeRect(10,10,1180,220);
  signCtx.textAlign='center'; signCtx.fillStyle='#f3d58a';
  signCtx.font='700 76px Georgia, serif'; signCtx.fillText('SIGMA',600,108);
  signCtx.font='600 35px Arial, sans-serif'; signCtx.fillText('INSTITUTE OF EDUCATION',600,166);
  const signTexture=new THREE.CanvasTexture(signCanvas);
  signTexture.colorSpace=THREE.SRGBColorSpace;
  const signMaterial=new THREE.MeshStandardMaterial({map:signTexture,metalness:.22,roughness:.42});
  const sign=new THREE.Mesh(new THREE.PlaneGeometry(3.85,.78),signMaterial);
  sign.position.set(0,6.7,2.43); campus.add(sign);

  // Roofline details, entrance stairs and pillars.
  for(let i=0;i<7;i++) box(2.9-i*.3,.13,.48,stone,0,.12+i*.12,3.0+i*.28);
  for(const x of [-1.55,1.55]){
    const pillar = new THREE.Mesh(new THREE.CylinderGeometry(.14,.18,3.2,16),stone);
    pillar.position.set(x,1.65,2.42); pillar.castShadow=true; campus.add(pillar);
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(.23,.23,.16,16),gold);
    cap.position.set(x,3.25,2.42); campus.add(cap);
  }

  // Shared landscape materials are declared before the gate shrubs use them.
  const trunkMat=material(0x63432f), leafMat=material(0x28765f,.05,.85);

  // Monumental front entrance gate, with architectural piers and a lit identity band.
  const gate = new THREE.Group(); campus.add(gate);
  const gateStone = material(0xb9c4ce,.18,.48);
  const gateDark = material(0x071a3a,.42,.3);
  for (const gx of [-10.5,10.5]) {
    box(1.05,4.5,1.05,gateStone,gx,2.05,10.1,gate);
    box(1.35,.32,1.35,gold,gx,4.35,10.1,gate);
    box(1.45,.22,1.45,gateDark,gx,4.58,10.1,gate);
  }
  box(22,.65,1.15,gateDark,0,4.25,10.1,gate);
  box(21.7,.1,1.2,gold,0,4.62,10.1,gate);
  const gateCanvas=document.createElement('canvas');
  gateCanvas.width=1400; gateCanvas.height=220;
  const gateCtx=gateCanvas.getContext('2d');
  gateCtx.fillStyle='#071a3a'; gateCtx.fillRect(0,0,1400,220);
  gateCtx.strokeStyle='#d4af37'; gateCtx.lineWidth=7; gateCtx.strokeRect(8,8,1384,204);
  gateCtx.textAlign='center'; gateCtx.fillStyle='#f3d58a';
  gateCtx.font='700 70px Georgia,serif'; gateCtx.fillText('SIGMA INSTITUTE OF EDUCATION',700,140);
  const gateTexture=new THREE.CanvasTexture(gateCanvas); gateTexture.colorSpace=THREE.SRGBColorSpace;
  const gateSign=new THREE.Mesh(new THREE.PlaneGeometry(8.6,1.35),new THREE.MeshStandardMaterial({map:gateTexture,metalness:.25,roughness:.38}));
  gateSign.position.set(0,4.25,10.72); gate.add(gateSign);
  // Forecourt approach and landscaped entrance islands.
  box(5.8,.08,8.2,material(0x9aaab6,.08,.8),0,-.005,7.2,gate);
  for (const gx of [-7.8,7.8]) {
    const island=new THREE.Mesh(new THREE.CylinderGeometry(1.2,1.35,.24,24),material(0x315d50,.02,.95));
    island.position.set(gx,.08,8.4); gate.add(island);
    for(let k=0;k<5;k++){
      const shrub=new THREE.Mesh(new THREE.IcosahedronGeometry(.35,1),leafMat);
      shrub.position.set(gx+(Math.random()-.5)*1.4,.45,8.4+(Math.random()-.5)*1.2);
      gate.add(shrub);
    }
  }

  // Two smaller campus buildings in the distance add scale and depth.
  for(const side of [-1,1]){
    box(5.4,2.7,3.7,navy,side*12.3,1.35,-8.1);
    box(5.6,.18,3.9,gold,side*12.3,2.78,-8.1);
    for(let c=0;c<5;c++) box(.58,1.35,.09,glass,side*12.3+(c-2)*.9,1.45,-6.18);
  }

  // Distant layered hills against the sunset.
  const hillMat1 = material(0x344d70,.02,.98);
  const hillMat2 = material(0x233d60,.02,.98);
  for(let i=0;i<9;i++){
    const hill = new THREE.Mesh(new THREE.ConeGeometry(5.5+i%3,5+i%2,7),i%2?hillMat1:hillMat2);
    hill.position.set(-25+i*6.2,-.1,-19-(i%3)*2); hill.scale.z=.55; hill.receiveShadow=true; scene.add(hill);
  }
  // Sunset disc and soft atmospheric glow.
  const sunDisc = new THREE.Mesh(new THREE.SphereGeometry(2.15,32,24),new THREE.MeshBasicMaterial({color:0xffc27a}));
  sunDisc.position.set(-15,10,-27); scene.add(sunDisc);

  // Landscaped trees, shrubs and glowing path lights.
  for(const [x,z,s] of [[-15,4,1.1],[-12,8,.85],[-9,7,.8],[-5,9,.9],[5,9,.9],[9,7,.8],[12,8,.9],[15,4,1.1],[-15,-5,.8],[15,-5,.8]]){
    const trunk=new THREE.Mesh(new THREE.CylinderGeometry(.13*s,.2*s,1.6*s,9),trunkMat);
    trunk.position.set(x,.75*s,z); trunk.castShadow=true; campus.add(trunk);
    const crown=new THREE.Mesh(new THREE.IcosahedronGeometry(.95*s,1),leafMat);
    crown.position.set(x,1.9*s,z); crown.castShadow=true; campus.add(crown);
    sphere(.45*s,leafMat,x-.35*s,1.55*s,z+.2*s);
  }
  const lampMat = new THREE.MeshBasicMaterial({color:0xffd58c});
  for(const x of [-5.5,-3.2,3.2,5.5]){
    const pole=new THREE.Mesh(new THREE.CylinderGeometry(.035,.06,1.8,8),gold);
    pole.position.set(x,.9,5.1); campus.add(pole);
    sphere(.16,lampMat,x,1.85,5.1);
    const glow=new THREE.PointLight(0xffc878,2.2,5); glow.position.set(x,1.9,5.1); campus.add(glow);
  }

  // Floating atmospheric particles.
  const dust = new THREE.Group(); scene.add(dust);
  for(let i=0;i<(isMobile?18:55);i++){
    const dot=new THREE.Mesh(new THREE.SphereGeometry(.025+Math.random()*.035,7,6),
      new THREE.MeshBasicMaterial({color:i%3===0?0xffd18a:0xa8d9ff,transparent:true,opacity:.55}));
    dot.position.set((Math.random()-.5)*38,Math.random()*13-1,(Math.random()-.5)*30);
    dust.add(dot);
  }

  const resize=()=>{
    const w=Math.max(1,canvas.clientWidth||600),h=Math.max(1,canvas.clientHeight||400);
    renderer.setSize(w,h,false); camera.aspect=w/h; camera.updateProjectionMatrix();
  };
  if('ResizeObserver' in window) new ResizeObserver(resize).observe(canvas);
  else window.addEventListener('resize',resize);
  resize();

  let pointerX=0;
  canvas.addEventListener('pointermove',e=>{
    const r=canvas.getBoundingClientRect();
    pointerX=((e.clientX-r.left)/r.width-.5);
  },{passive:true});

  const clock=new THREE.Clock();
  let lastFrame=0;
  function animate(now){
    requestAnimationFrame(animate);
    if(isMobile && now-lastFrame<33) return;
    lastFrame=now;
    const t=clock.getElapsedTime();
    campus.rotation.y=Math.sin(t*.16)*.035+pointerX*.025;
    dust.rotation.y=t*.008;
    const intro = Math.min(1, t / 4.5);
    const ease = 1 - Math.pow(1 - intro, 3);
    camera.position.x = 21 - 6 * ease + Math.sin(t*.12)*.45;
    camera.position.y = 14 - 3 * ease + Math.sin(t*.2)*.16;
    camera.position.z = 27 - 5 * ease;
    camera.lookAt(0,2.1,1.1);
    renderer.render(scene,camera);
  }
  animate();
}


} catch (error) {
  console.error('Sigma 3D campus could not start; showing lightweight campus illustration.', error);
  const canvas = document.querySelector('#campus3d');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    if (ctx) {
      const draw = () => {
        const w = Math.max(320, canvas.clientWidth || 600);
        const h = Math.max(240, canvas.clientHeight || 400);
        const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
        canvas.width = Math.round(w*dpr); canvas.height = Math.round(h*dpr);
        ctx.setTransform(dpr,0,0,dpr,0,0);
        const sky=ctx.createLinearGradient(0,0,0,h);
        sky.addColorStop(0,'#174b7b'); sky.addColorStop(1,'#071a3a');
        ctx.fillStyle=sky; ctx.fillRect(0,0,w,h);
        const poly=(pts,fill,stroke)=>{ctx.beginPath();pts.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.closePath();ctx.fillStyle=fill;ctx.fill();if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=1;ctx.stroke();}};
        const cx=w*.51, base=h*.73, sx=Math.min(w/650,1), sy=Math.min(h/390,1);
        // Campus grounds and approach road
        poly([[w*.08,base],[cx,base-h*.12],[w*.94,base],[cx,h*.96]],'#294b59');
        poly([[cx-w*.09,base],[cx+w*.09,base],[cx+w*.025,h],[cx-w*.025,h]],'#b9b8aa');
        // Main academic building with visible side and roof planes
        const bw= Math.min(w*.46,300), bh=h*.34, bx=cx-bw/2, by=base-bh;
        poly([[bx,by],[bx+bw*.13,by-bh*.12],[bx+bw,by-bh*.12],[bx+bw,by]],'#47789a','#d4af37');
        poly([[bx+bw,by],[bx+bw+bw*.13,by-bh*.12],[bx+bw+bw*.13,base-bh*.12],[bx+bw,base]],'#102d55','#d4af37');
        poly([[bx,by],[bx+bw,by],[bx+bw,base],[bx,base]],'#173d68','#d4af37');
        // Windows
        for(let r=0;r<3;r++) for(let c=0;c<7;c++){
          const x=bx+12+c*(bw-28)/7, y=by+14+r*(bh-24)/3;
          ctx.fillStyle=(r+c)%3===0?'#b9e5f5':'#3f83a8';ctx.fillRect(x,y,(bw-45)/9,Math.max(10,bh*.12));
          ctx.strokeStyle='#d4af37';ctx.strokeRect(x,y,(bw-45)/9,Math.max(10,bh*.12));
        }
        // Central glass entrance
        ctx.fillStyle='#9bd9ed';ctx.fillRect(cx-bw*.09,by+bh*.43,bw*.18,bh*.57);
        ctx.strokeStyle='#e4bd65';ctx.lineWidth=3;ctx.strokeRect(cx-bw*.09,by+bh*.43,bw*.18,bh*.57);
        // Gate piers and lintel
        const gy=base+h*.015, gh=h*.19;
        ctx.fillStyle='#d4dbe0';ctx.fillRect(w*.12,gy-gh,w*.035,gh);ctx.fillRect(w*.845,gy-gh,w*.035,gh);
        ctx.fillStyle='#071a3a';ctx.fillRect(w*.12,gy-gh,w*.76,h*.055);
        ctx.strokeStyle='#d4af37';ctx.lineWidth=2;ctx.strokeRect(w*.12,gy-gh,w*.76,h*.055);
        ctx.fillStyle='#f5d88d';ctx.font='bold '+Math.max(10,w*.021)+'px Arial';ctx.textAlign='center';
        ctx.fillText('SIGMA INSTITUTE OF EDUCATION',cx,gy-gh+h*.037);
        // Trees
        for(const x of [w*.08,w*.22,w*.77,w*.92]){
          ctx.fillStyle='#704b32';ctx.fillRect(x-3,base-h*.16,6,h*.16);
          ctx.fillStyle='#26785d';ctx.beginPath();ctx.arc(x,base-h*.18,h*.055,0,Math.PI*2);ctx.fill();
        }
        ctx.fillStyle='#f2d58b';ctx.font='600 10px Arial';ctx.textAlign='left';
        ctx.fillText('SIGMA CAMPUS · MADHOGARH',16,22);
      };
      draw();
      if ('ResizeObserver' in window) new ResizeObserver(draw).observe(canvas);
      else window.addEventListener('resize',draw);
    }
  }
}
})();
