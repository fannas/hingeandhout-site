/* HangHout by Hinge & Hout - storage wall DESIGN DRAFT 2 (14 Dec 2026, not on the website).
   fanna: draft 1 hooks (thin wire through a slot) would wobble; hooks must slide in tightly.
   Draft 2 = KEYHOLE LOCK:
   - 18 mm plywood board, 60 mm off the wall on hidden spacer blocks.
   - Keyholes on a 100 x 100 mm grid: round entry 26 mm, narrow slot 13 mm below it.
   - Every hook is welded to a 3 mm black steel plate with TWO steel studs, 100 mm apart,
     one above the other. Stud = neck 12.8 mm, 18 mm long (= the board), head 24 mm.
   - Push the heads through the round entries, slide down 32 mm: the necks wedge into the
     narrow slots (they narrow slightly: 13.2 -> 12.8 mm), the heads clamp the board from
     behind, the plate clamps it in front. A spring pin with a gold pull-knob clicks into the empty round hole
     above the bottom stud, so it cannot be bumped up and off.
   Drawings in millimetres. */
var PLY = {
  std:    {name:'Standard plywood', face:'#ead2a4', e1:'#d6b47e', e2:'#f5e5c3', line:'#6b5236'},
  marine: {name:'Marine plywood',   face:'#cf9672', e1:'#b8785a', e2:'#e6b394', line:'#5a3622'}
};
var STEEL = '#16181b', STUD = '#5b6068', HOLE = '#2b231d', GREY = '#9aa0a6', DARK = '#3d4247', TEAL = '#0e7a71', RUST = '#c0563b', WOOD = '#b48a55', GOLD = '#d9a441';
var BOARDS = [
  {id:'q', name:'Quarter board',       w:1220, h:610,  note:'1220 x 610 mm. Above a work bench, in a study, or as a start.'},
  {id:'h', name:'Half board',          w:1220, h:1220, note:'1220 x 1220 mm. A square board for one wall section.'},
  {id:'t', name:'Three-quarter board', w:1830, h:1220, note:'1830 x 1220 mm. Garden tools, cables and a cupboard.'},
  {id:'f', name:'Full board',          w:2440, h:1220, note:'2440 x 1220 mm. A whole garage wall in one board.'}
];
var KH = {pitch:100, m:70, rEntry:13, slotW:13, drop:32.5};   /* keyhole: stud locked at c; entry centre at c - drop */
/* the grid is CENTRED on every board: the same clear wood left and right, and top and bottom (at least 40 mm past every hole) */
var KH_LEN = KH.drop + KH.rEntry + KH.slotW/2;   /* one keyhole, top of the round entry to the end of the slot: 52 */
function nCols(w){ return Math.floor((w - 2*KH.rEntry - 80) / KH.pitch) + 1; }
function nRows(h){ return Math.floor((h - KH_LEN - 80) / KH.pitch) + 1; }
function gridX(w){ return (w - (nCols(w)-1)*KH.pitch) / 2; }                                  /* first column (centre) */
function gridY(h){ return (h - ((nRows(h)-1)*KH.pitch + KH_LEN)) / 2 + KH.drop + KH.rEntry; }   /* first locked stud row */
function keysOf(w,h){ var out = [], x0 = gridX(w), y0 = gridY(h);
  for (var r = 0; r < nRows(h); r++) for (var c = 0; c < nCols(w); c++) out.push([x0 + c*KH.pitch, y0 + r*KH.pitch]);
  return out; }
/* locked stud centre of keyhole (col,row) on a board at x,y (board w x h, default full board) */
function K(x,y,col,row,w,h){ w = w || 2440; h = h || 1220; return [x + gridX(w) + col*KH.pitch, y + gridY(h) + row*KH.pitch]; }

