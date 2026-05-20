import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import appData from "../assets/Data.json";

/* ─── Google Fonts inject ─── */
if (!document.getElementById("sedap-fonts")) {
    const l = document.createElement("link");
    l.id = "sedap-fonts";
    l.rel = "stylesheet";
    // Tambahkan font Arvo di sini
    l.href = "https://fonts.googleapis.com/css2?family=Arvo:wght@700&family=Oswald:wght@400;500;600;700&family=Lato:ital,wght@0,300;0,400;0,700;1,300;1,400&display=swap";
    document.head.appendChild(l);
}

/* ─── COUNTDOWN ─────────────────────────────────────────────────────── */
const TARGET = Date.now() + 11 * 86400000 + 13 * 3600000 + 37 * 60000 + 55000;
function useCountdown() {
    const [t, setT] = useState({ d: 11, h: 13, m: 37, s: 55 });
    useEffect(() => {
        const id = setInterval(() => {
            const diff = TARGET - Date.now();
            if (diff <= 0) return clearInterval(id);
            setT({ d: Math.floor(diff / 86400000), h: Math.floor((diff % 86400000) / 3600000), m: Math.floor((diff % 3600000) / 60000), s: Math.floor((diff % 60000) / 1000) });
        }, 1000);
        return () => clearInterval(id);
    }, []);
    return t;
}

/* ─── RING ───────────────────────────────────────────────────────────── */
function Ring({ value, label, max }) {
    const r = 36, circ = 2 * Math.PI * r, pct = value / max;
    return (
        <div style={{ textAlign: "center" }}>
            <svg width="88" height="88" style={{ transform: "rotate(-90deg)" }}>
                <circle cx="44" cy="44" r={r} fill="none" stroke="#e5e5e5" strokeWidth="5" />
                <circle cx="44" cy="44" r={r} fill="none" stroke="#4db6c1" strokeWidth="5"
                    strokeDasharray={circ} strokeDashoffset={circ * (1 - pct)} strokeLinecap="round" />
                <text x="44" y="44" dominantBaseline="middle" textAnchor="middle"
                    style={{ fill: "#222", fontSize: "16px", fontFamily: "Oswald", fontWeight: 600, transform: "rotate(90deg)", transformOrigin: "44px 44px" }}>
                    {String(value).padStart(2, "0")}
                </text>
            </svg>
            <p style={{ fontFamily: "Oswald", fontSize: "10px", letterSpacing: "2px", color: "#999", marginTop: "4px" }}>{label}</p>
        </div>
    );
}

/* ─── TESTI SLIDER ───────────────────────────────────────────────────── */
function TestiSlider() {
    const [idx, setIdx] = useState(0);
    
    // UBAH BARIS INI:
    // Kita ambil langsung dari appData yang sudah di-import di atas
    const testimonials = appData.testimonials || []; 
    
    const t = testimonials[idx];
    
    // Tambahkan proteksi jika data belum termuat
    if (!t) return null; 

    return (
        <div style={{ textAlign: "center", padding: "40px 20px", maxWidth: "620px", margin: "0 auto" }}>
            <img src={t.avatar} alt={t.name} style={{ width: "80px", height: "80px", borderRadius: "50%", objectFit: "cover", border: "3px solid #ddd", margin: "0 auto 14px" }} />
            <p style={{ fontFamily: "Oswald", fontWeight: 600, fontSize: "14px", letterSpacing: "2px", color: "#222", margin: "0 0 4px" }}>{t.name}</p>
            <p style={{ fontFamily: "Lato", fontSize: "11px", letterSpacing: "2px", color: "#4db6c1", margin: "0 0 20px" }}>{t.role}</p>
            <p style={{ fontFamily: "Lato", fontStyle: "italic", color: "#666", fontSize: "14px", lineHeight: "1.85" }}>"{t.review}"</p>
            <div style={{ display: "flex", justifyContent: "center", gap: "10px", marginTop: "24px" }}>
                <button onClick={() => setIdx((idx - 1 + testimonials.length) % testimonials.length)}
                    style={{ width: "32px", height: "32px", borderRadius: "50%", border: "1px solid #ddd", background: "white", cursor: "pointer" }}>‹</button>
                <button onClick={() => setIdx((idx + 1) % testimonials.length)}
                    style={{ width: "32px", height: "32px", borderRadius: "50%", border: "1px solid #ddd", background: "white", cursor: "pointer" }}>›</button>
            </div>
        </div>
    );
}

