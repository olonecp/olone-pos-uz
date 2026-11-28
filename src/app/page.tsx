"use client";
import React, { useState, useEffect } from "react";

const AI_MXIK = [
  { keys: ["non", "buxanka", "patir"], mxik: "10711001001000000", label: "Non mahsulotlari (QQS 0%)" },
  { keys: ["cola", "kola", "pepsi", "suv", "fanta"], mxik: "11042001002000000", label: "Ichimliklar (QQS 12%)" },
  { keys: ["sut", "qatiq", "kefir", "qaymoq"], mxik: "10511001001000000", label: "Sut mahsulotlari (QQS 12%)" },
  { keys: ["shokolad", "konfet", "pechenye"], mxik: "10731002003000000", label: "Qandolat (QQS 12%)" },
];

export default function OlonePOS() {
  const [tab, setTab] = useState<"POS" | "ADD" | "Z">("POS");
  const [products, setProducts] = useState([
    { id: "1", name: "Non (Buxanka)", mxik: "10711001001000000", price: 3500 },
    { id: "2", name: "Coca-Cola 1.5L", mxik: "11042001002000000", price: 14000 },
    { id: "3", name: "Sut 1L", mxik: "10511001001000000", price: 12000 },
    { id: "4", name: "Shokolad Alpen", mxik: "10731002003000000", price: 15500 },
  ]);
  const [cart, setCart] = useState<any[]>([]);
  const [receipts, setReceipts] = useState<any[]>([]);
  const [search, setSearch] = useState("");
  const [qrModal, setQrModal] = useState<any>(null);

  const [newName, setNewName] = useState("");
  const [newPrice, setNewPrice] = useState("");
  const [newMxik, setNewMxik] = useState("10711001001000000");
  const [aiHint, setAiHint] = useState("Tovar nomini yozing, AI MXIK topadi");

  useEffect(() => {
    const savedP = localStorage.getItem("olone_products");
    const savedR = localStorage.getItem("olone_receipts");
    if (savedP) setProducts(JSON.parse(savedP));
    if (savedR) setReceipts(JSON.parse(savedR));
  }, []);
  const handleNameInput = (val: string) => {
    setNewName(val);
    const found = AI_MXIK.find((i) => i.keys.some((k) => val.toLowerCase().includes(k)));
    if (found) {
      setNewMxik(found.mxik);
      setAiHint("✨ AI topdi: " + found.label);
    } else {
      setAiHint("🔍 Umumiy MXIK kodi");
    }
  };

  const addProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName || !newPrice) return;
    const updated = [{ id: Date.now().toString(), name: newName, mxik: newMxik, price: Number(newPrice) }, ...products];
    setProducts(updated);
    localStorage.setItem("olone_products", JSON.stringify(updated));
    setNewName("");
    setNewPrice("");
    setTab("POS");
  };

  const addToCart = (p: any, count = 1) => {
    setCart((prev) => {
      const ex = prev.find((i) => i.id === p.id);
      if (ex) return prev.map((i) => (i.id === p.id ? { ...i, qty: i.qty + count } : i));
      return [...prev, { ...p, qty: count }];
    });
  };

  const voiceOrder = () => {
    const SR = (window as any).webkitSpeechRecognition || (window as any).SpeechRecognition;
    if (!SR) return alert("Ovozli kassa bu brauzerda yo'q");
    const r = new SR();
    r.lang = "uz-UZ";
    r.onresult = (e: any) => {
      const txt = e.results.transcript.toLowerCase();
      let qty = txt.includes("ikki") || txt.includes("2") ? 2 : txt.includes("uch") || txt.includes("3") ? 3 : 1;
      const item = products.find((p) => txt.includes(p.name.toLowerCase().split(" ")));
      if (item) addToCart(item, qty);
      else setSearch(txt);
    };
    r.start();
  };

  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);

  const makeCheck = (type: "NAQD" | "KARTA") => {
    if (!cart.length) return;
    const sign = Math.floor(100000000000 + Math.random() * 900000000000).toString();
    const rec = {
      id: Date.now(),
      total,
      type,
      sign,
      date: new Date().toLocaleString(),
      qr: `https://soliq.uz{Date.now()}&s=${total}&fp=${sign}`,
    };
    const updated = [rec, ...receipts];
    setReceipts(updated);
    localStorage.setItem("olone_receipts", JSON.stringify(updated));
    setQrModal(rec);
    setCart([]);
  };

  const zTotal = receipts.reduce((s, r) => s + r.total, 0);
  return (
    <div style={{ background: "#060913", color: "#fff", minHeight: "100vh", padding: "16px", fontFamily: "system-ui, sans-serif", maxWidth: "460px", margin: "0 auto" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "14px" }}>
        <b style={{ fontSize: "20px", color: "#10b981" }}>⚡ OLONE POS</b>
        <span style={{ background: "#064e3b", color: "#34d399", padding: "5px 10px", borderRadius: "99px", fontSize: "11px" }}>● OFD LIVE</span>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "6px", background: "#0f172a", padding: "6px", borderRadius: "14px", marginBottom: "14px" }}>
        {[["POS", "💳 Kassa"], ["ADD", "➕ Tovar"], ["Z", "📊 Z-Hisobot"]].map(([k, label]) => (
          <button key={k} onClick={() => setTab(k as any)} style={{ padding: "10px", borderRadius: "10px", border: "none", fontWeight: 700, background: tab === k ? "#10b981" : "transparent", color: tab === k ? "#000" : "#94a3b8" }}>
            {label}
          </button>
        ))}
      </div>

      {tab === "POS" && (
        <>
          <div style={{ display: "flex", gap: "8px", marginBottom: "12px" }}>
            <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Qidirish..." style={{ flex: 1, padding: "12px", borderRadius: "12px", background: "#0f172a", border: "1px solid #334155", color: "#fff" }} />
            <button onClick={voiceOrder} style={{ padding: "0 16px", borderRadius: "12px", border: "none", background: "#6366f1", color: "#fff", fontSize: "18px" }}>🎙</button>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px", marginBottom: "14px" }}>
            {products.filter((p) => p.name.toLowerCase().includes(search.toLowerCase())).map((p) => (
              <div key={p.id} onClick={() => addToCart(p)} style={{ background: "#0f172a", padding: "12px", borderRadius: "14px", border: "1px solid #1e293b", cursor: "pointer" }}>
                <div style={{ fontWeight: 700, fontSize: "14px" }}>{p.name}</div>
                <div style={{ color: "#10b981", fontWeight: 800, marginTop: "4px" }}>{p.price.toLocaleString()} so‘m</div>
                <div style={{ fontSize: "10px", color: "#64748b", marginTop: "4px" }}>MXIK: {p.mxik}</div>
              </div>
            ))}
          </div>

          <div style={{ background: "#0f172a", padding: "14px", borderRadius: "16px", border: "1px solid #1e293b" }}>
            <div style={{ fontSize: "12px", color: "#94a3b8", marginBottom: "8px" }}>SAVAT ({cart.length})</div>
            {cart.map((i) => (
              <div key={i.id} style={{ display: "flex", justifyContent: "space-between", padding: "6px 0", fontSize: "13px", borderBottom: "1px solid #1e293b" }}>
                <span>{i.name} x{i.qty}</span>
                <b>{(i.price * i.qty).toLocaleString()}</b>
              </div>
            ))}
            <div style={{ display: "flex", justifyContent: "space-between", marginTop: "12px", fontSize: "18px", fontWeight: 800 }}>
              <span>Jami:</span>
              <span style={{ color: "#10b981" }}>{total.toLocaleString()} so‘m</span>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px", marginTop: "12px" }}>
              <button onClick={() => makeCheck("NAQD")} style={{ padding: "14px", borderRadius: "12px", border: "none", background: "#10b981", color: "#fff", fontWeight: 800 }}>💵 Naqd</button>
              <button onClick={() => makeCheck("KARTA")} style={{ padding: "14px", borderRadius: "12px", border: "none", background: "#3b82f6", color: "#fff", fontWeight: 800 }}>💳 Karta</button>
            </div>
          </div>
        </>
      )}

      {tab === "ADD" && (
        <form onSubmit={addProduct} style={{ background: "#0f172a", padding: "16px", borderRadius: "16px" }}>
          <input value={newName} onChange={(e) => handleNameInput(e.target.value)} placeholder="Tovar nomi (masalan: Non)" style={{ width: "100%", padding: "12px", borderRadius: "12px", background: "#060913", border: "1px solid #334155", color: "#fff", marginBottom: "8px", boxSizing: "border-box" }} />
          <div style={{ fontSize: "12px", color: "#38bdf8", marginBottom: "8px" }}>{aiHint}</div>
          <input value={newMxik} onChange={(e) => setNewMxik(e.target.value)} placeholder="MXIK kodi" style={{ width: "100%", padding: "12px", borderRadius: "12px", background: "#060913", border: "1px solid #334155", color: "#fff", marginBottom: "8px", boxSizing: "border-box" }} />
          <input type="number" value={newPrice} onChange={(e) => setNewPrice(e.target.value)} placeholder="Narxi (so'm)" style={{ width: "100%", padding: "12px", borderRadius: "12px", background: "#060913", border: "1px solid #334155", color: "#fff", marginBottom: "12px", boxSizing: "border-box" }} />
          <button type="submit" style={{ width: "100%", padding: "14px", borderRadius: "12px", border: "none", background: "#10b981", color: "#fff", fontWeight: 800 }}>✅ Qo‘shish</button>
        </form>
      )}

      {tab === "Z" && (
        <div style={{ background: "#0f172a", padding: "16px", borderRadius: "16px" }}>
          <div style={{ fontSize: "13px", color: "#94a3b8" }}>Bugungi jami tushum:</div>
          <div style={{ fontSize: "24px", fontWeight: 900, color: "#10b981", marginBottom: "14px" }}>{zTotal.toLocaleString()} so‘m ({receipts.length} ta chek)</div>
          {receipts.map((r) => (
            <div key={r.id} onClick={() => setQrModal(r)} style={{ display: "flex", justifyContent: "space-between", padding: "10px 0", borderTop: "1px solid #1e293b", fontSize: "13px" }}>
              <span>{r.total.toLocaleString()} so‘m ({r.type})</span>
              <span style={{ color: "#10b981" }}>QR ko‘rish ↗</span>
            </div>
          ))}
        </div>
      )}

      {qrModal && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.85)", display: "flex", alignItems: "center", justifyContent: "center", padding: "20px" }}>
          <div style={{ background: "#fff", color: "#000", padding: "20px", borderRadius: "20px", textAlign: "center", width: "100%", maxWidth: "320px" }}>
            <b>OLONE FISKAL CHEK</b>
            <div style={{ fontSize: "22px", fontWeight: 900, margin: "10px 0" }}>{qrModal.total.toLocaleString()} SO‘M</div>
            <div style={{ fontSize: "11px", color: "#475569", marginBottom: "10px" }}>FB: {qrModal.sign} | {qrModal.date}</div>
            <img src={`https://qrserver.com{encodeURIComponent(qrModal.qr)}`} alt="QR" style={{ margin: "0 auto 12px auto" }} />
            <button onClick={() => setQrModal(null)} style={{ width: "100%", padding: "12px", borderRadius: "12px", border: "none", background: "#000", color: "#fff", fontWeight: 700 }}>Yopish</button>
          </div>
        </div>
      )}
    </div>
  );
}