function R(x,y,w,h,c,rx,sw){ return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+(rx==null?3:rx)+'" fill="'+c+'" stroke="#2b2a28" stroke-width="'+(sw==null?2.5:sw)+'"/>'; }
function edge(P,x,y,w,h){ var s = '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="3" fill="'+P.e1+'"/>';
  if (w >= h) for (var yy = y + 3; yy < y + h - 1; yy += 4) s += '<line x1="'+(x+2)+'" y1="'+yy+'" x2="'+(x+w-2)+'" y2="'+yy+'" stroke="'+P.e2+'" stroke-width="1.6"/>';
  else for (var xx = x + 3; xx < x + w - 1; xx += 4) s += '<line x1="'+xx+'" y1="'+(y+2)+'" x2="'+xx+'" y2="'+(y+h-2)+'" stroke="'+P.e2+'" stroke-width="1.6"/>';
  return s + '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="3" fill="none" stroke="'+P.line+'" stroke-width="3"/>'; }
function pill(cx,cy,vert){ var w = vert ? 28 : 110, h = vert ? 110 : 28;
  return '<rect x="'+(cx-w/2)+'" y="'+(cy-h/2)+'" width="'+w+'" height="'+h+'" rx="14" fill="'+HOLE+'"/>'; }
/* one keyhole seen from the front, stud position c = (cx, cy) */
function keyhole(cx,cy,fill){ fill = fill || HOLE;
  return '<circle cx="'+cx+'" cy="'+(cy-KH.drop)+'" r="'+KH.rEntry+'" fill="'+fill+'"/><rect x="'+(cx-KH.slotW/2)+'" y="'+(cy-KH.drop)+'" width="'+KH.slotW+'" height="'+(KH.drop+KH.slotW/2)+'" rx="'+(KH.slotW/2)+'" fill="'+fill+'"/>'; }
function boardFront(P,x,y,w,h){
  var s = '<rect x="'+(x+14)+'" y="'+(y+18)+'" width="'+w+'" height="'+h+'" rx="12" fill="#000" fill-opacity=".14"/>';
  s += '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="12" fill="'+P.face+'" stroke="'+P.line+'" stroke-width="4"/>';
  keysOf(w,h).forEach(function(c){ s += keyhole(x+c[0], y+c[1]); });
  return s; }
/* a hook plate seen from the front: 60 wide, 160 high, studs at +30 and +130 */
function plateF(c, tall){ var h = tall ? 260 : 160;
  return R(c[0]-30, c[1]-30, 60, h, STEEL, 10, 2) + '<circle cx="'+c[0]+'" cy="'+(c[1]+(tall?220:120))+'" r="5" fill="#4a4e55"/>'; }

