(function(){
var A='https://aakarfloors.in/assets/';
var P={
'wooden-flooring':{t:'Wooden Flooring',tag:'Natural Warmth',ov:'Our Wooden Flooring collection brings the warmth and elegance of real timber to your home or office. Engineered with high-density cores and scratch-resistant wear layers, these interlocking planks install quickly without dust or mess and deliver long-lasting beauty underfoot.',f:['Scratch Resistant','Click-Lock Fit','Easy Maintenance'],i:'Bedrooms, Living Rooms, Executive Cabins, Boutiques, Showrooms',g:['product%20photos/wooden-flooring-aakar-floors-5.jpeg','product%20photos/wooden-flooring-aakar-floors-4.jpeg','product%20photos/wooden-flooring-aakar-floors-3.jpeg','product%20photos/wooden-flooring-aakar-floors-1.jpeg','product%20photos/wooden-flooring-aakar-floors-2.jpeg']},
'pvc-rubber-mat':{t:'PVC & Rubber Mats',tag:'Anti-Skid',ov:'Keep wet and high-traffic floors safe with our durable PVC & Rubber Mats. Featuring textured anti-slip surfaces and moisture drainage channels, these mats trap dirt at entrances and prevent slips around pools, kitchens, and workshops.',f:['Anti-Skid Grip','Water Drainage','Heavy Duty'],i:'Entrances, Swimming Pool Decks, Commercial Kitchens, Washrooms, Industrial Units',g:['product%20photos/PVC-Rubber-mat-aakar-floors-1.jpeg','product%20photos/PVC-Rubber-mat-aakar-floors-2.jpeg']},
'spc-flooring':{t:'SPC Flooring',tag:'Rigid Stone Core',ov:'SPC (Stone Plastic Composite) Flooring combines realistic wood aesthetics with an ultra-dense limestone core. Completely immune to water swelling, termites, and heavy impacts, it is the top choice for modern Indian homes and high-footfall spaces.',f:['100% Waterproof','Termite Proof','Fire Retardant'],i:'Living Rooms, Kitchens, Hotels, Retail Stores, High-Humidity Areas',g:['product%20photos/spc-flooring-aakar-floors-1.jpeg']},
'gym-sports-flooring':{t:'Gym & Sports Flooring',tag:'High Impact',ov:'Protect athletes, joints, and subfloors with our high-density Gym Rubber Tiles and multi-layer Sports Vinyl flooring. Engineered to withstand heavy free weights while providing reliable anti-slip grip for workouts and indoor courts.',f:['Shock Absorbing','Anti-Slip Grip','Heavy Weight Safe'],i:'Commercial Gyms, Home Workouts, Badminton & Indoor Courts, Fitness Studios',g:['more%20product%20photos/gym-flooring-tiles.jpeg','product%20photos/sports-flooring-aakar-floors-1.jpeg','product%20photos/gym-flooring-aakar-floors-1.jpeg']},
'office-carpet':{t:'Office Carpet',tag:'Acoustic Comfort',ov:'Transform corporate interiors with our stain-resistant Office Carpet tiles and wall-to-wall carpets. Designed to reduce echo and footstep noise, modular tiles can be replaced individually if ever damaged, making maintenance simple and economical.',f:['Sound Absorbing','Heavy Traffic','Modular Tiles'],i:'Corporate Offices, Conference Rooms, IT Parks, Co-Working Spaces, Auditoriums',g:['product%20photos/office-carpet-aakar-floors-1.jpeg','product%20photos/office-carpet-aakar-floors-3.jpeg','more%20product%20photos/office-carpet-aakar-floors.jpeg','product%20photos/office-carpet-aakar-floors-2.jpeg']},
'pvc-carpet':{t:'PVC Carpet',tag:'100% Waterproof',ov:'Available in both continuous vinyl rolls and wood-grain PVC planks, our PVC Carpet flooring offers a cost-effective, moisture-proof surface that resists stains, spills, and everyday foot traffic. Ideal for quick home makeovers and rental spaces.',f:['100% Waterproof','Stain Resistant','Budget Friendly'],i:'Homes, Kitchens, Shops, Clinics, Rental Apartments, Classrooms',g:['product%20photos/pvc-planks-aakar-floors-2.jpeg','product%20photos/pvc-planks-aakar-floors-3.jpeg','product%20photos/pvc-planks-aakar-floors-4.jpeg','product%20photos/pvc-carpet-roll-aakar-floors-1.jpeg','product%20photos/pvc-carpet-roll-aakar-floors-2.jpeg','product%20photos/pvc-planks-aakar-floors-1.jpeg']},
'artificial-grass':{t:'Artificial & Wall Grass',tag:'UV Stabilized',ov:'Bring year-round greenery to balconies, terraces, and feature walls with our high-density UV-stabilized Artificial Grass and vertical garden mats. Built with integrated drainage backing, it stays vibrant through monsoon rains and summer heat.',f:['All-Weather UV','Zero Maintenance','Pet & Kid Safe'],i:'Balconies, Terraces, Rooftop Gardens, Feature Walls, Play Areas, Cafes',g:['product%20photos/Artificial-grass-aakar-floors-3.jpeg','product%20photos/Artificial-grass-aakar-floors-1.jpeg','product%20photos/vertical-wall-grass-aakar-floors-1.jpeg','product%20photos/vertical-wall-grass-aakar-floors-2.jpeg','product%20photos/Artificial-grass-aakar-floors-2.jpeg']},
'hospital-commercial-flooring':{t:'Hospital & Commercial Flooring',tag:'Anti-Bacterial',ov:'Our commercial-grade Homogeneous & Heterogeneous Vinyl Flooring is heat-welded for seamless, anti-bacterial, and chemical-resistant performance. Built for rolling hospital beds, wheelchairs, and continuous daily sanitization.',f:['Anti-Bacterial','Seamless Joints','Heavy Duty'],i:'Hospitals, Operation Theatres, Clinics, Labs, Schools, Commercial Corridors',g:['product%20photos/hospital-flooring-aakar-floors.jpeg']},
'wallpaper':{t:'Custom Wallpaper',tag:'Made to Measure',ov:'Refresh any room in a single day with our bespoke non-woven and vinyl Wallpapers. From subtle damask textures and tropical murals to customised 3D prints tailored to your wall dimensions, we supply and install seamless finishes with crisp joints.',f:['Customised Wallpaper','3D & Textured','Fast Installation'],i:'TV Units, Bedroom Headboards, Living Room Accent Walls, Hotels, Salons',g:['product%20photos/wallpaper-2.jpeg','product%20photos/wallpaper-5.jpeg','product%20photos/wallpaper-4.jpeg','product%20photos/wallpaper-3.jpeg','product%20photos/wallpaper-1.jpeg']},
'glass-film':{t:'Glass Film',tag:'Instant Privacy',ov:'Upgrade plain glass partitions and windows with our precision-installed Frosted, Printed, and Sun-Control Glass Films. Enjoy enhanced office privacy, custom branding lines, and reduced heat glare while keeping natural daylight flowing.',f:['Instant Privacy','UV Heat Control','Custom Designs'],i:'Office Glass Cabins, Shower Partitions, Home Windows, Clinic Doors, Storefronts',g:['product%20photos/glass-film-aakar-1.jpeg','product%20photos/glass-film-aakar-3.jpeg','product%20photos/glass-film-aakar-2.jpeg','product%20photos/glass-film-aakar-5.jpeg','product%20photos/glass-film-aakar-4.jpeg']},
'wpc-wooden-deck':{t:'WPC / Wooden Deck',tag:'All-Weather Outdoor',ov:'Transform balconies, terraces, poolside lounges, and garden walkways with our WPC (Wood-Plastic Composite) & Wooden Decking. Engineered to withstand harsh sun, heavy monsoons, and termites without splintering or warping, it delivers rich hardwood aesthetics with minimal upkeep.',f:['All-Weather UV','Water & Rot Proof','Anti-Slip Grooves'],i:'Balconies, Terraces, Poolside Decks, Rooftop Lounges, Garden Walkways, Outdoor Cafes',g:['more%20product%20photos/wpc-deck-flooring%20(1).jpeg','more%20product%20photos/wpc-deck-flooring%20(8).jpeg','more%20product%20photos/wpc-deck-flooring%20(6).jpeg','more%20product%20photos/wooden-deck-tiles.jpeg','more%20product%20photos/wpc-deck-flooring%20(7).jpeg','more%20product%20photos/wpc-deck-flooring%20(2).jpeg','more%20product%20photos/wpc-deck-flooring%20(4).jpeg','more%20product%20photos/wpc-deck-flooring%20(3).jpeg']}
};
var ORDER=['wooden-flooring','pvc-rubber-mat','spc-flooring','gym-sports-flooring','office-carpet','pvc-carpet','artificial-grass','hospital-commercial-flooring','wallpaper','glass-film','wpc-wooden-deck'];

var css='#pm{position:fixed;inset:0;z-index:150;visibility:hidden}'+
'#pm.on{visibility:visible}'+
'#pm .bk{position:absolute;inset:0;background:rgba(5,3,2,.75);backdrop-filter:blur(8px);opacity:0}'+
'#pm .sh{position:absolute;left:0;right:0;bottom:0;height:94vh;background:#0e0b08;border-radius:28px 28px 0 0;overflow-y:auto;transform:translateY(100%);border-top:1px solid rgba(243,234,219,.15)}'+
'#pm .x{position:sticky;top:18px;float:right;margin:18px 22px 0 0;width:52px;height:52px;border-radius:50%;background:#f3eadb;color:#0e0b08;border:0;font:700 22px Syne;cursor:pointer;z-index:3;transition:transform .3s}'+
'#pm .x:hover{transform:rotate(90deg)}'+
'#pm .hd{position:relative;height:62vh;overflow:hidden}'+
'#pm .hd img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;filter:brightness(.55)}'+
'#pm .hd .in{position:absolute;left:4vw;right:4vw;bottom:6vh}'+
'#pm .tg{display:inline-block;background:#ff6a2b;color:#fff;font:700 12px Syne;letter-spacing:.12em;padding:7px 14px;border-radius:99px;text-transform:uppercase;margin-bottom:18px}'+
'#pm h2{font:800 clamp(44px,8vw,130px)/.88 Syne;letter-spacing:-.05em;text-transform:uppercase}'+
'#pm h2 span{display:inline-block}'+
'#pm .bd{display:grid;grid-template-columns:1.4fr 1fr;gap:5vw;padding:9vh 4vw}'+
'#pm .ov{font:400 clamp(22px,2.2vw,32px)/1.35 "Instrument Serif"}'+
'#pm .fs{display:flex;flex-wrap:wrap;gap:10px;margin:30px 0}'+
'#pm .fs span{border:1px solid #d39a5b;color:#d39a5b;padding:10px 18px;border-radius:99px;font:600 14px Inter}'+
'#pm .id{border-top:1px solid rgba(243,234,219,.12);padding-top:22px;color:#a89a86;line-height:1.8}'+
'#pm .id b{display:block;color:#f3eadb;font:700 13px Syne;letter-spacing:.15em;text-transform:uppercase;margin-bottom:6px}'+
'#pm .bx{background:#d39a5b;color:#0e0b08;border-radius:24px;padding:34px;align-self:start;position:sticky;top:90px}'+
'#pm .bx h3{font:800 32px/1 Syne;letter-spacing:-.03em;margin-bottom:12px}'+
'#pm .bx p{margin-bottom:22px;line-height:1.6}'+
'#pm .bx a{display:block;text-align:center;padding:16px;border-radius:14px;font:700 15px Syne;margin-top:10px}'+
'#pm .bx .w{background:#25d366;color:#fff}#pm .bx .c{background:#0e0b08;color:#f3eadb}'+
'#pm .gl{padding:0 4vw 6vh}'+
'#pm .gl h4{font:700 clamp(30px,4vw,56px) Syne;letter-spacing:-.04em;margin-bottom:28px}'+
'#pm .gr{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:14px}'+
'#pm .gr div{aspect-ratio:4/3;border-radius:18px;overflow:hidden;cursor:zoom-in}'+
'#pm .gr img{width:100%;height:100%;object-fit:cover;transition:transform .8s cubic-bezier(.2,.8,.2,1)}'+
'#pm .gr div:hover img{transform:scale(1.08)}'+
'#pm .nx{display:flex;justify-content:space-between;gap:16px;padding:6vh 4vw 10vh;border-top:1px solid rgba(243,234,219,.12)}'+
'#pm .nx button{background:none;border:0;color:#f3eadb;text-align:left;cursor:pointer;font:inherit}'+
'#pm .nx small{display:block;color:#d39a5b;font:600 12px Inter;letter-spacing:.2em;text-transform:uppercase;margin-bottom:8px}'+
'#pm .nx b{font:700 clamp(22px,3vw,42px) Syne;letter-spacing:-.03em}'+
'#pm .nx button:last-child{text-align:right}'+
'#lb{position:fixed;inset:0;z-index:160;background:rgba(0,0,0,.94);display:none;place-items:center;cursor:zoom-out}'+
'#lb.on{display:grid}#lb img{max-width:92vw;max-height:88vh;border-radius:12px}'+
'#lb .ar{position:absolute;top:50%;transform:translateY(-50%);width:56px;height:56px;border-radius:50%;border:1px solid #f3eadb;background:none;color:#f3eadb;font-size:22px;cursor:pointer}'+
'#lb .l{left:3vw}#lb .r{right:3vw}'+
'@media(max-width:900px){#pm .bd{grid-template-columns:1fr}#pm .hd{height:48vh}#pm .bx{position:relative;top:0}}';
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);

var pm=document.createElement('div');pm.id='pm';
pm.innerHTML='<div class="bk"></div><div class="sh"><button class="x" aria-label="Close">✕</button><div id="pmc"></div></div>';
document.body.appendChild(pm);
var lb=document.createElement('div');lb.id='lb';
lb.innerHTML='<button class="ar l">←</button><img alt=""><button class="ar r">→</button>';
document.body.appendChild(lb);

var cur=null,gi=0;
function render(id){
 var p=P[id],k=ORDER.indexOf(id),pv=ORDER[(k+ORDER.length-1)%ORDER.length],nx=ORDER[(k+1)%ORDER.length];
 var wa='https://wa.me/919967151382?text='+encodeURIComponent('Hi Aakar Floors, I am interested in '+p.t+'. Please share price per sq.ft. and a free site visit slot.');
 var words=p.t.split(' ').map(function(w){return '<span>'+w+'</span>'}).join(' ');
 var gal=p.g.map(function(s,j){return '<div data-j="'+j+'"><img loading="lazy" src="'+A+s+'" alt="'+p.t+' photo '+(j+1)+'"></div>'}).join('');
 document.getElementById('pmc').innerHTML=
 '<div class="hd"><img src="'+A+p.g[0]+'" alt="'+p.t+'"><div class="in"><span class="tg">'+String(k+1).padStart(2,'0')+' · '+p.tag+'</span><h2>'+words+'</h2></div></div>'+
 '<div class="bd"><div><span class="eb">Product overview</span><p class="ov">'+p.ov+'</p><div class="fs">'+p.f.map(function(x){return '<span>✓ '+x+'</span>'}).join('')+'</div><div class="id"><b>Ideal for</b>'+p.i+'</div></div>'+
 '<div class="bx"><h3>Interested in this product?</h3><p>Get free samples, pricing per sq.ft. and an expert installation quote in Thane, Mumbai & Pune.</p><a class="w" href="'+wa+'" target="_blank">Enquire on WhatsApp →</a><a class="c" href="tel:+919967151382">Call 99671 51382</a></div></div>'+
 '<div class="gl"><span class="eb">Photo showcase · '+p.g.length+' photo'+(p.g.length>1?'s':'')+'</span><h4>'+p.t+' gallery</h4><div class="gr">'+gal+'</div></div>'+
 '<div class="nx"><button data-go="'+pv+'"><small>← Previous</small><b>'+P[pv].t+'</b></button><button data-go="'+nx+'"><small>Next →</small><b>'+P[nx].t+'</b></button></div>';
}
function animIn(){
 if(!window.gsap)return;
 gsap.from('#pm h2 span',{yPercent:100,opacity:0,stagger:.08,duration:.9,ease:'power4.out',delay:.25});
 gsap.from('#pm .hd img',{scale:1.25,duration:1.6,ease:'power3.out'});
 gsap.from('#pm .tg,#pm .bd > div,#pm .gr div',{y:50,opacity:0,stagger:.06,duration:.8,ease:'power3.out',delay:.4});
}
function open(id,push){
 if(!P[id])return;cur=id;render(id);pm.classList.add('on');document.body.style.overflow='hidden';
 pm.querySelector('.sh').scrollTop=0;
 if(window.gsap){gsap.to('#pm .bk',{opacity:1,duration:.4});gsap.fromTo('#pm .sh',{yPercent:100},{yPercent:0,duration:.8,ease:'power4.out'});}
 animIn();
 if(push!==false)history.pushState(null,'','#product-'+id);
}
function close(push){
 var done=function(){pm.classList.remove('on');document.body.style.overflow=''};
 if(window.gsap){gsap.to('#pm .bk',{opacity:0,duration:.4});gsap.to('#pm .sh',{yPercent:100,duration:.6,ease:'power3.in',onComplete:done});}else done();
 cur=null;if(push!==false)history.pushState(null,'','#products');
}
function swap(id){
 var sh=pm.querySelector('.sh');
 if(!window.gsap){render(id);cur=id;return}
 gsap.to('#pmc',{opacity:0,y:-40,duration:.35,onComplete:function(){render(id);cur=id;sh.scrollTop=0;gsap.fromTo('#pmc',{opacity:0,y:40},{opacity:1,y:0,duration:.5});animIn();}});
 history.replaceState(null,'','#product-'+id);
}
function lbShow(j){var g=P[cur].g;gi=(j+g.length)%g.length;lb.querySelector('img').src=A+g[gi];lb.classList.add('on')}

pm.addEventListener('click',function(e){
 if(e.target.closest('.x')||e.target.classList.contains('bk'))return close();
 var go=e.target.closest('[data-go]');if(go)return swap(go.dataset.go);
 var g=e.target.closest('.gr div');if(g)return lbShow(+g.dataset.j);
});
lb.addEventListener('click',function(e){
 if(e.target.classList.contains('l')){e.stopPropagation();return lbShow(gi-1)}
 if(e.target.classList.contains('r')){e.stopPropagation();return lbShow(gi+1)}
 lb.classList.remove('on');
});
addEventListener('keydown',function(e){
 if(lb.classList.contains('on')){if(e.key=='Escape')lb.classList.remove('on');if(e.key=='ArrowLeft')lbShow(gi-1);if(e.key=='ArrowRight')lbShow(gi+1);return}
 if(cur&&e.key=='Escape')close();
});
addEventListener('popstate',function(){var m=location.hash.match(/^#product-(.+)/);if(m&&P[m[1]])open(m[1],false);else if(cur)close(false)});

document.querySelectorAll('.card').forEach(function(c,k){
 var id=ORDER[k];if(!id)return;
 c.setAttribute('href','#product-'+id);c.dataset.c='OPEN';
 var tx=c.querySelector('.tx');
 if(tx&&!tx.querySelector('.km')){var s=document.createElement('span');s.className='km';s.textContent='Know more →';s.style.cssText='display:inline-block;margin-top:14px;font:700 13px Syne;letter-spacing:.12em;text-transform:uppercase;color:#d39a5b;border-bottom:1px solid #d39a5b;padding-bottom:3px';tx.appendChild(s)}
 c.addEventListener('click',function(e){e.preventDefault();open(id)});
});
var mb=document.querySelector('#mats .pill');
if(mb){mb.insertAdjacentHTML('afterend',' <a href="#product-pvc-rubber-mat" class="pill" id="matmore" style="margin-top:34px;margin-left:10px;background:#f3eadb;color:#0e0b08">Know more</a>');
 document.getElementById('matmore').addEventListener('click',function(e){e.preventDefault();open('pvc-rubber-mat')});}

var m=location.hash.match(/^#product-(.+)/);if(m&&P[m[1]])setTimeout(function(){open(m[1],false)},2600);
})();
