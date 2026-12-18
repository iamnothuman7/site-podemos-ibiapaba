/* Podemos Ibiapaba — mapa 3D com limites municipais reais (malha IBGE, simplificada) */
(function(){
"use strict";
var CIDADES=[{"nome": "Viçosa do Ceará", "cor": 1457518, "desc": "No extremo norte da serra, Viçosa do Ceará é uma das cidades mais antigas da região, de casarões históricos, igrejas seculares e tradição na produção de cachaça artesanal. É a porta de entrada da Ibiapaba para quem vem do litoral."}, {"nome": "Tianguá", "cor": 1003414, "desc": "Maior centro comercial da Serra da Ibiapaba, Tianguá concentra comércio, serviços e educação para toda a região. Cortada pela BR-222, é referência em saúde, ensino superior e na produção agrícola do planalto."}, {"nome": "Frecheirinha", "cor": 1732533, "desc": "Frecheirinha fica no norte da área de influência da Ibiapaba, no caminho entre a serra e o litoral. O município vive da agricultura, da pecuária e do comércio de proximidade."}, {"nome": "Ubajara", "cor": 748200, "desc": "Ubajara abriga o Parque Nacional de Ubajara, com a famosa gruta, o bondinho sobre o vale e trilhas pela mata da encosta. É o destino de ecoturismo mais conhecido da serra, de clima ameno o ano inteiro."}, {"nome": "Mucambo", "cor": 1931960, "desc": "Mucambo fica no sopé oriental da serra, vizinho de Pacujá e Graça. O município vive da agricultura, da pecuária e do comércio que serve às comunidades do entorno."}, {"nome": "Ibiapina", "cor": 614796, "desc": "No coração do planalto, Ibiapina vive da agricultura familiar e do comércio local, cercada por serras e açudes. A cidade guarda forte tradição religiosa e festas populares que movimentam a região."}, {"nome": "Pacujá", "cor": 937359, "desc": "Pacujá está no sopé da Serra da Ibiapaba, em área de transição entre a serra e o sertão. Agricultura, pecuária e comércio local movimentam o dia a dia do município."}, {"nome": "Graça", "cor": 1400478, "desc": "Graça fica no sopé oriental da serra, entre o planalto e o sertão. A economia do município gira em torno da agricultura, da pecuária e do comércio local que atende as comunidades rurais."}, {"nome": "São Benedito", "cor": 879997, "desc": "São Benedito é conhecida nacionalmente pela produção de flores e rosas, cultivadas no clima frio da serra e exportadas para todo o país. A floricultura e a agricultura movem a economia do município."}, {"nome": "Reriutaba", "cor": 1534120, "desc": "Reriutaba fica às margens do rio Acaraú, no sopé da Ibiapaba. A cidade é conhecida pelo comércio e pelos serviços que atendem também os municípios vizinhos da região."}, {"nome": "Carnaubal", "cor": 1395334, "desc": "Carnaubal fica no alto da serra, entre nascentes e áreas de mata preservada. A economia gira em torno da agricultura, da pecuária e do comércio que atende as comunidades rurais do entorno."}, {"nome": "Guaraciaba do Norte", "cor": 1915517, "desc": "Guaraciaba do Norte é um dos polos agrícolas da Ibiapaba, com produção diversificada e feiras que abastecem a região. A cidade também é referência em educação e serviços para os municípios vizinhos."}, {"nome": "Pires Ferreira", "cor": 1198462, "desc": "Pires Ferreira está no sopé sul da serra, vizinho de Ipu e Reriutaba. Agricultura familiar, pecuária e comércio local são a base da economia do município."}, {"nome": "Ipu", "cor": 677230, "desc": "Ipu é famosa pela Bica do Ipu, queda d'água de mais de 100 metros cercada de lendas, e pelo centro histórico preservado. Fica na descida da serra, ligando o planalto aos sertões do noroeste cearense."}, {"nome": "Croatá", "cor": 930403, "desc": "No sul da serra, Croatá se destaca pela produção de café sombreado e pela cultura popular, com banda municipal e orquestra filarmônica reconhecidas na região. É terra de nascentes e de forte vida comunitária."}, {"nome": "Ipueiras", "cor": 869238, "desc": "Ipueiras é o município mais ao sul da área de atuação, entre a serra e o sertão dos Inhamuns. Agricultura, pecuária e comércio fazem a economia local girar."}];
var FORMAS=[[[-3.213, 2.572], [-3.19, 2.495], [-3.016, 2.408], [-2.925, 2.162], [-3.0, 1.758], [-2.862, 1.708], [-2.755, 1.729], [-2.6, 1.676], [-2.551, 1.615], [-2.379, 1.596], [-2.127, 1.485], [-1.943, 1.644], [-1.902, 1.592], [-1.597, 1.647], [-1.512, 1.606], [-1.473, 1.531], [-1.406, 1.536], [-1.326, 1.622], [-1.163, 1.696], [-1.119, 1.686], [-0.87, 1.873], [-0.815, 1.871], [-0.714, 2.002], [-0.612, 1.996], [-0.613, 2.101], [-0.315, 2.244], [0.07, 2.577], [0.141, 2.698], [0.219, 2.704], [0.346, 2.826], [-0.565, 3.614], [-0.71, 3.711], [-0.912, 3.766], [-0.892, 3.841], [-1.449, 4.079], [-1.614, 4.044], [-1.765, 4.587], [-1.817, 3.93], [-2.009, 3.709], [-2.04, 3.606], [-2.19, 3.588], [-2.22, 3.525], [-2.128, 3.504], [-2.244, 3.36], [-2.293, 3.373], [-2.405, 3.27], [-2.429, 3.2], [-2.615, 3.21], [-2.694, 3.125], [-2.848, 3.075], [-2.884, 2.812], [-2.966, 2.672], [-3.166, 2.642]], [[0.546, 3.656], [0.569, 3.566], [0.464, 3.498], [0.377, 3.289], [0.415, 3.231], [0.292, 3.143], [0.401, 3.003], [0.276, 2.913], [0.346, 2.826], [0.219, 2.704], [0.141, 2.698], [0.07, 2.577], [-0.315, 2.244], [-0.613, 2.101], [-0.612, 1.996], [-0.714, 2.002], [-0.815, 1.871], [-0.87, 1.873], [-1.119, 1.686], [-1.326, 1.622], [-1.406, 1.536], [-1.473, 1.531], [-1.512, 1.606], [-1.597, 1.647], [-1.902, 1.592], [-1.943, 1.644], [-2.127, 1.485], [-2.158, 1.524], [-2.263, 1.528], [-2.264, 1.471], [-2.362, 1.446], [-2.421, 1.287], [-2.37, 1.08], [-2.691, 0.733], [-2.658, 0.688], [-2.613, 0.738], [-2.489, 0.628], [-2.462, 0.449], [-2.323, 0.307], [-2.309, 0.206], [-2.015, 0.185], [-1.908, 0.253], [-1.854, 0.245], [-1.829, 0.346], [-1.706, 0.376], [-1.49, 0.582], [-1.254, 0.582], [-1.086, 0.626], [-0.934, 0.612], [-0.798, 0.544], [-0.588, 0.612], [-0.346, 0.598], [-0.202, 0.865], [0.032, 0.996], [0.104, 0.984], [0.186, 1.058], [0.214, 1.037], [0.366, 1.458], [0.246, 1.851], [0.151, 2.518], [0.234, 2.634], [0.491, 2.802], [0.623, 2.976], [0.744, 3.27], [0.709, 3.396]], [[1.378, 1.699], [1.143, 1.992], [0.693, 2.097], [0.558, 2.007], [0.459, 1.997], [0.42, 2.053], [0.359, 1.93], [0.246, 1.851], [0.366, 1.458], [0.214, 1.037], [0.584, 0.981], [1.047, 0.999], [1.002, 1.125], [1.054, 1.204], [1.022, 1.311], [1.049, 1.379], [1.187, 1.553]], [[-2.188, -0.31], [-2.065, -0.341], [-1.75, -0.148], [-1.502, -0.122], [-1.4, -0.019], [-1.272, -0.037], [-0.384, 0.231], [-0.288, 0.229], [-0.208, 0.166], [-0.05, 0.131], [0.05, 0.258], [0.221, 0.265], [0.241, 0.41], [0.312, 0.429], [0.377, 0.405], [0.559, 0.445], [0.714, 0.406], [0.791, 0.524], [0.844, 0.57], [0.915, 0.562], [0.974, 0.632], [0.945, 0.672], [1.025, 0.744], [1.076, 0.927], [1.04, 0.942], [1.047, 0.999], [0.584, 0.981], [0.186, 1.058], [0.104, 0.984], [0.032, 0.996], [-0.202, 0.865], [-0.346, 0.598], [-0.588, 0.612], [-0.798, 0.544], [-0.934, 0.612], [-1.086, 0.626], [-1.254, 0.582], [-1.49, 0.582], [-1.706, 0.376], [-1.829, 0.346], [-1.854, 0.245], [-1.908, 0.253], [-2.015, 0.185], [-2.309, 0.206], [-2.188, 0.096], [-2.125, -0.119]], [[1.835, -0.253], [1.868, -0.102], [1.77, -0.027], [1.692, -0.037], [1.526, 0.05], [1.556, 0.213], [1.525, 0.274], [1.839, 0.551], [1.536, 0.747], [1.328, 0.692], [1.143, 0.446], [0.974, 0.632], [0.915, 0.562], [0.844, 0.57], [0.791, 0.524], [0.714, 0.406], [0.559, 0.445], [0.377, 0.405], [0.39, 0.346], [0.494, 0.328], [0.512, 0.214], [1.063, 0.297], [0.922, 0.084], [0.686, 0.032], [0.661, -0.037], [0.737, -0.225], [1.203, -0.195], [1.398, -0.305], [1.502, -0.262], [1.617, -0.273], [1.693, -0.212], [1.786, -0.209]], [[1.063, 0.297], [0.512, 0.214], [0.494, 0.328], [0.39, 0.346], [0.377, 0.405], [0.312, 0.429], [0.241, 0.41], [0.221, 0.265], [0.05, 0.258], [-0.05, 0.131], [-0.208, 0.166], [-0.288, 0.229], [-0.384, 0.231], [-1.272, -0.037], [-1.4, -0.019], [-1.502, -0.122], [-1.75, -0.148], [-2.065, -0.341], [-2.188, -0.31], [-2.255, -0.344], [-2.334, -0.467], [-2.264, -0.662], [-2.388, -0.791], [-2.341, -0.812], [-1.976, -0.672], [-1.857, -0.67], [-1.733, -0.54], [-1.439, -0.449], [-1.387, -0.448], [-1.239, -0.585], [-1.076, -0.508], [-0.772, -0.503], [-0.283, -0.411], [0.184, -0.49], [0.351, -0.484], [0.493, -0.361], [0.629, -0.438], [0.64, -0.24], [0.737, -0.225], [0.661, -0.037], [0.686, 0.032], [0.922, 0.084]], [[1.524, -0.971], [1.745, -0.955], [1.963, -0.852], [2.002, -0.786], [2.094, -0.743], [2.029, -0.524], [1.857, -0.438], [1.855, -0.374], [1.921, -0.341], [1.95, -0.223], [1.932, -0.123], [1.868, -0.102], [1.835, -0.253], [1.786, -0.209], [1.693, -0.212], [1.617, -0.273], [1.502, -0.262], [1.398, -0.305]], [[1.527, -1.464], [1.745, -0.955], [1.524, -0.971], [1.398, -0.305], [1.203, -0.195], [0.83, -0.198], [0.64, -0.24], [0.649, -0.633], [0.62, -0.67], [0.649, -0.912], [0.572, -1.055], [0.561, -1.282], [0.752, -1.337], [0.918, -1.487], [1.163, -1.482], [1.359, -1.424], [1.362, -1.526]], [[0.826, -1.393], [0.561, -1.282], [0.572, -1.055], [0.649, -0.912], [0.62, -0.67], [0.654, -0.459], [0.571, -0.378], [0.493, -0.361], [0.351, -0.484], [0.184, -0.49], [-0.283, -0.411], [-0.772, -0.503], [-1.076, -0.508], [-1.239, -0.585], [-1.387, -0.448], [-1.439, -0.449], [-1.733, -0.54], [-1.857, -0.67], [-1.863, -0.716], [-1.755, -0.778], [-1.406, -0.801], [-1.353, -0.84], [-1.355, -0.899], [-1.446, -0.974], [-1.418, -1.06], [-1.544, -1.411], [-1.234, -1.012], [-1.03, -0.897], [-0.78, -1.022], [-0.399, -0.935], [-0.114, -0.955], [0.243, -1.33], [0.271, -1.567], [0.174, -1.685], [0.277, -1.639], [0.323, -1.668], [0.523, -1.647], [0.508, -1.598], [0.657, -1.391]], [[3.259, -1.158], [2.969, -0.873], [2.571, -0.878], [2.058, -0.654], [2.094, -0.743], [2.002, -0.786], [1.963, -0.852], [1.745, -0.955], [1.504, -1.537], [1.54, -1.752], [1.428, -2.012], [1.803, -2.064], [2.301, -2.035], [2.73, -1.782], [2.925, -1.732], [2.948, -1.58], [2.921, -1.549], [2.956, -1.501], [2.823, -1.244]], [[0.271, -1.567], [0.243, -1.33], [-0.114, -0.955], [-0.399, -0.935], [-0.78, -1.022], [-1.03, -0.897], [-1.234, -1.012], [-1.563, -1.444], [-1.442, -1.583], [-1.392, -1.729], [-1.194, -1.766], [-1.254, -1.849], [-1.105, -1.923], [-1.074, -1.984], [-0.666, -1.982], [-0.594, -1.924], [-0.44, -2.053], [-0.363, -2.197]], [[1.527, -1.464], [1.362, -1.526], [1.359, -1.424], [1.163, -1.482], [0.918, -1.487], [0.826, -1.393], [0.657, -1.391], [0.508, -1.598], [0.523, -1.647], [0.323, -1.668], [0.277, -1.639], [0.174, -1.685], [-0.363, -2.197], [-0.44, -2.053], [-0.594, -1.924], [-0.666, -1.982], [-1.074, -1.984], [-1.105, -1.923], [-1.254, -1.849], [-1.518, -2.221], [-1.4, -2.875], [-1.614, -3.184], [-1.55, -3.204], [-0.593, -2.506], [-0.017, -2.624], [0.342, -2.866], [0.471, -2.804], [0.435, -2.747], [0.508, -2.675], [0.611, -2.773], [0.56, -2.854], [0.882, -3.025], [0.984, -2.84], [0.966, -2.647], [0.878, -2.459], [1.059, -2.233], [1.36, -2.124], [1.54, -1.752], [1.504, -1.537]], [[1.593, -2.58], [1.742, -2.642], [1.878, -2.766], [1.989, -2.658], [2.191, -2.745], [2.487, -2.749], [2.566, -2.805], [2.65, -2.806], [3.218, -2.645], [3.284, -2.516], [3.493, -2.363], [3.471, -2.216], [3.413, -2.046], [3.174, -2.217], [3.122, -2.31], [2.876, -2.379], [2.73, -2.19], [2.703, -2.088], [2.613, -2.025], [2.504, -2.036], [2.424, -1.987], [2.301, -2.035], [1.714, -2.05], [1.732, -2.082], [1.625, -2.305], [1.65, -2.462]], [[2.427, -4.555], [2.348, -4.362], [2.449, -4.143], [2.454, -3.937], [2.666, -3.708], [2.59, -3.56], [2.625, -3.421], [2.684, -3.404], [2.668, -3.343], [2.745, -3.201], [2.897, -3.097], [2.905, -2.97], [2.972, -2.887], [3.102, -2.842], [3.139, -2.708], [3.218, -2.645], [2.65, -2.806], [2.566, -2.805], [2.487, -2.749], [2.191, -2.745], [1.989, -2.658], [1.878, -2.766], [1.742, -2.642], [1.593, -2.58], [1.65, -2.462], [1.625, -2.305], [1.732, -2.082], [1.714, -2.05], [1.428, -2.012], [1.299, -2.163], [1.059, -2.233], [0.878, -2.459], [0.966, -2.647], [0.984, -2.84], [0.882, -3.025], [0.899, -3.147], [1.066, -3.141], [1.103, -3.084], [1.176, -3.094], [1.1, -3.177], [1.114, -3.281], [1.027, -3.336], [1.0, -3.561], [0.948, -3.591], [1.57, -4.02], [1.654, -3.785], [1.734, -3.709], [1.846, -3.769], [2.008, -4.063], [2.094, -4.327], [2.166, -4.37], [2.243, -4.514]], [[-1.819, -3.907], [-1.563, -3.93], [-1.442, -4.016], [-1.387, -3.982], [-0.981, -3.951], [-0.722, -3.815], [0.261, -3.938], [0.711, -3.843], [0.81, -3.744], [0.832, -3.65], [0.912, -3.577], [1.0, -3.561], [1.027, -3.336], [1.114, -3.281], [1.1, -3.177], [1.176, -3.094], [1.103, -3.084], [1.066, -3.141], [0.899, -3.147], [0.882, -3.025], [0.56, -2.854], [0.611, -2.773], [0.508, -2.675], [0.435, -2.747], [0.471, -2.804], [0.342, -2.866], [-0.017, -2.624], [-0.593, -2.506], [-1.55, -3.204], [-1.614, -3.184], [-1.705, -3.329], [-1.69, -3.496], [-1.817, -3.732]], [[2.462, -4.698], [2.427, -4.555], [2.243, -4.514], [2.166, -4.37], [2.094, -4.327], [2.008, -4.063], [1.846, -3.769], [1.734, -3.709], [1.654, -3.785], [1.57, -4.02], [0.912, -3.577], [0.711, -3.843], [0.261, -3.938], [-0.722, -3.815], [-0.981, -3.951], [-1.387, -3.982], [-1.442, -4.016], [-1.563, -3.93], [-1.819, -3.907], [-1.893, -4.04], [-1.914, -4.252], [-2.007, -4.344], [-2.04, -4.491], [-2.135, -4.626], [-2.267, -4.67], [-2.128, -4.671], [-2.09, -4.746], [-1.976, -4.748], [-1.907, -4.702], [-1.885, -4.777], [-1.603, -4.858], [-1.252, -4.877], [-1.168, -4.956], [-1.035, -4.967], [-0.913, -5.07], [-0.447, -5.292], [-0.372, -5.475], [-0.319, -5.527], [-0.274, -5.496], [-0.218, -5.698], [0.266, -5.699], [0.372, -5.579], [0.4, -5.466], [0.486, -5.388], [0.522, -5.468], [0.452, -5.505], [0.38, -5.669], [0.582, -5.715], [0.714, -5.701], [0.854, -5.62], [1.01, -5.67], [1.174, -5.625], [1.239, -5.664], [1.361, -5.643], [1.388, -5.689], [1.837, -5.617], [2.148, -5.013], [2.185, -5.042], [2.291, -5.011], [2.366, -4.944]]];
var palco=document.getElementById("mapaPalco"); if(!palco)return;
var lista=document.getElementById("mapaCidades"),nomeEl=document.getElementById("mapaNome"),
    descEl=document.getElementById("mapaDescricao"),troca=document.getElementById("mapaTroca");
var reduzido=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
var atual=-1,pecas=[],ciclo=null,pausaAte=0,visivel=false;
var trocaTimer=null,hoverTimer=null,hoverPendente=-1,precisaRender=true;
var botoes=CIDADES.map(function(c,i){
  var li=document.createElement("li"),b=document.createElement("button");
  b.type="button";b.textContent=c.nome;b.setAttribute("aria-pressed","false");
  b.addEventListener("click",function(){cancelarHover();selecionar(i);pausar()});
  b.addEventListener("focus",function(){cancelarHover();selecionar(i);pausar()});
  b.addEventListener("mouseenter",function(){selecionarHover(i)});
  b.addEventListener("mouseleave",cancelarHover);
  li.appendChild(b);lista.appendChild(li);return b;
});
/* Reserva, só no desktop, a altura da descrição mais longa na largura
   atual. Sem isso, descrições de 3/4/5 linhas empurravam chips, nota,
   palco e até a seção inteira (até 61px medidos) a cada hover. */
function reservarTexto(){
  if(window.innerWidth<=960){descEl.style.minHeight="";return}
  var largura=descEl.clientWidth;if(!largura)return;
  var clone=descEl.cloneNode(false);
  clone.removeAttribute("id");
  clone.setAttribute("aria-hidden","true");
  clone.style.cssText="position:absolute;left:0;top:0;visibility:hidden;pointer-events:none;margin:0;min-height:0;width:"+largura+"px";
  troca.appendChild(clone);
  var maior=0;
  CIDADES.forEach(function(c){clone.textContent=c.desc;maior=Math.max(maior,clone.offsetHeight)});
  clone.remove();
  if(maior)descEl.style.minHeight=maior+"px";
}
var reservaTimer=null;
window.addEventListener("resize",function(){
  clearTimeout(reservaTimer);reservaTimer=setTimeout(reservarTexto,120);
});
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(reservarTexto);
function cancelarHover(){
  clearTimeout(hoverTimer);hoverTimer=null;hoverPendente=-1;
}
/* Hover só confirma após uma permanência curtíssima: atravessar
   fronteiras entre peças não dispara uma cascata de seleções/textos. */
function selecionarHover(i){
  if(i===atual||i===hoverPendente){if(i===atual)cancelarHover();return}
  cancelarHover();hoverPendente=i;
  hoverTimer=setTimeout(function(){
    hoverTimer=null;hoverPendente=-1;selecionar(i);pausar();
  },55);
}
function selecionar(i){
  if(i===atual)return; atual=i;precisaRender=true;
  clearTimeout(trocaTimer);
  botoes.forEach(function(b,j){b.classList.toggle("ativo",j===i);b.setAttribute("aria-pressed",j===i?"true":"false")});
  troca.classList.add("saindo");
  trocaTimer=setTimeout(function(){
    trocaTimer=null;nomeEl.textContent=CIDADES[i].nome;
    descEl.textContent=CIDADES[i].desc;troca.classList.remove("saindo");
  },reduzido?0:240);
  pecas.forEach(function(p,j){
    p.alvoZ=j===i?0.34:0;
    if(p.topo){p.topo.color.set(j===i?0x22b8e6:CIDADES[j].cor);p.topo.emissive.set(j===i?0x075a70:0x000000);
      p.lado.color.setHex(j===i?0x0b7ea6:p.ladoBase)}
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
    el.addEventListener("pointerenter",function(){selecionarHover(i)});
    el.addEventListener("pointerleave",cancelarHover);
    el.addEventListener("click",function(){cancelarHover();selecionar(i);pausar()});
    return{alvoZ:0,el:el}});
  reservarTexto();selecionar(0);
}
function iniciar(){
  if(!window.THREE){fallback();iniciarCiclo();return}
  try{var teste=document.createElement("canvas");
    if(!(teste.getContext("webgl2")||teste.getContext("webgl"))){fallback();iniciarCiclo();return}
  }catch(e){fallback();iniciarCiclo();return}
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
    return{mesh:mesh,topo:topo,lado:lado,
      ladoBase:new THREE.Color(c.cor).multiplyScalar(.52).getHex(),alvoZ:0};
  });
  var caixa=new THREE.Box3().setFromObject(grupo),centro=caixa.getCenter(new THREE.Vector3()),tam=caixa.getSize(new THREE.Vector3());
  reservarTexto();selecionar(0);
  var ray=new THREE.Raycaster(),mouse=new THREE.Vector2();
  var meshes=pecas.map(function(p){return p.mesh});
  function apontar(x,y,imediato){
    var r=renderer.domElement.getBoundingClientRect();
    mouse.x=((x-r.left)/r.width)*2-1;mouse.y=-((y-r.top)/r.height)*2+1;
    ray.setFromCamera(mouse,camera);
    var hits=ray.intersectObjects(meshes,false);
    if(hits.length){
      var i=hits[0].object.userData.indice;
      if(imediato){cancelarHover();selecionar(i);pausar()}
      else selecionarHover(i);
    }else cancelarHover();
  }
  /* Raycast no máximo uma vez por frame, com a última posição do mouse:
     pointermove pode disparar centenas de vezes por segundo. */
  var apontarRaf=0,apontarX=0,apontarY=0;
  renderer.domElement.addEventListener("pointermove",function(e){
    if(e.pointerType!=="mouse")return;
    apontarX=e.clientX;apontarY=e.clientY;
    if(apontarRaf)return;
    apontarRaf=requestAnimationFrame(function(){
      apontarRaf=0;apontar(apontarX,apontarY,false);
    });
  });
  renderer.domElement.addEventListener("pointerleave",function(){
    if(apontarRaf)cancelAnimationFrame(apontarRaf);
    apontarRaf=0;cancelarHover();
  });
  renderer.domElement.addEventListener("pointerdown",function(e){
    apontar(e.clientX,e.clientY,true);
  });
  /* vértices reais de todas as peças, na base (z=0) e no topo já com a
     peça selecionada levantada (extrusão .34 + lift .34 + bevel ≈ .72):
     o enquadramento projeta todos eles e garante margem em todos os
     lados, em qualquer seleção — nenhuma peça cortada (2026-12-18) */
  var vertices=[];
  FORMAS.forEach(function(f){f.forEach(function(p){
    vertices.push(new THREE.Vector3(p[0],p[1],0));
    vertices.push(new THREE.Vector3(p[0],p[1],.72));
  })});
  var ultimoW=0,ultimoH=0;
  function dimensionar(){
    var w=palco.clientWidth,h=palco.clientHeight;if(!w||!h)return;
    if(w===ultimoW&&h===ultimoH)return; /* RO + resize não redimensionam à toa */
    ultimoW=w;ultimoH=h;precisaRender=true;
    renderer.setSize(w,h);camera.aspect=w/h;
    var vFov=THREE.MathUtils.degToRad(camera.fov);
    var distY=(tam.y*.62)/(2*Math.tan(vFov/2));
    var distX=(tam.x*.78)/(2*Math.tan(vFov/2)*camera.aspect);
    var dist=Math.max(distY,distX)*1.22+2.2;
    var alvo=new THREE.Vector3(centro.x,centro.y,.18);
    var margem=.88; /* ocupa no máximo 88% da meia-tela: respiro em volta */
    for(var passo=0;passo<5;passo++){
      camera.position.set(alvo.x,alvo.y-dist*.58,alvo.z+dist*.82);
      camera.lookAt(alvo);
      camera.updateProjectionMatrix();
      camera.updateMatrixWorld();
      var minX=1e9,maxX=-1e9,minY=1e9,maxY=-1e9,v=new THREE.Vector3();
      for(var i=0;i<vertices.length;i++){
        v.copy(vertices[i]).project(camera);
        if(v.x<minX)minX=v.x;if(v.x>maxX)maxX=v.x;
        if(v.y<minY)minY=v.y;if(v.y>maxY)maxY=v.y;
      }
      /* recentra o conjunto projetado deslocando o alvo no plano da câmera */
      var meiaAltura=Math.tan(vFov/2)*dist,meiaLargura=meiaAltura*camera.aspect;
      var direita=new THREE.Vector3().setFromMatrixColumn(camera.matrixWorld,0);
      var cima=new THREE.Vector3().setFromMatrixColumn(camera.matrixWorld,1);
      alvo.addScaledVector(direita,(minX+maxX)/2*meiaLargura);
      alvo.addScaledVector(cima,(minY+maxY)/2*meiaAltura);
      var escala=Math.max((maxX-minX)/2,(maxY-minY)/2)/margem;
      dist*=escala;
      if(Math.abs(escala-1)<.002)break;
    }
    camera.position.set(alvo.x,alvo.y-dist*.58,alvo.z+dist*.82);
    camera.lookAt(alvo);
    camera.updateProjectionMatrix();
  }
  dimensionar();
  if("ResizeObserver" in window)new ResizeObserver(dimensionar).observe(palco);
  window.addEventListener("resize",dimensionar);
  iniciarCiclo();
  var ultimoFrame=0;
  (function animar(agora){
    requestAnimationFrame(animar);
    if(!visivel){ultimoFrame=agora;return}
    /* Lift baseado em tempo, não em frames: mesmo assentamento em
       60Hz, 120Hz ou num aparelho momentaneamente lento. */
    var dt=Math.min(.05,Math.max(0,(agora-ultimoFrame)/1000||0));
    ultimoFrame=agora;
    var fator=reduzido?1:1-Math.exp(-dt*7.5);
    var movendo=false;
    pecas.forEach(function(p){
      var delta=p.alvoZ-p.mesh.position.z;
      if(Math.abs(delta)>.0004){
        p.mesh.position.z+=delta*fator;movendo=true;
      }else if(p.mesh.position.z!==p.alvoZ)p.mesh.position.z=p.alvoZ;
    });
    /* Sem redesenhar WebGL parado: menos disputa com blur/nav/rolagem. */
    if(precisaRender||movendo){
      renderer.render(cena,camera);precisaRender=false;
    }
  })();
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",function(){setTimeout(iniciar,40)});
else setTimeout(iniciar,40);
})();
