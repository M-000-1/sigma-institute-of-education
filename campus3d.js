import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js';

const canvas = document.querySelector('#campus3d');
if (canvas) {
  const scene = new THREE.Scene();
  scene.background = null;
  scene.fog = new THREE.FogExp2(0x0a2850, 0.035);
  const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100);
  camera.position.set(10, 8, 14);
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.25;

  scene.add(new THREE.HemisphereLight(0xa9d7ff, 0x17213c, 2.1));
  const sun = new THREE.DirectionalLight(0xffd995, 3.2);
  sun.position.set(-7, 12, 8); sun.castShadow = true; sun.shadow.mapSize.set(1024,1024); scene.add(sun);
  const fill = new THREE.PointLight(0x4b9fff, 30, 30); fill.position.set(7,5,-5); scene.add(fill);

  const mat = (color, metalness=0.1, roughness=0.55) => new THREE.MeshStandardMaterial({color,metalness,roughness});
  const navy=mat(0x123d72,0.35,0.32), blue=mat(0x28649b,0.25,0.34), pale=mat(0xc8d9e9,0.15,0.3), gold=mat(0xe8bd65,0.65,0.28), glass=new THREE.MeshStandardMaterial({color:0x75c8ff,metalness:0.6,roughness:0.15,emissive:0x123b60,emissiveIntensity:.45}), groundMat=mat(0x183b4b,0.1,.9);
  const campus = new THREE.Group(); scene.add(campus);
  const box=(w,h,d,material,x,y,z,parent=campus)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),material);m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;parent.add(m);return m;};
  box(19,.35,13,groundMat,0,-.25,0);
  box(15,.12,9,mat(0x243e55),0,-.04,0);
  // Main academic building
  box(8,3.3,3.1,navy,0,1.65,-1.7);
  box(8.5,.22,3.45,gold,0,3.35,-1.7);
  box(8.8,.18,3.7,pale,0,3.52,-1.7);
  // Central entrance block and pediment
  box(2.5,4.2,3.5,blue,0,2.1,.25);
  const roof=new THREE.Mesh(new THREE.ConeGeometry(2.1,.9,4),gold);roof.rotation.y=Math.PI/4;roof.position.set(0,4.65,.2);roof.castShadow=true;campus.add(roof);
  box(1.1,2.2,.12,gold,0,1.1,2.06);
  // Wings and roof details
  for(let side of [-1,1]){
    box(3.2,1.1,3.25,blue,side*5.55,.55,-1.7);
    box(3.4,.16,3.45,gold,side*5.55,1.15,-1.7);
    for(let floor=0;floor<2;floor++){
      for(let col=0;col<4;col++){
        const x=side*5.55+(col-1.5)*.72;
        box(.42,.72,.08,glass,x,0.65+floor*1.18,-.03);
        box(.48,.07,.1,gold,x,.28+floor*1.18,-.01);
      }
    }
  }
  // Front windows, columns and sign
  for(let floor=0;floor<3;floor++){
    for(let col=0;col<9;col++){
      const x=-3.5+col*.875;
      box(.55,.68,.08,glass,x,.75+floor*.88,-.1);
      box(.61,.06,.1,gold,x,.39+floor*.88,-.06);
    }
  }
  for(let x of [-1.1,1.1]){const pillar=new THREE.Mesh(new THREE.CylinderGeometry(.09,.12,2.6,12),pale);pillar.position.set(x,1.3,2.1);pillar.castShadow=true;campus.add(pillar);}
  // Courtyard path
  box(2.2,.08,6,mat(0x9aabb9),0,-.02,5.0);
  // Trees
  const trunkMat=mat(0x765239), leafMat=mat(0x287b68);
  for(const [x,z,s] of [[-7,3,1],[-8,-3,.85],[7,3,1],[8,-3,.85],[-4,5,.8],[4,5,.8]]){
    const trunk=new THREE.Mesh(new THREE.CylinderGeometry(.12*s,.18*s,1.2*s,8),trunkMat);trunk.position.set(x,.55*s,z);trunk.castShadow=true;campus.add(trunk);
    const crown=new THREE.Mesh(new THREE.IcosahedronGeometry(.78*s,1),leafMat);crown.position.set(x,1.45*s,z);crown.castShadow=true;campus.add(crown);
  }
  // Decorative lamps
  for(const x of [-3.3,3.3]){const pole=new THREE.Mesh(new THREE.CylinderGeometry(.035,.05,1.5,8),gold);pole.position.set(x,.75,3.4);campus.add(pole);const lamp=new THREE.Mesh(new THREE.SphereGeometry(.13,12,12),new THREE.MeshBasicMaterial({color:0xffdf9a}));lamp.position.set(x,1.55,3.4);campus.add(lamp);}
  // Floating gold particles
  const particles=new THREE.Group();scene.add(particles);
  for(let i=0;i<38;i++){const p=new THREE.Mesh(new THREE.SphereGeometry(.025+Math.random()*.025,8,8),new THREE.MeshBasicMaterial({color:0xf2ce83,transparent:true,opacity:.65}));p.position.set((Math.random()-.5)*18,Math.random()*7-1,(Math.random()-.5)*12);particles.add(p);}
  const resize=()=>{const w=canvas.clientWidth||600,h=canvas.clientHeight||400;renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();};
  new ResizeObserver(resize).observe(canvas);resize();
  let pointerX=0, pointerY=0;
  canvas.addEventListener('pointermove',e=>{const r=canvas.getBoundingClientRect();pointerX=((e.clientX-r.left)/r.width-.5)*.35;pointerY=((e.clientY-r.top)/r.height-.5)*.18;});
  const clock=new THREE.Clock();
  function animate(){requestAnimationFrame(animate);const t=clock.getElapsedTime();campus.rotation.y=Math.sin(t*.22)*.09+pointerX;campus.rotation.x=Math.sin(t*.18)*.025-pointerY;particles.rotation.y=t*.025;camera.lookAt(0,1.1,0);renderer.render(scene,camera);}
  animate();
}