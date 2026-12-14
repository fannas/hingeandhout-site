{
/* ONE place for the brand. Change these and the whole site follows. */
var BRAND = {
  name: 'Hinge & Hout',
  tagline: 'Beautifully made. Made to fit.',
  email: 'hello@hingehout.co.za',
  quotes: 'quotes@hingehout.co.za',
  phone: '072 269 5475',      /* fanna 14 Dec 2026 */
  whatsapp: '27722695475',     /* same number, international form without + */
};

/* ONE place for the lead times. Suggested 14 Dec 2026, for fanna and the partners to confirm. */
var LEAD = {
  flatpack:  'about 2 to 3 weeks',   /* Standard range, flat-pack */
  fitted:    'about 4 to 6 weeks',   /* Standard range, fitted by us */
  select:    'about 4 to 5 weeks',   /* Select range, flat-pack or assembled (partners to confirm) */
  selFitted: 'about 6 to 8 weeks',   /* Select range, fitted by us (partners to confirm) */
  exclusive: '12 to 16 weeks',       /* Exclusive range, from the signed drawing */
  hhStd:     'about 2 to 3 weeks',   /* HangHout in standard plywood */
  hhMarine:  'about 3 to 4 weeks'    /* HangHout in marine plywood */
};

function $(s){return document.querySelector(s)}
function esc(t){return String(t).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}

/* brand bits */
$('#logo').innerHTML = '<img src="img/logo-wordmark.svg" alt="' + esc(BRAND.name) + '" width="295" height="70">';
document.querySelectorAll('.bn').forEach(function(e){e.textContent = BRAND.name});
$('#ftag').textContent = BRAND.tagline;
document.querySelectorAll('a.ml').forEach(function(a){ a.textContent = BRAND.email; a.href = 'mailto:' + BRAND.email; });
if (BRAND.phone) { $('#ftag').insertAdjacentHTML('afterend', '<br><span style="white-space:nowrap">Phone: <a href="tel:'+esc(BRAND.phone.replace(/\s/g,''))+'">'+esc(BRAND.phone)+'</a></span>'); }
/* bottom buttons: on phones a bar with Free quote + WhatsApp (fanna 14 Dec 2026); on computers only the round WhatsApp button */
document.body.insertAdjacentHTML('beforeend', '<div class="dock"><a class="dq" href="#quote">Free quote</a>' + (BRAND.whatsapp ? '<a class="wa" href="https://wa.me/'+esc(BRAND.whatsapp)+'" target="_blank" rel="noopener">WhatsApp us</a>' : '') + '</div>');
/* Call / WhatsApp links in the 'Planning a kitchen' band and on the quote page */
document.querySelectorAll('.talk').forEach(function(e){
  var h = '';
  if (BRAND.phone) h += 'Or call <a href="tel:'+esc(BRAND.phone.replace(/\s/g,''))+'">'+esc(BRAND.phone)+'</a>';
  if (BRAND.whatsapp) h += (h ? ' or ' : 'Or ') + '<a href="https://wa.me/'+esc(BRAND.whatsapp)+'" target="_blank" rel="noopener">send a WhatsApp</a>';
  if (h) { e.innerHTML = h + '.'; e.hidden = false; }
});
$('#legal').innerHTML = esc(BRAND.name) + ' &middot; Kitchens, cupboards and shopfitting, South Africa &middot; Pictures on this website are design ideas, not photos of finished client jobs &middot; &copy; ' + new Date().getFullYear();

function P(id){return PRODUCTS.find(function(p){return p.id===id})}
function pic(n,alt){return '<div class="pic"><img src="img/'+n+'-s.jpg" width="640" height="427" alt="'+esc(alt)+'" loading="lazy"></div>'}

document.querySelectorAll('[data-lead]').forEach(function(e){ e.textContent = LEAD[e.dataset.lead] || ''; });

/* HangHout storage walls: drawings come from hanghout.js */
var hhMat = 'std';
function hangHout(){
  $('#hhWall').innerHTML = drawWall(hhMat);
  $('#hhSteps').innerHTML = drawSteps(hhMat);
  $('#hhWhy').innerHTML = drawWhy(hhMat);
  $('#hhBoards').innerHTML = BOARDS.map(function(b){ return '<div class="tile"><div class="pic">'+drawBoard(b.id,hhMat)+'</div><h3>'+b.name+'</h3><p class="note" style="margin:0">'+b.note+'</p></div>'; }).join('');
  $('#hhHooks').innerHTML = HOOKS.map(function(h){ return '<div class="tile"><div class="pic">'+drawHook(h.id,hhMat)+'</div><h3>'+h.name+'</h3><p style="margin:0 0 4px"><b>Sizes:</b> '+h.sizes+'</p><p class="note" style="margin:0">'+h.use+'</p></div>'; }).join('');
  $('#hhCups').innerHTML = CUPS.map(function(c){ return '<div class="tile"><div class="pic">'+drawCup(c.id,hhMat)+'</div><h3>'+c.name+'</h3><p class="note" style="margin:0">'+c.sizes+' mm, 150 or 220 mm deep</p></div>'; }).join('');
}
if ($('#hhTeaser')) $('#hhTeaser').innerHTML = drawWall('std');
$('#hhMat').addEventListener('click', function(e){ var b = e.target.closest('button'); if (!b) return; hhMat = b.dataset.m;
  document.querySelectorAll('#hhMat button').forEach(function(x){ x.setAttribute('aria-pressed', x === b); }); hangHout(); });
/* buttons that open the quote form with the right choice already picked */
var askTopic = '';
document.addEventListener('click', function(e){ var a = e.target.closest('[data-ask]'); if (a) askTopic = a.dataset.ask; });

$('#work').innerHTML = [
  ['Oak kitchen with walnut pantry', '01_kitchen', 'Natural oak shaker kitchen with a tall walnut pantry'],
  ['Built-in wardrobe wall', '02_wardrobe', 'White shaker wardrobe wall, one pair of doors open'],
  ['Floating fluted vanity', '03_bathroom', 'Floating vanity with fluted drawer fronts and brass knobs'],
  ['Shop counter and display wall', '04_shop', 'Ink-blue counter with oak top and lit shelving'],
  ['Office reception', '05_office', 'Curved graphite reception desk with oak top and slatted wall'],
  ['Laundry cupboards', '06_laundry', 'White laundry cupboards with space for a washing machine']
].map(function(w){return '<div class="tile">'+pic(w[1],w[2])+'<h3>'+w[0]+'</h3><p class="note">Design idea</p></div>'}).join('');

/* sectors */
var SECT = [['Retail stores','Wall bays, gondolas, cash counters and fitting rooms.'],['Pharmacies','Dispensaries, front-shop shelving and consult rooms.'],['Offices','Reception desks, kitchenettes, storage walls and boardrooms.'],['Restaurants and cafés','Service counters, back bars and banquette seating.'],['Salons and clinics','Stations, reception and product display.'],['Show houses and developers','Repeat kitchens and wardrobes to one price per unit.']];
var SPH = [['11_retail','Clothing store with oak wall bays, display table and cash counter'],['12_pharmacy','Pharmacy with dispensary drawers, fluted counter and oak shelving'],['13_office','Office kitchenette in graphite cupboards with an oak coffee niche'],['14_restaurant','Cafe with slatted oak counter, walnut back bar and blue banquette'],['15_salon','Salon with fluted styling stations, round mirrors and oak reception'],['16_showhouse','New show house kitchen in white shaker with an oak island']];
$('#sectors').innerHTML = SECT.map(function(s,i){
  return '<div class="tile">'+pic(SPH[i][0],SPH[i][1])+'<h3>'+s[0]+'</h3><p class="note" style="margin:0">'+s[1]+'</p></div>'}).join('');

/* flat-pack range: preview only, no prices and no cart until the shop opens */
var SHOWCATS = CATS.filter(function(c){return c.id!=='samples'});
var curCat = 'kitchen', curSelCat = 'kitchen';
/* Select range: every Standard unit except the garage workbench, with shaker or fluted fronts */
var NOT_SELECT = ['gb'];
function inSelect(p){ return !p.fixed && NOT_SELECT.indexOf(p.id) < 0; }
function prodTile(p, sel){
  var href = sel ? '#select-'+p.id : '#product-'+p.id, img = sel ? 'img/sel_'+p.id+'-s.jpg?v=1' : 'img/fp_'+p.id+'-s.jpg?v=3';
  var alt = p.name + (sel ? ', ' + (SLOOK[p.id]||['','shaker'])[1] + ' fronts' : '');
  return '<a class="prod" href="'+href+'"><div class="pic"><img src="'+img+'" width="640" height="427" alt="'+esc(alt)+'" loading="lazy"></div><b>'+esc(p.name)+'</b><span class="note">'+p.widths.join(', ')+' mm wide</span><span class="pr">Opens 2027</span></a>';
}
function shop(){
  $('#cats').innerHTML = SHOWCATS.map(function(c){return '<button aria-pressed="'+(c.id===curCat)+'" data-c="'+c.id+'">'+c.name+'</button>'}).join('');
  $('#prods').innerHTML = PRODUCTS.filter(function(p){return p.cat===curCat && !p.fixed}).map(function(p){ return prodTile(p, false); }).join('');
}
function selShop(){
  var cats = SHOWCATS.filter(function(c){ return PRODUCTS.some(function(p){ return p.cat===c.id && inSelect(p); }); });
  $('#scats').innerHTML = cats.map(function(c){return '<button aria-pressed="'+(c.id===curSelCat)+'" data-c="'+c.id+'">'+(c.id==='laundry'?'Laundry':c.name)+'</button>'}).join('');
  $('#sprods').innerHTML = PRODUCTS.filter(function(p){return p.cat===curSelCat && inSelect(p)}).map(function(p){ return prodTile(p, true); }).join('');
}
$('#cats').addEventListener('click', function(e){var b=e.target.closest('[data-c]'); if(!b) return; curCat=b.dataset.c; shop();});
$('#scats').addEventListener('click', function(e){var b=e.target.closest('[data-c]'); if(!b) return; curSelCat=b.dataset.c; selShop();});

var cfg = null;
/* each unit's drawing starts in the same finish, front and handle as its photo */
var LOOK = {b1:['chalk','flat','bar'], b2:['cashmere','flat','black'], d3:['oak','flat','black'], sk:['chalk','flat','brass'],
  cn:['graphite','flat','black'], w1:['walnut','flat','black'], w2:['oak','flat','black'], tp:['ink','flat','brass'],
  r2:['chalk','flat','brass'], r3:['cashmere','flat','brass'], r4:['oak','flat','black'], v1:['cashmere','flat','knob'],
  v2:['walnut','flat','brass'], lu:['chalk','flat','black'], gb:['graphite','flat','black']};
/* the same for the Select range photos */
var SLOOK = {b1:['chalk','shaker','bar'], b2:['cashmere','shaker','black'], d3:['oak','shaker','black'], sk:['chalk','shaker','brass'],
  cn:['graphite','shaker','black'], w1:['walnut','shaker','black'], w2:['oak','shaker','black'], tp:['ink','shaker','brass'],
  r2:['chalk','shaker','brass'], r3:['cashmere','shaker','brass'], r4:['oak','fluted','black'], v1:['cashmere','fluted','knob'],
  v2:['walnut','fluted','brass'], lu:['chalk','shaker','black']};
function openProduct(id, sel){
  var p = PRODUCTS.find(function(x){return x.id===id && !x.fixed}); if(!p || (sel && !inSelect(p))){ location.hash = sel ? 'select' : 'shop'; return; }
  if (!cfg || cfg.id !== id || cfg.sel !== !!sel) { var L = (sel ? SLOOK[id] : LOOK[id]) || ['chalk', sel?'shaker':'flat', 'bar']; cfg = {id:id, sel:!!sel, w:p.widths.indexOf(600)>=0?600:p.widths[0], f:L[0], s:L[1], h:L[2]}; }
  var back = $('#cfgBack'); back.href = sel ? '#select' : '#shop'; back.innerHTML = '&larr; Back to the ' + (sel ? 'Select' : 'Standard') + ' range';
  $('#cfgLead').innerHTML = sel
    ? 'Select range: shaker or fluted fronts, flat-pack or fully assembled. Ready in: '+LEAD.select+', fitted '+LEAD.selFitted+'.'
    : 'Standard range: flat-pack or fully assembled. Ready in: '+LEAD.flatpack+', fitted '+LEAD.fitted+'.';
  $('#cfgStyNote').innerHTML = sel
    ? 'Want plain flat doors? The same unit is in our <a href="#product-'+id+'">Standard range</a>.'
    : (inSelect(p) ? 'Shaker or fluted fronts? This unit is in our <a href="#select-'+id+'">Select range</a>.' : 'This unit comes with flat fronts only.');
  renderCfg();
}
function nm(list,id){return (list.find(function(x){return x.id===id})||{}).name||''}
function renderCfg(){
  var p = PRODUCTS.find(function(x){return x.id===cfg.id});
  $('#cfgName').textContent = p.name;
  var src = cfg.sel ? 'img/sel_'+p.id+'.jpg?v=1' : 'img/fp_'+p.id+'.jpg?v=3';
  var ph = $('#cfgPhoto'); if (ph.getAttribute('src') !== src) { ph.src = src; ph.alt = p.name; }
  $('#cfgPic').innerHTML = drawUnit(p,cfg.w,cfg.f,cfg.s,cfg.h);
  $('#cfgFacts').textContent = cfg.w+' mm wide x '+p.h+' mm high x '+p.d+' mm deep.';
  $('#optW').innerHTML = p.widths.map(function(w){return '<button aria-pressed="'+(w===cfg.w)+'" data-w="'+w+'">'+w+' mm</button>'}).join('');
  $('#optF').innerHTML = FINISHES.map(function(f){return '<button class="sw" aria-label="'+esc(f.name)+'" title="'+esc(f.name)+'" aria-pressed="'+(f.id===cfg.f)+'" data-f="'+f.id+'" style="background:'+f.fill+'"></button>'}).join('');
  $('#finName').textContent = nm(FINISHES,cfg.f);
  $('#optS').innerHTML = (cfg.sel ? SELECT_STYLES : STYLES).map(function(s){return '<button aria-pressed="'+(s.id===cfg.s)+'" data-s="'+s.id+'">'+s.name+'</button>'}).join('');
  $('#optH').innerHTML = HANDLES.map(function(h){return '<button aria-pressed="'+(h.id===cfg.h)+'" data-h="'+h.id+'">'+h.name+'</button>'}).join('');
}
var askFor = '', askRange = '';
document.querySelector('[data-view=product]').addEventListener('click', function(e){
  var b = e.target.closest('button'); if(!b || !cfg) return;
  if (b.dataset.w) cfg.w = +b.dataset.w; else if (b.dataset.f) cfg.f = b.dataset.f; else if (b.dataset.s) cfg.s = b.dataset.s; else if (b.dataset.h) cfg.h = b.dataset.h;
  else if (b.id==='askPrice') {
    var p = PRODUCTS.find(function(x){return x.id===cfg.id});
    askFor = 'Price please for: ' + (cfg.sel ? 'Select' : 'Standard') + ' range, ' + p.name + ', ' + cfg.w + ' mm wide, ' + nm(FINISHES,cfg.f) + ', ' + nm(STYLES.concat(SELECT_STYLES),cfg.s) + ' front, ' + nm(HANDLES,cfg.h) + ' handle. How many: ';
    askRange = cfg.sel ? 'Select range units' : 'Standard range units';
    location.hash = 'quote'; return;
  } else return;
  renderCfg();
});

/* quote form: writes an email in the visitor's own email program, nothing is stored or sent by the site */
$('#qf').addEventListener('submit', function(e){
  e.preventDefault();
  var v = function(id){return $(id).value.trim()};
  var subject = 'Quote request: ' + v('#q5') + ' - ' + v('#q4');
  var body = 'Name: ' + v('#q1') + '\nPhone / WhatsApp: ' + v('#q2') + '\nSuburb and town: ' + v('#q4') +
    '\nWhat I need: ' + v('#q5') + '\nWhen: ' + v('#q6') + '\n\n' + v('#q7') + '\n\n(Add photos or plans to this email if you have them.)';
  location.href = 'mailto:' + BRAND.quotes + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
  var d = $('#qdone'); d.hidden = false;
  d.innerHTML = '<h3>Thank you, ' + esc(v('#q1')) + '.</h3><p>Your email program should now show the email, ready to send. Press send there. If nothing opened, write to <a href="mailto:' + BRAND.quotes + '">' + BRAND.quotes + '</a>.</p>';
});

/* views */
function route(){
  var h = (location.hash || '#home').slice(1), view = h, id = null;
  var sel = false;
  if (h.indexOf('product-')===0){ view='product'; id=h.slice(8); }
  if (h.indexOf('select-')===0){ view='product'; id=h.slice(7); sel=true; }
  if (!document.querySelector('[data-view="'+view+'"]')) view = 'home';
  document.querySelectorAll('[data-view]').forEach(function(v){ v.hidden = v.dataset.view !== view; });
  document.querySelectorAll('#nav a').forEach(function(a){ var t=a.getAttribute('href').slice(1); if (t===view || (view==='product'&&t===(sel?'select':'shop'))) a.setAttribute('aria-current','page'); else a.removeAttribute('aria-current'); });
  if (view==='shop') shop();
  if (view==='select') selShop();
  if (view==='hanghout') hangHout();
  if (view==='product') openProduct(id, sel);
  if (view==='quote') {
    $('#qdone').hidden = true;
    if (askFor) { $('#q5').value = askRange || 'Standard range units'; $('#q7').value = askFor; askFor = ''; }
    if (askTopic) { $('#q5').value = askTopic; askTopic = ''; }
  }
  window.scrollTo(0,0);
}
window.addEventListener('hashchange', route);
route();
}
