// Minimal stand-in for Three.js r128 so the app's logic can run in a headless
// browser where the CDN can't be reached. Nothing is drawn: this checks for
// script errors and wiring, not for how the 3D view looks.
(function(){
  function any(){
    const f = function(){ return p; };
    const p = new Proxy(f, {
      get(t,k){ if(k===Symbol.toPrimitive) return ()=>0; if(k==='then') return undefined; if(k in t) return t[k]; return p; },
      set(t,k,v){ t[k]=v; return true; },
      apply(){ return p; }, construct(){ return any(); }
    });
    return p;
  }
  class Vector3{constructor(x=0,y=0,z=0){this.x=x;this.y=y;this.z=z;}
    set(x,y,z){this.x=x;this.y=y;this.z=z;return this}copy(v){this.x=v.x;this.y=v.y;this.z=v.z;return this}clone(){return new Vector3(this.x,this.y,this.z)}
    add(v){this.x+=v.x;this.y+=v.y;this.z+=v.z;return this}sub(v){this.x-=v.x;this.y-=v.y;this.z-=v.z;return this}
    multiplyScalar(s){this.x*=s;this.y*=s;this.z*=s;return this}length(){return Math.hypot(this.x,this.y,this.z)}
    normalize(){const l=this.length()||1;return this.multiplyScalar(1/l)}lerp(v,a){this.x+=(v.x-this.x)*a;this.y+=(v.y-this.y)*a;this.z+=(v.z-this.z)*a;return this}
    distanceTo(v){return Math.hypot(this.x-v.x,this.y-v.y,this.z-v.z)}applyMatrix4(){return this}project(){return this}addScaledVector(v,s){this.x+=v.x*s;this.y+=v.y*s;this.z+=v.z*s;return this}
    dot(v){return this.x*v.x+this.y*v.y+this.z*v.z}setFromMatrixPosition(){return this}subVectors(a,b){this.x=a.x-b.x;this.y=a.y-b.y;this.z=a.z-b.z;return this}
    addVectors(a,b){this.x=a.x+b.x;this.y=a.y+b.y;this.z=a.z+b.z;return this}min(v){this.x=Math.min(this.x,v.x);this.y=Math.min(this.y,v.y);this.z=Math.min(this.z,v.z);return this}max(v){this.x=Math.max(this.x,v.x);this.y=Math.max(this.y,v.y);this.z=Math.max(this.z,v.z);return this}
    crossVectors(){return this}cross(){return this}setLength(l){return this.normalize().multiplyScalar(l)}equals(v){return this.x===v.x&&this.y===v.y&&this.z===v.z}divideScalar(s){return this.multiplyScalar(1/s)}}
  class Color{constructor(h){this.r=0;this.g=0;this.b=0;if(h!==undefined)this.setHex(h)}
    setHex(h){h=Number(h)||0;this.r=(h>>16&255)/255;this.g=(h>>8&255)/255;this.b=(h&255)/255;return this}
    getHex(){return (Math.round(this.r*255)<<16)|(Math.round(this.g*255)<<8)|Math.round(this.b*255)}
    getHexString(){return ('000000'+this.getHex().toString(16)).slice(-6)}
    getHSL(t){t.h=0;t.s=0.5;t.l=0.5;return t}setHSL(){return this}copy(c){this.r=c.r;this.g=c.g;this.b=c.b;return this}clone(){return new Color().copy(this)}
    lerp(c,a){this.r+=(c.r-this.r)*a;this.g+=(c.g-this.g)*a;this.b+=(c.b-this.b)*a;return this}set(h){if(typeof h==='number')this.setHex(h);return this}}
  class Obj{constructor(){this.children=[];this.position=new Vector3();this.scale=new Vector3(1,1,1);this.rotation=new Vector3();this.visible=true;this.matrix={};this.parent=null}
    add(...o){o.forEach(c=>{this.children.push(c);c.parent=this});return this}remove(o){this.children=this.children.filter(c=>c!==o);return this}
    updateMatrix(){}updateMatrixWorld(){}lookAt(){}traverse(f){f(this);this.children.forEach(c=>c.traverse?c.traverse(f):0)}dispose(){}}
  class Material{constructor(o){Object.assign(this,o||{});this.color=new Color(o&&o.color);this.opacity=(o&&o.opacity)??1}dispose(){}clone(){return new Material(this)}}
  class Geo{dispose(){}computeBoundingBox(){}}
  class InstancedMesh extends Obj{constructor(g,m,n){super();this.geometry=g;this.material=m;this.count=n;this.instanceMatrix={needsUpdate:false}}setMatrixAt(){}getMatrixAt(){}setColorAt(){}}
  class Mesh extends Obj{constructor(g,m){super();this.geometry=g;this.material=m}}
  class Camera extends Obj{constructor(fov,a){super();this.fov=fov;this.aspect=a;this.up=new Vector3(0,1,0)}updateProjectionMatrix(){}setViewOffset(){this.view=1}clearViewOffset(){this.view=null}getWorldDirection(v){return v.set(0,0,-1)}}
  class Renderer{constructor(){this.domElement=document.createElement('canvas');this.shadowMap={};}setSize(w,h){this.domElement.style.width=w+'px';this.domElement.style.height=h+'px'}setPixelRatio(){}render(){}setClearColor(){}}
  class Controls{constructor(c){this.object=c;this.target=new Vector3();}update(){}addEventListener(){}listenToKeyEvents(){}}
  window.THREE = new Proxy({Vector3,Color,Object3D:Obj,Group:Obj,Scene:Obj,Mesh,InstancedMesh,PerspectiveCamera:Camera,WebGLRenderer:Renderer,OrbitControls:Controls,
    MeshPhongMaterial:Material,MeshBasicMaterial:Material,MeshStandardMaterial:Material,SpriteMaterial:Material,LineBasicMaterial:Material,
    SphereGeometry:Geo,BoxGeometry:Geo,PlaneGeometry:Geo,BufferGeometry:Geo,EdgesGeometry:Geo,
    Sprite:class extends Obj{constructor(m){super();this.material=m}},CanvasTexture:class{dispose(){}},AmbientLight:Obj,DirectionalLight:class extends Obj{constructor(){super();this.shadow=any()}},
    GridHelper:class extends Obj{constructor(){super();this.material=new Material()}},LineSegments:Mesh,Box3:class{constructor(a,b){this.min=a||new Vector3();this.max=b||new Vector3()}},
    PCFSoftShadowMap:1,DoubleSide:2,MathUtils:{clamp:(x,a,b)=>Math.min(b,Math.max(a,x)),degToRad:d=>d*Math.PI/180}},
    {get(t,k){return k in t? t[k] : any()}});
})();
