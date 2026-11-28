"use client";
import React, { useState } from "react";

const INITIAL_PRODUCTS = [
  { id: "1", name: "Non (Buxanka)", mxik: "10711001001000000", price: 3500 },
  { id: "2", name: "Coca-Cola 1.5L", mxik: "11042001002000000", price: 14000 },
  { id: "3", name: "Sut 1L (Musaffo)", mxik: "10511001001000000", price: 12000 },
  { id: "4", name: "Shokolad Alpen Gold", mxik: "10731002003000000", price: 15500 },
];

export default function OlonePOS() {
  const [products, setProducts] = useState(INITIAL_PRODUCTS);
  const [cart, setCart] = useState<{ id: string; name: string; mxik: string; price: number; qty: number }[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);
  const [listening, setListening] = useState(false);
  const [lastReceipt, setLastReceipt] = useState<any>(null);

  const addToCart = (product: typeof INITIAL_PRODUCTS[0]) => {
    setCart((prev) => {
      const exists = prev.find((item) => item.id === product.id);
      if (exists) {
        return prev.map((item) => (item.id === product.id ? { ...item, qty: item.qty + 1 } : item));
      }
      return [...prev, { ...product, qty: 1 }];
    });
  };

  // Kreativ Ovozli Kassa (Web Speech API)
  const handleVoiceSearch = () => {
    const SpeechRecognition = (window as any).webkitSpeechRecognition || (window as any).SpeechRecognition;
    if (!SpeechRecognition) {
      alert("Telefoningiz brauzeri ovozli qidiruvni qo'llab-quvvatlamaydi");
      return;
    }
    const recognition = new SpeechRecognition();
    recognition.lang = "uz-UZ";
    setListening(true);
    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript;
      setSearch(transcript);
      setListening(false);
    };
    recognition.onerror = () => setListening(false);
    recognition.start();
  };

  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  const handleCheckout = async (paymentType: "CASH" | "CARD") => {
    if (cart.length === 0) return;
    setLoading(true);
    try {
      const res = await fetch("/api/receipts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ cart, total, paymentType }),
      });
      const data = await res.json();
      if (data.success) {
        setLastReceipt(data.receipt);
        setCart([]);
      } else {
        alert("Xatolik: " + (data.error || "Baza ulanmagan"));
      }
    } catch {
      alert("Server bilan aloqa yo'q");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto min-h-screen p-4 flex flex-col justify-between">
      <div>
        <div className="flex justify-between items-center mb-4">
          <h1 className="text-xl font-bold bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
            ⚡ OlonePOS UZ
          </h1>
          <span className="text-xs px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
            ● OFD Cloud
          </span>
        </div>

        {/* Qidiruv va Ovozli tugma */}
        <div className="flex gap-2 mb-4">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Tovar nomi yoki MXIK..."
            className="flex-1 p-3.5 rounded-2xl bg-slate-900 border border-slate-800 text-sm outline-none focus:border-emerald-500"
          />
          <button
            onClick={handleVoiceSearch}
            className={`px-4 rounded-2xl font-bold text-sm transition ${
              listening ? "bg-red-500 animate-pulse" : "bg-indigo-600 active:scale-95"
            }`}
          >
            🎙
          </button>
        </div>

        {/* Tovarlar ro'yxati */}
        <div className="grid grid-cols-2 gap-2.5 mb-5">
          {products
            .filter((p) => p.name.toLowerCase().includes(search.toLowerCase()))
            .map((product) => (
              <button
                key={product.id}
                onClick={() => addToCart(product)}
                className="p-3.5 bg-slate-900 active:scale-95 transition rounded-2xl border border-slate-800 text-left"
              >
                <p className="font-semibold text-sm truncate">{product.name}</p>
                <p className="text-emerald-400 font-bold text-sm mt-1">{product.price.toLocaleString()} so'm</p>
                <p className="text-[10px] text-slate-500 mt-1 truncate">MXIK: {product.mxik}</p>
              </button>
            ))}
        </div>

        {/* Savat */}
        <div className="bg-slate-900/70 rounded-2xl p-4 border border-slate-800">
          <div className="flex justify-between items-center mb-3">
            <h2 className="text-xs uppercase tracking-wider text-slate-400">Joriy Chek</h2>
            {cart.length > 0 && (
              <button onClick={() => setCart([])} className="text-xs text-red-400">
                Tozalash
              </button>
            )}
          </div>
          {cart.length === 0 ? (
            <p className="text-sm text-slate-500 text-center py-4">Tovar tanlang...</p>
          ) : (
            cart.map((item) => (
              <div key={item.id} className="flex justify-between items-center py-2 border-b border-slate-800/60 last:border-0 text-sm">
                <div>
                  <p className="font-medium">{item.name}</p>
                  <p className="text-xs text-slate-400">{item.qty} x {item.price.toLocaleString()}</p>
                </div>
                <span className="font-semibold">{(item.price * item.qty).toLocaleString()}</span>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Pastki to'lov paneli */}
      <div className="mt-6 pt-4 border-t border-slate-800">
        <div className="flex justify-between items-center mb-4">
          <span className="text-slate-400">Jami summa:</span>
          <span className="text-2xl font-bold text-emerald-400">{total.toLocaleString()} so'm</span>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <button
            disabled={loading || cart.length === 0}
            onClick={() => handleCheckout("CASH")}
            className="py-4 bg-emerald-600 disabled:opacity-40 rounded-2xl font-bold text-sm active:scale-95 transition"
          >
            {loading ? "Yuborilmoqda..." : "💵 Naqd Chek"}
          </button>
          <button
            disabled={loading || cart.length === 0}
            onClick={() => handleCheckout("CARD")}
            className="py-4 bg-blue-600 disabled:opacity-40 rounded-2xl font-bold text-sm active:scale-95 transition"
          >
            {loading ? "Yuborilmoqda..." : "💳 Karta Chek"}
          </button>
        </div>

        {lastReceipt && (
          <div className="mt-4 p-4 bg-emerald-950/60 border border-emerald-500/30 rounded-2xl text-xs space-y-1">
            <p className="font-bold text-emerald-400">✅ Chek Fiskalizatsiya qilindi!</p>
            <p className="text-slate-300">Fiskal belgi: <span className="font-mono">{lastReceipt.fiscalSign}</span></p>
            <p className="text-slate-400 truncate">QR: {lastReceipt.qrCodeUrl}</p>
          </div>
        )}
      </div>
    </div>
  );
}