/* ---------- front-view things ---------- */
var THINGS = {
  cupboard: function(P,x,y,w,h,doors){ var s = edge(P,x,y,w,18) + edge(P,x,y+h-18,w,18) + edge(P,x,y,18,h) + edge(P,x+w-18,y,18,h);
    var n = doors || 2, dw = (w - 36) / n;
    for (var i = 0; i < n; i++) { s += '<rect x="'+(x+18+i*dw+2)+'" y="'+(y+20)+'" width="'+(dw-4)+'" height="'+(h-40)+'" rx="3" fill="'+P.face+'" stroke="'+P.line+'" stroke-width="3"/>';
      var hx = n === 1 ? x + w - 18 - 60 : (i === 0 ? x + 18 + dw - 50 : x + 18 + i*dw + 50); s += pill(hx, y + h/2, true); }
    return s; },
  openCase: function(P,x,y,w,h){ var s = '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="3" fill="'+P.e2+'" fill-opacity=".55"/>', sh = (h - 18) / 3;
    s += R(x+50,y+18+sh-120,80,120,TEAL,8) + R(x+150,y+18+sh-90,140,90,'#d9dde1',6) + R(x+60,y+18+2*sh-150,200,150,'#c9a26b',3) + R(x+320,y+18+2*sh-110,90,110,GREY,8) + R(x+70,y+h-18-130,40,130,'#2e4a62',3) + R(x+112,y+h-18-150,40,150,'#a0522d',3) + R(x+154,y+h-18-120,40,120,'#6b7f5e',3);
    for (var i = 0; i < 4; i++) s += edge(P,x,y+i*sh,w,18);
    return s + edge(P,x,y,18,h) + edge(P,x+w-18,y,18,h); },
  flap: function(P,x,y,w,h){ return edge(P,x,y,w,18) + edge(P,x,y+h-18,w,18) + edge(P,x,y,18,h) + edge(P,x+w-18,y,18,h) +
    '<rect x="'+(x+20)+'" y="'+(y+20)+'" width="'+(w-40)+'" height="'+(h-40)+'" rx="3" fill="'+P.face+'" stroke="'+P.line+'" stroke-width="3"/>' + pill(x+w/2, y+50); },
  shelfItems: function(x,y,w){ return R(x+60,y-150,90,150,GREY,8) + R(x+60,y-160,90,16,DARK,4) + R(x+170,y-110,80,110,TEAL,8) + R(x+280,y-170,180,170,'#c9a26b',3) + R(x+w-250,y-110,60,110,'#d9dde1',6) + R(x+w-180,y-110,60,110,'#d9dde1',6); },
  hammer: function(x,y){ return R(x-15,y,30,260,WOOD,10) + R(x-60,y-14,120,42,DARK,6); },
  spanner: function(x,y){ return R(x-11,y,22,250,GREY,10) + '<circle cx="'+x+'" cy="'+(y+270)+'" r="30" fill="'+GREY+'" stroke="#2b2a28" stroke-width="2.5"/><circle cx="'+x+'" cy="'+(y+270)+'" r="13" fill="#ead2a4"/>'; },
  saw: function(x,y){ return '<path d="M'+(x-40)+' '+y+' h80 v90 h-30 l-10 380 l-40 30z" fill="'+GREY+'" stroke="#2b2a28" stroke-width="2.5"/>' + R(x-50,y,100,90,TEAL,16); },
  tape: function(x,y){ return R(x-55,y,110,90,RUST,16) + R(x-20,y+30,40,30,DARK,6); },
  sprays: function(x,y){ var s = R(x-150,y,300,18,STEEL,4,2); [-110,-40,30,100].forEach(function(d,i){ s += R(x+d-24,y-190,48,200,[TEAL,RUST,'#d9dde1',DARK][i],10) + R(x+d-12,y-216,24,30,'#d9dde1',4); }); return s; },
  hose: function(x,y){ var s = ''; for (var r = 190; r >= 140; r -= 16) s += '<circle cx="'+x+'" cy="'+(y+175)+'" r="'+r+'" fill="none" stroke="#4f6b58" stroke-width="15"/>';
    return s + '<path d="M'+(x-110)+' '+(y-20)+' h220 v24 q0 40 -40 40 h-140 q-40 0 -40 -40z" fill="'+STEEL+'"/>'; },
  cable: function(x,y){ var s = ''; for (var r = 120; r >= 80; r -= 13) s += '<circle cx="'+x+'" cy="'+(y+110)+'" r="'+r+'" fill="none" stroke="#e0a030" stroke-width="11"/>';
    return s + '<path d="M'+(x-80)+' '+(y-20)+' h160 v20 q0 30 -30 30 h-100 q-30 0 -30 -30z" fill="'+STEEL+'"/>'; },
  longTool: function(x,y,kind,len){ var s = R(x-14,y,28,len,WOOD,12), b = y + len;
    if (kind==='spade') s += '<path d="M'+(x-80)+' '+b+' h160 v120 q0 90 -80 110 q-80 -20 -80 -110z" fill="'+GREY+'" stroke="#2b2a28" stroke-width="2.5"/>';
    if (kind==='rake') { s += R(x-110,b,220,26,DARK); for (var k=-100;k<=100;k+=25) s += R(x+k-4,b+26,8,60,DARK,2); }
    if (kind==='broom') s += R(x-120,b,240,50,TEAL,6) + R(x-115,b+50,230,90,'#d8c89a',2);
    if (kind==='fork') { s += R(x-70,b,140,24,GREY); for (var f=-60;f<=60;f+=40) s += R(x+f-6,b+24,12,150,GREY,4); }
    return s; },
  bin: function(x,y,w){ return R(x,y,w,170,'#7c848c',10) + R(x,y,w,26,'#5f666d',8) + '<rect x="'+(x+w/2-50)+'" y="'+(y+70)+'" width="100" height="40" rx="6" fill="#fbfaf7"/>'; }
};

