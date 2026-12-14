/* Flat-pack catalogue + front drawings. Launch copy: no prices until the shop opens.
   Everything about the products lives in this one file. */
var FINISHES = [
  {id:'chalk',    name:'Chalk white',   fill:'#f2efe8', edge:'#c9c3b6', grain:false, add:0},
  {id:'cashmere', name:'Cashmere',      fill:'#d9cdbd', edge:'#b3a48f', grain:false, add:0.06},
  {id:'oak',      name:'Natural oak',   fill:'#c9a47a', edge:'#9c7a52', grain:true,  add:0.12},
  {id:'walnut',   name:'Smoked walnut', fill:'#6e4c37', edge:'#4b3224', grain:true,  add:0.16},
  {id:'graphite', name:'Graphite',      fill:'#45484c', edge:'#2c2e31', grain:false, add:0.08},
  {id:'ink',      name:'Deep ink',      fill:'#223040', edge:'#151e29', grain:false, add:0.10}
];
var STYLES = [
  {id:'flat',    name:'Flat (slab)', add:0}
  /* Standard range = flat fronts only (fanna 14 Dec 2026). Shaker and fluted are Exclusive;
     their drawing code below is kept: {id:'shaker', add:0.18}, {id:'fluted', add:0.24} */
];
/* Select range (fanna 14 Dec 2026): the same cupboards with shaker or fluted fronts */
var SELECT_STYLES = [
  {id:'shaker',  name:'Shaker',      add:0.18},
  {id:'fluted',  name:'Fluted',      add:0.24}
];
var HANDLES = [
  {id:'bar',    name:'Brushed steel bar', color:'#a7abb0', add:45},
  {id:'black',  name:'Matt black bar',    color:'#1b1b1b', add:45},
  {id:'brass',  name:'Brushed brass bar', color:'#b08a4a', add:85},
  {id:'knob',   name:'Brass knob',        color:'#b08a4a', add:60},
  {id:'none',   name:'Handle-free (push to open)', color:null, add:95}
];
/* kind: base | drawers | sink | wall | tall | wardrobe | vanity | corner
   price = base price for the first width in Chalk white, flat doors; per100 = extra per 100 mm wider */
var PRODUCTS = [
  {id:'b1', cat:'kitchen', kind:'base',    name:'Base unit, one door',      widths:[300,400,450,500,600], h:720, d:560, doors:1,   kg:[14,22]},
  {id:'b2', cat:'kitchen', kind:'base',    name:'Base unit, two doors',     widths:[700,800,900,1000],   h:720, d:560, doors:2,  kg:[26,34]},
  {id:'d3', cat:'kitchen', kind:'drawers', name:'Drawer unit, three drawers', widths:[400,500,600,800],  h:720, d:560, drawers:3,  kg:[24,36]},
  {id:'sk', cat:'kitchen', kind:'sink',    name:'Sink unit, two doors',     widths:[800,900,1000],       h:720, d:560, doors:2,  kg:[24,30]},
  {id:'cn', cat:'kitchen', kind:'corner',  name:'Corner base unit',         widths:[900,1000],           h:720, d:560, doors:1,  kg:[30,34]},
  {id:'w1', cat:'kitchen', kind:'wall',    name:'Wall unit, one door',      widths:[300,400,450,500,600], h:720, d:320, doors:1,   kg:[10,16]},
  {id:'w2', cat:'kitchen', kind:'wall',    name:'Wall unit, two doors',     widths:[700,800,900,1000],   h:720, d:320, doors:2,   kg:[18,24]},
  {id:'tp', cat:'kitchen', kind:'tall',    name:'Tall pantry unit',         widths:[450,600],            h:2100,d:560, doors:1,  kg:[48,58]},
  {id:'r2', cat:'bedroom', kind:'wardrobe',name:'Wardrobe, two doors',      widths:[900,1000],           h:2100,d:580, doors:2,  kg:[62,68]},
  {id:'r3', cat:'bedroom', kind:'wardrobe',name:'Wardrobe, three doors',    widths:[1350,1500],          h:2100,d:580, doors:3,  kg:[86,94]},
  {id:'r4', cat:'bedroom', kind:'wardrobe',name:'Wardrobe, four doors',     widths:[1800,2000],          h:2100,d:580, doors:4,  kg:[112,122]},
  {id:'v1', cat:'bathroom',kind:'vanity',  name:'Wall-hung vanity, one drawer', widths:[600,800,1000,1200], h:450, d:460, drawers:1,  kg:[16,26]},
  {id:'v2', cat:'bathroom',kind:'vanity',  name:'Wall-hung vanity, two drawers', widths:[600,800,1000,1200],h:560, d:460, drawers:2,  kg:[20,32]},
  {id:'lu', cat:'laundry', kind:'tall',    name:'Laundry and broom cupboard', widths:[600],              h:2100,d:560, doors:1, broom:true,  kg:[50,50]},
  {id:'gb', cat:'laundry', kind:'base',    name:'Garage work-bench base',   widths:[1200,1500,1800],     h:870, d:600, doors:2,  kg:[40,52]},
  {id:'sm', cat:'samples', kind:'samples', name:'Door sample kit, all six finishes', widths:[150], h:150, d:18, fixed:true,  kg:[2,2]}
];
var CATS = [
  {id:'kitchen', name:'Kitchen units'},
  {id:'bedroom', name:'Wardrobes'},
  {id:'bathroom',name:'Bathroom vanities'},
  {id:'laundry', name:'Laundry and garage'},
  {id:'samples', name:'Samples'}
];

