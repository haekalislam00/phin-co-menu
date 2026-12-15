import React, { useMemo, useState } from 'react';
import { Coffee, ShoppingBag, Plus, Minus, X, ArrowRight, UtensilsCrossed } from 'lucide-react';
import { menuItems } from './menu.js';
import { WHATSAPP_NUMBER } from './config.js';

const formatRupiah = (value) => new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(value);
const params = new URLSearchParams(window.location.search);
const tableFromUrl = params.get('table') || params.get('meja') || '';

export default function App() {
  const [category, setCategory] = useState('All');
  const [cart, setCart] = useState({});
  const [table, setTable] = useState(tableFromUrl);
  const [notes, setNotes] = useState('');
  const [showCart, setShowCart] = useState(false);
  const [customerName, setCustomerName] = useState('');

  const categories = ['All', ...new Set(menuItems.map(item => item.category))];
  const visibleItems = category === 'All' ? menuItems : menuItems.filter(item => item.category === category);
  const cartItems = useMemo(() => menuItems.filter(item => cart[item.id]).map(item => ({ ...item, qty: cart[item.id] })), [cart]);
  const totalQty = cartItems.reduce((sum, item) => sum + item.qty, 0);
  const total = cartItems.reduce((sum, item) => sum + item.price * item.qty, 0);

  const changeQty = (id, delta) => setCart(current => {
    const next = { ...current };
    const qty = (next[id] || 0) + delta;
    if (qty <= 0) delete next[id]; else next[id] = qty;
    return next;
  });

  const sendOrder = () => {
    if (!table.trim()) { alert('Isi nomor meja terlebih dahulu ya.'); return; }
    if (!cartItems.length) { alert('Keranjang masih kosong.'); return; }
    if (WHATSAPP_NUMBER.includes('GANTI_')) { alert('Nomor WhatsApp belum diatur. Isi WHATSAPP_NUMBER di src/config.js terlebih dahulu.'); return; }
    const lines = cartItems.map(item => `• ${item.name} x${item.qty} — ${formatRupiah(item.price * item.qty)}`).join('\n');
    const message = `Halo Phin & Co, saya mau order:\n\nMeja: ${table}\nNama: ${customerName || '-'}\n\n${lines}\n\nTotal: ${formatRupiah(total)}\nCatatan: ${notes || '-'}\n\nMohon dikonfirmasi. Terima kasih!`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
  };

  return <div className="page">
    <header className="hero">
      <div className="topline"><span className="brand-mark"><Coffee size={17}/></span><span>BOGOR · EST. PHIN & CO</span><span className="open-label"><i/> DIGITAL MENU</span></div>
      <div className="hero-copy"><p className="eyebrow">GOOD COFFEE, GOOD COMPANY</p><h1>Phin <em>&</em> Co.</h1><p className="subhead">A little pause in your everyday.</p></div>
      <div className="hero-bottom"><span>MENU / 01</span><span>SCAN · CHOOSE · ENJOY</span></div>
    </header>

    <main className="content">
      <section className="welcome-row">
        <div><p className="eyebrow dark">TAKE A LOOK</p><h2>Find your<br/><em>favorite.</em></h2></div>
        <div className="table-box"><label htmlFor="table">YOUR TABLE</label><input id="table" value={table} onChange={e => setTable(e.target.value)} placeholder="e.g. 01" /></div>
      </section>

      <nav className="categories" aria-label="Menu categories">{categories.map(item => <button key={item} className={category === item ? 'active' : ''} onClick={() => setCategory(item)}>{item}</button>)}</nav>

      <section className="menu-grid">{visibleItems.map((item, index) => <article className="menu-card" key={item.id}>
        <div className={`menu-art art-${item.category.toLowerCase().replaceAll(' ', '-')}`}><span>{String(index + 1).padStart(2, '0')}</span><div className="art-icon">{item.category === 'Food' ? <UtensilsCrossed/> : <Coffee/>}</div><small>{item.category.toUpperCase()}</small></div>
        <div className="item-info"><div><h3>{item.name}</h3><p>{item.description}</p></div><div className="item-bottom"><strong>{formatRupiah(item.price)}</strong><button className="add-btn" aria-label={`Tambah ${item.name}`} onClick={() => changeQty(item.id, 1)}><Plus size={17}/></button></div></div>
        {cart[item.id] > 0 && <span className="qty-pill">{cart[item.id]} in order</span>}
      </article>)}</section>

      <section className="footer-note"><span className="rule"/><p>Made for good moments.<br/><strong>Thank you for stopping by.</strong></p><span className="rule"/></section>
    </main>

    {totalQty > 0 && <button className="cart-float" onClick={() => setShowCart(true)}><span className="cart-count">{totalQty}</span><span>View your order</span><strong>{formatRupiah(total)}</strong><ArrowRight size={18}/></button>}

    {showCart && <div className="overlay" onClick={() => setShowCart(false)}><section className="cart-panel" onClick={e => e.stopPropagation()}>
      <div className="cart-head"><div><p className="eyebrow dark">YOUR SELECTION</p><h2>Your order.</h2></div><button className="close-btn" onClick={() => setShowCart(false)} aria-label="Tutup"><X/></button></div>
      <label className="field-label">TABLE NUMBER *</label><input className="field" value={table} onChange={e => setTable(e.target.value)} placeholder="Nomor meja"/>
      <label className="field-label">NAME (OPTIONAL)</label><input className="field" value={customerName} onChange={e => setCustomerName(e.target.value)} placeholder="Nama pemesan"/>
      <div className="cart-list">{cartItems.map(item => <div className="cart-line" key={item.id}><div className="line-main"><strong>{item.name}</strong><span>{formatRupiah(item.price)}</span></div><div className="stepper"><button onClick={() => changeQty(item.id, -1)}><Minus size={14}/></button><b>{item.qty}</b><button onClick={() => changeQty(item.id, 1)}><Plus size={14}/></button></div></div>)}</div>
      <label className="field-label">ORDER NOTES (OPTIONAL)</label><textarea className="field notes" value={notes} onChange={e => setNotes(e.target.value)} placeholder="Contoh: less ice, no sugar..."/>
      <div className="total-row"><span>Estimated total</span><strong>{formatRupiah(total)}</strong></div>
      <p className="tax-note">Total belum termasuk pajak atau biaya tambahan jika berlaku.</p>
      <button className="checkout" onClick={sendOrder}>Send order via WhatsApp <ArrowRight size={17}/></button>
      <p className="small-note">Pesanan akan dikirim ke WhatsApp kasir untuk dikonfirmasi.</p>
    </section></div>}
    <footer className="site-footer">PHIN & CO <span>·</span> BOGOR, INDONESIA</footer>
  </div>;
}
