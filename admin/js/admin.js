(function(){
"use strict";
const S=window.Store,$=(s,p=document)=>p.querySelector(s),$$=(s,p=document)=>[...p.querySelectorAll(s)];
const adminText=(v,lang)=>typeof v==="object"&&v?v[lang]||v.en||"":v||"";
const money=n=>new Intl.NumberFormat("en-US",{style:"currency",currency:"GEL",maximumFractionDigits:0}).format(n||0);
function toast(v){const e=$("#toast");e.textContent=v;e.classList.add("show");clearTimeout(e.timer);e.timer=setTimeout(()=>e.classList.remove("show"),2400)}
function unlocked(){return sessionStorage.getItem("eliseAdminUnlocked")==="true"}
function showDashboard(){ $("#login").hidden=true;$("#dashboard").hidden=false }
$("#pinForm").addEventListener("submit",e=>{
 e.preventDefault();
 e.stopPropagation();
 const pin=$("#pin").value.trim();
 const validPin=String(S.state.settings.adminPin||"1234").trim();
 if(pin===validPin){
  $("#loginError").textContent="";
  sessionStorage.setItem("eliseAdminUnlocked","true");
  showDashboard();
  render("overview");
 }else{
  $("#loginError").textContent="Incorrect PIN";
  $("#pin").focus();
 }
});
$("#logout").onclick=()=>{sessionStorage.removeItem("eliseAdminUnlocked");$("#dashboard").hidden=true;$("#login").hidden=false;$("#pin").value="";$("#loginError").textContent="";$("#pin").focus()};
$$("[data-tab]").forEach(b=>b.onclick=()=>{ $$("[data-tab]").forEach(x=>x.classList.remove("active"));b.classList.add("active");render(b.dataset.tab)});

function render(tab){
 const c=$("#tabContent");c.dataset.tab=tab;
 if(tab==="overview"){
  const completed=S.state.orders.filter(o=>o.status==="Shipped / Completed").length,active=S.state.orders.filter(o=>o.status!=="Shipped / Completed").length,revenue=S.state.orders.filter(o=>o.status==="Shipped / Completed").reduce((n,o)=>n+(o.total||0),0);
  c.innerHTML=`<div class="tab"><h1>Analytics</h1><div class="stats"><div class="stat"><strong>${S.state.products.length}</strong>Collection items</div><div class="stat"><strong>${completed}</strong>Completed orders</div><div class="stat"><strong>${active}</strong>Active orders</div><div class="stat"><strong>${money(revenue)}</strong>Revenue</div></div></div>`;
 }
 if(tab==="products"){
  c.innerHTML=`<div class="tab"><div class="toolbar"><h1>Products & Stock</h1><button class="button primary" id="addProduct">+ Add item</button></div><div class="table-wrap"><table class="table"><thead><tr><th>Image</th><th>Title</th><th>Category</th><th>Price</th><th>Status</th><th>Actions</th></tr></thead><tbody>${S.state.products.map(p=>`<tr><td><img src="${p.image}" alt=""></td><td>${S.getText(p.title,"en")}</td><td>${p.category}</td><td>${money(p.price)}</td><td>${p.status}</td><td><button data-edit="${p.id}">Edit</button> <button data-delete="${p.id}">Delete</button></td></tr>`).join("")}</tbody></table></div></div>`;
  $("#addProduct").onclick=()=>editProduct(null);$$("[data-edit]").forEach(b=>b.onclick=()=>editProduct(b.dataset.edit));$$("[data-delete]").forEach(b=>b.onclick=()=>{if(confirm("Delete this product?")){S.state.products=S.state.products.filter(p=>p.id!==b.dataset.delete);S.persist();toast("Product deleted");render("products")}});
 }
 if(tab==="orders"){
  c.innerHTML=`<div class="tab"><h1>Orders</h1><div class="table-wrap">${S.state.orders.length?`<table class="table"><thead><tr><th>Receipt</th><th>Customer</th><th>Items</th><th>Gift</th><th>Total</th><th>Status</th></tr></thead><tbody>${S.state.orders.map(o=>`<tr><td>${o.id}</td><td>${o.name}<br>${o.phone}<br>${o.address||""}</td><td>${(o.items||[]).map(i=>`${i.qty} × ${i.title}`).join("<br>")}</td><td>${o.gift?"Yes":"No"}<br>${o.greeting||"-"}</td><td>${money(o.total)}</td><td><select data-order="${o.id}"><option ${o.status==="New"?"selected":""}>New</option><option ${o.status==="In Progress / Packing"?"selected":""}>In Progress / Packing</option><option ${o.status==="Shipped / Completed"?"selected":""}>Shipped / Completed</option></select><br><button data-copy="${o.id}">Copy receipt</button></td></tr>`).join("")}</tbody></table>`:"<p>No orders yet.</p>"}</div></div>`;
  $$("[data-order]").forEach(s=>s.onchange=()=>{const o=S.state.orders.find(x=>x.id===s.dataset.order);o.status=s.value;S.persist();toast("Status updated")});
  $$("[data-copy]").forEach(b=>b.onclick=()=>{const o=S.state.orders.find(x=>x.id===b.dataset.copy),text=`ELISÉ CERAMICS — ${o.id}\n${(o.items||[]).map(i=>`${i.qty} × ${i.title}`).join("\n")}\nGift: ${o.gift?"Yes":"No"}\nGreeting: ${o.greeting||"-"}\nTotal: ${money(o.total)}\n${o.name} · ${o.phone}\n${o.address||""}`;navigator.clipboard?.writeText(text);toast("Receipt copied")});
 }
 if(tab==="customs"){
  c.innerHTML=`<div class="tab"><h1>Custom Requests</h1><div class="table-wrap">${S.state.customOrders.length?`<table class="table"><thead><tr><th>Request</th><th>Client</th><th>Idea</th><th>Specifications</th><th>Status</th></tr></thead><tbody>${S.state.customOrders.map(r=>`<tr><td>${r.id}</td><td>${r.name}<br>${r.phone}</td><td>${r.idea}</td><td>${r.size||"-"} / ${r.glaze||"-"} / ${r.timeline||"-"}</td><td><select data-custom="${r.id}"><option ${r.status==="New"?"selected":""}>New</option><option ${r.status==="In Progress"?"selected":""}>In Progress</option><option ${r.status==="Completed"?"selected":""}>Completed</option></select></td></tr>`).join("")}</tbody></table>`:"<p>No custom requests yet.</p>"}</div></div>`;
  $$("[data-custom]").forEach(s=>s.onchange=()=>{const r=S.state.customOrders.find(x=>x.id===s.dataset.custom);r.status=s.value;S.persist();toast("Status updated")});
 }
 if(tab==="content"){
  const settings=S.state.settings;
  c.innerHTML=`<div class="tab"><h1>Live Storefront & Offers</h1><div class="form"><label class="wide">Offer enabled<br><select id="offerEnabled"><option value="true" ${settings.offerEnabled?"selected":""}>Enabled</option><option value="false" ${!settings.offerEnabled?"selected":""}>Disabled</option></select></label><label>Offer text EN<input id="offerEn" value="${S.getText(settings.offerText,"en")}"></label><label>Offer text KA<input id="offerKa" value="${S.getText(settings.offerText,"ka")}"></label><label>Promo code<input id="offerCode" value="${settings.offerCode||"ELISE15"}"></label><label>Admin PIN<input id="adminPin" type="password" maxlength="8" value="${String(settings.adminPin||"1234")}"></label><label>Tbilisi fee<input id="tbilisiFee" type="number" value="${settings.tbilisiFee||0}"></label><label>Region fee<input id="regionFee" type="number" value="${settings.regionFee||0}"></label><label>Free shipping threshold<input id="freeThreshold" type="number" value="${settings.freeThreshold||0}"></label><label class="wide">Hero EN<input id="heroEn" value="${S.getText(settings.heroTitle,"en").replaceAll("<br>","\\n")}"></label><label class="wide">Hero KA<input id="heroKa" value="${S.getText(settings.heroTitle,"ka").replaceAll("<br>","\\n")}"></label><button class="button primary wide" id="saveContent">Save & Publish</button></div></div>`;
  $("#saveContent").onclick=()=>{settings.offerEnabled=$("#offerEnabled").value==="true";settings.offerText={en:$("#offerEn").value,ka:$("#offerKa").value};settings.offerCode=$("#offerCode").value.trim().toUpperCase();settings.adminPin=$("#adminPin").value.trim()||"1234";settings.promoCodes[settings.offerCode]={type:"percent",value:15};settings.tbilisiFee=Number($("#tbilisiFee").value);settings.regionFee=Number($("#regionFee").value);settings.freeThreshold=Number($("#freeThreshold").value);settings.heroTitle={en:$("#heroEn").value.replaceAll("\n","<br>"),ka:$("#heroKa").value.replaceAll("\n","<br>")};S.persist();toast("Published")};
 }
 if(tab==="backup"){
  c.innerHTML=`<div class="tab"><h1>JSON Backup & Restore</h1><button class="button primary" id="exportData">Export JSON</button><input type="file" id="importData" accept="application/json" style="display:block;margin:18px 0"><button class="button" id="resetData">Reset demo data</button></div>`;
  $("#exportData").onclick=()=>{const blob=new Blob([S.exportJSON()],{type:"application/json"}),url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download="elise-ceramics-backup.json";a.click();URL.revokeObjectURL(url)};
  $("#importData").onchange=e=>{const f=e.target.files[0];if(!f)return;const r=new FileReader;r.onload=()=>{try{S.importJSON(r.result);location.reload()}catch(err){toast(err.message)}};r.readAsText(f)};
  $("#resetData").onclick=()=>{if(confirm("Reset demo store data?"))S.reset()};
 }
}
function editProduct(id){
 const p=id?S.state.products.find(x=>x.id===id):{id:"",title:{en:"",ka:""},category:"vases",price:"",oldPrice:"",status:"IN_STOCK",arch:false,dimensions:{en:"",ka:""},material:{en:"",ka:""},care:{en:"",ka:""},image:"",created:Date.now()};
 const c=$("#tabContent");
 c.innerHTML=`<div class="tab"><h1>${id?"Edit item":"Add item"}</h1><div class="form"><input id="titleEn" placeholder="Title EN" value="${p.title.en||""}"><input id="titleKa" placeholder="Title KA" value="${p.title.ka||""}"><select id="category"><option value="vases" ${p.category==="vases"?"selected":""}>Vases</option><option value="cups" ${p.category==="cups"?"selected":""}>Cups</option><option value="plates" ${p.category==="plates"?"selected":""}>Plates</option><option value="decor" ${p.category==="decor"?"selected":""}>Decor</option></select><select id="status"><option value="IN_STOCK" ${p.status==="in"||p.status==="IN_STOCK"?"selected":""}>In Stock</option><option value="SALE" ${p.status==="sale"||p.status==="SALE"?"selected":""}>Sale</option><option value="SOLD_OUT" ${p.status==="sold"||p.status==="SOLD_OUT"?"selected":""}>Sold Out</option><option value="MADE_TO_ORDER" ${p.status==="made"||p.status==="MADE_TO_ORDER"?"selected":""}>Made to Order</option><option value="COMING_SOON" ${p.status==="soon"||p.status==="COMING_SOON"?"selected":""}>Coming Soon</option><option value="1_OF_1" ${p.status==="one"||p.status==="1_OF_1"?"selected":""}>1 of 1</option></select><input id="price" type="number" placeholder="Price" value="${p.price}"><input id="oldPrice" type="number" placeholder="Old sale price" value="${p.oldPrice||""}"><input class="wide" id="image" placeholder="Image URL" value="${p.image||""}"><input type="file" class="wide" id="imageUpload" accept="image/*"><input class="wide" id="dimensionsEn" placeholder="Dimensions EN" value="${S.getText(p.dimensions,"en")}"><input class="wide" id="dimensionsKa" placeholder="Dimensions KA" value="${S.getText(p.dimensions,"ka")}"><input class="wide" id="materialEn" placeholder="Material EN" value="${S.getText(p.material,"en")}"><input class="wide" id="materialKa" placeholder="Material KA" value="${S.getText(p.material,"ka")}"><textarea class="wide" id="careEn" placeholder="Care EN">${S.getText(p.care,"en")}</textarea><textarea class="wide" id="careKa" placeholder="Care KA">${S.getText(p.care,"ka")}</textarea><label class="wide"><input type="checkbox" id="arch" ${p.arch?"checked":""}> Arched card</label><button class="button primary wide" id="saveProduct">Save & Publish</button></div></div>`;
 $("#imageUpload").onchange=e=>{const f=e.target.files[0];if(!f)return;const r=new FileReader;r.onload=()=>{$("#image").value=r.result};r.readAsDataURL(f)};
 $("#saveProduct").onclick=()=>{
  const statusMap={IN_STOCK:"in",SALE:"sale",SOLD_OUT:"sold",MADE_TO_ORDER:"made",COMING_SOON:"soon","1_OF_1":"one"};
  const item={id:id||$("#titleEn").value.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,""),title:{en:$("#titleEn").value,ka:$("#titleKa").value||$("#titleEn").value},category:$("#category").value,status:statusMap[$("#status").value],price:Number($("#price").value),oldPrice:Number($("#oldPrice").value)||undefined,image:$("#image").value,dimensions:{en:$("#dimensionsEn").value,ka:$("#dimensionsKa").value},material:{en:$("#materialEn").value,ka:$("#materialKa").value},care:{en:$("#careEn").value,ka:$("#careKa").value},arch:$("#arch").checked,created:id?p.created:Date.now()};
  if(id){const i=S.state.products.findIndex(x=>x.id===id);S.state.products[i]=item}else S.state.products.push(item);S.persist();toast("Published");render("products");
 };
}
if(unlocked()){showDashboard();render("overview")}
})();