function unitPrice(p, w, fin, sty, han) {
  if (p.fixed) return p.price;
  var steps = Math.max(0, (w - p.widths[0]) / 100);
  var base = p.price + steps * p.per100;
  var f = FINISHES.find(function(x){return x.id===fin}) || FINISHES[0];
  var s = STYLES.concat(SELECT_STYLES).find(function(x){return x.id===sty}) || STYLES[0];
  var h = HANDLES.find(function(x){return x.id===han}) || HANDLES[0];
  var fronts = p.drawers || p.doors || 1;
  var v = base * (1 + f.add + s.add * 0.6) + h.add * fronts;
  return Math.round(v / 10) * 10 - 1;
}
function unitKg(p, w) {
  var i = p.widths.indexOf(w); if (i < 0) i = 0;
  var n = p.widths.length;
  return Math.round(p.kg[0] + (p.kg[1] - p.kg[0]) * (n > 1 ? i / (n - 1) : 0));
}

/* Front drawing (millimetres -> SVG units). Returns an <svg> string. */
function drawUnit(p, w, fin, sty, han, opt) {
  opt = opt || {};
  var f = FINISHES.find(function(x){return x.id===fin}) || FINISHES[0];
  var hd = HANDLES.find(function(x){return x.id===han}) || HANDLES[0];
  var H = p.h, legs = (p.kind==='base'||p.kind==='drawers'||p.kind==='sink'||p.kind==='corner'||p.kind==='tall'||p.kind==='wardrobe') ? (p.kind==='wardrobe'?80:120) : 0;
  var top = (p.kind==='base'||p.kind==='drawers'||p.kind==='sink'||p.kind==='corner') ? 32 : 0;
  var pad = 70, W = w, total = H + legs + top;
  var vw = W + pad*2, vh = total + pad*2;
  var x0 = pad, y0 = pad + top, g = 3;
  var line = '#2b2a28', s = [];
  var gid = 'g' + p.id + w + fin;
  s.push('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+vw+' '+vh+'" role="img" aria-label="'+p.name+' '+w+' mm wide in '+f.name+'">');
  if (f.grain) {
    s.push('<defs><pattern id="'+gid+'" width="60" height="400" patternUnits="userSpaceOnUse">'+
      '<rect width="60" height="400" fill="'+f.fill+'"/>'+
      '<path d="M8 0 C14 120 4 260 10 400 M27 0 C22 140 32 250 26 400 M46 0 C52 110 42 300 49 400" stroke="'+f.edge+'" stroke-opacity=".35" stroke-width="2" fill="none"/></pattern></defs>');
  }
  var fill = f.grain ? 'url(#'+gid+')' : f.fill;
  // floor / wall hint
  if (opt.context !== false) {
    if (legs) s.push('<line x1="0" y1="'+(y0+H+legs)+'" x2="'+vw+'" y2="'+(y0+H+legs)+'" stroke="'+line+'" stroke-opacity=".35" stroke-width="3"/>');
  }
  if (top) s.push('<rect x="'+(x0-12)+'" y="'+(y0-top)+'" width="'+(W+24)+'" height="'+top+'" fill="#e6e1d8" stroke="'+line+'" stroke-width="3"/>');
  // legs / plinth
  if (legs) {
    if (p.kind==='wardrobe') s.push('<rect x="'+(x0+20)+'" y="'+(y0+H)+'" width="'+(W-40)+'" height="'+legs+'" fill="'+f.edge+'" stroke="'+line+'" stroke-width="3"/>');
    else s.push('<rect x="'+(x0+40)+'" y="'+(y0+H)+'" width="'+(W-60)+'" height="'+legs+'" fill="#3a3936" opacity=".85"/>');
  }
  // carcass
  s.push('<rect x="'+x0+'" y="'+y0+'" width="'+W+'" height="'+H+'" fill="'+f.edge+'" stroke="'+line+'" stroke-width="3"/>');
  function front(x,y,w2,h2,handlePos){
    s.push('<rect x="'+x+'" y="'+y+'" width="'+w2+'" height="'+h2+'" fill="'+fill+'" stroke="'+line+'" stroke-width="3"/>');
    if (sty==='shaker') {
      var m = Math.min(70, w2*0.16, h2*0.16);
      s.push('<rect x="'+(x+m)+'" y="'+(y+m)+'" width="'+(w2-2*m)+'" height="'+(h2-2*m)+'" fill="none" stroke="'+line+'" stroke-opacity=".55" stroke-width="3"/>');
    } else if (sty==='fluted') {
      for (var fx = x + 24; fx < x + w2 - 10; fx += 26)
        s.push('<line x1="'+fx+'" y1="'+(y+6)+'" x2="'+fx+'" y2="'+(y+h2-6)+'" stroke="'+line+'" stroke-opacity=".28" stroke-width="3"/>');
    }
    if (!hd.color || !handlePos) return;
    var c = hd.color, hp = handlePos;
    if (han==='knob') { s.push('<circle cx="'+hp.x+'" cy="'+hp.y+'" r="16" fill="'+c+'" stroke="'+line+'" stroke-width="2"/>'); return; }
    if (hp.horiz) { var L = Math.min(260, w2*0.45); s.push('<rect x="'+(hp.x-L/2)+'" y="'+(hp.y-7)+'" width="'+L+'" height="14" rx="7" fill="'+c+'" stroke="'+line+'" stroke-width="2"/>'); }
    else { var L2 = Math.min(220, h2*0.4); s.push('<rect x="'+(hp.x-7)+'" y="'+(hp.y-(hp.up?L2:0))+'" width="14" height="'+L2+'" rx="7" fill="'+c+'" stroke="'+line+'" stroke-width="2"/>'); }
  }
  var k = p.kind;
  if (k==='samples') {
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 300" role="img" aria-label="Six sample doors">' +
      FINISHES.map(function(ff,i){var x=30+(i%3)*125, y=30+Math.floor(i/3)*130;
        return '<rect x="'+x+'" y="'+y+'" width="110" height="110" rx="4" fill="'+ff.fill+'" stroke="#2b2a28" stroke-width="3"/>';}).join('') + '</svg>';
  }
  if (k==='drawers' || k==='vanity') {
    var n = p.drawers || 1, hs = [];
    if (k==='drawers' && n===3) hs = [0.22,0.36,0.42]; else for (var i=0;i<n;i++) hs.push(1/n);
    var yy = y0;
    hs.forEach(function(fr, i){
      var hh = H*fr;
      front(x0+g, yy+g, W-2*g, hh-2*g, {x:x0+W/2, y:yy+ (i===0 && k==='drawers' ? hh*0.5 : 60), horiz:true});
      yy += hh;
    });
  } else if (k==='tall' && !p.broom) {
    var split = H*0.62;
    [[y0, split],[y0+split, H-split]].forEach(function(seg, i){
      front(x0+g, seg[0]+g, W-2*g, seg[1]-2*g, {x:x0+W-60, y: i===0 ? seg[0]+seg[1]-80 : seg[0]+80, up: i===0});
    });
  } else if (k==='wardrobe') {
    var box = 380, n2 = p.doors, dw = W/n2;
    for (var j=0;j<n2;j++){
      var left = j%2===0;
      var hx = left ? x0+dw*(j+1)-50 : x0+dw*j+50;
      front(x0+dw*j+g, y0+g, dw-2*g, box-2*g, {x:hx, y:y0+box-70, up:true});
      front(x0+dw*j+g, y0+box+g, dw-2*g, H-box-2*g, {x:hx, y:y0+box+ (H-box)*0.42, up:false});
    }
  } else if (k==='corner') {
    var blind = W - 450;
    s.push('<rect x="'+(x0+g)+'" y="'+(y0+g)+'" width="'+(blind-2*g)+'" height="'+(H-2*g)+'" fill="'+fill+'" stroke="'+line+'" stroke-width="3" opacity=".8"/>');
    front(x0+blind+g, y0+g, 450-2*g, H-2*g, {x:x0+blind+60, y:y0+70});
  } else {
    var nd = p.doors || 1, dw2 = W/nd, isWall = k==='wall';
    for (var d=0; d<nd; d++){
      var leftDoor = nd===1 ? false : d%2===0;
      var hx2 = nd===1 ? x0+W-50 : (leftDoor ? x0+dw2*(d+1)-50 : x0+dw2*d+50);
      var hy = isWall ? y0+H-70 : y0+70;
      front(x0+dw2*d+g, y0+g, dw2-2*g, H-2*g, {x:hx2, y:hy, up:isWall});
    }
    if (k==='sink') s.push('<path d="M'+(x0+W*0.2)+' '+(y0-32)+' q'+(W*0.3)+' -60 '+(W*0.6)+' 0" fill="none" stroke="'+line+'" stroke-opacity=".45" stroke-width="5"/>');
  }
  if (opt.dims !== false) {
    var yd = vh - 22;
    s.push('<g stroke="'+line+'" stroke-opacity=".55" stroke-width="2"><line x1="'+x0+'" y1="'+yd+'" x2="'+(x0+W)+'" y2="'+yd+'"/><line x1="'+x0+'" y1="'+(yd-10)+'" x2="'+x0+'" y2="'+(yd+10)+'"/><line x1="'+(x0+W)+'" y1="'+(yd-10)+'" x2="'+(x0+W)+'" y2="'+(yd+10)+'"/></g>');
  }
  s.push('</svg>');
  return s.join('');
}
