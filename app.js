{
/* ONE place for the brand. Change these and the whole site follows. */
var BRAND = {
  name: 'Hinge & Hout',
  tagline: 'Beautifully made. Made to fit.',
  email: 'hello@hingehout.co.za',
  quotes: 'quotes@hingehout.co.za',
  phone: '',            /* fill in when fanna gives the number, e.g. '082 000 0000' */
  whatsapp: '',         /* international form without +, e.g. '27820000000' */
  mark: function(c){ return '<svg viewBox="0 0 40 40" aria-hidden="true"><rect x="5" y="5" width="30" height="30" rx="3" fill="none" stroke="'+c+'" stroke-width="2.5"/><line x1="20" y1="5" x2="20" y2="35" stroke="'+c+'" stroke-width="2.5"/><line x1="15" y1="16" x2="15" y2="24" stroke="#c79a68" stroke-width="3" stroke-linecap="round"/><line x1="25" y1="16" x2="25" y2="24" stroke="#c79a68" stroke-width="3" stroke-linecap="round"/></svg>'; }
};

function $(s){return document.querySelector(s)}
function esc(t){return String(t).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}

/* brand bits */
$('#logo').innerHTML = BRAND.mark('#f3ede4') + '<span>' + esc(BRAND.name) + '</span>';
document.querySelectorAll('.bn').forEach(function(e){e.textContent = BRAND.name});
$('#ftag').textContent = BRAND.tagline;
document.querySelectorAll('a.ml').forEach(function(a){ a.textContent = BRAND.email; a.href = 'mailto:' + BRAND.email; });
if (BRAND.phone) { $('#ftag').insertAdjacentHTML('afterend', '<br>Phone: <a href="tel:'+esc(BRAND.phone.replace(/\s/g,''))+'">'+esc(BRAND.phone)+'</a>'); }
if (BRAND.whatsapp) { document.body.insertAdjacentHTML('beforeend', '<a class="wa" href="https://wa.me/'+esc(BRAND.whatsapp)+'" target="_blank" rel="noopener">WhatsApp us</a>'); }
$('#legal').innerHTML = esc(BRAND.name) + ' &middot; Kitchens, cupboards and shopfitting, South Africa &middot; &copy; ' + new Date().getFullYear();

/* hero kitchen made of real catalogue units */
var heroFin = 'oak';
function P(id){return PRODUCTS.find(function(p){return p.id===id})}
function kitchen(fin){
  var F = 2480, parts = [], x = 150;
  function put(p, w, f, kind){
    var svg = drawUnit(p, w, f, 'shaker', 'black', {dims:false, context:false});
    var top = (kind==='base') ? 32 : 0, legs = kind==='base' ? 120 : (kind==='tall' ? 120 : 0);
    var vh = p.h + legs + top + 140, vw = w + 140;
    var lift = kind==='wall' ? 1450 : 0;
    var y = F - lift - (70 + top + p.h + legs);
    parts.push(svg.replace('<svg ', '<svg x="'+(x-70)+'" y="'+y+'" width="'+vw+'" height="'+vh+'" '));
  }
  var accent = fin==='oak' ? 'walnut' : (fin==='walnut' ? 'oak' : fin);
  var base = [['d3',600],['sk',900],['b1',600]], wall = [['w1',600],['w2',900],['w1',600]];
  var x0 = x;
  base.forEach(function(b){ put(P(b[0]), b[1], fin, 'base'); x += b[1]; });
  put(P('tp'), 600, accent, 'tall');
  x = x0; wall.forEach(function(b){ put(P(b[0]), b[1], fin, 'wall'); x += b[1]; });
  var s = '<svg viewBox="0 0 3000 2560" role="img" aria-label="Kitchen drawn in the chosen finish">';
  s += '<rect x="0" y="0" width="3000" height="2560" fill="#3a2f27"/>';
  s += '<rect x="150" y="'+(F-872-560)+'" width="2100" height="560" fill="#e9e1d4"/>';
  for (var gy = F-872-560+70; gy < F-872; gy += 70) s += '<line x1="150" x2="2250" y1="'+gy+'" y2="'+gy+'" stroke="#cfc4b3" stroke-width="3"/>';
  s += '<rect x="0" y="'+F+'" width="3000" height="80" fill="#2a201a"/>';
  s += parts.join('');
  var wt = F - 872 - 2;
  s += '<path d="M330 '+wt+' h120 l-14 -110 h-92z" fill="#b9a58c"/>';
  [[-40,-260],[0,-330],[40,-270],[-70,-200],[70,-210]].forEach(function(l){ s += '<path d="M390 '+(wt-110)+' q'+(l[0]/2)+' '+(l[1]/2)+' '+l[0]+' '+l[1]+'" stroke="#4f7a45" stroke-width="16" fill="none" stroke-linecap="round"/>'; });
  s += '<ellipse cx="1760" cy="'+(wt-40)+'" rx="120" ry="40" fill="#e9e1d4" stroke="#2b2a28" stroke-width="3"/>';
  s += '</svg>';
  return s;
}
function hero(){
  $('#heroArt').innerHTML = kitchen(heroFin);
  $('#heroSw').innerHTML = FINISHES.map(function(f){return '<button class="sw" title="'+esc(f.name)+'" aria-label="'+esc(f.name)+'" aria-pressed="'+(f.id===heroFin)+'" data-f="'+f.id+'" style="background:'+f.fill+'"></button>'}).join('');
}
$('#heroSw').addEventListener('click', function(e){var b=e.target.closest('[data-f]'); if(!b) return; heroFin=b.dataset.f; hero();});

$('#ways').innerHTML = [
  ['Made to measure', 'Kitchens, wardrobes and bathrooms designed for your room and fitted for you.', '#quote', 'Ask for a quote', ['b2',800,'cashmere','shaker','brass']],
  ['Flat-pack range', 'Ready-designed units in six finishes, made to order and delivered flat. Online ordering opens in 2027.', '#shop', 'See the range', ['d3',600,'oak','flat','black']],
  ['Shopfitting and trade', 'Counters, display walls and office fit-outs. Cut and edge and fittings for other makers from 2027.', '#shopfitting', 'See shopfitting', ['r2',1000,'graphite','fluted','brass']]
].map(function(w){var p=P(w[4][0]);return '<div class="tile"><div class="pic">'+drawUnit(p,w[4][1],w[4][2],w[4][3],w[4][4],{dims:false})+'</div><h3>'+w[0]+'</h3><p>'+w[1]+'</p><a class="go" href="'+w[2]+'">'+w[3]+' &rarr;</a></div>'}).join('');

$('#work').innerHTML = [
  ['Kitchen with tall pantry', 'Kitchen', ['tp',600,'walnut','flat','bar']],
  ['Wardrobe wall', 'Wardrobes', ['r4',2000,'chalk','shaker','brass']],
  ['Shop counter', 'Shopfitting', ['gb',1800,'ink','flat','bar']]
].map(function(w){var p=P(w[2][0]);return '<div class="tile"><div class="pic">'+drawUnit(p,w[2][1],w[2][2],w[2][3],w[2][4],{dims:false})+'</div><h3>'+w[0]+'</h3><p class="note">'+w[1]+'</p></div>'}).join('');

/* sectors */
var SECT = [['Retail stores','Wall bays, gondolas, cash counters and fitting rooms.'],['Pharmacies','Dispensaries, front-shop shelving and consult rooms.'],['Offices','Reception desks, kitchenettes, storage walls and boardrooms.'],['Restaurants and cafés','Service counters, back bars and banquette seating.'],['Salons and clinics','Stations, reception and product display.'],['Show houses and developers','Repeat kitchens and wardrobes to one price per unit.']];
$('#sectors').innerHTML = SECT.map(function(s,i){
  var p = PRODUCTS[[2,7,10,1,12,9][i]];
  return '<div>'+drawUnit(p,p.widths[p.widths.length-1],FINISHES[i%6].id,'flat','bar',{dims:false})+'<b>'+s[0]+'</b><p class="note" style="margin:0">'+s[1]+'</p></div>'}).join('');

/* flat-pack range: preview only, no prices and no cart until the shop opens */
var SHOWCATS = CATS.filter(function(c){return c.id!=='samples'});
var curCat = 'kitchen';
function shop(){
  $('#cats').innerHTML = SHOWCATS.map(function(c){return '<button aria-pressed="'+(c.id===curCat)+'" data-c="'+c.id+'">'+c.name+'</button>'}).join('');
  $('#prods').innerHTML = PRODUCTS.filter(function(p){return p.cat===curCat && !p.fixed}).map(function(p){
    var w = p.widths[Math.min(p.widths.length-1, p.widths.indexOf(600) >= 0 ? p.widths.indexOf(600) : 0)];
    return '<a class="prod" href="#product-'+p.id+'"><div class="pic">'+drawUnit(p,w,'chalk','flat','bar',{dims:false})+'</div><b>'+esc(p.name)+'</b><span class="note">'+p.widths.join(', ')+' mm wide</span><span class="pr">Opens 2027</span></a>'}).join('');
}
$('#cats').addEventListener('click', function(e){var b=e.target.closest('[data-c]'); if(!b) return; curCat=b.dataset.c; shop();});

var cfg = null;
function openProduct(id){
  var p = PRODUCTS.find(function(x){return x.id===id && !x.fixed}); if(!p){ location.hash='shop'; return; }
  if (!cfg || cfg.id !== id) cfg = {id:id, w:p.widths.indexOf(600)>=0?600:p.widths[0], f:'chalk', s:'flat', h:'bar'};
  renderCfg();
}
function nm(list,id){return (list.find(function(x){return x.id===id})||{}).name||''}
function renderCfg(){
  var p = PRODUCTS.find(function(x){return x.id===cfg.id});
  $('#cfgName').textContent = p.name;
  $('#cfgPic').innerHTML = drawUnit(p,cfg.w,cfg.f,cfg.s,cfg.h);
  $('#cfgFacts').textContent = cfg.w+' mm wide x '+p.h+' mm high x '+p.d+' mm deep.';
  $('#optW').innerHTML = p.widths.map(function(w){return '<button aria-pressed="'+(w===cfg.w)+'" data-w="'+w+'">'+w+' mm</button>'}).join('');
  $('#optF').innerHTML = FINISHES.map(function(f){return '<button class="sw" aria-label="'+esc(f.name)+'" title="'+esc(f.name)+'" aria-pressed="'+(f.id===cfg.f)+'" data-f="'+f.id+'" style="background:'+f.fill+'"></button>'}).join('');
  $('#finName').textContent = nm(FINISHES,cfg.f);
  $('#optS').innerHTML = STYLES.map(function(s){return '<button aria-pressed="'+(s.id===cfg.s)+'" data-s="'+s.id+'">'+s.name+'</button>'}).join('');
  $('#optH').innerHTML = HANDLES.map(function(h){return '<button aria-pressed="'+(h.id===cfg.h)+'" data-h="'+h.id+'">'+h.name+'</button>'}).join('');
}
var askFor = '';
document.querySelector('[data-view=product]').addEventListener('click', function(e){
  var b = e.target.closest('button'); if(!b || !cfg) return;
  if (b.dataset.w) cfg.w = +b.dataset.w; else if (b.dataset.f) cfg.f = b.dataset.f; else if (b.dataset.s) cfg.s = b.dataset.s; else if (b.dataset.h) cfg.h = b.dataset.h;
  else if (b.id==='askPrice') {
    var p = PRODUCTS.find(function(x){return x.id===cfg.id});
    askFor = 'Price please for: ' + p.name + ', ' + cfg.w + ' mm wide, ' + nm(FINISHES,cfg.f) + ', ' + nm(STYLES,cfg.s) + ' front, ' + nm(HANDLES,cfg.h) + ' handle. How many: ';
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
  if (h.indexOf('product-')===0){ view='product'; id=h.slice(8); }
  if (!document.querySelector('[data-view="'+view+'"]')) view = 'home';
  document.querySelectorAll('[data-view]').forEach(function(v){ v.hidden = v.dataset.view !== view; });
  document.querySelectorAll('#nav a').forEach(function(a){ var t=a.getAttribute('href').slice(1); if (t===view || (view==='product'&&t==='shop')) a.setAttribute('aria-current','page'); else a.removeAttribute('aria-current'); });
  if (view==='shop') shop();
  if (view==='product') openProduct(id);
  if (view==='quote') {
    $('#qdone').hidden = true;
    if (askFor) { $('#q5').value = 'Flat-pack units'; $('#q7').value = askFor; askFor = ''; }
  }
  window.scrollTo(0,0);
}
window.addEventListener('hashchange', route);
hero(); route();
}