/* ---------- board sizes, same scale ---------- */
function drawBoard(id, mat){ var P = PLY[mat] || PLY.std, b = BOARDS.find(function(x){return x.id===id}), W = 2640, H = 1420;
  return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+W+' '+H+'" role="img" aria-label="'+b.name+', '+b.w+' by '+b.h+' mm">' + boardFront(P,(W-b.w)/2,(H-b.h)/2,b.w,b.h) + '</svg>'; }

/* ---------- SIDE VIEWS: wall x<0, gap 0..60, board 60..78, front face at 78 ---------- */
function boardSide(P, y1, y2, studs){ /* studs: locked centres; keyhole opening runs c-45.5 .. c+6.5 */
  var s = '<rect x="60" y="'+y1+'" width="18" height="'+(y2-y1)+'" fill="'+P.e1+'" fill-opacity=".35"/>', cut = studs.map(function(c){ return [c - KH.drop - KH.rEntry, c + KH.slotW/2]; }).sort(function(a,b){return a[0]-b[0]}), y = y1;
  cut.forEach(function(k){ if (k[0] > y) s += '<rect x="60" y="'+y+'" width="18" height="'+(k[0]-y)+'" fill="'+P.e1+'" stroke="'+P.line+'" stroke-width="2.5"/>'; y = k[1]; });
  if (y2 > y) s += '<rect x="60" y="'+y+'" width="18" height="'+(y2-y)+'" fill="'+P.e1+'" stroke="'+P.line+'" stroke-width="2.5"/>';
  return s; }
function wallSide(y1,y2){ return '<rect x="-60" y="'+y1+'" width="60" height="'+(y2-y1)+'" fill="#dcd9d3"/><line x1="0" y1="'+y1+'" x2="0" y2="'+y2+'" stroke="#2b2a28" stroke-width="4"/>'; }
/* hook plate from the side. top = plate top; dx = distance off the board face (0 = flat on it) */
function plateSide(top, dx, h, lock){ h = h || 160; var s = '', x = 78 + dx, st = [top+30, top+h-30];
  st.forEach(function(c){ s += '<rect x="'+(x-18)+'" y="'+(c-6.4)+'" width="18" height="12.8" fill="'+STUD+'"/><rect x="'+(x-24)+'" y="'+(c-12)+'" width="6" height="24" rx="2" fill="'+STUD+'" stroke="#2b2a28" stroke-width="1.5"/>'; });
  s += '<rect x="'+x+'" y="'+top+'" width="5" height="'+h+'" rx="2" fill="'+STEEL+'"/>';
  if (lock) { var e = st[1] - KH.drop; s += '<rect x="'+(x-12)+'" y="'+(e-4)+'" width="'+(dx>0||lock==='in'?12:12)+'" height="8" rx="2" fill="'+STUD+'"/><rect x="'+(x+5)+'" y="'+(e-6)+'" width="8" height="12" fill="'+STEEL+'"/><rect x="'+(x+13)+'" y="'+(e-11)+'" width="12" height="22" rx="5" fill="'+GOLD+'" stroke="#2b2a28" stroke-width="1.5"/>'; }
  return s; }
function arrow(x1,y1,x2,y2,c){ c = c || TEAL; var a = Math.atan2(y2-y1,x2-x1), L = 14;
  return '<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" stroke="'+c+'" stroke-width="5" stroke-linecap="round"/><polygon points="'+x2+','+y2+' '+(x2-L*Math.cos(a-0.45))+','+(y2-L*Math.sin(a-0.45))+' '+(x2-L*Math.cos(a+0.45))+','+(y2-L*Math.sin(a+0.45))+'" fill="'+c+'"/>'; }
function txt(x,y,t,o){ o = o || {}; return '<text x="'+x+'" y="'+y+'" font-family="Manrope,sans-serif" font-size="'+(o.s||16)+'" font-weight="'+(o.w||700)+'" fill="'+(o.c||'#16181b')+'"'+(o.a?' text-anchor="'+o.a+'"':'')+'>'+t+'</text>'; }

