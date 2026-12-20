const $=s=>document.querySelector(s),panel=$('#panel'),link=(u,t)=>'<a target="_blank" rel="noopener" href="'+u+'">'+t+' ↗</a>'
function clock(){$('time').textContent=new Date().toISOString().slice(11,19)+' UTC'}
clock();setInterval(clock,1000)
for(const [date,source,title,url] of feed.items){
const a=document.createElement('a'),s=document.createElement('small')
a.href=url;a.target='_blank';a.rel='noopener';s.textContent=date+' · '+source;a.append(s,title+' ↗');$('#news').append(a)}
$('#stamp').textContent='Snapshot · '+feed.updated.replace('T',' ').replace('+00:00',' UTC')
function buttons(parent,names,active,fn){parent.replaceChildren();names.forEach(n=>{let b=document.createElement('button');b.textContent=n;b.className=n===active?'on':'';b.onclick=()=>fn(n);parent.append(b)})}
function page(name){
buttons($('nav'),['Atlas','Leadership','Forces','Drone reports'],name,page)
if(name!='Atlas'){
let bios=name==='Leadership'
panel.innerHTML=(bios?'<p>Ten selected leaders · Roles as of April 2026 · '+link(leaders,'Cabinet directory')+'</p>':'')+'<div class=cards>'+(bios?profiles:name==='Forces'?forces:drones).map(([title,role,body,url,src])=>'<article><small>'+role+'</small><h2>'+title+'</h2><p>'+body+'</p>'+(url?link(url,src):'')+'</article>').join('')+'</div>';return}
panel.innerHTML='<section><div class=bar id=filters></div><div id=map><svg id=chart viewBox="0 0 920 470" xmlns="http://www.w3.org/2000/svg"><defs><pattern id=g width="76" height="82" patternUnits="userSpaceOnUse"><path d="M76 0H0V82" fill="none" stroke="#25434f"/></pattern></defs><rect width="100%" height="100%" fill="url(#g)"/><g id=world><path fill="#172d38" stroke="#294551" d="'+land[0]+'"/><path fill="#1d524d" stroke="#63dcb7" stroke-width="1.3" d="'+land[1]+'"/><text class=sea x="110" y="57">Straits of Florida</text><text class=sea x="225" y="360">Caribbean Sea</text><g id=pins></g></g></svg><div class=dial title="Simulated radar"></div><div class=controls></div></div><div class=bar><select aria-label="Select city"></select><small class=right id=count></small></div><div id=info></div></section>'
let z=1,x=0,y=0,drag,filter,visible
const svg=$('#chart'),sel=$('select')
function move(){$('#world').setAttribute('transform','translate('+x+' '+y+') scale('+z+')')}
function zoom(k){let next=Math.max(1,Math.min(5,z*k));x=460+(x-460)*next/z;y=235+(y-235)*next/z;z=next;if(z===1)x=y=0;move()}
buttons($('.controls'),['−','Reset','+'],'',n=>zoom(n==='+'?1.4:n==='Reset'?0:1/1.4))
svg.onpointerdown=e=>{if(!e.target.closest('.pin')&&z>1){drag=[e.clientX,e.clientY,x,y];svg.setPointerCapture(e.pointerId)}}
svg.onpointermove=e=>{if(drag){let r=svg.getScreenCTM().a;x=drag[2]+(e.clientX-drag[0])/r;y=drag[3]+(e.clientY-drag[1])/r;move()}}
svg.onpointerup=svg.onpointercancel=()=>drag=null
function show(i){
let [name,lon,lat,,,tags,desc]=visible[i];sel.selectedIndex=i
if(z>1){x=460-z*(lon+85.9)*76;y=235-z*(24.5-lat)*82;move()}
$('#pins').innerHTML=visible.map(([n,a,b,dx,dy],j)=>`<g class="pin" transform="translate(${(a+85.9)*76} ${(24.5-b)*82}) scale(${1/Math.sqrt(z)})"><circle r="12" fill="#68ffcd33" stroke="${i===j?'#ffe08a':'none'}"/><circle r="5" fill="${i===j?'#ffe08a':'#66ffd1'}" stroke="#10212c"/><text x="${dx}" y="${dy}" text-anchor="${dx<0?'end':dx>0?'start':'middle'}">${n}</text></g>`).join('')
document.querySelectorAll('.pin').forEach((p,j)=>p.onclick=()=>show(j))
$('#info').innerHTML='<small>'+tags.replaceAll('|',' · ')+'</small><h2>'+name+'</h2><p>'+desc+'</p>'+[tags==='Region'?link('https://installations.militaryonesource.mil/in-depth-overview/naval-station-guantanamo-bay','Base overview'):link(transport,'JICA transport study'),tags.includes('Power')&&link(power,'Electricity atlas'),tags.includes('Bridges')&&link(bridge,'IPS Cuba')].filter(Boolean).join(' · ')}
sel.onchange=()=>show(sel.selectedIndex)
function layer(n){filter=n;zoom(0);buttons($('#filters'),['All cities','Ports','Power','Bridges','Highways'],n,layer);visible=cities.filter(c=>n==='All cities'||c[5].includes(n));sel.innerHTML=visible.map(c=>'<option>'+c[0]+'</option>').join('');$('#count').textContent=visible.length+(visible.length===1?' city':' cities');show(0)}
layer('All cities')}
page('Atlas')
