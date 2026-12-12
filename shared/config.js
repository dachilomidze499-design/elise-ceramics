(function () {
  "use strict";

  // Paste Firebase web config here to enable the cloud adapter.
  // Until configured, the app uses real-time localStorage + BroadcastChannel sync.
  const FIREBASE_CONFIG = {
    apiKey: "",
    authDomain: "",
    projectId: "",
    storageBucket: "",
    messagingSenderId: "",
    appId: ""
  };

  const COLLECTIONS = {
    products: "elise_products",
    settings: "elise_settings",
    orders: "elise_orders",
    customs: "elise_custom_orders",
    reviews: "elise_reviews",
    leads: "elise_notify_leads"
  };
  const STATUS = {
    IN_STOCK: "IN_STOCK",
    SALE: "SALE",
    SOLD_OUT: "SOLD_OUT",
    MADE_TO_ORDER: "MADE_TO_ORDER",
    COMING_SOON: "COMING_SOON",
    ONE_OF_ONE: "1_OF_1"
  };

  const seed = {
    settings: {
      heroTitle: {en:"Formed slowly.<br>Made to remain.",ka:"შეიქმნა ნელა.<br>გათვლილი დარჩენისთვის."},
      heroLead: {en:"Small-batch stoneware, shaped by hand and finished with quiet, atmospheric glazes.",ka:"მცირე პარტიის ქვის ჭურჭელი, ხელით გამოძერწილი და მშვიდი, ატმოსფერული ჭიქურით."},
      aboutTitle: {en:"A slower<br>way of making.",ka:"ქმნის<br>უფრო ნელი გზა."},
      aboutLead: {en:"ELISÉ is a small ceramic practice in Georgia, creating functional works with a sculptural sensibility.",ka:"ELISÉ საქართველოში მდებარე მცირე კერამიკული სტუდიაა, რომელიც ფუნქციონალურ ნამუშევრებს ქანდაკების ელემენტებით ქმნის."},
      contactCopy: {en:"Private commissions and thoughtful collaborations.",ka:"ინდივიდუალური შეკვეთები და შემოქმედებითი თანამშრომლობა."},
      offerEnabled:true,
      offerText:{en:"15% off",ka:"15% ფასდაკლება"},
      offerCode:"ELISE15",
      tbilisiFee:8,
      regionFee:18,
      freeThreshold:150
    },
    products:[
      {id:"aurelia",title:{en:"Aurelia Vase",ka:"აურელია — ვაზა"},category:"vases",price:118,oldPrice:148,status:"SALE",arch:true,dimensions:{en:"32 cm H • 2 L",ka:"32 სმ სიმაღლე • 2 ლ"},material:{en:"Stoneware • Matte mineral glaze",ka:"ქვის მასა • მინერალური ჭიქურა"},care:{en:"Hand wash. Avoid sudden temperature changes.",ka:"რეკომენდებულია ხელით რეცხვა."},image:"https://images.unsplash.com/photo-1612196808214-b8e1d6145a8c?auto=format&fit=crop&w=900&q=85",created:8},
      {id:"moon",title:{en:"Moon Cup",ka:"მთვარის ჭიქა"},category:"cups",price:46,status:"IN_STOCK",arch:false,dimensions:{en:"10 cm H • 300 ml",ka:"10 სმ სიმაღლე • 300 მლ"},material:{en:"Speckled clay • Satin glaze",ka:"წერტილოვანი თიხა • ატლასისებრი ჭიქურა"},care:{en:"Food-safe; gentle hand washing.",ka:"საკვებისათვის უსაფრთხო."},image:"https://images.unsplash.com/photo-1610701596061-2ecf227e85b2?auto=format&fit=crop&w=900&q=85",created:7},
      {id:"terra",title:{en:"Terra Bowl",ka:"ტერა — ჯამი"},category:"plates",price:86,status:"SOLD_OUT",arch:true,dimensions:{en:"24 cm D • 8 cm H",ka:"24 სმ დიამეტრი • 8 სმ სიმაღლე"},material:{en:"Red clay • Cream glaze",ka:"წითელი თიხა • კრემისფერი ჭიქურა"},care:{en:"Hand wash only.",ka:"იბანეთ მხოლოდ ხელით."},image:"https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&w=900&q=85",created:6},
      {id:"linen",title:{en:"Linen Vessel",ka:"ლინი — დეკორატიული ვაზა"},category:"vases",price:132,status:"MADE_TO_ORDER",arch:false,dimensions:{en:"38 cm H",ka:"38 სმ სიმაღლე"},material:{en:"Stoneware • Linen glaze",ka:"ქვის მასა • ლაინისფერი ჭიქურა"},care:{en:"Decorative use; dust gently.",ka:"დეკორატიული გამოყენება."},image:"https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=900&q=85",created:5},
      {id:"pale",title:{en:"Pale Ritual Plate",ka:"ღია რიტუალის თეფში"},category:"plates",price:72,status:"IN_STOCK",arch:true,dimensions:{en:"27 cm D",ka:"27 სმ დიამეტრი"},material:{en:"Porcelain • Ash glaze",ka:"ფარფორი • ნაცრისფერი ჭიქურა"},care:{en:"Food-safe; hand wash.",ka:"საკვებისათვის უსაფრთხო."},image:"https://images.unsplash.com/photo-1618220179428-22790b461013?auto=format&fit=crop&w=900&q=85",created:4},
      {id:"tide",title:{en:"Tide Cup Pair",ka:"ტაიდი — ჭიქების წყვილი"},category:"cups",price:92,status:"SALE",oldPrice:115,arch:false,dimensions:{en:"Pair • 250 ml each",ka:"წყვილი • 250 მლ თითოეული"},material:{en:"Stoneware • Cobalt wash",ka:"ქვის მასა • კობალტოვანი ჭიქურა"},care:{en:"Food-safe.",ka:"საკვებისათვის უსაფრთხო."},image:"https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=900&q=85",created:3},
      {id:"kora",title:{en:"Kora Sculpture",ka:"კორა — ქანდაკება"},category:"decor",price:210,status:"1_OF_1",arch:true,dimensions:{en:"44 cm H",ka:"44 სმ სიმაღლე"},material:{en:"Wood-fired clay",ka:"ხის ცეცხლში გამომწვარი თიხა"},care:{en:"Decorative use.",ka:"დეკორატიული გამოყენება."},image:"https://images.unsplash.com/photo-1581783898377-1c85bf937427?auto=format&fit=crop&w=900&q=85",created:2},
      {id:"dawn",title:{en:"Dawn Carafe",ka:"დილა — კარაფა"},category:"decor",price:64,status:"COMING_SOON",arch:false,dimensions:{en:"18 cm H • 700 ml",ka:"18 სმ სიმაღლე • 700 მლ"},material:{en:"Stoneware • Cream slip",ka:"ქვის მასა • კრემისფერი გლაზური"},care:{en:"Hand wash.",ka:"იბანეთ ხელით."},image:"https://images.unsplash.com/photo-1490312278390-ab64016e0aa9?auto=format&fit=crop&w=900&q=85",created:1}
    ],
    orders:[],
    customs:[],
    reviews:[{id:"review-1",name:"Nino",text:"Beautiful glaze and careful packaging.",approved:true}],
    leads:[]
  };

  const DB_KEY="eliseCeramicsCloudV1";
  let listeners=[];
  let cloud=null;
  function clone(v){return JSON.parse(JSON.stringify(v))}
  function loadLocal(){try{const v=JSON.parse(localStorage.getItem(DB_KEY));if(v)return v}catch(_){}const v=clone(seed);localStorage.setItem(DB_KEY,JSON.stringify(v));return v}
  function saveLocal(v){localStorage.setItem(DB_KEY,JSON.stringify(v))}

  async function initCloud(){
    if(!FIREBASE_CONFIG.projectId)return null;
    const [{initializeApp},{getFirestore,collection,getDocs,setDoc,doc,deleteDoc,onSnapshot}] = await Promise.all([
      import("https://www.gstatic.com/firebasejs/10.13.2/firebase-app.js"),
      import("https://www.gstatic.com/firebasejs/10.13.2/firebase-firestore.js")
    ]);
    const app=initializeApp(FIREBASE_CONFIG),db=getFirestore(app);
    return {db,collection,getDocs,setDoc,doc,deleteDoc,onSnapshot};
  }

  const api={
    FIREBASE_CONFIG,COLLECTIONS,STATUS,seed,
    async init(){
      cloud=await initCloud();
      return Boolean(cloud);
    },
    text(v,lang){if(typeof v==="object"&&v)return v[lang]||v.en||"";return v||""},
    statusLabel(status,lang){
      const map={SALE:{en:"SALE",ka:"ფასდაკლება"},SOLD_OUT:{en:"SOLD OUT",ka:"გაყიდულია"},MADE_TO_ORDER:{en:"MADE TO ORDER",ka:"შეკვეთით"},COMING_SOON:{en:"COMING SOON",ka:"მალე"},IN_STOCK:{en:"",ka:""},"1_OF_1":{en:"1 OF 1",ka:"1/1"}};
      return map[status]?.[lang]||"";
    },
    async read(name){
      if(!cloud){const root=loadLocal();return name==="settings"?root.settings:name==="products"?root.products:root[name]||[]}
      if(name==="settings"){const snap=await cloud.getDocs(cloud.collection(cloud.db,COLLECTIONS.settings));const row=snap.docs.map(d=>d.data())[0];return row||seed.settings}
      const snap=await cloud.getDocs(cloud.collection(cloud.db,COLLECTIONS[name]));return snap.docs.map(d=>d.data()).sort((a,b)=>(b.created||0)-(a.created||0))
    },
    async write(name,data,id){
      if(!cloud){const root=loadLocal();if(name==="settings"){root.settings=data}else if(id){const i=(root[name]||[]).findIndex(x=>x.id===id);if(i>=0)root[name][i]=data;else (root[name]||(root[name]=[])).push(data)}else{(root[name]||(root[name]=[])).push(data)}saveLocal(root);return}
      if(name==="settings"){await cloud.setDoc(cloud.doc(cloud.db,COLLECTIONS.settings,"main"),data,{merge:true})}
      else await cloud.setDoc(cloud.doc(cloud.db,COLLECTIONS[name],id||data.id),data)
    },
    async remove(name,id){
      if(!cloud){const root=loadLocal();root[name]=(root[name]||[]).filter(x=>x.id!==id);saveLocal(root);return}
      await cloud.deleteDoc(cloud.doc(cloud.db,COLLECTIONS[name],id))
    },
    listen(name,callback){
      if(!cloud){
        const run=()=>api.read(name).then(callback);
        run();const onStorage=e=>{if(e.key===DB_KEY)run()};window.addEventListener("storage",onStorage);listeners.push(onStorage);return()=>window.removeEventListener("storage",onStorage)
      }
      if(name==="settings"){
        return cloud.onSnapshot(cloud.doc(cloud.db,COLLECTIONS.settings,"main"),snap=>callback(snap.exists()?snap.data():seed.settings))
      }
      return cloud.onSnapshot(cloud.collection(cloud.db,COLLECTIONS[name]),snap=>callback(snap.docs.map(d=>d.data()).sort((a,b)=>(b.created||0)-(a.created||0))))
    },
    async reset(){
      if(!cloud){saveLocal(clone(seed));return}
    },
    async exportData(){
      const out={};
      for(const name of ["settings","products","orders","customs","reviews","leads"])out[name]=await api.read(name);
      return out
    },
    async importData(data){
      if(!cloud){saveLocal({...clone(seed),...data});return}
      for(const name of ["settings","products","orders","customs","reviews","leads"]){
        if(name==="settings"&&data.settings)await api.write("settings",data.settings);
        else if(Array.isArray(data[name]))for(const row of data[name])await api.write(name,row,row.id)
      }
    }
  };
  window.EliseConfig={...api,COLLECTIONS,STATUS};
})();
