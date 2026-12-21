(()=>{const $=s=>document.querySelector(s),CAT={skincare:"Skincare",accessories:"Beauty Accessories","personal-care":"Personal Care",cosmetics:"Cosmetics"},
fmt=n=>"PKR "+Number(n).toLocaleString("en-US"),esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c])),
fin=(p,d)=>Math.round(p*(100-d)/100);let P=[],imgs=[],eid=null;
async function api(u,m="GET",b){const r=await fetch(u,{method:m,credentials:"same-origin",headers:{"Content-Type":"application/json","X-Requested-With":"elvoria-admin"},body:b?JSON.stringify(b):undefined});
 let d={};try{d=await r.json()}catch(e){}if(r.status===401&&u!=="/api/login"){showLogin();throw new Error("Please sign in again.")}if(!r.ok)throw new Error(d.error||"Request failed ("+r.status+")");return d}
const showLogin=()=>{$("#lg").hidden=false;$("#ap").hidden=true};
async function load(){P=(await api("/api/admin/products")).products;$("#lg").hidden=true;$("#ap").hidden=false;draw()}
function draw(){const k=$("#qs").value.toLowerCase(),c=$("#qc").value,L=P.filter(p=>(!c||p.category===c)&&p.name.toLowerCase().includes(k));
 const pf=P.map(p=>fin(p.price,p.discount_percent)-p.purchase_price);$("#s1").textContent=P.length;$("#s2").textContent=P.filter(p=>p.available).length;
 $("#s3").textContent=P.length?fmt(Math.round(pf.reduce((a,b)=>a+b,0)/P.length)):"—";
 $("#ls").innerHTML=L.length?L.map(p=>{const f=fin(p.price,p.discount_percent),g=f-p.purchase_price;
  return`<div class="pr"><img src="${p.images[0]?"/img/"+p.images[0]:"data:,"}" alt=""><div class="nm"><b>${esc(p.name)}</b><small>${CAT[p.category]||""}</small></div><div class="nu"><span>Purchase ${fmt(p.purchase_price)}</span><span>Selling ${fmt(p.price)}${p.discount_percent?` − ${p.discount_percent}% = <b>${fmt(f)}</b>`:""}</span><span class="${g<0?"neg":"pos"}">Profit ${fmt(g)}</span></div><span class="pill ${p.available?"on":""}">${p.available?"Available":"Sold out"}</span><div class="ac"><button class="b s" data-e="${p.id}">Edit</button><button class="b s d" data-x="${p.id}">Delete</button></div></div>`}).join(""):'<p class="em">No products yet. Click “Add Product”.</p>'}
function calc(){const p=+$("#fp").value||0,s=+$("#fs").value||0,d=Math.min(90,+$("#fx").value||0),f=fin(s,d),g=f-p;
 $("#cc").innerHTML=`Final selling price: <b>${fmt(f)}</b><br>Profit per item: <b style="color:${g<0?"#a33":"#2a7a3b"}">${fmt(g)}</b>${f?` (${Math.round(g/f*100)}% margin)`:""}${g<0?" ⚠ selling below cost":""}`}
function pv(){$("#pv").innerHTML=imgs.map((m,i)=>`<div class="th"><img src="${m.url}" alt=""><small>${i?"&nbsp;":"Cover"}</small><div><button type="button" data-m="l" data-i="${i}">◀</button><button type="button" data-m="r" data-i="${i}">▶</button><button type="button" data-m="x" data-i="${i}">✕</button></div></div>`).join("")}
function openForm(p){eid=p?p.id:null;$("#ft").textContent=p?"Edit Product":"Add Product";$("#fn").value=p?p.name:"";$("#fd").value=p?p.description:"";$("#fc").value=p?p.category:"skincare";
 $("#fp").value=p?p.purchase_price:"";$("#fs").value=p?p.price:"";$("#fx").value=p?p.discount_percent:0;$("#fa").checked=p?p.available:true;$("#fe").textContent="";
 imgs=p?p.images.map(id=>({id,url:"/img/"+id})):[];$("#fi").value="";pv();calc();$("#dl").showModal()}
const shrink=f=>new Promise((ok,no)=>{const i=new Image,u=URL.createObjectURL(f);i.onload=()=>{const s=Math.min(1,1000/Math.max(i.width,i.height)),c=document.createElement("canvas");c.width=Math.round(i.width*s);c.height=Math.round(i.height*s);
 const x=c.getContext("2d");x.fillStyle="#fff";x.fillRect(0,0,c.width,c.height);x.drawImage(i,0,0,c.width,c.height);URL.revokeObjectURL(u);ok(c.toDataURL("image/jpeg",.85))};i.onerror=()=>no(new Error("Could not read image"));i.src=u});
$("#fi").onchange=async e=>{try{for(const f of e.target.files){if(imgs.length>=8){$("#fe").textContent="Maximum 8 images.";break}const d=await shrink(f);imgs.push({data:d,url:d})}pv();e.target.value=""}catch(x){$("#fe").textContent=x.message}};
$("#pv").onclick=e=>{const b=e.target.closest("button");if(!b)return;const i=+b.dataset.i,m=b.dataset.m;
 if(m==="x")imgs.splice(i,1);if(m==="l"&&i>0)[imgs[i-1],imgs[i]]=[imgs[i],imgs[i-1]];if(m==="r"&&i<imgs.length-1)[imgs[i+1],imgs[i]]=[imgs[i],imgs[i+1]];pv()};
["#fp","#fs","#fx"].forEach(s=>$(s).oninput=calc);
$("#pf").onsubmit=async e=>{e.preventDefault();const add=[],order=imgs.map(m=>m.id?m.id:(add.push(m.data),"n"+(add.length-1)));
 const body={name:$("#fn").value,description:$("#fd").value,category:$("#fc").value,purchase_price:$("#fp").value,price:$("#fs").value,discount_percent:$("#fx").value||0,available:$("#fa").checked,order,add};
 $("#sv").disabled=true;$("#sv").textContent="Saving…";
 try{await(eid?api("/api/admin/products/"+eid,"PUT",body):api("/api/admin/products","POST",body));$("#dl").close();await load()}catch(x){$("#fe").textContent=x.message}
 $("#sv").disabled=false;$("#sv").textContent="Save Product"};
$("#cn").onclick=()=>$("#dl").close();$("#add").onclick=()=>openForm();
$("#ls").onclick=async e=>{const b=e.target.closest("button");if(!b)return;
 if(b.dataset.e)openForm(P.find(p=>p.id===b.dataset.e));
 if(b.dataset.x&&confirm("Delete this product and its images? This cannot be undone.")){try{await api("/api/admin/products/"+b.dataset.x,"DELETE");await load()}catch(x){alert(x.message)}}};
$("#qs").oninput=$("#qc").onchange=draw;
$("#lf").onsubmit=async e=>{e.preventDefault();$("#le").textContent="";try{await api("/api/login","POST",{email:$("#em").value,password:$("#pw").value});$("#pw").value="";await load()}catch(x){$("#le").textContent=x.message}};
$("#lo").onclick=async()=>{try{await api("/api/logout","POST",{})}catch(e){}showLogin()};
api("/api/admin/me").then(load).catch(showLogin);
})();
