const status=document.querySelector('#status'),msg=document.querySelector('#msg');
const map=L.map('map').setView([26.475,80.395],12);
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,attribution:'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'}).addTo(map);
status.textContent='OpenStreetMap connected';
const icon=(color)=>L.divIcon({className:'',html:`<div style="width:16px;height:16px;border-radius:50%;background:${color};border:3px solid white;box-shadow:0 1px 7px #0009"></div>`,iconSize:[16,16],iconAnchor:[8,8]});
const player=L.marker([26.475,80.395],{icon:icon('#e74c3c')}).addTo(map).bindPopup('Player — move with WASD / arrow keys');
L.marker([26.4499,80.3319],{icon:icon('#e5a12c')}).addTo(map).bindPopup('Kanpur city area');
L.marker([26.475,80.400],{icon:icon('#e5a12c')}).addTo(map).bindPopup('Shuklaganj area');
L.marker([26.547,80.490],{icon:icon('#e5a12c')}).addTo(map).bindPopup('Unnao city area');
document.querySelectorAll('[data-p]').forEach(b=>b.onclick=()=>{const [lat,lon,z]=b.dataset.p.split(',').map(Number);map.setView([lat,lon],z);status.textContent='Viewing '+b.textContent;});
function esc(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
async function search(){const q=document.querySelector('#q').value.trim();if(!q){msg.textContent='Enter a place name.';return;}msg.textContent='Searching OpenStreetMap…';try{const r=await fetch('https://nominatim.openstreetmap.org/search?format=jsonv2&limit=5&q='+encodeURIComponent(q+', Uttar Pradesh, India'));if(!r.ok)throw Error();const a=await r.json();if(!a.length){msg.textContent='No result found. Try another spelling.';return;}const x=a[0],lat=+x.lat,lon=+x.lon;map.setView([lat,lon],16);L.marker([lat,lon],{icon:icon('#e5a12c')}).addTo(map).bindPopup('<b>'+esc(x.display_name.split(',')[0])+'</b><br>'+esc(x.display_name)).openPopup();msg.textContent='Found: '+x.display_name;}catch{msg.textContent='Search unavailable. Check your internet and retry.';}}
document.querySelector('#find').onclick=search;document.querySelector('#q').addEventListener('keydown',e=>{if(e.key==='Enter')search();});
function move(dx,dy){const p=player.getLatLng(),s=.00012*Math.pow(2,15-map.getZoom()),n=[p.lat+dy*s,p.lng+dx*s];player.setLatLng(n);map.panTo(n,{animate:false});}
addEventListener('keydown',e=>{if(['INPUT','TEXTAREA'].includes(document.activeElement.tagName))return;const m={w:[0,1],arrowup:[0,1],s:[0,-1],arrowdown:[0,-1],a:[-1,0],arrowleft:[-1,0],d:[1,0],arrowright:[1,0]}[e.key.toLowerCase()];if(m){e.preventDefault();move(...m);}});
document.querySelector('#locate').onclick=()=>{if(!navigator.geolocation){msg.textContent='Location is not supported.';return;}msg.textContent='Requesting location permission…';navigator.geolocation.getCurrentPosition(p=>{const ll=[p.coords.latitude,p.coords.longitude];player.setLatLng(ll);map.setView(ll,16);msg.textContent='Showing your device location.';},()=>msg.textContent='Location permission denied or unavailable.');};
map.on('zoomend',()=>status.textContent='OpenStreetMap · Zoom '+map.getZoom());
