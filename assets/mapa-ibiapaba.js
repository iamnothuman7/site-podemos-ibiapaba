/* Podemos Ibiapaba — mapa 3D com limites municipais reais (malha IBGE, simplificada) */
(function(){
"use strict";
var CIDADES=[{"nome": "Viçosa do Ceará", "cor": 1457518, "desc": "No extremo norte da serra, Viçosa do Ceará é uma das cidades mais antigas da região, de casarões históricos, igrejas seculares e tradição na produção de cachaça artesanal. É a porta de entrada da Ibiapaba para quem vem do litoral."}, {"nome": "Tianguá", "cor": 1003414, "desc": "Maior centro comercial da Serra da Ibiapaba, Tianguá concentra comércio, serviços e educação para toda a região. Cortada pela BR-222, é referência em saúde, ensino superior e na produção agrícola do planalto."}, {"nome": "Ubajara", "cor": 748200, "desc": "Ubajara abriga o Parque Nacional de Ubajara, com a famosa gruta, o bondinho sobre o vale e trilhas pela mata da encosta. É o destino de ecoturismo mais conhecido da serra, de clima ameno o ano inteiro."}, {"nome": "Ibiapina", "cor": 614796, "desc": "No coração do planalto, Ibiapina vive da agricultura familiar e do comércio local, cercada por serras e açudes. A cidade guarda forte tradição religiosa e festas populares que movimentam a região."}, {"nome": "São Benedito", "cor": 879997, "desc": "São Benedito é conhecida nacionalmente pela produção de flores e rosas, cultivadas no clima frio da serra e exportadas para todo o país. A floricultura e a agricultura movem a economia do município."}, {"nome": "Carnaubal", "cor": 1395334, "desc": "Carnaubal fica no alto da serra, entre nascentes e áreas de mata preservada. A economia gira em torno da agricultura, da pecuária e do comércio que atende as comunidades rurais do entorno."}, {"nome": "Guaraciaba do Norte", "cor": 1915517, "desc": "Guaraciaba do Norte é um dos polos agrícolas da Ibiapaba, com produção diversificada e feiras que abastecem a região. A cidade também é referência em educação e serviços para os municípios vizinhos."}, {"nome": "Croatá", "cor": 930403, "desc": "No sul da serra, Croatá se destaca pela produção de café sombreado e pela cultura popular, com banda municipal e orquestra filarmônica reconhecidas na região. É terra de nascentes e de forte vida comunitária."}, {"nome": "Ipu", "cor": 677230, "desc": "Ipu é famosa pela Bica do Ipu, queda d'água de mais de 100 metros cercada de lendas, e pelo centro histórico preservado. Fica na descida da serra, ligando o planalto aos sertões do noroeste cearense."}];
var FORMAS=[[[-1.684, 4.31], [-1.611, 4.045], [-1.44, 4.058], [-0.89, 3.842], [-0.912, 3.761], [-0.658, 3.689], [-0.635, 3.631], [-0.564, 3.617], [0.345, 2.826], [-0.06, 2.445], [-0.12, 2.435], [-0.311, 2.261], [-0.658, 2.052], [-0.748, 1.923], [-0.819, 1.872], [-0.909, 1.871], [-1.118, 1.685], [-1.323, 1.622], [-1.413, 1.538], [-1.488, 1.534], [-1.51, 1.6], [-1.623, 1.644], [-1.928, 1.592], [-1.949, 1.649], [-2.129, 1.484], [-2.161, 1.528], [-2.258, 1.529], [-2.374, 1.597], [-2.546, 1.615], [-2.628, 1.694], [-2.749, 1.73], [-2.885, 1.712], [-2.994, 1.759], [-2.919, 2.163], [-3.017, 2.421], [-3.14, 2.461], [-3.206, 2.572], [-3.159, 2.643], [-2.959, 2.672], [-2.879, 2.798], [-2.842, 3.076], [-2.688, 3.125], [-2.603, 3.209], [-2.515, 3.164], [-2.342, 3.155], [-2.254, 3.23], [-2.218, 3.323], [-2.161, 3.299], [-1.761, 4.589]], [[0.248, 1.834], [0.356, 1.453], [0.212, 1.036], [0.171, 1.045], [0.106, 0.977], [0.011, 0.981], [-0.193, 0.861], [-0.354, 0.593], [-0.593, 0.605], [-0.8, 0.539], [-0.938, 0.608], [-1.494, 0.588], [-1.703, 0.374], [-1.827, 0.296], [-1.846, 0.232], [-1.913, 0.244], [-2.051, 0.172], [-2.304, 0.207], [-2.318, 0.308], [-2.406, 0.434], [-2.463, 0.455], [-2.468, 0.58], [-2.528, 0.716], [-2.604, 0.74], [-2.659, 0.683], [-2.7, 0.711], [-2.441, 0.961], [-2.365, 1.08], [-2.415, 1.206], [-2.388, 1.405], [-2.349, 1.452], [-2.259, 1.471], [-2.258, 1.529], [-2.161, 1.528], [-2.129, 1.484], [-1.949, 1.649], [-1.928, 1.592], [-1.623, 1.644], [-1.51, 1.6], [-1.488, 1.534], [-1.413, 1.538], [-1.323, 1.622], [-1.118, 1.685], [-0.909, 1.871], [-0.819, 1.872], [-0.713, 2.002], [-0.653, 2.021], [-0.658, 2.052], [-0.311, 2.261], [-0.12, 2.435], [-0.06, 2.445], [0.345, 2.826], [0.259, 2.899], [0.395, 3.006], [0.297, 3.076], [0.298, 3.15], [0.405, 3.206], [0.404, 3.343], [0.545, 3.548], [0.542, 3.638], [0.702, 3.39], [0.742, 3.266], [0.669, 3.06], [0.487, 2.799], [0.228, 2.631], [0.152, 2.521]], [[0.54, 0.987], [1.043, 0.997], [1.039, 0.935], [1.076, 0.926], [1.017, 0.734], [0.949, 0.734], [0.97, 0.628], [0.936, 0.633], [0.911, 0.558], [0.856, 0.569], [0.8, 0.528], [0.712, 0.407], [0.678, 0.425], [0.616, 0.39], [0.562, 0.44], [0.384, 0.387], [0.237, 0.406], [0.217, 0.27], [0.05, 0.257], [-0.053, 0.126], [-0.13, 0.12], [-0.287, 0.223], [-0.409, 0.233], [-1.313, -0.066], [-1.433, -0.071], [-1.499, -0.13], [-2.184, -0.312], [-2.121, -0.119], [-2.176, 0.07], [-2.304, 0.207], [-2.051, 0.172], [-1.913, 0.244], [-1.846, 0.232], [-1.827, 0.296], [-1.703, 0.374], [-1.494, 0.588], [-0.938, 0.608], [-0.8, 0.539], [-0.593, 0.605], [-0.354, 0.593], [-0.193, 0.861], [0.011, 0.981], [0.106, 0.977], [0.171, 1.045]], [[0.395, 0.365], [0.417, 0.329], [0.487, 0.342], [0.469, 0.254], [0.512, 0.289], [0.5, 0.226], [0.531, 0.213], [1.056, 0.297], [0.909, 0.049], [0.654, 0.004], [0.734, -0.232], [0.637, -0.244], [0.614, -0.46], [0.555, -0.373], [0.457, -0.387], [0.328, -0.483], [0.221, -0.497], [-0.283, -0.417], [-0.738, -0.477], [-0.772, -0.512], [-0.882, -0.488], [-1.077, -0.512], [-1.211, -0.585], [-1.311, -0.555], [-1.394, -0.444], [-1.72, -0.53], [-1.853, -0.67], [-1.972, -0.672], [-2.04, -0.724], [-2.265, -0.762], [-2.336, -0.812], [-2.383, -0.791], [-2.255, -0.651], [-2.33, -0.467], [-2.222, -0.308], [-1.842, -0.234], [-1.499, -0.13], [-1.433, -0.071], [-1.313, -0.066], [-0.409, 0.233], [-0.287, 0.223], [-0.13, 0.12], [-0.053, 0.126], [0.05, 0.257], [0.217, 0.27], [0.237, 0.406], [0.37, 0.405], [0.35, 0.373]], [[0.567, -0.481], [0.557, -0.515], [0.62, -0.521], [0.633, -0.568], [0.568, -0.601], [0.541, -0.679], [0.587, -0.73], [0.586, -0.847], [0.542, -0.869], [0.578, -0.903], [0.56, -0.987], [0.482, -1.075], [0.515, -1.184], [0.553, -1.195], [0.552, -1.286], [0.627, -1.299], [0.636, -1.348], [0.691, -1.347], [0.786, -1.431], [0.656, -1.465], [0.638, -1.508], [0.533, -1.559], [0.506, -1.597], [0.53, -1.651], [0.396, -1.676], [0.276, -1.639], [0.172, -1.684], [0.269, -1.57], [0.244, -1.304], [-0.115, -0.956], [-0.404, -0.943], [-0.77, -1.014], [-1.002, -0.9], [-1.236, -0.993], [-1.481, -1.379], [-1.541, -1.411], [-1.417, -1.095], [-1.453, -0.982], [-1.359, -0.913], [-1.36, -0.832], [-1.404, -0.801], [-1.773, -0.774], [-1.859, -0.715], [-1.842, -0.635], [-1.72, -0.53], [-1.394, -0.444], [-1.311, -0.555], [-1.211, -0.585], [-1.077, -0.512], [-0.882, -0.488], [-0.772, -0.512], [-0.738, -0.477], [-0.283, -0.417], [0.221, -0.497], [0.328, -0.483], [0.457, -0.387], [0.555, -0.373], [0.614, -0.46]], [[-0.823, -1.01], [-0.404, -0.943], [-0.115, -0.956], [0.244, -1.304], [0.269, -1.57], [-0.367, -2.201], [-0.429, -2.058], [-0.511, -2.015], [-0.586, -1.911], [-0.673, -1.99], [-1.068, -1.982], [-1.133, -1.905], [-1.252, -1.851], [-1.192, -1.766], [-1.389, -1.729], [-1.459, -1.543], [-1.568, -1.434], [-1.481, -1.379], [-1.236, -0.993], [-1.002, -0.9]], [[0.866, -1.481], [1.046, -1.492], [1.086, -1.462], [1.255, -1.505], [1.282, -1.592], [1.413, -1.522], [1.487, -1.548], [1.524, -1.634], [1.503, -1.693], [1.543, -1.716], [1.503, -1.85], [1.44, -1.858], [1.492, -1.892], [1.417, -1.923], [1.344, -2.13], [0.989, -2.277], [0.967, -2.369], [0.876, -2.46], [0.986, -2.777], [0.875, -3.025], [0.751, -2.993], [0.562, -2.853], [0.613, -2.796], [0.516, -2.68], [0.393, -2.738], [0.473, -2.812], [0.35, -2.866], [0.336, -2.803], [0.289, -2.831], [-0.016, -2.63], [-0.592, -2.502], [-1.549, -3.206], [-1.611, -3.184], [-1.397, -2.874], [-1.395, -2.747], [-1.515, -2.221], [-1.252, -1.851], [-1.133, -1.905], [-1.068, -1.982], [-0.673, -1.99], [-0.586, -1.911], [-0.511, -2.015], [-0.429, -2.058], [-0.367, -2.201], [0.217, -1.656], [0.276, -1.639], [0.396, -1.676], [0.53, -1.651], [0.506, -1.597], [0.656, -1.465], [0.848, -1.432]], [[0.245, -2.802], [0.289, -2.831], [0.336, -2.803], [0.35, -2.866], [0.393, -2.871], [0.473, -2.812], [0.393, -2.738], [0.516, -2.68], [0.613, -2.796], [0.562, -2.853], [0.751, -2.993], [0.875, -3.025], [0.902, -3.158], [1.061, -3.147], [1.134, -3.048], [1.151, -3.134], [1.077, -3.188], [1.107, -3.286], [1.019, -3.333], [0.97, -3.466], [1.05, -3.476], [0.941, -3.59], [0.976, -3.642], [0.915, -3.718], [0.816, -3.733], [0.714, -3.844], [0.259, -3.94], [-0.739, -3.829], [-0.993, -3.954], [-1.403, -3.988], [-1.445, -4.02], [-1.59, -3.925], [-1.815, -3.907], [-1.812, -3.717], [-1.686, -3.496], [-1.689, -3.287], [-1.611, -3.184], [-1.549, -3.206], [-0.592, -2.502], [-0.016, -2.63]], [[1.653, -2.193], [1.602, -2.301], [1.66, -2.346], [1.661, -2.472], [1.581, -2.605], [1.752, -2.641], [1.737, -2.681], [1.772, -2.696], [1.826, -2.676], [1.809, -2.705], [1.873, -2.763], [1.993, -2.671], [2.16, -2.73], [2.19, -2.778], [2.262, -2.735], [2.639, -2.802], [3.206, -2.655], [3.134, -2.697], [3.084, -2.859], [2.948, -2.896], [2.893, -2.98], [2.883, -3.103], [2.699, -3.259], [2.66, -3.334], [2.674, -3.41], [2.615, -3.43], [2.583, -3.56], [2.663, -3.697], [2.44, -3.966], [2.479, -4.055], [2.446, -4.079], [2.454, -4.172], [2.4, -4.214], [2.343, -4.355], [2.415, -4.559], [2.376, -4.589], [2.231, -4.509], [2.073, -4.301], [1.921, -3.881], [1.751, -3.614], [1.758, -3.665], [1.649, -3.792], [1.564, -4.018], [0.941, -3.59], [1.05, -3.476], [0.97, -3.466], [1.019, -3.333], [1.107, -3.286], [1.077, -3.188], [1.151, -3.134], [1.134, -3.048], [1.061, -3.147], [0.891, -3.15], [0.875, -3.025], [0.986, -2.777], [0.876, -2.46], [0.967, -2.369], [0.989, -2.277], [1.344, -2.13], [1.407, -1.992], [1.743, -2.067], [1.653, -2.142]]];
var palco=document.getElementById("mapaPalco"); if(!palco)return;
var lista=document.getElementById("mapaCidades"),nomeEl=document.getElementById("mapaNome"),
    descEl=document.getElementById("mapaDescricao"),troca=document.getElementById("mapaTroca");
var reduzido=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
var atual=-1,pecas=[],ciclo=null,pausaAte=0,visivel=false;
var botoes=CIDADES.map(function(c,i){
  var li=document.createElement("li"),b=document.createElement("button");
  b.type="button";b.textContent=c.nome;b.setAttribute("aria-pressed","false");
  ["click","mouseenter","focus"].forEach(function(ev){b.addEventListener(ev,function(){selecionar(i);pausar()})});
  li.appendChild(b);lista.appendChild(li);return b;
});
function selecionar(i){
  if(i===atual)return; atual=i;
  botoes.forEach(function(b,j){b.classList.toggle("ativo",j===i);b.setAttribute("aria-pressed",j===i?"true":"false")});
  troca.classList.add("saindo");
  setTimeout(function(){nomeEl.textContent=CIDADES[i].nome;descEl.textContent=CIDADES[i].desc;troca.classList.remove("saindo")},reduzido?0:240);
  pecas.forEach(function(p,j){
    p.alvoZ=j===i?0.34:0;
    if(p.topo){p.topo.color.set(j===i?0x22b8e6:CIDADES[j].cor);p.topo.emissive.set(j===i?0x075a70:0x000000);
      p.lado.color.set(j===i?0x0b7ea6:new THREE.Color(CIDADES[j].cor).multiplyScalar(0.52).getHex())}
    if(p.el)p.el.setAttribute("fill",j===i?"#22b8e6":"#"+CIDADES[j].cor.toString(16).padStart(6,"0"));
  });
}
function pausar(){pausaAte=Date.now()+9000}
function iniciarCiclo(){
  if(reduzido||ciclo)return;
  ciclo=setInterval(function(){if(visivel&&Date.now()>pausaAte)selecionar((atual+1)%CIDADES.length)},5000);
}
if("IntersectionObserver" in window){
  new IntersectionObserver(function(es){visivel=es[0].isIntersecting},{threshold:.06}).observe(palco);
}else visivel=true;
function fallback(){
  var fb=document.getElementById("mapaFallback");fb.classList.add("mostra");
  var xs=[],ys=[];FORMAS.forEach(function(f){f.forEach(function(p){xs.push(p[0]);ys.push(p[1])})});
  var minX=Math.min.apply(null,xs),maxX=Math.max.apply(null,xs),minY=Math.min.apply(null,ys),maxY=Math.max.apply(null,ys);
  var polys=CIDADES.map(function(c,i){
    var pts=FORMAS[i].map(function(p){return ((p[0]-minX)*100).toFixed(1)+","+((maxY-p[1])*100).toFixed(1)}).join(" ");
    return '<polygon data-peca="'+i+'" points="'+pts+'" fill="#'+c.cor.toString(16).padStart(6,"0")+'" stroke="rgba(4,18,30,.85)" stroke-width="1.6" stroke-linejoin="round" style="cursor:pointer"/>';
  }).join("");
  fb.innerHTML='<svg viewBox="-8 -8 '+((maxX-minX)*100+16)+' '+((maxY-minY)*100+16)+'" width="100%" height="100%" preserveAspectRatio="xMidYMid meet" aria-hidden="true">'+polys+'</svg>';
  pecas=CIDADES.map(function(c,i){var el=fb.querySelector('[data-peca="'+i+'"]');
    el.addEventListener("pointerenter",function(){selecionar(i);pausar()});
    el.addEventListener("click",function(){selecionar(i);pausar()});
    return{alvoZ:0,el:el}});
  selecionar(0);
}
function iniciar(){
  if(!window.THREE){fallback();iniciarCiclo();return}
  var renderer;
  try{renderer=new THREE.WebGLRenderer({antialias:true,alpha:true})}catch(e){fallback();iniciarCiclo();return}
  renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.8));
  renderer.domElement.setAttribute("aria-hidden","true");
  palco.appendChild(renderer.domElement);
  var cena=new THREE.Scene();
  var camera=new THREE.PerspectiveCamera(37,1,.1,120);
  cena.add(new THREE.AmbientLight(0xffffff,.58));
  var sol=new THREE.DirectionalLight(0xffffff,.88);sol.position.set(5,-6,12);cena.add(sol);
  var preenchimento=new THREE.DirectionalLight(0x9fdcff,.35);preenchimento.position.set(-7,4,7);cena.add(preenchimento);
  var grupo=new THREE.Group();cena.add(grupo);
  pecas=CIDADES.map(function(c,i){
    var pts=FORMAS[i];
    var cx=0,cy=0;pts.forEach(function(p){cx+=p[0];cy+=p[1]});cx/=pts.length;cy/=pts.length;
    var forma=new THREE.Shape();
    pts.forEach(function(p,j){
      var x=cx+(p[0]-cx)*0.965,y=cy+(p[1]-cy)*0.965;
      if(j===0)forma.moveTo(x,y);else forma.lineTo(x,y);
    });
    forma.closePath();
    var geo=new THREE.ExtrudeGeometry(forma,{depth:.34,bevelEnabled:true,bevelThickness:.025,bevelSize:.022,bevelSegments:1,steps:1});
    var topo=new THREE.MeshStandardMaterial({color:c.cor,roughness:.5,metalness:.05});
    var lado=new THREE.MeshStandardMaterial({color:new THREE.Color(c.cor).multiplyScalar(.52),roughness:.68,metalness:.04});
    var mesh=new THREE.Mesh(geo,[topo,lado]);mesh.userData.indice=i;grupo.add(mesh);
    return{mesh:mesh,topo:topo,lado:lado,alvoZ:0};
  });
  var caixa=new THREE.Box3().setFromObject(grupo),centro=caixa.getCenter(new THREE.Vector3()),tam=caixa.getSize(new THREE.Vector3());
  selecionar(0);
  var ray=new THREE.Raycaster(),mouse=new THREE.Vector2();
  function apontar(e){
    var r=renderer.domElement.getBoundingClientRect();
    mouse.x=((e.clientX-r.left)/r.width)*2-1;mouse.y=-((e.clientY-r.top)/r.height)*2+1;
    ray.setFromCamera(mouse,camera);
    var hits=ray.intersectObjects(pecas.map(function(p){return p.mesh}));
    if(hits.length){selecionar(hits[0].object.userData.indice);pausar()}
  }
  renderer.domElement.addEventListener("pointermove",function(e){if(e.pointerType==="mouse")apontar(e)});
  renderer.domElement.addEventListener("pointerdown",apontar);
  function dimensionar(){
    var w=palco.clientWidth,h=palco.clientHeight;if(!w||!h)return;
    renderer.setSize(w,h);camera.aspect=w/h;
    var vFov=THREE.MathUtils.degToRad(camera.fov);
    var distY=(tam.y*.62)/(2*Math.tan(vFov/2));
    var distX=(tam.x*.78)/(2*Math.tan(vFov/2)*camera.aspect);
    var dist=Math.max(distY,distX)*1.22+2.2;
    camera.position.set(centro.x,centro.y-dist*.58,dist*.82);
    camera.lookAt(centro.x,centro.y+.12,0);
    camera.updateProjectionMatrix();
  }
  dimensionar();
  if("ResizeObserver" in window)new ResizeObserver(dimensionar).observe(palco);
  window.addEventListener("resize",dimensionar);
  iniciarCiclo();
  (function animar(){
    requestAnimationFrame(animar);
    if(!visivel)return;
    pecas.forEach(function(p){p.mesh.position.z+=(p.alvoZ-p.mesh.position.z)*(reduzido?1:.085)});
    renderer.render(cena,camera);
  })();
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",function(){setTimeout(iniciar,40)});
else setTimeout(iniciar,40);
})();
