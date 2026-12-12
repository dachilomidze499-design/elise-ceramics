(function () {
  "use strict";
  const KEY = "eliseCeramicsStoreV1";
  const seed = {
    lang:"en",cart:[],favorites:[],recentlyViewed:[],orders:[],customOrders:[],notifyLeads:[],
    settings:{
      heroTitle:{en:"Formed slowly.<br>Made to remain.",ka:"ნელა შექმნილი.<br>შენარჩუნებისთვის."},
      heroLead:{en:"Small-batch stoneware, shaped by hand and finished with quiet, atmospheric glazes.",ka:"მცირე პარტიის ქვის კერამიკა ხელით იქმნება და მშვიდი, ატმოსფერული ჭიქურებით სრულდება."},
      aboutTitle:{en:"A slower<br>way of making.",ka:"ქმნის უფრო ნელი გზა."},
      aboutLead:{en:"ELISÉ is a small ceramic practice in Georgia, creating functional works with a sculptural sensibility.",ka:"ELISÉ საქართველოში მდებარე მცირე კერამიკული სტუდიაა, რომელიც ფუნქციონალურ ნამუშევრებს ქანდაკების ელემენტებით ქმნის."},
      offerEnabled:true,offerText:{en:"15% off",ka:"15% ფასდაკლება"},offerCode:"ELISE15",
      adminPin:"1234",
      tbilisiFee:8,regionFee:18,freeThreshold:150,promoCodes:{ELISE15:{type:"percent",value:15}}
    },
    products:[
      {id:"aurelia-vase",title:{en:"Aurelia Vase",ka:"აურელია — ვაზა"},category:"vases",price:118,oldPrice:148,status:"sale",arch:true,dimensions:{en:"32 cm H • 2 L",ka:"32 სმ სიმაღლე • 2 ლ"},material:{en:"Stoneware • Matte mineral glaze",ka:"ქვის მასა • მინერალური ჭიქურა"},care:{en:"Hand wash. Avoid sudden temperature changes.",ka:"იბანეთ ხელით. მოერიდეთ ტემპერატურის მკვეთრ ცვლილებას."},image:"https://images.unsplash.com/photo-1612196808214-b8e1d6145a8c?auto=format&fit=crop&w=900&q=85",created:8},
      {id:"moon-cup",title:{en:"Moon Cup",ka:"მთვარის ჭიქა"},category:"cups",price:46,status:"in",arch:false,dimensions:{en:"10 cm H • 300 ml",ka:"10 სმ სიმაღლე • 300 მლ"},material:{en:"Speckled clay • Satin glaze",ka:"წერტილოვანი თიხა • ატლასისებრი ჭიქურა"},care:{en:"Food-safe. Gentle hand washing.",ka:"საკვებისათვის უსაფრთხო. ნაზად ხელით რეცხვა."},image:"https://images.unsplash.com/photo-1610701596061-2ecf227e85b2?auto=format&fit=crop&w=900&q=85",created:7},
      {id:"terra-bowl",title:{en:"Terra Bowl",ka:"ტერა — ჯამი"},category:"plates",price:86,status:"sold",arch:true,dimensions:{en:"24 cm D • 8 cm H",ka:"24 სმ დიამეტრი • 8 სმ სიმაღლე"},material:{en:"Red clay • Cream glaze",ka:"წითელი თიხა • კრემისფერი ჭიქურა"},care:{en:"Hand wash only.",ka:"იბანეთ მხოლოდ ხელით."},image:"https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&w=900&q=85",created:6},
      {id:"linen-vessel",title:{en:"Linen Vessel",ka:"ლენი — ვაზა"},category:"vases",price:132,status:"made",arch:false,dimensions:{en:"38 cm H",ka:"38 სმ სიმაღლე"},material:{en:"Stoneware • Linen glaze",ka:"ქვის მასა • ლაინისფერი ჭიქურა"},care:{en:"Decorative use. Dust gently.",ka:"დეკორატიული გამოყენება. გაწმინდეთ ნაზად."},image:"https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=900&q=85",created:5},
      {id:"pale-plate",title:{en:"Pale Ritual Plate",ka:"ღია რიტუალის თეფში"},category:"plates",price:72,status:"in",arch:true,dimensions:{en:"27 cm D",ka:"27 სმ დიამეტრი"},material:{en:"Porcelain • Ash glaze",ka:"ფარფორი • ნაცრისფერი ჭიქურა"},care:{en:"Food-safe. Hand wash.",ka:"საკვებისათვის უსაფრთხო. ხელით რეცხვა."},image:"https://images.unsplash.com/photo-1618220179428-22790b461013?auto=format&fit=crop&w=900&q=85",created:4},
      {id:"tide-cup",title:{en:"Tide Cup Pair",ka:"ტაიდი — ჭიქების წყვილი"},category:"cups",price:92,oldPrice:115,status:"sale",arch:false,dimensions:{en:"Pair • 250 ml each",ka:"წყვილი • 250 მლ თითოეული"},material:{en:"Stoneware • Cobalt wash",ka:"ქვის მასა • კობალტოვანი ჭიქურა"},care:{en:"Food-safe. Avoid abrasive cleaners.",ka:"საკვებისათვის უსაფრთხო. მოერიდეთ აბრაზიულ საშუალებებს."},image:"https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=900&q=85",created:3},
      {id:"kora-sculpture",title:{en:"Kora Sculpture",ka:"კორა — ქანდაკება"},category:"decor",price:210,status:"one",arch:true,dimensions:{en:"44 cm H",ka:"44 სმ სიმაღლე"},material:{en:"Wood-fired clay",ka:"ხის ცეცხლში გამომწვარი თიხა"},care:{en:"Decorative use. Keep dry.",ka:"დეკორატიული გამოყენება. შეინახეთ მშრალად."},image:"https://images.unsplash.com/photo-1581783898377-1c85bf937427?auto=format&fit=crop&w=900&q=85",created:2},
      {id:"dawn-carafe",title:{en:"Dawn Carafe",ka:"დილა — კარაფა"},category:"decor",price:64,status:"soon",arch:false,dimensions:{en:"18 cm H • 700 ml",ka:"18 სმ სიმაღლე • 700 მლ"},material:{en:"Stoneware • Cream slip",ka:"ქვის მასა • კრემისფერი გლაზური"},care:{en:"Hand wash.",ka:"იბანეთ ხელით."},image:"https://images.unsplash.com/photo-1490312278390-ab64016e0aa9?auto=format&fit=crop&w=900&q=85",created:1}
    ]
  };
  function load(){try{const saved=JSON.parse(localStorage.getItem(KEY));if(saved)return {...seed,...saved,settings:{...seed.settings,...saved.settings},products:saved.products||seed.products}}catch(_){}return JSON.parse(JSON.stringify(seed))}
  let state=load();
  function persist(){localStorage.setItem(KEY,JSON.stringify(state))}
  function getText(value,lang){return typeof value==="object"?(value[lang||state.lang]||value.en||""):(value||"")}
  function statusLabel(status){const labels={sale:{en:"SALE",ka:"ფასდაკლება"},sold:{en:"SOLD OUT",ka:"გაყიდულია"},made:{en:"MADE TO ORDER",ka:"შეკვეთით"},soon:{en:"COMING SOON",ka:"მალე"},one:{en:"1 OF 1",ka:"1/1"},in:{en:"",ka:""}};return labels[status]?.[state.lang]||""}
  window.Store={
    state,persist,getText,statusLabel,
    setLanguage(lang){state.lang=lang;persist()},
    reset(){state=JSON.parse(JSON.stringify(seed));persist();location.reload()},
    addToCart(id){const item=state.cart.find(x=>x.id===id);if(item)item.qty++;else state.cart.push({id,qty:1});persist()},
    updateQty(id,delta){const item=state.cart.find(x=>x.id===id);if(item){item.qty+=delta;if(item.qty<=0)state.cart=state.cart.filter(x=>x.id!==item.id)}persist()},
    removeFromCart(id){state.cart=state.cart.filter(x=>x.id!==id);persist()},
    cartCount(){return state.cart.reduce((n,x)=>n+x.qty,0)},
    cartSubtotal(){return state.cart.reduce((n,x)=>n+(state.products.find(p=>p.id===x.id)?.price||0)*x.qty,0)},
    deliveryFee(region){if(this.cartSubtotal()>=state.settings.freeThreshold)return 0;return region==="tbilisi"?state.settings.tbilisiFee:state.settings.regionFee},
    toggleFavorite(id){state.favorites=state.favorites.includes(id)?state.favorites.filter(x=>x!==id):[...state.favorites,id];persist()},
    viewProduct(id){state.recentlyViewed=[id,...state.recentlyViewed.filter(x=>x!==id)].slice(0,8);persist()},
    addOrder(order){order.id="EL-"+Date.now().toString().slice(-6);order.status="New";order.date=new Date().toISOString();state.orders.unshift(order);persist();return order},
    addCustom(request){request.id="CU-"+Date.now().toString().slice(-5);request.status="New";request.date=new Date().toISOString();state.customOrders.unshift(request);persist();return request},
    exportJSON(){return JSON.stringify(state,null,2)},
    importJSON(text){const incoming=JSON.parse(text);if(!incoming.products||!incoming.settings)throw new Error("Invalid backup");state=incoming;persist()}
  };
})();
