"use client";
import React, { useState, useEffect } from "react";

const AI_MXIK = [
  { keys: ["non", "buxanka", "patir", "lepeshka"], mxik: "10711001001000000", label: "Non mahsulotlari (QQS 0%)" },
  { keys: ["cola", "kola", "pepsi", "suv", "fanta", "sharbat"], mxik: "11042001002000000", label: "Ichimliklar (QQS 12%)" },
  { keys: ["sut", "qatiq", "kefir", "qaymoq", "tvorog"], mxik: "10511001001000000", label: "Sut mahsulotlari (QQS 12%)" },
  { keys: ["shokolad", "konfet", "pechenye", "tort"], mxik: "10731002003000000", label: "Qandolat (QQS 12%)" },
  { keys: ["yog", "moy", "un", "shakar", "guruch"], mxik: "10612001001000000", label: "Oziq-ovqat (QQS 12%)" },
];

const Icon = ({ name }: { name: string }) => {
  const props = { width: 18, height: 18, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  switch (name) {
    case "HOME": return <svg {...props}><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>;
    case "POS": return <svg {...props}><rect x="2" y="4" width="20" height="16" rx="2"/><line x1="2" y1="10" x2="22" y2="10"/></svg>;
    case "RECEIVE": return <svg {...props}><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>;
    case "STOCK": return <svg {...props}><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/></svg>;
    case "SUPPLIERS": return <svg {...props}><rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg>;
    case "PRODUCTS": return <svg {...props}><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/></svg>;
    case "DEBTS": return <svg {...props}><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>;
    default: return <svg {...props}><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>;
  }
};

const NAV = [
  { id: "HOME", label: "Bosh sahifa" },
  { id: "POS", label: "Kassa" },
  { id: "RECEIVE", label: "Qabulxona" },
  { id: "STOCK", label: "Omborxona" },
  { id: "SUPPLIERS", label: "Ta'minotchi" },
  { id: "PRODUCTS", label: "Mahsulotlar" },
  { id: "DEBTS", label: "Qarz daftari" },
  { id: "HISTORY", label: "Savdo tarixi" },
];

export default function O1onEnterprise() {
  const [tab, setTab] = useState("HOME");
  const [products, setProducts] = useState([
    { id: "1", name: "Non (Buxanka)", mxik: "10711001001000000", cost: 2800, price: 3500, stock: 50 },
    { id: "2", name: "Coca-Cola 1.5L", mxik: "11042001002000000", cost: 11500, price: 14000, stock: 30 },
    { id: "3", name: "Sut 1L (Musaffo)", mxik: "10511001001000000", cost: 9500, price: 12000, stock: 20 },
    { id: "4", name: "Shokolad Alpen Gold", mxik: "10731002003000000", cost: 12500, price: 15500, stock: 25 },
  ]);
  const [suppliers, setSuppliers] = useState([
    { id: "s1", name: "Toshkent Non Zavodi MCHJ", phone: "+998 90 123 45 67", tin: "305412890" },
    { id: "s2", name: "Coca-Cola Bottlers Uzbekistan", phone: "+998 71 200 00 00", tin: "201845120" },
  ]);
  const [incomes, setIncomes] = useState<any[]>([]);
  const [debts, setDebts] = useState([
    { id: "d1", client: "Azizbek Karimov", phone: "+998 93 555 44 33", amount: 45000, date: "28.11.2026" },
  ]);
  const [receipts, setReceipts] = useState<any[]>([]);
  const [cart, setCart] = useState<any[]>([]);
  const [search, setSearch] = useState("");
  const [qrModal, setQrModal] = useState<any>(null);

  const [pName, setPName] = useState("");
  const [pCost, setPCost] = useState("");
  const [pPrice, setPPrice] = useState("");
  const [pMxik, setPMxik] = useState("10711001001000000");
  const [aiHint, setAiHint] = useState("AI-MXIK: Tovar nomini kiriting");

  const [recProdId, setRecProdId] = useState("1");
  const [recSupId, setRecSupId] = useState("s1");
  const [recQty, setRecQty] = useState("");

  const [supName, setSupName] = useState("");
  const [supPhone, setSupPhone] = useState("");
  const [supTin, setSupTin] = useState("");

  const [debtClient, setDebtClient] = useState("");
  const [debtPhone, setDebtPhone] = useState("");
  const [debtAmount, setDebtAmount] = useState("");

  useEffect(() => {
    const load = (k: string, fn: any) => { const v = localStorage.getItem(k); if (v) fn(JSON.parse(v)); };
    load("ent_p", setProducts); load("ent_r", setReceipts); load("ent_s", setSuppliers); load("ent_d", setDebts); load("ent_i", setIncomes);
  }, []);
  const sync = (p = products, r = receipts, s = suppliers, d = debts, i = incomes) => {
    localStorage.setItem("ent_p", JSON.stringify(p));
    localStorage.setItem("ent_r", JSON.stringify(r));
    localStorage.setItem("ent_s", JSON.stringify(s));
    localStorage.setItem("ent_d", JSON.stringify(d));
    localStorage.setItem("ent_i", JSON.stringify(i));
  };

  const onNameType = (val: string) => {
    setPName(val);
    const f = AI_MXIK.find((i) => i.keys.some((k) => val.toLowerCase().includes(k)));
    if (f) { setPMxik(f.mxik); setAiHint("AI aniqladi: " + f.label); }
    else { setAiHint("Standart MXIK kodi biriktirildi"); }
  };

  const addProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!pName || !pPrice) return;
    const upd = [{ id: Date.now().toString(), name: pName, mxik: pMxik, cost: Number(pCost || 0), price: Number(pPrice), stock: 0 }, ...products];
    setProducts(upd); sync(upd);
    setPName(""); setPCost(""); setPPrice("");
    setTab("STOCK");
  };

  const receiveGoods = (e: React.FormEvent) => {
    e.preventDefault();
    const qty = Number(recQty);
    if (!qty || qty <= 0) return;
    const prod = products.find((p) => p.id === recProdId);
    const sup = suppliers.find((s) => s.id === recSupId);
    const updP = products.map((p) => (p.id === recProdId ? { ...p, stock: p.stock + qty } : p));
    const doc = { id: Date.now(), product: prod?.name, supplier: sup?.name || "Noma'lum", qty, sum: (prod?.cost || 0) * qty, date: new Date().toLocaleString() };
    const updI = [doc, ...incomes];
    setProducts(updP); setIncomes(updI); sync(updP, receipts, suppliers, debts, updI);
    setRecQty("");
  };

  const addSupplier = (e: React.FormEvent) => {
    e.preventDefault();
    if (!supName) return;
    const upd = [{ id: Date.now().toString(), name: supName, phone: supPhone, tin: supTin }, ...suppliers];
    setSuppliers(upd); sync(products, receipts, upd, debts, incomes);
    setSupName(""); setSupPhone(""); setSupTin("");
  };

  const addDebt = (e: React.FormEvent) => {
    e.preventDefault();
    if (!debtClient || !debtAmount) return;
    const upd = [{ id: Date.now().toString(), client: debtClient, phone: debtPhone, amount: Number(debtAmount), date: new Date().toLocaleDateString() }, ...debts];
    setDebts(upd); sync(products, receipts, suppliers, upd, incomes);
    setDebtClient(""); setDebtPhone(""); setDebtAmount("");
  };

  const closeDebt = (id: string) => {
    const upd = debts.filter((d) => d.id !== id);
    setDebts(upd); sync(products, receipts, suppliers, upd, incomes);
  };

  const addCart = (p: any) => {
    setCart((prev) => {
      const ex = prev.find((i) => i.id === p.id);
      if (ex) return prev.map((i) => (i.id === p.id ? { ...i, qty: i.qty + 1 } : i));
      return [...prev, { ...p, qty: 1 }];
    });
  };

  const updateCartQty = (id: string, delta: number) => {
    setCart((prev) => prev.map((i) => (i.id === id ? { ...i, qty: i.qty + delta } : i)).filter((i) => i.qty > 0));
  };

  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const profit = cart.reduce((s, i) => s + (i.price - (i.cost || 0)) * i.qty, 0);

  const finalizeSale = (type: "NAQD" | "KARTA" | "NASIYA") => {
    if (!cart.length) return;
    const sign = Math.floor(100000000000 + Math.random() * 900000000000).toString();
    const rec = { id: Date.now(), total, profit, type, sign, date: new Date().toLocaleString(), items: cart, qr: `https://soliq.uz{Date.now()}&s=${total}&fp=${sign}` };
    const updR = [rec, ...receipts];
    const updP = products.map((p) => {
      const c = cart.find((x) => x.id === p.id);
      return c ? { ...p, stock: Math.max(0, p.stock - c.qty) } : p;
    });
    let updD = debts;
    if (type === "NASIYA") {
      const name = prompt("Mijoz F.I.Sh:") || "Mijoz";
      updD = [{ id: Date.now().toString(), client: name, phone: "", amount: total, date: new Date().toLocaleDateString() }, ...debts];
      setDebts(updD);
    }
    setReceipts(updR); setProducts(updP); sync(updP, updR, suppliers, updD, incomes);
    setQrModal(rec); setCart([]);
  };

  const totalRevenue = receipts.reduce((s, r) => s + r.total, 0);
  const totalProfit = receipts.reduce((s, r) => s + (r.profit || 0), 0);
  const stockCapital = products.reduce((s, p) => s + p.cost * p.stock, 0);
  const debtCapital = debts.reduce((s, d) => s + d.amount, 0);

  const card = { background: "#0b1120", border: "1px solid #1e293b", borderRadius: "14px", padding: "14px", marginBottom: "12px" };
  const input = { width: "100%", padding: "11px 12px", borderRadius: "10px", background: "#050811", border: "1px solid #334155", color: "#f8fafc", marginBottom: "8px", boxSizing: "border-box" as const, fontSize: "13px", outline: "none" };
  return (
    <div style={{ background: "#030712", color: "#f8fafc", minHeight: "100vh", padding: "14px", fontFamily: "Inter, system-ui, sans-serif", maxWidth: "480px", margin: "0 auto" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px 14px", background: "#0b1120", border: "1px solid #1e293b", borderRadius: "16px", marginBottom: "12px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <svg width="34" height="34" viewBox="0 0 36 36" fill="none">
            <rect width="36" height="36" rx="10" fill="#10b981" fillOpacity="0.15" stroke="#10b981" strokeWidth="1.5" />
            <path d="M19.5 7L10.5 19.5H18L16.5 29L25.5 16.5H18L19.5 7Z" fill="#10b981" />
          </svg>
          <div>
            <div style={{ fontWeight: 800, fontSize: "16px", letterSpacing: "0.8px", color: "#fff" }}>O1ON <span style={{ color: "#10b981" }}>CORE</span></div>
            <div style={{ fontSize: "10px", color: "#64748b" }}>Savdo — bir soniyada, nazorat — har soniyada</div>
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "6px", background: "#064e3b", color: "#34d399", padding: "4px 10px", borderRadius: "6px", fontSize: "10px", fontWeight: 700 }}>
          <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#34d399" }} /> OFD ACTIVE
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "6px", marginBottom: "14px" }}>
        {NAV.map((n) => {
          const active = tab === n.id;
          return (
            <button key={n.id} onClick={() => setTab(n.id)} style={{ padding: "10px 4px", borderRadius: "12px", border: active ? "1px solid #10b981" : "1px solid #1e293b", background: active ? "#064e3b" : "#0b1120", color: active ? "#34d399" : "#94a3b8", cursor: "pointer", display: "flex", flexDirection: "column", alignItems: "center", gap: "5px" }}>
              <Icon name={n.id} />
              <span style={{ fontSize: "10px", fontWeight: 600 }}>{n.label}</span>
            </button>
          );
        })}
      </div>

      {tab === "HOME" && (
        <div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px", marginBottom: "12px" }}>
            <div style={card}><div style={{ fontSize: "11px", color: "#64748b", textTransform: "uppercase" }}>Umumiy tushum</div><div style={{ fontSize: "17px", fontWeight: 800, color: "#fff", marginTop: "4px" }}>{totalRevenue.toLocaleString()} UZS</div></div>
            <div style={card}><div style={{ fontSize: "11px", color: "#64748b", textTransform: "uppercase" }}>Sof foyda</div><div style={{ fontSize: "17px", fontWeight: 800, color: "#10b981", marginTop: "4px" }}>+{totalProfit.toLocaleString()} UZS</div></div>
            <div style={card}><div style={{ fontSize: "11px", color: "#64748b", textTransform: "uppercase" }}>Ombor kapitali</div><div style={{ fontSize: "17px", fontWeight: 800, color: "#38bdf8", marginTop: "4px" }}>{stockCapital.toLocaleString()} UZS</div></div>
            <div style={card}><div style={{ fontSize: "11px", color: "#64748b", textTransform: "uppercase" }}>Nasiya qarzlar</div><div style={{ fontSize: "17px", fontWeight: 800, color: "#f87171", marginTop: "4px" }}>{debtCapital.toLocaleString()} UZS</div></div>
          </div>
          <button onClick={() => setTab("POS")} style={{ width: "100%", padding: "14px", borderRadius: "12px", border: "none", background: "#10b981", color: "#022c22", fontWeight: 800, fontSize: "14px", cursor: "pointer" }}>KASSA TERMINALINI OCHISH</button>
        </div>
      )}

      {tab === "POS" && (
        <div>
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Tovar nomi yoki MXIK bo'yicha qidiruv..." style={input} />
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px", marginBottom: "12px" }}>
            {products.filter((p) => p.name.toLowerCase().includes(search.toLowerCase())).map((p) => (
              <div key={p.id} onClick={() => addCart(p)} style={{ ...card, marginBottom: 0, cursor: "pointer" }}>
                <div style={{ fontWeight: 700, fontSize: "13px" }}>{p.name}</div>
                <div style={{ color: "#10b981", fontWeight: 800, fontSize: "14px", marginTop: "4px" }}>{p.price.toLocaleString()} UZS</div>
                <div style={{ fontSize: "10px", color: "#64748b", marginTop: "4px" }}>Qoldiq: {p.stock} dona</div>
              </div>
            ))}
          </div>
          <div style={card}>
            <div style={{ fontSize: "11px", color: "#64748b", fontWeight: 700, marginBottom: "8px", textTransform: "uppercase" }}>Joriy chek ({cart.length})</div>
            {cart.map((i) => (
              <div key={i.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "8px 0", borderBottom: "1px solid #1e293b", fontSize: "13px" }}>
                <div><div style={{ fontWeight: 600 }}>{i.name}</div><div style={{ fontSize: "11px", color: "#64748b" }}>{i.price.toLocaleString()} x {i.qty}</div></div>
                <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                  <button onClick={() => updateCartQty(i.id, -1)} style={{ width: 26, height: 26, borderRadius: 6, border: "1px solid #334155", background: "#050811", color: "#fff" }}>-</button>
                  <b>{i.qty}</b>
                  <button onClick={() => updateCartQty(i.id, 1)} style={{ width: 26, height: 26, borderRadius: 6, border: "1px solid #334155", background: "#050811", color: "#fff" }}>+</button>
                </div>
              </div>
            ))}
            <div style={{ display: "flex", justifyContent: "space-between", marginTop: "12px", fontSize: "17px", fontWeight: 800 }}>
              <span>Jami to‘lov:</span><span style={{ color: "#10b981" }}>{total.toLocaleString()} UZS</span>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "6px", marginTop: "12px" }}>
              <button onClick={() => finalizeSale("NAQD")} style={{ padding: "12px", borderRadius: "10px", border: "none", background: "#10b981", color: "#022c22", fontWeight: 800, fontSize: "12px" }}>NAQD</button>
              <button onClick={() => finalizeSale("KARTA")} style={{ padding: "12px", borderRadius: "10px", border: "none", background: "#3b82f6", color: "#fff", fontWeight: 800, fontSize: "12px" }}>KARTA</button>
              <button onClick={() => finalizeSale("NASIYA")} style={{ padding: "12px", borderRadius: "10px", border: "none", background: "#f59e0b", color: "#000", fontWeight: 800, fontSize: "12px" }}>NASIYA</button>
            </div>
          </div>
        </div>
      )}
      {tab === "RECEIVE" && (
        <div>
          <form onSubmit={receiveGoods} style={card}>
            <div style={{ fontWeight: 700, fontSize: "14px", marginBottom: "10px" }}>Yangi kirim hujjati (Prixod)</div>
            <select value={recSupId} onChange={(e) => setRecSupId(e.target.value)} style={input}>{suppliers.map((s) => <option key={s.id} value={s.id}>Ta'minotchi: {s.name}</option>)}</select>
            <select value={recProdId} onChange={(e) => setRecProdId(e.target.value)} style={input}>{products.map((p) => <option key={p.id} value={p.id}>{p.name} (Qoldiq: {p.stock})</option>)}</select>
            <input type="number" value={recQty} onChange={(e) => setRecQty(e.target.value)} placeholder="Kirim miqdori (dona)" style={input} required />
            <button type="submit" style={{ width: "100%", padding: "12px", borderRadius: "10px", border: "none", background: "#10b981", color: "#022c22", fontWeight: 800 }}>KIRIMNI TASDIQLASH</button>
          </form>
          {incomes.length > 0 && (
            <div style={card}>
              <div style={{ fontSize: "11px", color: "#64748b", marginBottom: "8px", fontWeight: 700 }}>OXIRGI KIRIMLAR</div>
              {incomes.map((inc) => (
                <div key={inc.id} style={{ padding: "8px 0", borderBottom: "1px solid #1e293b", fontSize: "12px" }}>
                  <b>{inc.product} (+{inc.qty})</b> — {inc.supplier}
                  <div style={{ color: "#64748b", fontSize: "10px" }}>{inc.date} | Summa: {inc.sum.toLocaleString()} UZS</div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {tab === "STOCK" && (
        <div style={card}>
          <div style={{ fontWeight: 700, fontSize: "14px", marginBottom: "10px" }}>Ombor qoldiqlari va narxlar</div>
          {products.map((p) => (
            <div key={p.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 0", borderBottom: "1px solid #1e293b", fontSize: "13px" }}>
              <div><b>{p.name}</b><div style={{ fontSize: "11px", color: "#64748b" }}>Tannarx: {p.cost.toLocaleString()} | Sotuv: {p.price.toLocaleString()}</div></div>
              <span style={{ padding: "4px 10px", borderRadius: "6px", fontSize: "11px", fontWeight: 800, background: p.stock < 10 ? "rgba(239,68,68,0.15)" : "rgba(16,185,129,0.15)", color: p.stock < 10 ? "#f87171" : "#34d399" }}>{p.stock} dona</span>
            </div>
          ))}
        </div>
      )}

      {tab === "SUPPLIERS" && (
        <div>
          <form onSubmit={addSupplier} style={card}>
            <div style={{ fontWeight: 700, fontSize: "14px", marginBottom: "10px" }}>Ta’minotchi qo‘shish</div>
            <input value={supName} onChange={(e) => setSupName(e.target.value)} placeholder="Korxona nomi (MCHJ / YaTT)" style={input} required />
            <input value={supTin} onChange={(e) => setSupTin(e.target.value)} placeholder="STIR (INN) 9 raqam" style={input} />
            <input value={supPhone} onChange={(e) => setSupPhone(e.target.value)} placeholder="Telefon raqami" style={input} />
            <button type="submit" style={{ width: "100%", padding: "12px", borderRadius: "10px", border: "none", background: "#3b82f6", color: "#fff", fontWeight: 800 }}>SAQLASH</button>
          </form>
          <div style={card}>
            {suppliers.map((s) => (
              <div key={s.id} style={{ padding: "10px 0", borderBottom: "1px solid #1e293b", fontSize: "13px" }}>
                <b>{s.name}</b><div style={{ fontSize: "11px", color: "#64748b" }}>STIR: {s.tin || "—"} | Tel: {s.phone}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === "PRODUCTS" && (
        <form onSubmit={addProduct} style={card}>
          <div style={{ fontWeight: 700, fontSize: "14px", marginBottom: "10px" }}>Yangi nomenklatura yaratish</div>
          <input value={pName} onChange={(e) => onNameType(e.target.value)} placeholder="Mahsulot nomi" style={input} required />
          <div style={{ fontSize: "11px", color: "#38bdf8", marginBottom: "8px", padding: "8px", background: "rgba(56,189,248,0.08)", borderRadius: "8px" }}>{aiHint}</div>
          <input value={pMxik} onChange={(e) => setPMxik(e.target.value)} placeholder="17 xonali MXIK kodi" style={input} required />
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px" }}>
            <input type="number" value={pCost} onChange={(e) => setPCost(e.target.value)} placeholder="Kirim tannarxi" style={input} required />
            <input type="number" value={pPrice} onChange={(e) => setPPrice(e.target.value)} placeholder="Sotuv narxi" style={input} required />
          </div>
          <button type="submit" style={{ width: "100%", padding: "12px", borderRadius: "10px", border: "none", background: "#10b981", color: "#022c22", fontWeight: 800 }}>KATALOGGA QO‘SHISH</button>
        </form>
      )}

      {tab === "DEBTS" && (
        <div>
          <form onSubmit={addDebt} style={card}>
            <div style={{ fontWeight: 700, fontSize: "14px", marginBottom: "10px" }}>Nasiya / Qarz rasmiylashtirish</div>
            <input value={debtClient} onChange={(e) => setDebtClient(e.target.value)} placeholder="Mijoz F.I.Sh" style={input} required />
            <input value={debtPhone} onChange={(e) => setDebtPhone(e.target.value)} placeholder="Telefon raqami" style={input} />
            <input type="number" value={debtAmount} onChange={(e) => setDebtAmount(e.target.value)} placeholder="Qarz summasi (UZS)" style={input} required />
            <button type="submit" style={{ width: "100%", padding: "12px", borderRadius: "10px", border: "none", background: "#f59e0b", color: "#000", fontWeight: 800 }}>QARZNI YOZISH</button>
          </form>
          <div style={card}>
            {debts.map((d) => (
              <div key={d.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 0", borderBottom: "1px solid #1e293b", fontSize: "13px" }}>
                <div><b>{d.client}</b><div style={{ fontSize: "11px", color: "#f87171", fontWeight: 700 }}>{d.amount.toLocaleString()} UZS • {d.date}</div></div>
                <button onClick={() => closeDebt(d.id)} style={{ padding: "6px 10px", borderRadius: "8px", border: "1px solid #10b981", background: "transparent", color: "#10b981", fontSize: "11px", fontWeight: 700 }}>SO‘NDIRISH</button>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === "HISTORY" && (
        <div style={card}>
          <div style={{ fontWeight: 700, fontSize: "14px", marginBottom: "10px" }}>Fiskal cheklar reestri</div>
          {receipts.length === 0 ? <div style={{ color: "#64748b", fontSize: "12px" }}>Tranzaksiyalar mavjud emas</div> : receipts.map((r) => (
            <div key={r.id} onClick={() => setQrModal(r)} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 0", borderBottom: "1px solid #1e293b", fontSize: "13px", cursor: "pointer" }}>
              <div><b>{r.total.toLocaleString()} UZS</b> <span style={{ fontSize: "11px", color: "#94a3b8" }}>({r.type})</span><div style={{ fontSize: "10px", color: "#64748b" }}>FB: {r.sign} • {r.date}</div></div>
              <span style={{ color: "#10b981", fontSize: "11px", fontWeight: 700 }}>CHEK ↗</span>
            </div>
          ))}
        </div>
      )}

      {qrModal && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.88)", display: "flex", alignItems: "center", justifyContent: "center", padding: "18px", zIndex: 50 }}>
          <div style={{ background: "#fff", color: "#0f172a", padding: "22px", borderRadius: "16px", width: "100%", maxWidth: "330px", fontFamily: "monospace" }}>
            <div style={{ textAlign: "center", borderBottom: "1px dashed #94a3b8", paddingBottom: "10px", marginBottom: "10px" }}>
              <div style={{ fontWeight: 900, fontSize: "16px" }}>O1ON CORE MCHJ</div>
              <div style={{ fontSize: "11px" }}>STIR: 309887123 | FM: UZ2026O1ON</div>
              <div style={{ fontSize: "11px" }}>SOTUV CHEKI ({qrModal.type})</div>
            </div>
            {(qrModal.items || []).map((it: any) => (
              <div key={it.id} style={{ fontSize: "11px", marginBottom: "6px" }}>
                <div style={{ display: "flex", justifyContent: "space-between" }}><span>{it.name} x{it.qty}</span><b>{(it.price * it.qty).toLocaleString()}</b></div>
                <div style={{ fontSize: "9px", color: "#64748b" }}>MXIK: {it.mxik}</div>
              </div>
            ))}
            <div style={{ borderTop: "1px dashed #94a3b8", borderBottom: "1px dashed #94a3b8", padding: "10px 0", margin: "10px 0", display: "flex", justifyContent: "space-between", fontSize: "15px", fontWeight: 900 }}>
              <span>JAMI:</span><span>{qrModal.total.toLocaleString()} UZS</span>
            </div>
            <div style={{ fontSize: "10px", marginBottom: "12px" }}>
              <div>QQS (12%): {Math.round(qrModal.total * 12 / 112).toLocaleString()} UZS</div>
              <div>Fiskal belgi: {qrModal.sign}</div>
              <div>Vaqt: {qrModal.date}</div>
            </div>
            <img src={`https://qrserver.com{encodeURIComponent(qrModal.qr)}`} alt="OFD QR" style={{ display: "block", margin: "0 auto 14px auto" }} />
            <button onClick={() => setQrModal(null)} style={{ width: "100%", padding: "12px", borderRadius: "10px", border: "none", background: "#0f172a", color: "#fff", fontWeight: 700, fontFamily: "sans-serif" }}>YOPISH</button>
          </div>
        </div>
      )}
    </div>
  );
}