/* how a hook goes on: three steps side by side */
function drawSteps(mat){ var P = PLY[mat] || PLY.std, s = [], rows = [30,130,230];
  s.push('<svg xmlns="http://www.w3.org/2000/svg" viewBox="-70 -150 1020 460" role="img" aria-label="Three steps: push the studs in, slide down, the lock clicks">');
  [0,1,2].forEach(function(i){ var ox = i*340;
    s.push('<g transform="translate('+ox+',0)">' + wallSide(-60,300) + boardSide(P,-60,300,rows));
    if (i===0) s.push(plateSide(-KH.drop, 60, 160) + arrow(200,40,120,40) + R(143,92,60,10,STEEL,2,0));
    if (i===1) s.push(plateSide(-KH.drop, 0, 160) + arrow(150,-20,150,30) + R(83,92,60,10,STEEL,2,0));
    if (i===2) s.push(plateSide(0, 0, 160, true) + R(83,125,60,10,STEEL,2,0) + '<circle cx="66" cy="'+(130-KH.drop)+'" r="16" fill="none" stroke="'+GOLD+'" stroke-width="3"/>');
    s.push(txt(-60,-122,['1. Push in','2. Slide down 32 mm','3. Click: locked'][i],{s:21}));
    s.push(txt(-60,-98,['Both stud heads go','The necks wedge into the','A spring pin drops'][i],{w:400}));
    s.push(txt(-60,-78,['through the round holes','narrow slots: tight','into the empty hole'][i],{w:400}) + '</g>');
  });
  s.push('</svg>'); return s.join(''); }

/* why it cannot wobble */
function drawWhy(mat){ var P = PLY[mat] || PLY.std, s = [];
  s.push('<svg xmlns="http://www.w3.org/2000/svg" viewBox="-90 -80 1100 470" role="img" aria-label="Why the hook cannot wobble">');
  s.push(wallSide(-60,330) + boardSide(P,-60,330,[30,130,230]) + plateSide(0,0,160,true));
  s.push('<path d="M83 125 L520 125 L520 100" fill="none" stroke="'+STEEL+'" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>');
  s.push(R(490,128,60,120,RUST,10));
  s.push(arrow(520,260,520,320,RUST) + txt(535,310,'weight',{c:RUST}));
  s.push(arrow(48,30,100,30) + txt(110,22,'top stud head',{}) + txt(110,40,'holds the board from behind',{w:400}));
  s.push(arrow(130,160,88,160) + txt(140,165,'bottom of the plate presses flat on the front',{w:400}));
  s.push('<line x1="36" y1="30" x2="36" y2="130" stroke="'+TEAL+'" stroke-width="3" stroke-dasharray="6 6"/>' + txt(-85,90,'100 mm',{c:TEAL,s:15}) + txt(-85,108,'lever',{c:TEAL,w:400,s:15}));
  /* front view: two studs one above the other */
  var fx = 820, fy = 0; s.push('<rect x="'+(fx-90)+'" y="'+(fy-40)+'" width="180" height="320" rx="10" fill="'+P.face+'" stroke="'+P.line+'" stroke-width="3"/>');
  [30,130,230].forEach(function(c){ s.push(keyhole(fx, fy+c)); });
  s.push(R(fx-30,fy,60,160,STEEL,10,2));
  [30,130].forEach(function(c){ s.push('<circle cx="'+fx+'" cy="'+(fy+c)+'" r="12" fill="none" stroke="'+GOLD+'" stroke-width="3" stroke-dasharray="5 4"/>'); });
  s.push(txt(fx,fy+300,'From the front: two studs',{a:'middle'}) + txt(fx,fy+320,'one above the other, each snug',{a:'middle',w:400}) + txt(fx,fy+340,'in its slot: no swinging',{a:'middle',w:400}));
  s.push(arrow(fx-120,fy+80,fx-160,fy+80,'#b0332a') + arrow(fx+120,fy+80,fx+160,fy+80,'#b0332a') + txt(fx-140,fy+66,'no',{c:'#b0332a',a:'middle'}) + txt(fx+140,fy+66,'no',{c:'#b0332a',a:'middle'}));
  s.push('</svg>'); return s.join(''); }

