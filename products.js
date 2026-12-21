/* ===== ELVORIA STORE CONFIG & CATALOGUE — edit this file to manage the shop ===== */
window.ELVORIA={
 whatsapp:"923368342523", email:"ghazanfarg621@gmail.com",
 deliveryNote:"[EDITABLE PLACEHOLDER] Delivery charges will be confirmed on WhatsApp.",
 cities:["Karachi","Lahore","Islamabad","Rawalpindi","Faisalabad","Multan","Peshawar","Quetta","Hyderabad","Sialkot","Other"],
 categories:{skincare:"Skincare",accessories:"Beauty Accessories","personal-care":"Personal Care",cosmetics:"Cosmetics"},
 /* NOTE: when the Admin Panel/database is set up, the shop shows products from the database. The products below are only a fallback for offline previews. */
 /* PRODUCTS: id must be unique. price = original PKR price. salePrice = optional discounted price (remove or set 0 for none).
    images = list of files, e.g. ["assets/serum-1.jpg","assets/serum-2.jpg"]. Empty [] shows a sample placeholder. category: skincare | accessories | personal-care */
 products:[
  {id:"sample-001",name:"SAMPLE – Radiance Serum",category:"skincare",price:3500,salePrice:2800,images:[],description:"[SAMPLE PRODUCT] Replace with your real product description, ingredients and usage."},
  {id:"sample-002",name:"SAMPLE – Hydrating Day Cream",category:"skincare",price:3000,salePrice:0,images:[],description:"[SAMPLE PRODUCT] Replace with your real product description."},
  {id:"sample-003",name:"SAMPLE – Makeup Brush Set",category:"accessories",price:2500,salePrice:2000,images:[],description:"[SAMPLE PRODUCT] Replace with your real product description."},
  {id:"sample-004",name:"SAMPLE – Facial Roller",category:"accessories",price:1800,salePrice:0,images:[],description:"[SAMPLE PRODUCT] Replace with your real product description."},
  {id:"sample-005",name:"SAMPLE – Body Lotion",category:"personal-care",price:1500,salePrice:1200,images:[],description:"[SAMPLE PRODUCT] Replace with your real product description."},
  {id:"sample-006",name:"SAMPLE – Hand Cream",category:"personal-care",price:900,salePrice:0,images:[],description:"[SAMPLE PRODUCT] Replace with your real product description."}
 ],
 /* PAGE TEXT — all placeholders. Replace with your real policies (consult a professional for legal pages). */
 pages:{
  about:["ELVORIA — Elegance in Every Detail.","[EDITABLE PLACEHOLDER] Write your brand story, mission and values here.","[EDITABLE PLACEHOLDER] Describe what makes your products special."],
  faq:[["How do I place an order?","Add products to your cart, fill in your delivery details at checkout and press Place Order. Your order opens in WhatsApp for confirmation."],["What payment methods do you accept?","[EDITABLE PLACEHOLDER] e.g. Cash on delivery / bank transfer."],["How long does delivery take?","[EDITABLE PLACEHOLDER] Add your delivery timeframes."],["How can I contact you?","Via WhatsApp or email — see the Contact page."]],
  shipping:[["Delivery Areas","[EDITABLE PLACEHOLDER] List where you deliver."],["Delivery Time","[EDITABLE PLACEHOLDER] Add your delivery times."],["Delivery Charges","[EDITABLE PLACEHOLDER] Add your charges / free-delivery rules."]],
  returns:[["Returns","[EDITABLE PLACEHOLDER] State your return window and conditions."],["Refunds","[EDITABLE PLACEHOLDER] Explain how and when refunds are issued."],["Damaged or Wrong Items","[EDITABLE PLACEHOLDER] Explain how customers report issues."]],
  privacy:[["Information We Collect","[EDITABLE PLACEHOLDER] Name, phone and address are sent by the customer via WhatsApp when ordering. Cart data is stored only in the customer's own browser."],["How We Use It","[EDITABLE PLACEHOLDER] Describe how you use order information."],["Contact","Questions: see the Contact page."]],
  terms:[["General","[EDITABLE PLACEHOLDER] Add your terms of use."],["Orders & Pricing","[EDITABLE PLACEHOLDER] Prices are in PKR and may change. Orders are confirmed via WhatsApp."],["Liability","[EDITABLE PLACEHOLDER] Add your liability terms."]]
 }
};