/* ─── MAIN ───────────────────────────────────────────────────────────── */
export default function Guest() {
    const cd = useCountdown();
    const [menuOpen, setMenuOpen] = useState(false);

    const { products = [], promos = [], testimonials = [], blogs = [] } = appData || {};

    const navItems = ["HOME", "MENU", "KOLEKSI", "TENTANG", "KONTAK"];

    return (
        <div style={{ fontFamily: "'Lato',sans-serif", color: "#333", overflowX: "hidden" }}>

            {/* ════════════════════════════════════════════════════════════
          ① NAVBAR / HEADER
          - Logo Sedap (≡ + SEDAP font Oswald)
          - 5 menu navigasi uppercase
          - Tombol LOGIN & REGISTER
      ════════════════════════════════════════════════════════════ */}
            <nav style={{ background: "#2d2d2d", position: "fixed", top: 0, left: 0, right: 0, zIndex: 999, height: "64px", display: "flex", alignItems: "center" }}>
                <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 24px", display: "flex", alignItems: "center", justifyContent: "space-between", width: "100%" }}>

                    {/* Logo */}
                    <Link to="/guest" style={{ display: "flex", alignItems: "center", gap: "6px", textDecoration: "none" }}>
                        <span style={{ color: "#4db6c1", fontSize: "22px", fontWeight: 700 }}>≡</span>
                        <span style={{ fontFamily: "Oswald", fontWeight: 700, fontSize: "22px", color: "white", letterSpacing: "3px" }}>SEDAP</span>
                    </Link>

                    {/* Nav links */}
                    <ul style={{ display: "flex", gap: "28px", listStyle: "none", margin: 0, padding: 0 }}>
                        {navItems.map((item, i) => (
                            <li key={item}>
                                <a href={`#${item.toLowerCase()}`} style={{ fontFamily: "Oswald", fontWeight: 500, fontSize: "13px", letterSpacing: "1.5px", color: i === 0 ? "#4db6c1" : "white", textDecoration: "none", paddingBottom: "4px", borderBottom: i === 0 ? "2px solid #4db6c1" : "none" }}
                                    onMouseEnter={e => e.target.style.color = "#4db6c1"}
                                    onMouseLeave={e => { if (i !== 0) e.target.style.color = "white"; }}>
                                    {item}
                                </a>
                            </li>
                        ))}
                    </ul>

                    {/* Auth */}
                    <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
                        <Link to="/login" style={{ fontFamily: "Oswald", fontSize: "12px", letterSpacing: "1px", color: "white", textDecoration: "none", padding: "6px 18px", border: "1px solid #555" }}
                            onMouseEnter={e => { e.currentTarget.style.borderColor = "#4db6c1"; e.currentTarget.style.color = "#4db6c1"; }}
                            onMouseLeave={e => { e.currentTarget.style.borderColor = "#555"; e.currentTarget.style.color = "white"; }}>
                            LOGIN
                        </Link>
                        <Link to="/register" style={{ fontFamily: "Oswald", fontSize: "12px", letterSpacing: "1px", color: "#fff", background: "#4db6c1", padding: "7px 18px", textDecoration: "none" }}
                            onMouseEnter={e => e.currentTarget.style.background = "#3aa0ab"}
                            onMouseLeave={e => e.currentTarget.style.background = "#4db6c1"}>
                            REGISTER
                        </Link>
                    </div>
                </div>
            </nav>

            {/* ════════════════════════════════════════════════════════════
          ② HERO / BANNER
          - Background biru muda (persis Eren)
          - Teks kiri: label, headline bold, sub, CTA
          - Gambar kanan
      ════════════════════════════════════════════════════════════ */}
            <section id="home" style={{ background: "#b8d8dc", minHeight: "90vh", paddingTop: "80px", display: "flex", alignItems: "center" }}>
                <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 60px", display: "grid", gridTemplateColumns: "1.2fr 0.8fr", alignItems: "center", width: "100%" }}>

                    {/* Sisi Teks */}
                    <div style={{ paddingBottom: "40px" }}>
                        <p style={{ fontFamily: "Oswald", fontSize: "13px", letterSpacing: "5px", color: "#1a1a1a", margin: "0 0 20px", fontWeight: 500 }}>NEW ARRIVALS</p>
                        <h1 style={{ fontFamily: "Oswald", fontWeight: 700, fontSize: "clamp(45px, 7vw, 75px)", color: "#1a1a1a", lineHeight: 1.1, margin: 0 }}>
                            MENU BARU
                        </h1>
                        <h1 style={{ fontFamily: "Oswald", fontWeight: 400, fontSize: "clamp(45px, 7vw, 75px)", color: "#4db6c1", lineHeight: 1.1, margin: "0 0 30px" }}>
                            DARI SEDAP
                        </h1>
                        <p style={{ fontFamily: "Lato", fontStyle: "italic", color: "#4a6a70", fontSize: "16px", lineHeight: 1.8, maxWidth: "420px", margin: "0 0 40px" }}>
                            Nikmati cita rasa masakan Indonesia autentik yang dimasak dengan bahan segar pilihan, diantar langsung ke pintu rumah Anda.
                        </p>
                        <Link to="/register" style={{ fontFamily: "Oswald", fontSize: "13px", letterSpacing: "2px", color: "#1a1a1a", border: "1px solid #1a1a1a", padding: "14px 35px", textDecoration: "none", display: "inline-block" }}>
                            PESAN SEKARANG
                        </Link>
                    </div>

                    {/* Sisi Foto - Sekarang Vertically Centered */}
                    <div style={{ display: "flex", justifyContent: "center", alignItems: "center" }}>
                        <img src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=700&q=90" alt="Hero Food"
                            style={{
                                width: "100%",
                                maxWidth: "550px",
                                height: "auto",
                                objectFit: "contain",
                                filter: "drop-shadow(15px 15px 25px rgba(0,0,0,0.1))"
                            }} />
                    </div>

                </div>
            </section>

            {/* ─── 3 Promo Cards (seperti Eren) ─── */}
            <section style={{ background: "white", padding: "0" }}>
                <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "40px 24px", display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "16px" }}>
                    {promos.map((c, i) => (
                        <div key={i} style={{ background: "#f5f5f5", display: "flex", alignItems: "center", gap: "16px", padding: "20px" }}>
                            <img src={c.img} alt={c.title} style={{ width: "80px", height: "80px", objectFit: "cover" }} />
                            <div>
                                <p style={{ fontFamily: "Oswald", fontWeight: 700, fontSize: "15px", letterSpacing: "1px", margin: "0 0 4px", color: "#1a1a1a" }}>{c.title}</p>
                                <p style={{ fontFamily: "Lato", fontSize: "12px", color: "#888", margin: "0 0 6px" }}>{c.sub}</p>
                                <p style={{ fontFamily: "Lato", fontSize: "13px", color: "#4db6c1", fontWeight: 700, margin: 0 }}>{c.price}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* ════════════════════════════════════════════════════════════
          ④ PRODUK UNGGULAN
          - Heading "NEW ARRIVALS" uppercase Oswald
          - Grid 4 kolom, kartu abu, ribbon NEW, nama italic Lato, harga teal
      ════════════════════════════════════════════════════════════ */}
            <section id="menu" style={{ background: "white", padding: "60px 24px", borderTop: "1px solid #eee" }}>
                <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
                    <div style={{ textAlign: "center", marginBottom: "48px" }}>
                        <h2 style={{ fontFamily: "Oswald", fontWeight: 700, fontSize: "26px", letterSpacing: "4px", margin: "0 0 12px", color: "#1a1a1a" }}>NEW ARRIVALS</h2>
                        <p style={{ fontFamily: "Lato", fontStyle: "italic", color: "#888", fontSize: "14px", margin: 0 }}>
                            Pilihan menu terbaru kami yang dimasak dengan cinta dan bahan-bahan segar pilihan.
                        </p>
                    </div>
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: "16px" }}>
                        {products.map(p => (
                            <div key={p.id} style={{ background: "#f5f5f5", position: "relative", cursor: "pointer" }}
                                onMouseEnter={e => e.currentTarget.querySelector("img").style.transform = "scale(1.06)"}
                                onMouseLeave={e => e.currentTarget.querySelector("img").style.transform = "scale(1)"}>
                                {p.isNew && (
                                    <div style={{ position: "absolute", top: "10px", left: "10px", zIndex: 2, background: "#4db6c1", color: "white", fontFamily: "Oswald", fontSize: "10px", letterSpacing: "1px", padding: "14px 4px", writingMode: "vertical-rl", transform: "rotate(180deg)", clipPath: "polygon(0 0,100% 0,100% 85%,50% 100%,0 85%)" }}>NEW</div>
                                )}
                                <div style={{ overflow: "hidden", height: "230px" }}>
                                    <img src={p.img} alt={p.name} style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform .4s" }}
                                        onError={e => { e.target.src = "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400"; }} />
                                </div>
                                <div style={{ padding: "14px 16px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                                    <div>
                                        <p style={{ fontFamily: "Lato", fontStyle: "italic", fontSize: "13px", margin: "0 0 3px", color: "#444" }}>{p.name}</p>
                                        <p style={{ fontFamily: "Lato", fontSize: "13px", color: "#4db6c1", fontWeight: 700, margin: 0 }}>Rp {p.price.toLocaleString("id-ID")}</p>
                                    </div>
                                    <span style={{ color: "#aaa", fontSize: "18px", cursor: "pointer" }} title="Tambah ke keranjang">🛒</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ─── Flash Sale countdown ─── */}
            <section style={{ background: "white", padding: "60px 24px", borderTop: "1px solid #eee" }}>
                <div style={{ maxWidth: "1100px", margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", border: "1px dashed #ddd", background: "#fafafa" }}>
                    <div style={{ position: "relative", overflow: "hidden" }}>
                        <div style={{ position: "absolute", top: "12px", left: "12px", zIndex: 2, background: "#4db6c1", color: "white", fontFamily: "Oswald", fontSize: "10px", letterSpacing: "1px", padding: "14px 4px", writingMode: "vertical-rl", transform: "rotate(180deg)", clipPath: "polygon(0 0,100% 0,100% 85%,50% 100%,0 85%)" }}>NEW</div>
                        <img src={products[0].img} alt="Flash" style={{ width: "100%", height: "360px", objectFit: "cover" }} />
                    </div>
                    <div style={{ padding: "48px 40px", display: "flex", flexDirection: "column", justifyContent: "center" }}>
                        <p style={{ fontFamily: "Lato", fontStyle: "italic", color: "#888", fontSize: "13px", margin: "0 0 8px" }}>Flash Sale Hari Ini</p>
                        <h3 style={{ fontFamily: "Oswald", fontWeight: 700, fontSize: "20px", letterSpacing: "2px", margin: "0 0 12px", color: "#1a1a1a" }}>NASI GORENG SPESIAL SEDAP</h3>
                        <p style={{ fontFamily: "Lato", color: "#4db6c1", fontSize: "22px", fontWeight: 700, margin: "0 0 4px" }}>
                            Rp 25.000 <span style={{ color: "#bbb", fontSize: "14px", textDecoration: "line-through", fontWeight: 400 }}>Rp 35.000</span>
                        </p>
                        <p style={{ fontFamily: "Lato", fontStyle: "italic", color: "#999", fontSize: "12px", margin: "0 0 28px" }}>Porsi: Regular · Pedas: Sesuai selera</p>
                        <div style={{ display: "flex", gap: "20px" }}>
                            <Ring value={cd.d} label="DAYS" max={30} />
                            <Ring value={cd.h} label="HOURS" max={24} />
                            <Ring value={cd.m} label="MINUTES" max={60} />
                            <Ring value={cd.s} label="SECONDS" max={60} />
                        </div>
                    </div>
                </div>
            </section>

            {/* ─── "DO YOU LOVE US" banner ─── */}
            <section style={{ background: "#f5f5f5", padding: "32px 24px", borderTop: "1px solid #eee" }}>
                <div style={{ maxWidth: "1100px", margin: "0 auto", display: "flex", justifyContent: "space-between", alignItems: "center", gap: "24px" }}>
                    <div>
                        <span style={{ fontFamily: "Oswald", fontSize: "20px", color: "#4db6c1", fontWeight: 500 }}>SUKA DENGAN SEDAP? </span>
                        <span style={{ fontFamily: "Oswald", fontSize: "20px", fontWeight: 700, color: "#1a1a1a" }}>DAFTAR SEKARANG GRATIS!</span>
                        <p style={{ fontFamily: "Lato", fontStyle: "italic", color: "#888", fontSize: "13px", margin: "6px 0 0" }}>Dapatkan gratis ongkir untuk 3 pesanan pertama Anda setelah mendaftar.</p>
                    </div>
                    <Link to="/register" style={{ fontFamily: "Oswald", fontSize: "12px", letterSpacing: "2px", color: "#1a1a1a", border: "2px solid #1a1a1a", padding: "11px 32px", textDecoration: "none", whiteSpace: "nowrap", flexShrink: 0 }}
                        onMouseEnter={e => { e.currentTarget.style.background = "#1a1a1a"; e.currentTarget.style.color = "white"; }}
                        onMouseLeave={e => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = "#1a1a1a"; }}>
                        DAFTAR
                    </Link>
                </div>
            </section>

            {/* ════════════════════════════════════════════════════════════
          ③ TENTANG SEDAP
          - Foto kiri, teks kanan
          - 3 feature box bergaris putus-putus (seperti Eren)
      ════════════════════════════════════════════════════════════ */}
            <section id="tentang" style={{ background: "white", padding: "80px 24px", borderTop: "1px solid #eee" }}>
                <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
                    <div style={{ textAlign: "center", marginBottom: "60px" }}>
                        <h2 style={{ fontFamily: "Oswald", fontWeight: 700, fontSize: "26px", letterSpacing: "4px", margin: "0 0 12px", color: "#1a1a1a" }}>TENTANG SEDAP</h2>
                        <p style={{ fontFamily: "Lato", fontStyle: "italic", color: "#888", fontSize: "14px" }}>Mengenal lebih dekat platform kuliner Indonesia terpercaya kami.</p>
                    </div>
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "60px", alignItems: "center" }}>
                        <img src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&q=80" alt="About" style={{ width: "100%", height: "360px", objectFit: "cover" }} />
                        <div>
                            <p style={{ fontFamily: "Lato", fontStyle: "italic", color: "#4db6c1", fontSize: "12px", letterSpacing: "2px", margin: "0 0 14px" }}>KENAPA MEMILIH KAMI?</p>
                            <h3 style={{ fontFamily: "Oswald", fontWeight: 700, fontSize: "24px", letterSpacing: "1px", margin: "0 0 20px", lineHeight: 1.2, color: "#1a1a1a" }}>CITA RASA AUTENTIK<br />NUSANTARA</h3>
                            <p style={{ fontFamily: "Lato", color: "#666", lineHeight: 1.85, fontSize: "14px", margin: "0 0 28px" }}>
                                Sedap hadir sebagai platform kuliner digital yang menghubungkan pecinta makanan dengan restoran terbaik di Indonesia. Kami memastikan setiap hidangan dimasak dengan bahan segar berkualitas dan diantar dalam kondisi sempurna.
                            </p>
                            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "20px", borderTop: "1px solid #eee", paddingTop: "24px" }}>
                                {[["500+", "MENU"], ["10K+", "PELANGGAN"], ["4.9★", "RATING"]].map(([n, l]) => (
                                    <div key={l} style={{ textAlign: "center" }}>
                                        <p style={{ fontFamily: "Oswald", fontWeight: 700, fontSize: "26px", color: "#4db6c1", margin: "0 0 4px" }}>{n}</p>
                                        <p style={{ fontFamily: "Oswald", fontSize: "10px", letterSpacing: "2px", color: "#888", margin: 0 }}>{l}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                    {/* 3 feature boxes (seperti Eren FREE SHIPPING dll) */}
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "16px", marginTop: "60px" }}>
                        {[
                            { icon: "🚀", title: "PENGIRIMAN CEPAT", desc: "Dijamin tiba dalam 30 menit atau makanan gratis untuk Anda." },
                            { icon: "👨‍🍳", title: "CHEF BERPENGALAMAN", desc: "Semua mitra kami telah melalui seleksi ketat kualitas rasa." },
                            { icon: "💳", title: "BAYAR MUDAH", desc: "Dukung semua metode pembayaran digital populer Indonesia." },
                        ].map(f => (
                            <div key={f.title} style={{ border: "1px dashed #ccc", padding: "36px 24px", textAlign: "center" }}>
                                <p style={{ fontSize: "28px", margin: "0 0 14px" }}>{f.icon}</p>
                                <p style={{ fontFamily: "Oswald", fontWeight: 700, fontSize: "12px", letterSpacing: "2px", margin: "0 0 10px", color: "#1a1a1a" }}>{f.title}</p>
                                <p style={{ fontFamily: "Lato", fontStyle: "italic", color: "#888", fontSize: "13px", margin: 0 }}>{f.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ─── Newsletter ─── */}
            <section style={{ background: "#f0f0f0", padding: "80px 24px", position: "relative", overflow: "hidden" }}>
                <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: "180px", background: "url('https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=300&q=60') center/cover" }} />
                <div style={{ position: "absolute", right: 0, top: 0, bottom: 0, width: "180px", background: "url('https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=300&q=60') center/cover" }} />
                <div style={{ textAlign: "center", position: "relative", zIndex: 1 }}>
                    <h2 style={{ fontFamily: "Oswald", fontWeight: 700, fontSize: "22px", letterSpacing: "4px", margin: "0 0 12px", color: "#1a1a1a" }}>DAFTAR KE NEWSLETTER</h2>
                    <p style={{ fontFamily: "Lato", fontStyle: "italic", color: "#666", fontSize: "13px", lineHeight: 1.8, margin: "0 0 32px" }}>
                        Berlangganan untuk mendapatkan info promo terbaru, menu spesial,<br />dan penawaran eksklusif khusus pelanggan Sedap.
                    </p>
                    <div style={{ display: "flex", maxWidth: "460px", margin: "0 auto", border: "1px solid #ccc", background: "white" }}>
                        <input type="email" placeholder="Masukkan email Anda..."
                            style={{ flex: 1, border: "none", padding: "12px 16px", fontFamily: "Lato", fontSize: "13px", outline: "none", fontStyle: "italic" }} />
                        <button style={{ background: "none", border: "none", padding: "0 16px", cursor: "pointer", color: "#4db6c1", fontSize: "18px" }}>➤</button>
                    </div>
                </div>
            </section>

            {/* ════════════════════════════════════════════════════════════
          ⑤ ULASAN PENGGUNA / TESTIMONI
          - Slider center seperti Eren
          - Avatar, nama, role, teks italic
      ════════════════════════════════════════════════════════════ */}
            <section id="testimoni" style={{ background: "white", padding: "80px 24px", borderTop: "1px solid #eee" }}>
                <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
                    <div style={{ textAlign: "center", marginBottom: "8px" }}>
                        <h2 style={{ fontFamily: "Oswald", fontWeight: 700, fontSize: "26px", letterSpacing: "4px", margin: "0 0 12px", color: "#1a1a1a" }}>ULASAN PELANGGAN</h2>
                        <p style={{ fontFamily: "Lato", fontStyle: "italic", color: "#888", fontSize: "14px" }}>Apa kata mereka tentang Sedap.</p>
                    </div>
                    <TestiSlider />
                </div>
            </section>

            {/* ─── Blog ─── */}
            <section style={{ background: "#fafafa", padding: "80px 24px", borderTop: "1px solid #eee" }}>
                <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
                    <div style={{ textAlign: "center", marginBottom: "48px" }}>
                        <h2 style={{ fontFamily: "Oswald", fontWeight: 700, fontSize: "26px", letterSpacing: "4px", margin: "0 0 12px", color: "#1a1a1a" }}>DARI BLOG KAMI</h2>
                        <p style={{ fontFamily: "Lato", fontStyle: "italic", color: "#888", fontSize: "14px" }}>Tips & cerita seputar kuliner Nusantara.</p>
                    </div>
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "32px" }}>
                        {blogs.map((b, i) => (
                            <div key={i} style={{ display: "grid", gridTemplateColumns: "1fr 1fr" }}>
                                <img src={b.img} alt={b.title} style={{ width: "100%", height: "200px", objectFit: "cover" }} />
                                <div style={{ padding: "24px 24px 24px 20px" }}>
                                    <div style={{ marginBottom: "10px" }}>
                                        <span style={{ fontFamily: "Oswald", fontWeight: 700, fontSize: "38px", color: "#1a1a1a" }}>{b.date}</span>
                                        <span style={{ fontFamily: "Oswald", fontSize: "13px", color: "#4db6c1", letterSpacing: "2px", marginLeft: "6px" }}>/ {b.month}</span>
                                    </div>
                                    <h4 style={{ fontFamily: "Oswald", fontWeight: 700, fontSize: "13px", letterSpacing: "1px", margin: "0 0 8px", lineHeight: 1.4, color: "#1a1a1a" }}>{b.title}</h4>
                                    <div style={{ width: "28px", height: "2px", background: "#4db6c1", marginBottom: "12px" }} />
                                    <p style={{ fontFamily: "Lato", fontStyle: "italic", color: "#888", fontSize: "12px", lineHeight: 1.75, margin: "0 0 14px" }}>{b.excerpt}</p>
                                    <a href="#" style={{ fontFamily: "Oswald", fontSize: "10px", letterSpacing: "2px", color: "#1a1a1a", textDecoration: "none" }}>BACA SELENGKAPNYA »</a>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ─── Partner logos ─── */}
            <section style={{ background: "white", padding: "40px 24px", borderTop: "1px solid #eee" }}>
                <div style={{ maxWidth: "900px", margin: "0 auto", display: "flex", justifyContent: "center", gap: "48px", alignItems: "center", flexWrap: "wrap" }}>
                    {["GOPAY", "OVO", "DANA", "SHOPEE PAY", "LINKAJA"].map(p => (
                        <span key={p} style={{ fontFamily: "Oswald", fontWeight: 700, fontSize: "12px", letterSpacing: "3px", color: "#bbb" }}>{p}</span>
                    ))}
                </div>
            </section>

            {/* ════════════════════════════════════════════════════════════
          ⑥ FOOTER
          - Dark background #2a2a2a
          - 4 kolom: Tentang Sedap, Akun Saya, Informasi, Layanan
          - Kontak (alamat, telp, email)
          - Tautan sosmed
          - Copyright bar
      ════════════════════════════════════════════════════════════ */}
            <footer id="kontak" style={{ background: "#2a2a2a", color: "#aaa", position: "relative" }}>
                {/* Back to top */}
                <div style={{ display: "flex", justifyContent: "center", position: "relative", top: 0 }}>
                    <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                        style={{ background: "#4db6c1", border: "none", color: "white", width: "44px", height: "44px", borderRadius: "50%", cursor: "pointer", fontSize: "16px", marginTop: "-22px", position: "relative", zIndex: 1 }}>
                        ↑
                    </button>
                </div>

                <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "60px 24px 40px", display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: "40px" }}>

                    {/* Col 1 — Tentang Sedap */}
                    <div>
                        <h4 style={{ fontFamily: "Oswald", fontWeight: 600, fontSize: "12px", letterSpacing: "2px", color: "white", margin: "0 0 20px", display: "flex", alignItems: "center", gap: "8px" }}>
                            <span style={{ color: "#4db6c1" }}>|</span> TENTANG SEDAP
                        </h4>
                        <p style={{ fontFamily: "Lato", fontSize: "13px", lineHeight: 1.8, margin: "0 0 16px" }}>🏠 Jl. Sudirman No. 123, Jakarta Pusat</p>
                        <p style={{ fontFamily: "Lato", fontSize: "13px", lineHeight: 1.8, margin: "0 0 6px" }}>📞 +62 21 888-777</p>
                        <p style={{ fontFamily: "Lato", fontSize: "13px", lineHeight: 1.8, margin: "0 0 20px" }}>✉️ halo@sedap.id</p>
                        <div style={{ display: "flex", gap: "6px" }}>
                            {["f", "t", "rss", "g+", "in"].map(s => (
                                <a key={s} href="#" style={{ width: "28px", height: "28px", border: "1px solid #555", display: "flex", alignItems: "center", justifyContent: "center", color: "#aaa", textDecoration: "none", fontSize: "10px", fontFamily: "Oswald" }}
                                    onMouseEnter={e => { e.currentTarget.style.borderColor = "#4db6c1"; e.currentTarget.style.color = "#4db6c1"; }}
                                    onMouseLeave={e => { e.currentTarget.style.borderColor = "#555"; e.currentTarget.style.color = "#aaa"; }}>
                                    {s}
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Col 2 — Akun Saya */}
                    <div>
                        <h4 style={{ fontFamily: "Oswald", fontWeight: 600, fontSize: "12px", letterSpacing: "2px", color: "white", margin: "0 0 20px", display: "flex", alignItems: "center", gap: "8px" }}>
                            <span style={{ color: "#4db6c1" }}>|</span> AKUN SAYA
                        </h4>
                        <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
                            {["Akun Saya", "Login", "Keranjang", "Favorit", "Checkout", "Riwayat"].map(item => (
                                <li key={item} style={{ marginBottom: "8px" }}>
                                    <a href="#" style={{ fontFamily: "Lato", fontSize: "13px", color: "#aaa", textDecoration: "none", display: "flex", alignItems: "center", gap: "6px" }}
                                        onMouseEnter={e => e.currentTarget.style.color = "#4db6c1"}
                                        onMouseLeave={e => e.currentTarget.style.color = "#aaa"}>
                                        <span style={{ color: "#4db6c1", fontSize: "7px" }}>●</span>{item}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Col 3 — Informasi */}
                    <div>
                        <h4 style={{ fontFamily: "Oswald", fontWeight: 600, fontSize: "12px", letterSpacing: "2px", color: "white", margin: "0 0 20px", display: "flex", alignItems: "center", gap: "8px" }}>
                            <span style={{ color: "#4db6c1" }}>|</span> INFORMASI
                        </h4>
                        <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
                            {["Tentang Sedap", "Promo", "Blog", "Karir", "Cabang", "FAQ"].map(item => (
                                <li key={item} style={{ marginBottom: "8px" }}>
                                    <a href="#" style={{ fontFamily: "Lato", fontSize: "13px", color: "#aaa", textDecoration: "none", display: "flex", alignItems: "center", gap: "6px" }}
                                        onMouseEnter={e => e.currentTarget.style.color = "#4db6c1"}
                                        onMouseLeave={e => e.currentTarget.style.color = "#aaa"}>
                                        <span style={{ color: "#4db6c1", fontSize: "7px" }}>●</span>{item}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Col 4 — Layanan Pelanggan */}
                    <div>
                        <h4 style={{ fontFamily: "Oswald", fontWeight: 600, fontSize: "12px", letterSpacing: "2px", color: "white", margin: "0 0 20px", display: "flex", alignItems: "center", gap: "8px" }}>
                            <span style={{ color: "#4db6c1" }}>|</span> LAYANAN PELANGGAN
                        </h4>
                        <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
                            {["Kebijakan Pengiriman", "Garansi Return", "Akun Saya", "Return Policy", "Hubungi Kami", "Info Pengiriman"].map(item => (
                                <li key={item} style={{ marginBottom: "8px" }}>
                                    <a href="#" style={{ fontFamily: "Lato", fontSize: "13px", color: "#aaa", textDecoration: "none", display: "flex", alignItems: "center", gap: "6px" }}
                                        onMouseEnter={e => e.currentTarget.style.color = "#4db6c1"}
                                        onMouseLeave={e => e.currentTarget.style.color = "#aaa"}>
                                        <span style={{ color: "#4db6c1", fontSize: "7px" }}>●</span>{item}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* Copyright bar */}
                <div style={{ borderTop: "1px solid #3a3a3a", padding: "18px 24px", display: "flex", justifyContent: "space-between", alignItems: "center", maxWidth: "1200px", margin: "0 auto" }}>
                    <p style={{ fontFamily: "Lato", fontSize: "12px", color: "#666", margin: 0 }}>
                        Copyright © 2025 <span style={{ color: "#4db6c1" }}>Sedap</span>. All Right Reserved.
                    </p>
                    <div style={{ display: "flex", gap: "16px" }}>
                        {["f", "t", "rss", "g+", "in"].map(s => (
                            <a key={s} href="#" style={{ fontFamily: "Oswald", fontSize: "11px", color: "#666", textDecoration: "none" }}
                                onMouseEnter={e => e.target.style.color = "#4db6c1"}
                                onMouseLeave={e => e.target.style.color = "#666"}>
                                {s}
                            </a>
                        ))}
                    </div>
                </div>
            </footer>
        </div>
    );
}