/* one keyhole and one plate, with sizes */
function drawKey(mat){ var P = PLY[mat] || PLY.std, s = [], cx = 150, cy = 170;
  s.push('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 300" role="img" aria-label="Keyhole size and hook plate">');
  s.push('<rect x="40" y="20" width="220" height="260" rx="12" fill="'+P.face+'" stroke="'+P.line+'" stroke-width="3"/>');
  s.push('<g transform="translate('+cx+','+cy+') scale(3) translate('+(-cx)+','+(-cy)+')">' + keyhole(cx,cy) + '</g>');
  s.push(txt(270,72,'Round entry 26 mm',{}) + txt(270,92,'for the stud head',{w:400}));
  s.push(txt(270,150,'Narrow slot 13 mm',{}) + txt(270,170,'narrows to 12.8 at the bottom,',{w:400}) + txt(270,190,'so the stud wedges in tight',{w:400}));
  s.push(txt(270,240,'Keyholes every 100 mm,',{}) + txt(270,260,'across and down',{w:400}));
  s.push('</svg>'); return s.join(''); }

/* ---------- hooks: each on its plate, side view ---------- */
/* SAFE HOOKS (fanna 14 Dec 2026: no spikes, nothing that can take out an eye): thick 12 mm rod, every end turns UP with a big
   radius and finishes in a soft black rubber ball (D24); nothing reaches further than 150 mm except saddles and the shelf bracket,
   which carry their load right under it; flat bar edges rolled round. */
