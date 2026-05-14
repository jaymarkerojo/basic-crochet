  import { useState, useEffect, useCallback } from "react";
  import {
    ShoppingCart, X, Plus, Minus, ChevronDown, CheckCircle,
    Package, Truck, Clock, Shield, Eye, EyeOff, LogOut,
    Search, Filter, Calendar, MapPin, CreditCard, User,
    Star, Heart, ArrowRight, Sparkles, AlertCircle, Copy
  } from "lucide-react";

  import sunflower from "./assets/1.jpg";
  import daisy from "./assets/2.jpg";
  import tulips from "./assets/3.jpg";
  import fwlavender from "./assets/6.jpg";
  import threetulips from "./assets/7.jpg";
  import rose from "./assets/8.jpg";
  import threesunflower from "./assets/9.jpg";
  import threedaisy from "./assets/10.jpg";
  import broccoli from "./assets/13.jpg"
  import jellyfish from "./assets/15.jpg";
  import octopus from "./assets/16.jpg";
  import minicactus from "./assets/18.jpg";

  // ─── PRODUCTS ────────────────────────────────────────────────────────────────
  const PRODUCTS = [
    // Stems
    { id: 1,  name: "Tulip",                    category: "Stems",    price: 100, image: tulips,  description: "Single crochet tulip, beautifully wrapped. Available in pink, orange, yellow, blue, purple.", colors: ["Pink","Orange","Yellow","Blue","Purple"] },
    { id: 2,  name: "Sunflower",                category: "Stems",    price: 100, image: sunflower,  description: "Single crochet sunflower with green leaf, elegantly wrapped.", colors: [] },
    { id: 3,  name: "Rose",                     category: "Stems",    price: 120, image: rose,  description: "Single crochet red rose with paper wrap and Basic Crochet tag.", colors: [] },
    { id: 4,  name: "Daisy",                    category: "Stems",    price: 100, image: daisy,  description: "Single crochet daisy with white petals and yellow center.", colors: [] },
    // Bouquets
    { id: 5,  name: "3 Tulips Bouquet",         category: "Bouquets", price: 300, image: threetulips,  description: "Three crochet tulips. Available in pink, orange, yellow, blue, purple.", colors: ["Pink","Orange","Yellow","Blue","Purple"] },
    { id: 6,  name: "3 Sunflowers Bouquet",     category: "Bouquets", price: 300, image: threesunflower,  description: "Three crochet sunflowers wrapped in grey paper with red ribbon.", colors: [] },
    { id: 7,  name: "3 Daisy Bouquet",          category: "Bouquets", price: 300, image: threedaisy,  description: "Three crochet daisies in a red-wrapped bouquet.", colors: [] },
    { id: 8,  name: "Flower w/ Lavender",       category: "Bouquets", price: 200, image: fwlavender,  description: "One flower with lavender sprigs. Choose: tulip, sunflower, or daisy.", colors: ["Tulip","Sunflower","Daisy"] },
    // Keychains
    { id: 9,  name: "Octopus Keychain",         category: "Keychains",price: 40,  image: octopus,   description: "Adorable crochet octopus keychain. Available in pink, purple, yellow.", colors: ["Pink","Purple","Yellow"] },
    { id: 10, name: "Jellyfish Keychain",       category: "Keychains",price: 60,  image: jellyfish,   description: "Cute crochet jellyfish keychain in pink.", colors: ["Pink","Purple","Yellow"] },
    { id: 11, name: "Mini Cactus",              category: "Keychains",price: 120, image: minicactus,   description: "Mini crocheted cactus in pot. 12cm tall, 9cm wide.", colors: [] },
    { id: 12, name: "Broccoli Head Keychain",   category: "Keychains",price: 60,  image: broccoli,   description: "Cute broccoli head keychain. Available in pink and purple.", colors: ["Pink","Purple"] },
    // Fillers
    { id: 13, name: "Lavender",                 category: "Fillers",  price: 60,  image: "15.jpg",  description: "Crochet lavender sprig filler.", colors: [] },
    { id: 14, name: "Bubble Flower",            category: "Fillers",  price: 60,  image: "4.jpg",   description: "Crochet bubble flower filler.", colors: [] },
    { id: 15, name: "Forget-me-not",            category: "Fillers",  price: 60,  image: "6.jpg",   description: "Delicate crochet forget-me-not filler.", colors: [] },
    { id: 16, name: "Three-leaf",               category: "Fillers",  price: 50,  image: "8.jpg",   description: "Crochet three-leaf filler accent.", colors: [] },
    { id: 17, name: "Small Daisies",            category: "Fillers",  price: 55,  image: "19.jpg",  description: "Tiny crochet daisy fillers.", colors: [] },
  ];

  const CEBU_DISTRICTS = [
    "Adlaon","Agsungot","Apas","Babag","Bacayan","Banilad","Basak Pardo",
    "Basak San Nicolas","Binaliw","Bonbon","Budlaan","Buot-Taup Pardo",
    "Busay","Calamba","Cambinocot","Capitol Site","Carreta","Central Poblacion",
    "Cogon Pardo","Cogon Ramos","Day-as","Duljo Fatima","Ermita",
    "Guadalupe","Guba","Hippodromo","Inayawan","Kalubihan","Kalunasan",
    "Kamagayan","Kamputhaw","Kasambagan","Kinasang-an","Labangon",
    "Lahug","Lorega","Lusaran","Luz","Mabini","Mabolo","Malubog",
    "Manipis","Mining","Mabolo","Nasipit","Nga-an","Parian","Paril",
    "Pasil","Pit-os","Pulangbato","Pung-ol-Sibugay","Punta Princesa",
    "Putingbato","Quiot Pardo","Sambag I","Sambag II","San Antonio","San Jose",
    "San Nicolas Proper","San Roque","Santa Cruz","Santo Niño","Sawang Calero",
    "Sinsin","Sirao","Suba Pasil","Sudlon I","Sudlon II","T. Padilla",
    "Tabunan","Tagbak","Taptap","Tejero","Tinago","Tisa","To-ong Pardo",
    "Zapatera"
  ];

  const ADMIN_PASSWORD = "admin123";

  // ─── HELPERS ─────────────────────────────────────────────────────────────────
  function getMinDeliveryDate() {
    const d = new Date();
    d.setDate(d.getDate() + 2);
    return d.toISOString().split("T")[0];
  }

  function generateTransactionId() {
    return "BC-" + Math.floor(10000 + Math.random() * 90000);
  }

  function saveOrder(order) {
    const existing = JSON.parse(localStorage.getItem("bc_orders") || "[]");
    existing.unshift(order);
    localStorage.setItem("bc_orders", JSON.stringify(existing));
  }

  function loadOrders() {
    return JSON.parse(localStorage.getItem("bc_orders") || "[]");
  }

  // ─── CATEGORY BADGE ───────────────────────────────────────────────────────────
  const categoryColors = {
    Stems:    "bg-rose-100 text-rose-600",
    Bouquets: "bg-pink-100 text-pink-600",
    Keychains:"bg-purple-100 text-purple-600",
    Fillers:  "bg-amber-100 text-amber-600",
  };

  // ─── PRODUCT CARD ─────────────────────────────────────────────────────────────
  function ProductCard({ product, onAddToCart }) {
    const [added, setAdded] = useState(false);
    const [selectedColor, setSelectedColor] = useState(product.colors[0] || "");

    function handleAdd() {
      onAddToCart({ ...product, selectedColor });
      setAdded(true);
      setTimeout(() => setAdded(false), 1500);
    }

    return (
      <div className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-pink-100 hover:-translate-y-1">
        <div className="relative overflow-hidden bg-gradient-to-br from-pink-50 to-rose-50 h-52">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            onError={e => { e.target.src = ""; e.target.className = "hidden"; }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent" />
          <span className={`absolute top-3 left-3 text-xs font-semibold px-2 py-1 rounded-full ${categoryColors[product.category]}`}>
            {product.category}
          </span>
        </div>
        <div className="p-4">
          <h3 className="font-bold text-gray-800 text-sm leading-tight mb-1">{product.name}</h3>
          <p className="text-xs text-gray-500 mb-3 line-clamp-2">{product.description}</p>
          {product.colors.length > 0 && (
            <div className="mb-3">
              <select
                value={selectedColor}
                onChange={e => setSelectedColor(e.target.value)}
                className="text-xs border border-pink-200 rounded-lg px-2 py-1 w-full bg-pink-50 text-gray-700 focus:outline-none focus:ring-2 focus:ring-pink-300"
              >
                {product.colors.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
          )}
          <div className="flex items-center justify-between">
            <span className="text-lg font-extrabold text-rose-500">₱{product.price}</span>
            <button
              onClick={handleAdd}
              className={`flex items-center gap-1 text-xs font-semibold px-3 py-2 rounded-xl transition-all duration-200 ${
                added
                  ? "bg-green-100 text-green-600"
                  : "bg-rose-500 hover:bg-rose-600 text-white"
              }`}
            >
              {added ? <><CheckCircle size={14}/> Added!</> : <><Plus size={14}/> Add</>}
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ─── CART MODAL ───────────────────────────────────────────────────────────────
  function CartModal({ cart, onClose, onUpdateQty, onRemove, onPlaceOrder }) {
    const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
    const [step, setStep] = useState("cart"); // cart | form | success
    const [txnId, setTxnId] = useState("");
    const [copied, setCopied] = useState(false);
    const [finalTotal, setFinalTotal] = useState(0);
    const [form, setForm] = useState({
      name: "", phone: "", email: "",
      district: "", street: "",
      deliveryDate: "", paymentMethod: "GCash", notes: ""
    });
    const [errors, setErrors] = useState({});

    const minDate = getMinDeliveryDate();

    function validate() {
      const e = {};
      if (!form.name.trim()) e.name = "Name is required";
      if (!form.phone.trim()) e.phone = "Phone is required";
      if (!form.district) e.district = "Please select a district";
      if (!form.deliveryDate) e.deliveryDate = "Delivery date is required";
      else if (form.deliveryDate < minDate) e.deliveryDate = "Minimum 2-day preparation required";
      setErrors(e);
      return Object.keys(e).length === 0;
    }

    function handleSubmit() {
  if (!validate()) return;

  const id = generateTransactionId();
  setTxnId(id);

  // 1. CALCULATE TOTAL FIRST and store it in a constant
  const currentTotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
  
  // 2. SET THE FINAL TOTAL STATE FOR THE UI
  setFinalTotal(currentTotal);

  const order = {
    id,
    createdAt: new Date().toISOString(),
    customer: {
      name: form.name,
      phone: form.phone,
      email: form.email
    },
    delivery: {
      district: form.district,
      street: form.street,
      date: form.deliveryDate
    },
    payment: {
      method: form.paymentMethod,
      status: "Pending"
    },
    items: [...cart], // Use a spread to create a copy of the items
    total: currentTotal, // Use the constant we just calculated
    notes: form.notes,
    status: "Processing"
  };

  // 3. SAVE THE ORDER
  saveOrder(order);

  // 4. CLEAR THE CART LAST
  onPlaceOrder();

  setStep("success");
}

    function copyTxn() {
      navigator.clipboard.writeText(txnId).catch(() => {});
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }

    return (
      <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/40 backdrop-blur-sm p-4">
        <div className="bg-white rounded-3xl w-full max-w-md max-h-[90vh] overflow-y-auto shadow-2xl">

          {/* ── CART STEP ── */}
          {step === "cart" && (
            <>
              <div className="sticky top-0 bg-white rounded-t-3xl px-6 pt-6 pb-4 border-b border-pink-100 flex items-center justify-between z-10">
                <div>
                  <h2 className="text-xl font-extrabold text-gray-800">Your Cart</h2>
                  <p className="text-xs text-gray-400">{cart.length} item{cart.length !== 1 ? "s" : ""}</p>
                </div>
                <button onClick={onClose} className="p-2 rounded-full bg-pink-50 hover:bg-pink-100 transition-colors">
                  <X size={18} className="text-gray-600"/>
                </button>
              </div>
              <div className="px-6 py-4 space-y-3">
                {cart.length === 0 ? (
                  <div className="py-12 text-center">
                    <ShoppingCart size={48} className="mx-auto text-pink-200 mb-3"/>
                    <p className="text-gray-400 text-sm">Your cart is empty</p>
                  </div>
                ) : cart.map(item => (
                  <div key={item.cartId} className="flex items-center gap-3 p-3 bg-pink-50 rounded-2xl">
                    <div className="w-14 h-14 rounded-xl overflow-hidden bg-white flex-shrink-0">
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover" onError={e=>e.target.style.display='none'}/>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-bold text-gray-800 truncate">{item.name}</p>
                      {item.selectedColor && <p className="text-xs text-gray-400">{item.selectedColor}</p>}
                      <p className="text-sm font-bold text-rose-500">₱{item.price}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <button onClick={() => onUpdateQty(item.cartId, -1)} className="w-7 h-7 rounded-full bg-white text-gray-600 flex items-center justify-center hover:bg-pink-100 transition-colors shadow-sm">
                        <Minus size={12}/>
                      </button>
                      <span className="text-sm font-bold w-4 text-center">{item.qty}</span>
                      <button onClick={() => onUpdateQty(item.cartId, 1)} className="w-7 h-7 rounded-full bg-rose-500 text-white flex items-center justify-center hover:bg-rose-600 transition-colors">
                        <Plus size={12}/>
                      </button>
                      <button onClick={() => onRemove(item.cartId)} className="w-7 h-7 rounded-full bg-white text-gray-400 flex items-center justify-center hover:bg-red-50 hover:text-red-400 transition-colors ml-1 shadow-sm">
                        <X size={12}/>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
              {cart.length > 0 && (
                <div className="px-6 pb-6">
                  <div className="flex justify-between text-lg font-extrabold text-gray-800 mb-4">
                    <span>Total</span>
                    <span className="text-rose-500">₱{total}</span>
                  </div>
                  <button onClick={() => setStep("form")} className="w-full bg-rose-500 hover:bg-rose-600 text-white font-bold py-4 rounded-2xl flex items-center justify-center gap-2 transition-colors">
                    Proceed to Checkout <ArrowRight size={18}/>
                  </button>
                </div>
              )}
            </>
          )}

          {/* ── FORM STEP ── */}
          {step === "form" && (
            <>
              <div className="sticky top-0 bg-white rounded-t-3xl px-6 pt-6 pb-4 border-b border-pink-100 flex items-center justify-between z-10">
                <div>
                  <h2 className="text-xl font-extrabold text-gray-800">Order Details</h2>
                  <p className="text-xs text-gray-400">Fill in your delivery info</p>
                </div>
                <button onClick={onClose} className="p-2 rounded-full bg-pink-50 hover:bg-pink-100 transition-colors">
                  <X size={18} className="text-gray-600"/>
                </button>
              </div>
              <div className="px-6 py-4 space-y-4">
                {/* Customer Info */}
                <div>
                  <p className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-2 flex items-center gap-1"><User size={12}/> Customer Info</p>
                  <div className="space-y-2">
                    <div>
                      <input placeholder="Full Name *" value={form.name} onChange={e=>setForm({...form,name:e.target.value})}
                        className={`w-full border ${errors.name?'border-red-400':'border-pink-200'} rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-pink-300 bg-pink-50`}/>
                      {errors.name && <p className="text-xs text-red-400 mt-1">{errors.name}</p>}
                    </div>
                    <input placeholder="Phone Number *" value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})}
                      className={`w-full border ${errors.phone?'border-red-400':'border-pink-200'} rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-pink-300 bg-pink-50`}/>
                    {errors.phone && <p className="text-xs text-red-400 mt-1">{errors.phone}</p>}
                    <input placeholder="Email (optional)" value={form.email} onChange={e=>setForm({...form,email:e.target.value})}
                      className="w-full border border-pink-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-pink-300 bg-pink-50"/>
                  </div>
                </div>

                {/* Delivery */}
                <div>
                  <p className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-2 flex items-center gap-1"><MapPin size={12}/> Delivery (Cebu City Only)</p>
                  <div className="space-y-2">
                    <div>
                      <select value={form.district} onChange={e=>setForm({...form,district:e.target.value})}
                        className={`w-full border ${errors.district?'border-red-400':'border-pink-200'} rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-pink-300 bg-pink-50`}>
                        <option value="">Select Cebu City District *</option>
                        {CEBU_DISTRICTS.map(d=><option key={d} value={d}>{d}</option>)}
                      </select>
                      {errors.district && <p className="text-xs text-red-400 mt-1">{errors.district}</p>}
                    </div>
                    <input placeholder="Street Address / Landmark" value={form.street} onChange={e=>setForm({...form,street:e.target.value})}
                      className="w-full border border-pink-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-pink-300 bg-pink-50"/>
                  </div>
                </div>

                {/* Date */}
                <div>
                  <p className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-2 flex items-center gap-1"><Calendar size={12}/> Delivery Date</p>
                  <div>
                    <input type="date" min={minDate} value={form.deliveryDate} onChange={e=>setForm({...form,deliveryDate:e.target.value})}
                      className={`w-full border ${errors.deliveryDate?'border-red-400':'border-pink-200'} rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-pink-300 bg-pink-50`}/>
                    {errors.deliveryDate
                      ? <p className="text-xs text-red-400 mt-1 flex items-center gap-1"><AlertCircle size={12}/>{errors.deliveryDate}</p>
                      : <p className="text-xs text-gray-400 mt-1 flex items-center gap-1"><Clock size={12}/>Minimum 2-day preparation required. Earliest: {minDate}</p>
                    }
                  </div>
                </div>

                {/* Payment */}
                <div>
                  <p className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-2 flex items-center gap-1"><CreditCard size={12}/> Payment Method</p>
                  <div className="grid grid-cols-3 gap-2">
                    {["GCash","PayMaya","Cash on Delivery"].map(m=>(
                      <button key={m} onClick={()=>setForm({...form,paymentMethod:m})}
                        className={`text-xs py-2 px-2 rounded-xl border-2 font-semibold transition-all ${form.paymentMethod===m?'border-rose-400 bg-rose-50 text-rose-600':'border-pink-200 text-gray-500 hover:border-pink-300'}`}>
                        {m}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Notes */}
                <textarea placeholder="Special notes or instructions..." value={form.notes} onChange={e=>setForm({...form,notes:e.target.value})} rows={2}
                  className="w-full border border-pink-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-pink-300 bg-pink-50 resize-none"/>

                {/* Order Summary */}
                <div className="bg-rose-50 rounded-2xl p-4">
                  <p className="text-xs font-bold text-gray-500 mb-2">Order Summary</p>
                  {cart.map(i=>(
                    <div key={i.cartId} className="flex justify-between text-xs text-gray-600 mb-1">
                      <span>{i.name}{i.selectedColor?` (${i.selectedColor})`:''} ×{i.qty}</span>
                      <span>₱{i.price*i.qty}</span>
                    </div>
                  ))}
                  <div className="border-t border-rose-200 mt-2 pt-2 flex justify-between font-extrabold text-gray-800">
                    <span>Total</span><span className="text-rose-500">₱{total}</span>
                  </div>
                </div>
              </div>
              <div className="px-6 pb-6 flex gap-3">
                <button onClick={()=>setStep("cart")} className="flex-1 border-2 border-pink-200 text-gray-600 font-bold py-3 rounded-2xl hover:bg-pink-50 transition-colors text-sm">
                  Back
                </button>
                <button onClick={handleSubmit} className="flex-1 bg-rose-500 hover:bg-rose-600 text-white font-bold py-3 rounded-2xl transition-colors text-sm">
                  Place Order
                </button>
              </div>
            </>
          )}

          {/* ── SUCCESS STEP ── */}
          {step === "success" && (
            <div className="px-6 py-10 text-center">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle size={40} className="text-green-500"/>
              </div>
              <h2 className="text-2xl font-extrabold text-gray-800 mb-2">Order Placed! 🎉</h2>
              <p className="text-sm text-gray-500 mb-6">Thank you for your order. Please save your Transaction ID — it's your only proof of transaction.</p>
              <div className="bg-pink-50 border-2 border-dashed border-rose-300 rounded-2xl p-5 mb-6">
                <p className="text-xs text-gray-400 mb-1">Transaction ID</p>
                <p className="text-3xl font-extrabold text-rose-500 tracking-widest mb-3">{txnId}</p>
                <button onClick={copyTxn} className="flex items-center gap-2 mx-auto text-sm text-gray-500 hover:text-rose-500 transition-colors">
                  <Copy size={14}/>{copied ? "Copied!" : "Copy ID"}
                </button>
              </div>
              <div className="text-left bg-gray-50 rounded-2xl p-4 mb-6 space-y-2 text-sm">
                <div className="flex gap-2 text-gray-600"><Clock size={16} className="text-rose-400 flex-shrink-0 mt-0.5"/><span>Delivery on <strong>{form.deliveryDate}</strong></span></div>
                <div className="flex gap-2 text-gray-600"><MapPin size={16} className="text-rose-400 flex-shrink-0 mt-0.5"/><span>{form.district}, Cebu City{form.street?` — ${form.street}`:''}</span></div>
                <div className="flex gap-2 text-gray-600"><CreditCard size={16} className="text-rose-400 flex-shrink-0 mt-0.5"/><span>Pay via <strong>{form.paymentMethod}</strong> — Amount: <strong>₱{finalTotal}</strong></span></div>
              </div>
              <button onClick={onClose} className="w-full bg-rose-500 hover:bg-rose-600 text-white font-bold py-4 rounded-2xl transition-colors">
                Continue Shopping
              </button>
            </div>
          )}
        </div>
      </div>
    );
  }

  // ─── ADMIN DASHBOARD ──────────────────────────────────────────────────────────
  function AdminDashboard({ onLogout }) {
    const [orders, setOrders] = useState([]);
    const [search, setSearch] = useState("");
    const [filterStatus, setFilterStatus] = useState("All");
    const [selected, setSelected] = useState(null);

    useEffect(() => { setOrders(loadOrders()); }, []);

    function updateStatus(id, status) {
      const updated = orders.map(o => o.id === id ? { ...o, status } : o);
      setOrders(updated);
      localStorage.setItem("bc_orders", JSON.stringify(updated));
      if (selected?.id === id) setSelected({ ...selected, status });
    }
    function updatePayment(id, status) {
      const updated = orders.map(o => o.id === id ? { ...o, payment: { ...o.payment, status } } : o);
      setOrders(updated);
      localStorage.setItem("bc_orders", JSON.stringify(updated));
      if (selected?.id === id) setSelected({ ...selected, payment: { ...selected.payment, status } });
    }

    const statuses = ["All","Processing","Ready","Out for Delivery","Delivered","Cancelled"];
    const filtered = orders.filter(o => {
      const matchSearch = o.customer.name.toLowerCase().includes(search.toLowerCase())
        || o.id.toLowerCase().includes(search.toLowerCase())
        || o.delivery.district.toLowerCase().includes(search.toLowerCase());
      const matchStatus = filterStatus === "All" || o.status === filterStatus;
      return matchSearch && matchStatus;
    });

    // Group by delivery date to detect conflicts
    const dateGroups = {};
    orders.forEach(o => {
      if (!dateGroups[o.delivery.date]) dateGroups[o.delivery.date] = [];
      dateGroups[o.delivery.date].push(o.id);
    });

    const statusColors = {
      "Processing":        "bg-yellow-100 text-yellow-700",
      "Ready":             "bg-blue-100 text-blue-700",
      "Out for Delivery":  "bg-purple-100 text-purple-700",
      "Delivered":         "bg-green-100 text-green-700",
      "Cancelled":         "bg-red-100 text-red-700",
    };

    const stats = [
      { label:"Total Orders",  value: orders.length,                              icon: Package,  color:"bg-pink-100 text-rose-500" },
      { label:"Pending",       value: orders.filter(o=>o.status==="Processing").length, icon: Clock, color:"bg-yellow-100 text-yellow-600" },
      { label:"Delivered",     value: orders.filter(o=>o.status==="Delivered").length,  icon: Truck, color:"bg-green-100 text-green-600" },
      { label:"Total Revenue", value: "₱"+orders.reduce((s,o)=>s+o.total,0),    icon: CreditCard, color:"bg-purple-100 text-purple-600" },
    ];

    return (
      <div className="min-h-screen bg-gray-50">
        {/* Header */}
        <div className="bg-white border-b border-pink-100 px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-rose-500 flex items-center justify-center">
              <Sparkles size={20} className="text-white"/>
            </div>
            <div>
              <h1 className="font-extrabold text-gray-800">Basic Crochet</h1>
              <p className="text-xs text-gray-400">Admin Dashboard · Order Coordinator: Jaymark Erojo</p>
            </div>
          </div>
          <button onClick={onLogout} className="flex items-center gap-2 text-sm text-gray-500 hover:text-red-500 transition-colors px-3 py-2 rounded-xl hover:bg-red-50">
            <LogOut size={16}/> Logout
          </button>
        </div>

        <div className="max-w-6xl mx-auto px-4 py-6">
          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            {stats.map(s => (
              <div key={s.label} className="bg-white rounded-2xl p-4 shadow-sm border border-pink-50">
                <div className={`w-10 h-10 rounded-xl ${s.color} flex items-center justify-center mb-3`}>
                  <s.icon size={20}/>
                </div>
                <p className="text-2xl font-extrabold text-gray-800">{s.value}</p>
                <p className="text-xs text-gray-400">{s.label}</p>
              </div>
            ))}
          </div>

          {/* Schedule Conflicts Alert */}
          {Object.entries(dateGroups).filter(([,ids])=>ids.length>1).length > 0 && (
            <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 mb-6 flex gap-3">
              <AlertCircle size={20} className="text-amber-500 flex-shrink-0 mt-0.5"/>
              <div>
                <p className="text-sm font-bold text-amber-700">Delivery Schedule Conflicts Detected</p>
                {Object.entries(dateGroups).filter(([,ids])=>ids.length>1).map(([date,ids])=>(
                  <p key={date} className="text-xs text-amber-600 mt-1">
                    <strong>{date}</strong>: {ids.length} orders on the same date — {ids.join(", ")}
                  </p>
                ))}
              </div>
            </div>
          )}

          {/* Table */}
          <div className="bg-white rounded-2xl shadow-sm border border-pink-50 overflow-hidden">
            <div className="px-6 py-4 border-b border-pink-50 flex flex-wrap gap-3 items-center">
              <div className="flex-1 min-w-48 relative">
                <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"/>
                <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search by name, ID, district..."
                  className="w-full pl-9 pr-4 py-2 text-sm border border-pink-200 rounded-xl bg-pink-50 focus:outline-none focus:ring-2 focus:ring-pink-300"/>
              </div>
              <select value={filterStatus} onChange={e=>setFilterStatus(e.target.value)}
                className="text-sm border border-pink-200 rounded-xl px-3 py-2 bg-pink-50 focus:outline-none focus:ring-2 focus:ring-pink-300">
                {statuses.map(s=><option key={s}>{s}</option>)}
              </select>
            </div>

            {filtered.length === 0 ? (
              <div className="py-16 text-center">
                <Package size={48} className="mx-auto text-pink-200 mb-3"/>
                <p className="text-gray-400 text-sm">No orders found</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-pink-50 text-left">
                      {["Txn ID","Customer","Delivery Date","District","Items","Total","Payment","Status","Action"].map(h=>(
                        <th key={h} className="px-4 py-3 text-xs font-bold text-gray-500 uppercase tracking-wide whitespace-nowrap">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {filtered.map((order, i) => (
                      <tr key={order.id} className={`border-t border-pink-50 hover:bg-pink-50/50 transition-colors ${i%2===0?'':'bg-gray-50/30'}`}>
                        <td className="px-4 py-3 font-bold text-rose-500 whitespace-nowrap">{order.id}</td>
                        <td className="px-4 py-3 whitespace-nowrap">
                          <p className="font-semibold text-gray-800">{order.customer.name}</p>
                          <p className="text-xs text-gray-400">{order.customer.phone}</p>
                        </td>
                        <td className="px-4 py-3 whitespace-nowrap">
                          <span className={`text-xs font-semibold ${dateGroups[order.delivery.date]?.length>1?'text-amber-600':''}`}>
                            {order.delivery.date}
                            {dateGroups[order.delivery.date]?.length>1 && <span className="ml-1">⚠️</span>}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-xs text-gray-600">{order.delivery.district}</td>
                        <td className="px-4 py-3 text-xs text-gray-500">{order.items.length} item{order.items.length!==1?'s':''}</td>
                        <td className="px-4 py-3 font-bold text-rose-500">₱{order.total}</td>
                        <td className="px-4 py-3">
                          <select value={order.payment.status} onChange={e=>updatePayment(order.id,e.target.value)}
                            className={`text-xs px-2 py-1 rounded-lg border font-semibold focus:outline-none ${order.payment.status==='Paid'?'bg-green-50 border-green-200 text-green-700':'bg-yellow-50 border-yellow-200 text-yellow-700'}`}>
                            <option>Pending</option>
                            <option>Paid</option>
                            <option>Refunded</option>
                          </select>
                        </td>
                        <td className="px-4 py-3">
                          <select value={order.status} onChange={e=>updateStatus(order.id,e.target.value)}
                            className={`text-xs px-2 py-1 rounded-lg border font-semibold focus:outline-none ${statusColors[order.status]||''}`}>
                            {statuses.slice(1).map(s=><option key={s}>{s}</option>)}
                          </select>
                        </td>
                        <td className="px-4 py-3">
                          <button onClick={()=>setSelected(order)} className="text-xs text-rose-500 hover:text-rose-700 font-semibold hover:underline">
                            View
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>

        {/* Order Detail Modal */}
        {selected && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
            <div className="bg-white rounded-3xl w-full max-w-md max-h-[90vh] overflow-y-auto shadow-2xl">
              <div className="sticky top-0 bg-white rounded-t-3xl px-6 pt-6 pb-4 border-b border-pink-100 flex items-center justify-between z-10">
                <div>
                  <h2 className="text-xl font-extrabold text-gray-800">Order {selected.id}</h2>
                  <p className="text-xs text-gray-400">{new Date(selected.createdAt).toLocaleString()}</p>
                </div>
                <button onClick={()=>setSelected(null)} className="p-2 rounded-full bg-pink-50 hover:bg-pink-100 transition-colors">
                  <X size={18} className="text-gray-600"/>
                </button>
              </div>
              <div className="px-6 py-4 space-y-4 text-sm">
                <div className="bg-pink-50 rounded-2xl p-4 space-y-1">
                  <p className="text-xs font-bold text-gray-400 uppercase tracking-wide mb-2">Customer</p>
                  <p className="font-bold text-gray-800">{selected.customer.name}</p>
                  <p className="text-gray-500">{selected.customer.phone}</p>
                  {selected.customer.email && <p className="text-gray-500">{selected.customer.email}</p>}
                </div>
                <div className="bg-pink-50 rounded-2xl p-4 space-y-1">
                  <p className="text-xs font-bold text-gray-400 uppercase tracking-wide mb-2">Delivery</p>
                  <p className="font-semibold text-gray-800">{selected.delivery.date}</p>
                  <p className="text-gray-500">{selected.delivery.district}, Cebu City</p>
                  {selected.delivery.street && <p className="text-gray-500">{selected.delivery.street}</p>}
                </div>
                <div className="bg-pink-50 rounded-2xl p-4">
                  <p className="text-xs font-bold text-gray-400 uppercase tracking-wide mb-2">Items</p>
                  {selected.items.map(i=>(
                    <div key={i.cartId} className="flex justify-between py-1 border-b border-pink-100 last:border-0">
                      <span className="text-gray-700">{i.name}{i.selectedColor?` (${i.selectedColor})`:''} ×{i.qty}</span>
                      <span className="font-semibold text-gray-800">₱{i.price*i.qty}</span>
                    </div>
                  ))}
                  <div className="flex justify-between mt-2 font-extrabold text-gray-800">
                    <span>Total</span><span className="text-rose-500">₱{selected.total}</span>
                  </div>
                </div>
                {selected.notes && (
                  <div className="bg-amber-50 rounded-2xl p-4">
                    <p className="text-xs font-bold text-gray-400 uppercase tracking-wide mb-1">Notes</p>
                    <p className="text-gray-600">{selected.notes}</p>
                  </div>
                )}
              </div>
              <div className="px-6 pb-6">
                <button onClick={()=>setSelected(null)} className="w-full bg-rose-500 hover:bg-rose-600 text-white font-bold py-3 rounded-2xl transition-colors">
                  Close
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  // ─── ADMIN LOGIN ──────────────────────────────────────────────────────────────
  function AdminLogin({ onLogin }) {
    const [pw, setPw] = useState("");
    const [show, setShow] = useState(false);
    const [error, setError] = useState(false);

    function handleLogin() {
      if (pw === ADMIN_PASSWORD) { onLogin(); }
      else { setError(true); setTimeout(()=>setError(false), 2000); }
    }

    return (
      <div className="min-h-screen bg-gradient-to-br from-pink-50 via-rose-50 to-pink-100 flex items-center justify-center p-4">
        <div className="bg-white rounded-3xl p-8 w-full max-w-sm shadow-xl border border-pink-100">
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-rose-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Shield size={32} className="text-white"/>
            </div>
            <h1 className="text-2xl font-extrabold text-gray-800">Admin Access</h1>
            <p className="text-sm text-gray-400 mt-1">Basic Crochet Order Management</p>
          </div>
          <div className="space-y-4">
            <div className="relative">
              <input type={show?"text":"password"} placeholder="Enter admin password" value={pw}
                onChange={e=>{setPw(e.target.value);setError(false);}}
                onKeyDown={e=>e.key==="Enter"&&handleLogin()}
                className={`w-full border-2 ${error?'border-red-400':'border-pink-200'} rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-pink-300 bg-pink-50 pr-10`}/>
              <button onClick={()=>setShow(!show)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                {show ? <EyeOff size={18}/> : <Eye size={18}/>}
              </button>
            </div>
            {error && <p className="text-xs text-red-400 flex items-center gap-1"><AlertCircle size={12}/>Incorrect password</p>}
            <button onClick={handleLogin} className="w-full bg-rose-500 hover:bg-rose-600 text-white font-bold py-3 rounded-xl transition-colors">
              Login
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ─── MAIN APP ─────────────────────────────────────────────────────────────────
  export default function App() {
    const [view, setView] = useState("shop"); // shop | admin | adminLogin
    const [cart, setCart] = useState([]);
    const [cartOpen, setCartOpen] = useState(false);
    const [activeCategory, setActiveCategory] = useState("All");
    const [searchTerm, setSearchTerm] = useState("");
    const [adminAuth, setAdminAuth] = useState(false);

    const categories = ["All", ...Array.from(new Set(PRODUCTS.map(p=>p.category)))];

    const filtered = PRODUCTS.filter(p => {
      const matchCat = activeCategory === "All" || p.category === activeCategory;
      const matchSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase());
      return matchCat && matchSearch;
    });

    function addToCart(product) {
      setCart(prev => {
        const key = product.id + "-" + (product.selectedColor || "default");
        const existing = prev.find(i => i.cartId === key);
        if (existing) return prev.map(i => i.cartId === key ? { ...i, qty: i.qty + 1 } : i);
        return [...prev, { ...product, cartId: key, qty: 1 }];
      });
    }

    function updateQty(cartId, delta) {
      setCart(prev => prev.map(i => i.cartId === cartId
        ? { ...i, qty: Math.max(1, i.qty + delta) } : i));
    }

    function removeItem(cartId) {
      setCart(prev => prev.filter(i => i.cartId !== cartId));
    }

    function handlePlaceOrder() {
      setCart([]);
    }

    const cartCount = cart.reduce((s, i) => s + i.qty, 0);

    // Admin routing
    if (view === "adminLogin") {
      return <AdminLogin onLogin={()=>{ setAdminAuth(true); setView("admin"); }}/>;
    }
    if (view === "admin" && adminAuth) {
      return <AdminDashboard onLogout={()=>{ setAdminAuth(false); setView("shop"); }}/>;
    }

    return (
      <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-rose-50">
        {/* ── HEADER ── */}
        <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-pink-100 shadow-sm">
          <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-rose-400 to-pink-500 flex items-center justify-center shadow-md">
                <Heart size={20} className="text-white fill-white"/>
              </div>
              <div>
                <h1 className="font-extrabold text-gray-800 text-lg leading-tight">Basic Crochet</h1>
                <p className="text-xs text-gray-400 leading-none">Handmade with love 🧶</p>
              </div>
            </div>

            <div className="flex-1 max-w-sm hidden sm:block">
              <div className="relative">
                <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"/>
                <input value={searchTerm} onChange={e=>setSearchTerm(e.target.value)} placeholder="Search products..."
                  className="w-full pl-9 pr-4 py-2 text-sm border border-pink-200 rounded-xl bg-pink-50 focus:outline-none focus:ring-2 focus:ring-pink-300"/>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button onClick={()=>setView("adminLogin")}
                className="text-xs text-gray-400 hover:text-rose-500 transition-colors px-3 py-2 rounded-xl hover:bg-pink-50 hidden sm:block">
                Admin
              </button>
              <button onClick={()=>setCartOpen(true)} className="relative p-3 bg-rose-500 hover:bg-rose-600 text-white rounded-2xl transition-colors shadow-md">
                <ShoppingCart size={20}/>
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-amber-400 text-white text-xs font-extrabold rounded-full flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </button>
            </div>
          </div>
        </header>

        {/* ── HERO ── */}
        <div className="max-w-6xl mx-auto px-4 py-10 text-center">
          <div className="inline-flex items-center gap-2 bg-pink-100 text-rose-600 text-xs font-bold px-4 py-2 rounded-full mb-4">
            <Sparkles size={12}/> Pre-Order System · Cebu City Delivery
          </div>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-gray-800 mb-3 leading-tight">
            Handcrafted with<br/>
            <span className="text-rose-500">love &amp; crochet</span> 🧶
          </h2>
          <p className="text-gray-500 text-sm max-w-md mx-auto">Adorable crochet keychains, flowers &amp; more. Every piece made to order — minimum 2 days preparation.</p>
        </div>

        {/* ── CATEGORIES ── */}
        <div className="max-w-6xl mx-auto px-4 mb-6">
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
            {categories.map(c=>(
              <button key={c} onClick={()=>setActiveCategory(c)}
                className={`flex-shrink-0 text-sm font-semibold px-4 py-2 rounded-xl transition-all ${
                  activeCategory===c ? "bg-rose-500 text-white shadow-md" : "bg-white text-gray-600 border border-pink-200 hover:border-rose-300 hover:text-rose-500"
                }`}>
                {c}
              </button>
            ))}
          </div>
        </div>

        {/* ── MOBILE SEARCH ── */}
        <div className="max-w-6xl mx-auto px-4 mb-6 sm:hidden">
          <div className="relative">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"/>
            <input value={searchTerm} onChange={e=>setSearchTerm(e.target.value)} placeholder="Search products..."
              className="w-full pl-9 pr-4 py-3 text-sm border border-pink-200 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-pink-300 shadow-sm"/>
          </div>
        </div>

        {/* ── PRODUCT GRID ── */}
        <div className="max-w-6xl mx-auto px-4 pb-24">
          {filtered.length === 0 ? (
            <div className="py-20 text-center">
              <p className="text-gray-400">No products found for "{searchTerm}"</p>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
              {filtered.map(p => <ProductCard key={p.id} product={p} onAddToCart={addToCart}/>)}
            </div>
          )}
        </div>

        {/* ── FLOATING ADMIN BUTTON (mobile) ── */}
        <div className="fixed bottom-6 left-6 sm:hidden z-30">
          <button onClick={()=>setView("adminLogin")}
            className="bg-white text-gray-500 text-xs font-semibold px-4 py-2 rounded-xl shadow-lg border border-pink-200">
            Admin
          </button>
        </div>

        {/* ── CART MODAL ── */}
        {cartOpen && (
          <CartModal
            cart={cart}
            onClose={()=>setCartOpen(false)}
            onUpdateQty={updateQty}
            onRemove={removeItem}
            onPlaceOrder={handlePlaceOrder}
          />
        )}
      </div>
    );
  }