var HOOKS = [
  {id:'st',  name:'Short hook',    sizes:'100 or 150 mm', use:'Hammers, spanners, bags. Turns up at the end into a soft rubber ball.'},
  {id:'j',   name:'J hook',        sizes:'75 or 150 mm', use:'A deep rounded cup so nothing slides off: helmets, ropes, cables.'},
  {id:'dbl', name:'Double hook',   sizes:'100 or 150 mm', use:'Two rubber-tipped prongs side by side: spades, rakes, brooms.'},
  {id:'u',   name:'Saddle hook',   sizes:'150 or 250 mm', use:'A wide rounded saddle with rolled edges: hose, extension reel, rope.'},
  {id:'ring',name:'Ring holder',   sizes:'4 or 8 rings', use:'Spray tins, screwdrivers, paint brushes. Round front edge.'},
  {id:'br',  name:'Shelf bracket', sizes:'150, 250 or 350 mm (pair)', use:'Hidden under our plywood shelves: the shelf covers the bracket.'},
  {id:'bin', name:'Bin holder',    sizes:'small or large', use:'A low lip that hangs our plastic bins for screws and small parts.'},
  {id:'bike',name:'Wheel cradle',  sizes:'one size, fully rubber coated', use:'A soft U cradle that holds a bicycle wheel, off the floor.'},
  {id:'cb',  name:'Cupboard bar',  sizes:'600 or 900 mm long', use:'A steel bar on the back of our cupboards with a stud every 100 mm.'}
];
var RUBBER = '#0b0c0d';
function ball(x,y){ return '<circle cx="'+x+'" cy="'+y+'" r="13" fill="'+RUBBER+'" stroke="#000" stroke-width="2"/><circle cx="'+(x-4)+'" cy="'+(y-5)+'" r="3.5" fill="#fff" opacity=".35"/>'; }
function drawHook(id, mat){ var P = PLY[mat] || PLY.std, s = [], tall = (id==='br'), h = tall ? 260 : 160;
  s.push('<svg xmlns="http://www.w3.org/2000/svg" viewBox="-70 -110 470 470" role="img" aria-label="Side view of the '+id+' on its plate">');
  s.push(wallSide(-110,360) + boardSide(P,-110,360,[-70,30,130,230,330]));
  if (id==='cb') { s.push(plateSide(0,0,160,true)); s.push(edge(P,83,-80,18,420) + '<rect x="101" y="-80" width="190" height="18" fill="'+P.e1+'" stroke="'+P.line+'" stroke-width="3"/><rect x="101" y="322" width="190" height="18" fill="'+P.e1+'" stroke="'+P.line+'" stroke-width="3"/><rect x="291" y="-80" width="18" height="420" fill="'+P.e1+'" stroke="'+P.line+'" stroke-width="3"/>');
    s.push(txt(120,150,'cupboard,',{w:400}) + txt(120,170,'150 or 220 deep',{w:400})); s.push('</svg>'); return s.join(''); }
  s.push(plateSide(0,0,h,true));
  var st = 'fill="none" stroke="'+STEEL+'" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"', y = 125;
  if (id==='st')  s.push('<path d="M83 '+y+' L215 '+y+' Q255 '+y+' 255 '+(y-40)+' L255 '+(y-48)+'" '+st+'/>' + ball(255, y-56));
  if (id==='j')   s.push('<path d="M83 '+y+' L170 '+y+' A60 60 0 0 0 290 '+y+' L290 '+(y-40)+'" '+st+'/>' + ball(290, y-50));
  if (id==='dbl') s.push(R(225,y-40,30,250,WOOD,12) + '<path d="M83 '+y+' L270 '+y+' Q300 '+y+' 300 '+(y-30)+' L300 '+(y-40)+'" '+st+'/>' + ball(300, y-50));
  if (id==='u')   s.push('<path d="M83 '+y+' L110 '+y+' A95 95 0 0 0 300 '+y+' L300 '+(y-22)+'" fill="none" stroke="'+STEEL+'" stroke-width="16" stroke-linecap="round"/>' + ball(300, y-32));
  if (id==='ring'){ [130,190,250].forEach(function(cx,i){ s.push(R(cx-22,y-150,44,230,[TEAL,RUST,DARK][i],10)); }); s.push('<path d="M83 '+y+' L288 '+y+'" fill="none" stroke="'+STEEL+'" stroke-width="12" stroke-linecap="round"/>' + '<circle cx="292" cy="'+y+'" r="10" fill="'+STEEL+'"/>'); }
  if (id==='br')  { s.push('<path d="M83 0 L310 0 L83 220" '+st+'/>'); s.push(edge(P,83,-24,290,24) + '<rect x="349" y="-62" width="24" height="62" rx="8" fill="'+P.e1+'" stroke="'+P.line+'" stroke-width="3"/>'); }
  if (id==='bin') { s.push('<path d="M83 40 L112 40 L112 22" '+st+'/>'); s.push('<path d="M96 22 L96 220 L320 220 L345 2 L96 2z" fill="#7c848c" stroke="#2b2a28" stroke-width="3"/>'); }
  if (id==='bike'){ s.push('<path d="M83 '+y+' L140 '+y+' A50 50 0 0 0 240 '+y+' L240 '+(y-55)+'" fill="none" stroke="#2a2d31" stroke-width="26" stroke-linecap="round"/>' + '<path d="M83 '+y+' L140 '+y+' A50 50 0 0 0 240 '+y+' L240 '+(y-55)+'" fill="none" stroke="'+STEEL+'" stroke-width="10" stroke-linecap="round" opacity=".5"/>');
    s.push('<rect x="166" y="'+(y-10)+'" width="48" height="36" rx="18" fill="'+DARK+'" opacity=".85"/><path d="M190 '+(y+26)+' Q150 260 92 352" fill="none" stroke="'+DARK+'" stroke-width="22" stroke-linecap="round" opacity=".35"/>'); }
  s.push('</svg>'); return s.join(''); }

/* ---------- shallow cupboards ---------- */
var CUPS = [
  {id:'c2', name:'Two-door cupboard', w:900, h:600, kind:'doors', doors:2, sizes:'600 or 900 wide, 600 or 900 high'},
  {id:'c1', name:'One-door cupboard', w:600, h:900, kind:'doors', doors:1, sizes:'450 or 600 wide, 600 or 900 high'},
  {id:'co', name:'Open case',         w:600, h:900, kind:'open', sizes:'600 or 900 wide, 600 or 900 high'},
  {id:'cf', name:'Flap-down cupboard',w:900, h:400, kind:'flap', sizes:'600 or 900 wide, 400 high'}
];
function drawCup(id, mat){ var P = PLY[mat] || PLY.std, c = CUPS.find(function(x){return x.id===id}), W = 1000, H = 1000, x = (W - c.w)/2, y = (H - c.h)/2;
  var s = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+W+' '+H+'" role="img" aria-label="'+c.name+'">';
  if (c.kind==='doors') s += THINGS.cupboard(P,x,y,c.w,c.h,c.doors);
  if (c.kind==='open')  s += THINGS.openCase(P,x,y,c.w,c.h);
  if (c.kind==='flap')  s += THINGS.flap(P,x,y,c.w,c.h);
  return s + '</svg>'; }
/* the back of a cupboard: two steel bars, a stud every 100 mm */
function drawCupBack(mat){ var P = PLY[mat] || PLY.std, s = [], x = 60, y = 40, w = 900, h = 600;
  s.push('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1020 700" role="img" aria-label="Back of a cupboard with two steel bars and studs">');
  s.push('<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="4" fill="'+P.face+'" stroke="'+P.line+'" stroke-width="4"/>');
  [y+60, y+h-110].forEach(function(by){ s.push(R(x+40,by,w-80,50,STEEL,8,2)); for (var sx = x+100; sx <= x+w-100; sx += 100) s.push('<circle cx="'+sx+'" cy="'+(by+25)+'" r="12" fill="'+STUD+'" stroke="#2b2a28" stroke-width="2"/>'); });
  s.push(txt(x+w/2,y+h/2,'BACK OF THE CUPBOARD',{a:'middle',s:30,c:P.line}) + txt(x+w/2,y+h/2+36,'two steel bars, a stud every 100 mm: 18 studs on a 900 mm cupboard',{a:'middle',s:22,w:400,c:P.line}));
  s.push('</svg>'); return s.join(''); }

/* ---------- a whole garage wall ---------- */
function drawWall(mat){ var P = PLY[mat] || PLY.std, W = 4300, F = 2500, s = [];
  s.push('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+W+' '+(F+90)+'" role="img" aria-label="Garage wall with a full board and a half board, hook plates, a shallow cupboard, a shelf, tools, a hose and garden tools">');
  s.push('<rect width="'+W+'" height="'+F+'" fill="#ecebe8"/><rect y="'+F+'" width="'+W+'" height="90" fill="#cfcac2"/>');
  var bx = 160, by = 520; s.push(boardFront(P,bx,by,2440,1220));
  s.push(THINGS.cupboard(P, bx+40, by+50, 900, 600, 2));
  /* shelf: two tall bracket plates + shelf */
  var a = K(bx,by,10,2), b2 = K(bx,by,17,2);
  s.push(plateF(a,true) + plateF(b2,true) + THINGS.shelfItems(a[0]-60, a[1]-36, b2[0]-a[0]+120) + edge(P, a[0]-60, a[1]-36, b2[0]-a[0]+120, 24));
  /* tools on straight hooks */
  [[10,'hammer'],[12,'spanner'],[14,'saw'],[16,'tape']].forEach(function(t){ var c = K(bx,by,t[0],5); s.push(plateF(c) + THINGS[t[1]](c[0], c[1]+110)); });
  var r = K(bx,by,20,4); s.push(plateF(r) + THINGS.sprays(r[0], r[1]+100));
  var h1 = K(bx,by,2,7); s.push(plateF(h1) + THINGS.hose(h1[0], h1[1]+120));
  var h2 = K(bx,by,6,7); s.push(plateF(h2) + THINGS.cable(h2[0], h2[1]+120));
  var b1 = K(bx,by,19,8), b3 = K(bx,by,21,8); s.push(plateF(b1) + plateF(b3) + THINGS.bin(b1[0]-90,b1[1]+20,180) + THINGS.bin(b3[0]-90,b3[1]+20,180));
  var hx = 2780; s.push(boardFront(P,hx,by,1220,1220));
  [['spade',1],['rake',4],['broom',7],['fork',10]].forEach(function(t){ var c = K(hx,by,t[1],1,1220,1220); s.push(plateF(c) + R(c[0]-50,c[1]+110,100,16,STEEL,6,2) + THINGS.longTool(c[0],c[1]+126,t[0],1100)); });
  s.push('</svg>'); return s.join(''); }
