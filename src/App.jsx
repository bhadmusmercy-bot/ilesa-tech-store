import { useState, useMemo, useEffect, useRef } from "react";
import logo from "./assets/logo.png";

// ─── PRODUCTS DATA (16 items) ─────────────────────────────────────────────────
const PRODUCTS = [
  { id: 1,  name: "Ilesa Tech Top",        price: 18500, description: "Vibrant hand made Top. Reflects tech incredibilities.", image: "https://images.unsplash.com/photo-1594938298603-c8148c4b4b4f?w=600&h=600&fit=crop", category: "Dresses",     badge: "Best Seller", rating: 4.9, reviews: 142 },
  { id: 2,  name: "Ilesa Tech truckers hat",       price: 32000, description: "Premium embroidered senator two-piece, flowing sleeves, royal finish.", image: "https://images.unsplash.com/photo-1516826957135-700dedea698c?w=600&h=600&fit=crop", category: "Men",         badge: "New",         rating: 4.7, reviews: 58  },
  { id: 3,  name: "Ilesa Tech Beanie",     price: 22000, description: "Classic Yoruba iro and buba in rich aso-oke fabric with matching gele.", image: "https://images.unsplash.com/photo-1583846783214-7229a91b20ed?w=600&h=600&fit=crop", category: "Women",       badge: null,          rating: 4.8, reviews: 203 },
  { id: 4,  name: "Ilesa Tech Umbrella",       price: 14500, description: "Soft cotton kaftan with geometric embroidery at neckline and cuffs.", image: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=600&h=600&fit=crop", category: "Unisex",      badge: "Hot",         rating: 4.6, reviews: 89  },
  { id: 5,  name: "Ilesa Tech Gloves",        price: 9800,  description: "Breathable linen dashiki with traditional embroidered pattern, relaxed fit.", image: "https://images.unsplash.com/photo-1503341504253-dff4815485f1?w=600&h=600&fit=crop", category: "Men",         badge: null,          rating: 4.5, reviews: 77  },
  { id: 6,  name: "Ilesa Tech Tank Top",     price: 11200, description: "Fitted peplum blouse in bold Ankara wax print, flattering A-line flare.", image: "https://images.unsplash.com/photo-1485968579580-b6d095142e6e?w=600&h=600&fit=crop", category: "Women",       badge: "Sale",        rating: 4.4, reviews: 61  },
  { id: 7,  name: "Ilesa Tech Pen",  price: 13500, description: "Indigo adire-dyed wide-leg trousers, elasticated waist, relaxed silhouette.", image: "https://images.unsplash.com/photo-1509631179647-0177331693ae?w=600&h=600&fit=crop", category: "Unisex",      badge: null,          rating: 4.7, reviews: 94  },
  { id: 8,  name: "Ilesa Tech Jotter",        price: 7500,  description: "Handwoven kente-inspired stole, versatile styling for any occasion.", image: "https://images.unsplash.com/photo-1601924994987-69e26d50dc26?w=600&h=600&fit=crop", category: "Accessories", badge: "New",         rating: 4.8, reviews: 115 },
  { id: 9,  name: "Ilesa Tech Cargo Shorts",        price: 28000, description: "Majestic grand boubou in embroidered organza, perfect for ceremonies.", image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=600&h=600&fit=crop", category: "Women",       badge: "Hot",         rating: 4.9, reviews: 178 },
  { id: 10, name: "Ilesa Tech Hand-Beaded Belt",      price: 8900,  description: "Bold Ankara-print cargo shorts with deep pockets and adjustable waistband.", image: "https://images.unsplash.com/photo-1591195853828-11db59a44f43?w=600&h=600&fit=crop", category: "Men",         badge: null,          rating: 4.3, reviews: 44  },
  { id: 11, name: "Ilesa Tech Co-ord Set",     price: 6500,  description: "Traditional Yoruba fila cap with intricate hand embroidery, multiple colours.", image: "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=600&h=600&fit=crop", category: "Accessories", badge: null,          rating: 4.6, reviews: 132 },
  { id: 12, name: "Ilesa Tech Sleeves",      price: 24500, description: "Floor-length chiffon maxi layered over Ankara-print inner, elegant drape.", image: "https://images.unsplash.com/photo-1496217590455-aa63a8550c23?w=600&h=600&fit=crop", category: "Dresses",     badge: "Best Seller", rating: 4.9, reviews: 217 },
  { id: 13, name: "Ilesa Tech Jean",    price: 19800, description: "Matching crop top and wide-leg trousers in geometric ogee wax-print fabric.", image: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=600&h=600&fit=crop", category: "Women",       badge: null,          rating: 4.5, reviews: 69  },
  { id: 14, name: "Ilesa Tech Watch",         price: 5200,  description: "Artisan hand-beaded waist belt in multi-colour pattern, adjustable fit.", image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&h=600&fit=crop", category: "Accessories", badge: "Sale",        rating: 4.4, reviews: 38  },
  { id: 15, name: "Ilesa Tech Bangles",        price: 12000, description: "Men's batik-dyed casual shirt, relaxed cut, breathable cotton, short sleeves.", image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=600&h=600&fit=crop", category: "Men",         badge: "New",         rating: 4.6, reviews: 83  },
  { id: 16, name: "Ilesa Tech Suspenders",      price: 9200,  description: "Faux-suede clutch with Ankara fabric panel, gold zip, wrist strap included.", image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&h=600&fit=crop", category: "Accessories", badge: null,          rating: 4.7, reviews: 101 },
];

const CATEGORIES = ["All", ...Array.from(new Set(PRODUCTS.map(p => p.category)))];

const SAMPLE_REVIEWS = [
  { id: 1, user: "Bhadmus Mercy Damilare.", avatar: "B", rating: 5, text: "Absolutely love this product. Build quality is exceptional and it works exactly as described.", date: "Feb 2025" },
  { id: 2, user: "Bhadmus Boluwaife Bhadmus.", avatar: "B", rating: 4, text: "Great value for the price. Shipping was fast and packaging was secure. Would buy again.", date: "Jan 2025" },
  { id: 3, user: "Bhadmus Grace ", avatar: "B", rating: 5, text: "This exceeded my expectations. Setup took under 5 minutes and it's been flawless since.", date: "Mar 2025" },
];

// ─── THEMES ───────────────────────────────────────────────────────────────────
const THEMES = {
  dark: {
    bg: "#080809", bg2: "#0e0e10", bg3: "#141416", card: "#0f0f11",
    border: "rgba(255,255,255,0.06)", borderHover: "rgba(175,229,7,0.25)",
    text: "#f2f2f4", muted: "#6b6b7a", accent: "#afe507", accent2: "#47d4ff",
    red: "#ff5555", navBg: "rgba(8,8,9,0.92)", textInverse: "#080809",
  },
  light: {
    bg: "#fafafa", bg2: "#f2f2f0", bg3: "#e8e8e4", card: "#ffffff",
    border: "rgba(0,0,0,0.08)", borderHover: "rgba(0,0,0,0.2)",
    text: "#0a0a0c", muted: "#72727e", accent: "#1a1a2e", accent2: "#0055bb",
    red: "#cc2222", navBg: "rgba(250,250,250,0.94)", textInverse: "#fafafa",
  },
};

// ─── STARS ────────────────────────────────────────────────────────────────────
function Stars({ rating, size = 12 }) {
  return (
    <span style={{ display: "inline-flex", gap: size <= 10 ? 0 : 1 }}>
      {[1,2,3,4,5].map(i => (
        <svg key={i} width={size} height={size} viewBox="0 0 24 24"
          fill={i <= Math.round(rating) ? "#afe507" : "none"}
          stroke="#afe507" strokeWidth="2">
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
        </svg>
      ))}
    </span>
  );
}

// ─── SCROLL REVEAL ────────────────────────────────────────────────────────────
function ScrollReveal({ children, delay = 0, direction = "up", style = {} }) {
  const [visible, setVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); observer.disconnect(); } },
      { threshold: 0.08 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const from = {
    up:    "translateY(28px)",
    down:  "translateY(-20px)",
    left:  "translateX(-28px)",
    right: "translateX(28px)",
    scale: "scale(0.94)",
  }[direction] || "translateY(28px)";

  return (
    <div ref={ref} style={{
      opacity: visible ? 1 : 0,
      transform: visible ? "translate(0) scale(1)" : from,
      transition: `opacity 0.6s cubic-bezier(0.22,1,0.36,1) ${delay}s, transform 0.6s cubic-bezier(0.22,1,0.36,1) ${delay}s`,
      ...style,
    }}>
      {children}
    </div>
  );
}


function Navbar({ page, setPage, cartCount, cartBouncing, theme, toggleTheme, user, setShowLogin, setUser, t }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [signInHovered, setSignInHovered] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 720);

  useEffect(() => {
    const handler = () => setIsMobile(window.innerWidth <= 720);
    window.addEventListener("resize", handler);
    return () => window.removeEventListener("resize", handler);
  }, []);

  const links = [
    { id: "home", label: "Home" },
    { id: "about", label: "About" },
    { id: "contact", label: "Contact" },
  ];
  const navigate = (id) => { setPage(id); setMenuOpen(false); };

  return (
    <nav style={{
      position: "sticky", top: 0, zIndex: 200,
      background: t.navBg, backdropFilter: "blur(24px) saturate(180%)",
      borderBottom: `1px solid ${t.border}`, transition: "background 0.3s, border-color 0.3s",
    }}>
      {/* ── Main bar ── */}
      <div style={{
        maxWidth:1200, margin:"0 auto", padding: "0 24px", height: 64,
        display: "flex", alignItems: "center", justifyContent: "space-between",
      }}>
        {/* Logo */}
        <button onClick={() => navigate("home")} style={{ background:"none", border:"none", cursor:"pointer", display:"flex", alignItems:"center", gap:8, flexShrink:0 }}>
          <img src={logo} alt="logo" style={{ width:32, height:32, objectFit:"cover", borderRadius:7, flexShrink:0 }} />
          <span style={{ fontFamily:"'Poppins',sans-serif", fontWeight:900, fontSize:15, color:t.accent, letterSpacing:"-0.03em", whiteSpace:"nowrap" }}>
            IlesaTechShop<span style={{ color: t.accent }}>.</span>
          </span>
        </button>

        {/* ── Desktop nav links (hidden on mobile) ── */}
        {!isMobile && (
          <div style={{ display:"flex", alignItems:"center", gap:4 }}>
            {links.map(l => (
              <button key={l.id} onClick={() => navigate(l.id)} style={{
                background: page===l.id ? `${t.accent}18` : "none", border:"none", cursor:"pointer",
                fontFamily:"'Poppins',sans-serif", fontWeight:500, fontSize:14,
                color: page===l.id ? t.accent : t.muted,
                padding:"6px 13px", borderRadius:8, transition:"all 0.2s",
              }}>{l.label}</button>
            ))}
            <button onClick={() => navigate("cart")} style={{
              background: page==="cart" ? `${t.accent}18` : "none", border:"none", cursor:"pointer",
              fontFamily:"'Poppins',sans-serif", fontWeight:500, fontSize:14,
              color: page==="cart" ? t.accent : t.muted,
              padding:"6px 13px", borderRadius:8,
              display:"flex", alignItems:"center", gap:6, transition:"all 0.2s",
            }}>
              <span style={{ animation: cartBouncing ? "cartPop 0.4s ease" : "none", display:"flex" }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/>
                  <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
                </svg>
              </span>
              Cart
              {cartCount > 0 && (
                <span style={{ background: t.accent, color: t.textInverse, borderRadius:100, fontFamily:"'Poppins',sans-serif", fontWeight:700, fontSize:10, padding:"1px 6px", lineHeight:"16px" }}>{cartCount}</span>
              )}
            </button>
            <button onClick={toggleTheme} title="Toggle theme" style={{
              background: t.bg3, border:`1px solid ${t.border}`, borderRadius:8,
              width:34, height:34, display:"flex", alignItems:"center", justifyContent:"center",
              cursor:"pointer", color: t.muted, transition:"all 0.2s", marginLeft:2,
            }}>
              {theme === "dark"
                ? <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>
                : <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>
              }
            </button>
            {user ? (
              <div style={{ display:"flex", alignItems:"center", gap:8, marginLeft:4 }}>
                <div style={{ width:32, height:32, borderRadius:"50%", background: t.accent, color: t.textInverse, display:"flex", alignItems:"center", justifyContent:"center", fontFamily:"'Poppins',sans-serif", fontWeight:700, fontSize:13 }}>{user.name[0].toUpperCase()}</div>
                <button onClick={() => setUser(null)} style={{ background:"none", border:`1px solid ${t.border}`, borderRadius:7, padding:"4px 10px", color: t.muted, fontSize:12, cursor:"pointer", fontFamily:"'Poppins',sans-serif" }}>Sign out</button>
              </div>
            ) : (
              <button
                onClick={() => setShowLogin(true)}
                onMouseEnter={() => setSignInHovered(true)}
                onMouseLeave={() => setSignInHovered(false)}
                style={{
                  background: signInHovered ? "transparent" : t.accent,
                  color: signInHovered ? t.accent : t.textInverse,
                  border: `2px solid ${t.accent}`,
                  borderRadius:9, padding:"6px 16px",
                  fontFamily:"'Poppins',sans-serif", fontWeight:700, fontSize:12,
                  letterSpacing:"0.04em", textTransform:"uppercase", cursor:"pointer", marginLeft:4,
                  transition:"all 0.25s ease",
                  boxShadow: signInHovered ? `0 0 16px ${t.accent}50` : "none",
                  transform: signInHovered ? "translateY(-1px)" : "translateY(0)",
                }}>Sign In</button>
            )}
          </div>
        )}

        {/* ── Mobile right: cart + sign in + hamburger (shown only on mobile) ── */}
        {isMobile && (
          <div style={{ display:"flex", alignItems:"center", gap:6 }}>
            <button onClick={() => navigate("cart")} style={{ background:"none", border:"none", cursor:"pointer", color: page==="cart" ? t.accent : t.muted, position:"relative", padding:6, display:"flex" }}>
              <span style={{ animation: cartBouncing ? "cartPop 0.4s ease" : "none", display:"flex" }}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/>
                  <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
                </svg>
              </span>
              {cartCount > 0 && (
                <span style={{ position:"absolute", top:0, right:0, background: t.accent, color: t.textInverse, borderRadius:"50%", width:16, height:16, fontSize:9, fontWeight:700, display:"flex", alignItems:"center", justifyContent:"center", fontFamily:"'Poppins',sans-serif" }}>{cartCount}</span>
              )}
            </button>

            {/* Always-visible Sign In / avatar on mobile */}
            {user ? (
              <div style={{ width:32, height:32, borderRadius:"50%", background: t.accent, color: t.textInverse, display:"flex", alignItems:"center", justifyContent:"center", fontFamily:"'Poppins',sans-serif", fontWeight:700, fontSize:13, flexShrink:0 }}>
                {user.name[0].toUpperCase()}
              </div>
            ) : (
              <button onClick={() => setShowLogin(true)} style={{
                background: t.accent, color: t.textInverse,
                border: `2px solid ${t.accent}`,
                borderRadius:8, padding:"6px 12px",
                fontFamily:"'Poppins',sans-serif", fontWeight:700, fontSize:11,
                letterSpacing:"0.04em", textTransform:"uppercase", cursor:"pointer",
                whiteSpace:"nowrap",
              }}>Sign In</button>
            )}

            <button onClick={() => setMenuOpen(o => !o)} style={{ background:"none", border:"none", cursor:"pointer", color: t.text, padding:6, display:"flex" }}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"
                style={{ transition:"transform 0.3s ease", transform: menuOpen ? "rotate(90deg)" : "rotate(0deg)" }}>
                {menuOpen
                  ? <><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></>
                  : <><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></>
                }
              </svg>
            </button>
          </div>
        )}
      </div>

      {/* ── Mobile dropdown (shown only on mobile when open) ── */}
      {isMobile && menuOpen && (
        <div style={{
          borderTop:`1px solid ${t.border}`,
          background: t.navBg,
          padding:"12px 14px 18px",
          animation:"slideDown 0.25s ease",
        }}>
          {/* Nav links */}
          {links.map(l => {
            const isActive = page === l.id;
            return (
              <button key={l.id} onClick={() => navigate(l.id)} style={{
                display:"flex", alignItems:"center", justifyContent:"center",
                width:"100%", textAlign:"center",
                background: isActive ? `${t.accent}14` : "none",
                border: `1px solid ${isActive ? t.accent+"30" : "transparent"}`,
                cursor:"pointer",
                fontFamily:"'Poppins',sans-serif", fontWeight: isActive ? 700 : 500,
                fontSize:15, color: isActive ? t.accent : t.text,
                padding:"14px 16px", borderRadius:12,
                marginBottom:6, transition:"all 0.2s", gap:8,
              }}>
                <span>{l.label}</span>
                {isActive && (
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <polyline points="20 6 9 17 4 12"/>
                  </svg>
                )}
              </button>
            );
          })}

          {/* Bottom row: greeting (if signed in) + theme toggle */}
          <div style={{
            borderTop:`1px solid ${t.border}`,
            marginTop:10, paddingTop:14,
            display:"flex", alignItems:"center",
            justifyContent: user ? "space-between" : "flex-end",
            gap:10,
          }}>
            {user && (
              <div style={{ display:"flex", alignItems:"center", gap:8 }}>
                <div style={{
                  width:30, height:30, borderRadius:"50%",
                  background: t.accent, color: t.textInverse,
                  display:"flex", alignItems:"center", justifyContent:"center",
                  fontFamily:"'Poppins',sans-serif", fontWeight:700, fontSize:13,
                }}>{user.name[0].toUpperCase()}</div>
                <span style={{ fontSize:13, color:t.muted, fontFamily:"'Poppins',sans-serif" }}>
                  Hi, {user.name.split(" ")[0]}
                </span>
                <button onClick={() => { setUser(null); setMenuOpen(false); }} style={{
                  background:"none", border:`1px solid ${t.border}`, borderRadius:7,
                  padding:"4px 10px", color: t.muted, fontSize:12,
                  cursor:"pointer", fontFamily:"'Poppins',sans-serif",
                }}>Sign out</button>
              </div>
            )}
            <button onClick={toggleTheme} style={{
              background: t.bg3, border:`1px solid ${t.border}`, borderRadius:8,
              width:38, height:38, display:"flex", alignItems:"center",
              justifyContent:"center", cursor:"pointer", color: t.muted, flexShrink:0,
            }}>
              {theme === "dark"
                ? <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>
                : <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>
              }
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}

// ─── LOGIN MODAL ──────────────────────────────────────────────────────────────
function LoginModal({ onClose, onLogin, t, theme }) {
  const [tab, setTab] = useState("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [socialLoading, setSocialLoading] = useState(null); // "google"|"facebook"|"x"

  const iStyle = {
    width:"100%", background: t.bg2, border:`1px solid ${t.border}`,
    borderRadius:10, padding:"11px 14px", color: t.text,
    fontSize:14, fontFamily:"'Poppins',sans-serif", outline:"none", transition:"border-color 0.2s",
  };

  const handleSubmit = () => {
    if (!email || !password) { setError("Please fill all fields."); return; }
    if (tab === "signup" && !name) { setError("Please enter your name."); return; }
    onLogin({ name: tab === "signup" ? name : email.split("@")[0], email, avatar: null });
    onClose();
  };

  const handleSocial = (provider) => {
    setSocialLoading(provider);
    const fakeProfiles = {
      google:   { name: "Demo User", email: "demo@gmail.com",    avatar: "G", color: "#ea4335" },
      facebook: { name: "Demo User", email: "demo@facebook.com", avatar: "f", color: "#1877f2" },
      x:        { name: "Demo User", email: "demo@x.com",        avatar: "𝕏", color: "#000000" },
    };
    setTimeout(() => {
      onLogin({ ...fakeProfiles[provider], provider });
      onClose();
    }, 1400);
  };

  const SOCIALS = [
    {
      id: "google",
      label: "Continue with Google",
      color: "#fff",
      textColor: "#3c4043",
      border: "rgba(0,0,0,0.18)",
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24">
          <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
          <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
          <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"/>
          <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
        </svg>
      ),
    },
    {
      id: "facebook",
      label: "Continue with Facebook",
      color: "#1877f2",
      textColor: "#fff",
      border: "transparent",
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="#fff">
          <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
        </svg>
      ),
    },
    {
      id: "x",
      label: "Continue with X",
      color: theme === "dark" ? "#fff" : "#000",
      textColor: theme === "dark" ? "#000" : "#fff",
      border: "transparent",
      icon: (
        <svg width="16" height="16" viewBox="0 0 24 24" fill={theme === "dark" ? "#000" : "#fff"}>
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.737-8.835L1.254 2.25H8.08l4.254 5.622L18.244 2.25zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
        </svg>
      ),
    },
  ];

  return (
    <div onClick={onClose} style={{
      position:"fixed", inset:0, zIndex:500,
      background:"rgba(0,0,0,0.65)", backdropFilter:"blur(6px)",
      display:"flex", alignItems:"center", justifyContent:"center", padding:20,
      overflowY:"auto",
    }}>
      <div onClick={e => e.stopPropagation()} style={{
        background: t.card, border:`1px solid ${t.border}`,
        borderRadius:20, padding:32, width:"100%", maxWidth:400,
        animation:"modalIn 0.25s ease", margin:"auto",
      }}>
        {/* Close button */}
        <div style={{ display:"flex", justifyContent:"flex-end", marginBottom:4 }}>
          <button onClick={onClose} style={{ background:"none", border:"none", cursor:"pointer", color:t.muted, padding:4, borderRadius:6, display:"flex" }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
          </button>
        </div>

        {/* Tab switcher */}
        <div style={{ display:"flex", gap:4, marginBottom:24, background: t.bg2, borderRadius:10, padding:4 }}>
          {["login","signup"].map(tb => (
            <button key={tb} onClick={() => { setTab(tb); setError(""); }} style={{
              flex:1, padding:8, borderRadius:7, border:"none", cursor:"pointer",
              background: tab===tb ? t.card : "transparent",
              color: tab===tb ? t.text : t.muted,
              fontFamily:"'Poppins',sans-serif", fontWeight:700, fontSize:13,
              letterSpacing:"0.03em", transition:"all 0.2s",
            }}>{tb==="login" ? "Sign In" : "Sign Up"}</button>
          ))}
        </div>

        <h2 style={{ fontFamily:"'Poppins',sans-serif", fontWeight:800, fontSize:22, marginBottom:4, letterSpacing:"-0.02em", color: t.text }}>
          {tab==="login" ? "Welcome back" : "Create account"}
        </h2>
        <p style={{ color: t.muted, fontSize:13, marginBottom:22 }}>
          {tab==="login" ? "Sign in to your Ilesa account." : "Join thousands of fashion lovers."}
        </p>

        {/* ── Social buttons ── */}
        <div style={{ display:"flex", flexDirection:"column", gap:10, marginBottom:20 }}>
          {SOCIALS.map(s => (
            <button key={s.id} onClick={() => handleSocial(s.id)} disabled={!!socialLoading} style={{
              width:"100%", display:"flex", alignItems:"center", justifyContent:"center", gap:10,
              background: s.color, color: s.textColor,
              border:`1px solid ${s.border}`, borderRadius:11, padding:"11px 16px",
              fontFamily:"'Poppins',sans-serif", fontWeight:600, fontSize:14,
              cursor: socialLoading ? "not-allowed" : "pointer",
              opacity: socialLoading && socialLoading !== s.id ? 0.5 : 1,
              transition:"all 0.2s", position:"relative", overflow:"hidden",
            }}>
              {socialLoading === s.id ? (
                <>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" style={{ animation:"spin 0.7s linear infinite" }}>
                    <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/>
                  </svg>
                  Connecting…
                </>
              ) : (
                <>{s.icon} {s.label}</>
              )}
            </button>
          ))}
        </div>

        {/* Divider */}
        <div style={{ display:"flex", alignItems:"center", gap:12, marginBottom:20 }}>
          <div style={{ flex:1, height:1, background: t.border }}/>
          <span style={{ fontSize:12, color:t.muted, whiteSpace:"nowrap" }}>or continue with email</span>
          <div style={{ flex:1, height:1, background: t.border }}/>
        </div>

        {/* Email/password fields */}
        <div style={{ display:"flex", flexDirection:"column", gap:12 }}>
          {tab === "signup" && (
            <input style={iStyle} placeholder="Full name" value={name} onChange={e => setName(e.target.value)}
              onFocus={e => e.target.style.borderColor=t.accent} onBlur={e => e.target.style.borderColor=t.border}/>
          )}
          <input style={iStyle} type="email" placeholder="Email address" value={email} onChange={e => setEmail(e.target.value)}
            onFocus={e => e.target.style.borderColor=t.accent} onBlur={e => e.target.style.borderColor=t.border}/>
          <input style={iStyle} type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)}
            onFocus={e => e.target.style.borderColor=t.accent} onBlur={e => e.target.style.borderColor=t.border}/>
        </div>

        {error && <p style={{ color: t.red, fontSize:12, marginTop:10 }}>{error}</p>}

        <button onClick={handleSubmit} style={{
          width:"100%", marginTop:16, background: t.accent, color: t.textInverse,
          border:"none", borderRadius:8, padding:"13px",
          fontFamily:"'Poppins',sans-serif", fontWeight:700, fontSize:14,
          letterSpacing:"0.04em", textTransform:"uppercase", cursor:"pointer",
        }}>{tab==="login" ? "Sign In →" : "Create Account →"}</button>

        <p style={{ textAlign:"center", fontSize:12, color: t.muted, marginTop:16 }}>
          {tab==="login" ? "No account? " : "Already have one? "}
          <button onClick={() => setTab(tab==="login"?"signup":"login")} style={{
            background:"none", border:"none", cursor:"pointer",
            color: t.accent, fontWeight:600, fontSize:12,
          }}>{tab==="login" ? "Sign up" : "Sign in"}</button>
        </p>
      </div>
    </div>
  );
}

// ─── PRODUCT CARD ─────────────────────────────────────────────────────────────
function ProductCard({ product, onAddToCart, onView, index, wishlist, toggleWishlist, t, theme }) {
  const [hovered, setHovered] = useState(false);
  const [added, setAdded] = useState(false);
  const [visible, setVisible] = useState(false);
  const ref = useRef(null);
  const isWished = wishlist.includes(product.id);

  // Scroll-in animation via IntersectionObserver
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); observer.disconnect(); } },
      { threshold: 0.12 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const badgeStyle = {
    "Best Seller": { bg:`${t.accent}18`, color: t.accent },
    "Hot":         { bg:"rgba(255,100,50,0.14)", color:"#ff6432" },
    "New":         { bg:`${t.accent2}14`, color: t.accent2 },
    "Sale":        { bg:`${t.red}14`, color: t.red },
  };

  return (
    <div
      ref={ref}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={() => onView(product)}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible
          ? "translateY(0) scale(1)"
          : `translateY(32px) scale(0.97)`,
        transition: `opacity 0.5s cubic-bezier(0.22,1,0.36,1) ${index * 0.06}s, transform 0.5s cubic-bezier(0.22,1,0.36,1) ${index * 0.06}s, box-shadow 0.32s ease, border-color 0.32s ease`,
        background: t.card,
        border:`1px solid ${hovered ? t.accent+"40" : t.border}`,
        borderRadius:16, overflow:"hidden", cursor:"pointer",
        boxShadow: hovered ? `0 20px 48px rgba(0,0,0,${theme==="dark"?0.5:0.1})` : "none",
        display:"flex", flexDirection:"column",
      }}
    >
      <div style={{ position:"relative", paddingBottom:"72%", overflow:"hidden", background: t.bg3 }}>
        <img src={product.image} alt={product.name} style={{
          position:"absolute", inset:0, width:"100%", height:"100%", objectFit:"cover",
          transition:"transform 0.5s ease", transform: hovered ? "scale(1.07)" : "scale(1)",
        }}/>
        {product.badge && (
          <span style={{
            position:"absolute", top:8, left:8, padding:"2px 8px", borderRadius:5,
            fontSize:9, fontFamily:"'Poppins',sans-serif", fontWeight:700,
            letterSpacing:"0.06em", textTransform:"uppercase",
            background: badgeStyle[product.badge].bg,
            color: badgeStyle[product.badge].color,
            backdropFilter:"blur(8px)",
          }}>{product.badge}</span>
        )}
        <button onClick={e => { e.stopPropagation(); toggleWishlist(product.id); }} style={{
          position:"absolute", top:8, right:8, width:28, height:28, borderRadius:"50%",
          border:"none", cursor:"pointer",
          display:"flex", alignItems:"center", justifyContent:"center",
          transition:"transform 0.2s, background 0.2s",
          animation: isWished ? "heartbeat 0.6s ease" : "none",
          background: isWished ? "rgba(255,85,85,0.25)" : "rgba(0,0,0,0.45)",
          backdropFilter:"blur(8px)",
        }}>
          <svg width="12" height="12" viewBox="0 0 24 24" fill={isWished?"#ff5555":"none"} stroke={isWished?"#ff5555":"white"} strokeWidth="2.5">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
          </svg>
        </button>
      </div>

      <div style={{ padding:"10px 10px 12px", flex:1, display:"flex", flexDirection:"column", gap:4 }}>
        <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", gap:4, minWidth:0 }}>
          <span style={{ fontSize:9, color: t.muted, fontWeight:500, letterSpacing:"0.04em", textTransform:"uppercase", fontFamily:"'DM Sans',sans-serif", overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap", minWidth:0, flex:1 }}>{product.category}</span>
          <div style={{ display:"flex", alignItems:"center", gap:1, flexShrink:0 }}>
            <Stars rating={product.rating} size={9}/>
          </div>
        </div>
        <h3 style={{ fontFamily:"'Poppins',sans-serif", fontWeight:700, fontSize:12, color: t.text, lineHeight:1.3, letterSpacing:"-0.01em" }}>{product.name}</h3>
        <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginTop:"auto", paddingTop:6 }}>
          <span style={{ fontFamily:"'Poppins',sans-serif", fontWeight:800, fontSize:14, color: t.text, letterSpacing:"-0.02em" }}>
            {"₦" + product.price.toLocaleString("en-NG")}
          </span>
          <button onClick={e => { e.stopPropagation(); onAddToCart(product); setAdded(true); setTimeout(()=>setAdded(false),1600); }} style={{
            background: added ? `${t.accent}18` : t.accent,
            color: added ? t.accent : t.textInverse,
            border: added ? `1px solid ${t.accent}40` : "none",
            borderRadius:7, padding:"5px 10px",
            fontFamily:"'Poppins',sans-serif", fontWeight:700, fontSize:10,
            letterSpacing:"0.04em", textTransform:"uppercase", cursor:"pointer",
            transition:"all 0.22s ease", display:"flex", alignItems:"center", gap:4,
          }}>
            {added ? (
              <><svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><polyline points="20 6 9 17 4 12"/></svg>Added</>
            ) : (
              <><svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>Add</>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── HERO ─────────────────────────────────────────────────────────────────────
function Hero({ setPage, theme, t }) {
  const [shopHovered, setShopHovered] = useState(false);
  const [learnHovered, setLearnHovered] = useState(false);
  const stats = [{ n:"16+", l:"Products" },{ n:"4.7★", l:"Rating" },{ n:"2K+", l:"Customers" },{ n:"₦0", l:"Ship ₦50k+" }];
  const tickerItems = ["New Arrivals","Free Shipping over ₦50k","African Fashion","Quality Merch","Ankara Styles","Limited Drops","Fresh Fits","Ilesa Store"];
  return (
    <>
    <div style={{ width:"100%", background: theme==="dark" ? "#080809" : "#fafafa", borderBottom:`1px solid ${t.border}` }}>
    <div className="hero-wrap" style={{
      width:"100%", position:"relative", overflow:"hidden",
      background: theme==="dark" ? "#080809" : "#fafafa",
      }}>
      {/* Subtle grid pattern overlay */}
      <div style={{ position:"absolute", inset:0, pointerEvents:"none", opacity: theme==="dark" ? 0.025 : 0.04,
        backgroundImage:`linear-gradient(${t.text} 1px,transparent 1px),linear-gradient(90deg,${t.text} 1px,transparent 1px)`,
        backgroundSize:"60px 60px" }}/>

      {/* Accent glow */}
      <div style={{ position:"absolute", top:-160, right:-100, width:500, height:500, borderRadius:"50%", pointerEvents:"none",
        background:`radial-gradient(circle,${t.accent}0e 0%,transparent 60%)`,
        animation:"orb 20s ease-in-out infinite" }}/>

      <div style={{ maxWidth:720, position:"relative", zIndex:1 }}>
        {/* Eyebrow label */}
        <div className="fade-up" style={{ display:"inline-flex", alignItems:"center", gap:8, marginBottom:24 }}>
          <div style={{ width:5, height:5, borderRadius:"50%", background:t.accent, animation:"pulse 2s infinite" }}/>
          <span style={{ fontFamily:"'DM Sans',sans-serif", fontSize:11, fontWeight:500, letterSpacing:"0.14em", textTransform:"uppercase", color:t.muted }}>
            Ilesa Fashion Store — New Arrivals
          </span>
        </div>

        <h1 className="fade-up" style={{
          fontFamily:"'Poppins',sans-serif", fontWeight:900,
          fontSize:"clamp(38px,6vw,76px)", letterSpacing:"-0.04em",
          lineHeight:1.0, color:t.text, marginBottom:20, animationDelay:"0.06s",
        }}>
          I'am actually proud to be a tech personal yeah...<br/>
          <span style={{ color:t.accent }}>Show it off.</span>
        </h1>

        <p className="fade-up" style={{ color:t.muted, fontSize:17, lineHeight:1.7, maxWidth:480, marginBottom:36, animationDelay:"0.12s", fontFamily:"'DM Sans',sans-serif", fontWeight:400 }}>
          From sleek hoodies to stylish tees, every piece of Ilesa Tech Community merch is designed for comfort, quality, and pride. Perfect for coding marathons, meetups, or simply showing off your tech passion.
        </p>

        <div className="fade-up hero-ctas" style={{ display:"flex", gap:14, flexWrap:"wrap", animationDelay:"0.18s" }}>
          <button
            onClick={() => { const el = document.getElementById("products-section"); if(el) el.scrollIntoView({behavior:"smooth"}); }}
            onMouseEnter={() => setShopHovered(true)}
            onMouseLeave={() => setShopHovered(false)}
            style={{
              background: shopHovered ? "transparent" : t.accent,
              color: shopHovered ? t.accent : t.textInverse,
              border:`2px solid ${t.accent}`,
              borderRadius:8, padding:"14px 32px",
              fontFamily:"'Poppins',sans-serif", fontWeight:700, fontSize:13, letterSpacing:"0.06em",
              textTransform:"uppercase", cursor:"pointer", display:"flex", alignItems:"center", gap:9,
              transition:"all 0.22s ease",
              boxShadow: shopHovered ? `0 0 32px ${t.accent}50` : "none",
              transform: shopHovered ? "translateY(-2px)" : "translateY(0)",
            }}>
            Shop Now
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"
              style={{ transform: shopHovered ? "translateX(4px)" : "translateX(0)", transition:"transform 0.22s" }}>
              <line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>
            </svg>
          </button>
          <button
            onClick={() => setPage("about")}
            onMouseEnter={() => setLearnHovered(true)}
            onMouseLeave={() => setLearnHovered(false)}
            style={{
              background:"transparent", color: learnHovered ? t.accent : t.muted,
              border:`1px solid ${learnHovered ? t.accent+"60" : t.border}`,
              borderRadius:8, padding:"14px 32px",
              fontFamily:"'DM Sans',sans-serif", fontWeight:500, fontSize:14,
              cursor:"pointer", transition:"all 0.22s ease",
              transform: learnHovered ? "translateY(-2px)" : "translateY(0)",
            }}>
            Our Story
          </button>
        </div>

        {/* Stats row */}
        <div className="fade-up stats-bar" style={{ gap:0, marginTop:52, paddingTop:28, borderTop:`1px solid ${t.border}`, animationDelay:"0.24s" }}>
          {stats.map((s,i) => (
            <div key={i} style={{
              flex:"1 1 100px", padding:"0 28px 0 0",
              borderRight: i<stats.length-1 ? `1px solid ${t.border}` : "none",
              marginRight: i<stats.length-1 ? 28 : 0,
              animation:"countUp 0.5s cubic-bezier(0.22,1,0.36,1) both",
              animationDelay:`${0.28+i*0.08}s`,
            }}>
              <div style={{ fontFamily:"'Poppins',sans-serif", fontWeight:800, fontSize:24, color:t.accent, letterSpacing:"-0.02em" }}>{s.n}</div>
              <div style={{ fontFamily:"'DM Sans',sans-serif", fontSize:12, color:t.muted, marginTop:2, letterSpacing:"0.02em" }}>{s.l}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
    </div>

    {/* ── Marquee ticker strip ── */}
    <div style={{ background:t.accent, padding:"9px 0", overflow:"hidden" }}>
      <div className="ticker-inner">
        {[...tickerItems, ...tickerItems].map((item, i) => (
          <span key={i} style={{
            fontFamily:"'Poppins',sans-serif", fontWeight:700, fontSize:10,
            letterSpacing:"0.12em", textTransform:"uppercase",
            color:t.textInverse, padding:"0 32px", flexShrink:0,
          }}>
            {item} <span style={{ opacity:0.35, marginLeft:10 }}>◆</span>
          </span>
        ))}
      </div>
    </div>
    </>
  );
}

// ─── HOME PAGE ────────────────────────────────────────────────────────────────
function Home({ onAddToCart, onViewProduct, wishlist, toggleWishlist, t, theme, setPage }) {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [sortBy, setSortBy] = useState("default");

  const filtered = useMemo(() => {
    let list = [...PRODUCTS];
    if (activeCategory !== "All") list = list.filter(p => p.category === activeCategory);
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(p => p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q));
    }
    if (sortBy === "price-asc") list.sort((a,b) => a.price-b.price);
    if (sortBy === "price-desc") list.sort((a,b) => b.price-a.price);
    if (sortBy === "rating") list.sort((a,b) => b.rating-a.rating);
    if (sortBy === "name") list.sort((a,b) => a.name.localeCompare(b.name));
    return list;
  }, [search, activeCategory, sortBy]);

  return (
    <div style={{ width:"100%" }}>
      <Hero setPage={setPage} theme={theme} t={t} />
      <div id="products-section" className="section-pad" style={{ width:"100%" }}>
        <div style={{ display:"flex", alignItems:"flex-end", justifyContent:"space-between", marginBottom:24, flexWrap:"wrap", gap:12 }}>
          <div>
            <h2 style={{ fontFamily:"'Poppins',sans-serif", fontWeight:800, fontSize:24, letterSpacing:"-0.03em", color:t.text, fontFamily:"'Poppins',sans-serif" }}>All Products</h2>
            <p style={{ color:t.muted, fontSize:12, marginTop:4, fontFamily:"'DM Sans',sans-serif", letterSpacing:"0.02em" }}>{filtered.length} items</p>
          </div>
          <select value={sortBy} onChange={e => setSortBy(e.target.value)} style={{
            background:t.card, border:`1px solid ${t.border}`, borderRadius:10,
            padding:"9px 14px", color:t.muted, fontSize:13, fontFamily:"'DM Sans',sans-serif", letterSpacing:"0.01em",
            cursor:"pointer", outline:"none",
          }}>
            <option value="default">Featured</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="rating">Top Rated</option>
            <option value="name">Name: A to Z</option>
          </select>
        </div>

        <div style={{ display:"flex", gap:10, marginBottom:26, flexWrap:"wrap", alignItems:"center" }}>
          <div style={{ position:"relative", flex:"1 1 200px", maxWidth:300 }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={t.muted} strokeWidth="2.5" strokeLinecap="round" style={{ position:"absolute", left:13, top:"50%", transform:"translateY(-50%)", pointerEvents:"none" }}>
              <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
            </svg>
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search products..."
              style={{ width:"100%", background:t.card, border:`1px solid ${t.border}`, borderRadius:10, padding:"10px 14px 10px 38px", color:t.text, fontSize:13, fontFamily:"'DM Sans',sans-serif", outline:"none", transition:"border-color 0.2s" }}
              onFocus={e => e.target.style.borderColor=t.accent}
              onBlur={e => e.target.style.borderColor=t.border}
            />
          </div>
          <div style={{ display:"flex", gap:6, flexWrap:"wrap" }}>
            {CATEGORIES.map((cat,ci) => (
              <button key={cat} onClick={() => setActiveCategory(cat)} style={{
                background: activeCategory===cat ? t.accent : t.card,
                color: activeCategory===cat ? t.textInverse : t.muted,
                border:`1px solid ${activeCategory===cat ? "transparent" : t.border}`,
                borderRadius:6, padding:"6px 14px",
                fontFamily:"'DM Sans',sans-serif", fontWeight:500, fontSize:12, letterSpacing:"0.02em",
                cursor:"pointer", transition:"all 0.18s ease",
                transform: activeCategory===cat ? "translateY(-1px)" : "translateY(0)",
                boxShadow: activeCategory===cat ? `0 4px 12px ${t.accent}35` : "none",
              }}>{cat}</button>
            ))}
          </div>
        </div>

        {filtered.length === 0 ? (
          <div style={{ textAlign:"center", padding:"80px 20px", color:t.muted }}>
            <p style={{ fontFamily:"'Poppins',sans-serif", fontSize:20 }}>No products found</p>
            <p style={{ fontSize:13, marginTop:8 }}>Try adjusting your filters</p>
          </div>
        ) : (
          <div className="products-grid">
            {filtered.map((product, i) => (
              <ProductCard key={product.id} product={product} index={i}
                onAddToCart={onAddToCart} onView={onViewProduct}
                wishlist={wishlist} toggleWishlist={toggleWishlist} t={t} theme={theme}/>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

// ─── PRODUCT DETAIL PAGE ──────────────────────────────────────────────────────
function ProductPage({ product, onAddToCart, onBack, wishlist, toggleWishlist, t, theme, user, setShowLogin }) {
  const [added, setAdded] = useState(false);
  const [reviews, setReviews] = useState(SAMPLE_REVIEWS);
  const [reviewText, setReviewText] = useState("");
  const [reviewRating, setReviewRating] = useState(5);
  if (!product) return null;
  const isWished = wishlist.includes(product.id);

  const submitReview = () => {
    if (!user) { setShowLogin(true); return; }
    if (!reviewText.trim()) return;
    setReviews(prev => [{ id:Date.now(), user:user.name, avatar:user.name[0], rating:reviewRating, text:reviewText, date:"Just now" }, ...prev]);
    setReviewText(""); setReviewRating(5);
  };

  return (
    <div className="section-pad" style={{ width:"100%" }}>
      <button onClick={onBack} style={{ background:"none", border:"none", cursor:"pointer", color:t.muted, display:"flex", alignItems:"center", gap:6, fontSize:13, marginBottom:28, fontFamily:"'Poppins',sans-serif" }}
        onMouseEnter={e => e.currentTarget.style.color=t.text} onMouseLeave={e => e.currentTarget.style.color=t.muted}>
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="15 18 9 12 15 6"/></svg>
        ← Back
      </button>
      <ScrollReveal delay={0}>
        <div className="product-grid">
        <div style={{ borderRadius:20, overflow:"hidden", background:t.card, border:`1px solid ${t.border}`, aspectRatio:"1", position:"relative" }}>
          <img src={product.image} alt={product.name} style={{ width:"100%", height:"100%", objectFit:"cover" }}/>
          <button onClick={() => toggleWishlist(product.id)} style={{
            position:"absolute", top:16, right:16, width:40, height:40, borderRadius:"50%",
            background:"rgba(0,0,0,0.5)", backdropFilter:"blur(10px)", border:"none", cursor:"pointer",
            display:"flex", alignItems:"center", justifyContent:"center",
          }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill={isWished?"#ff5555":"none"} stroke={isWished?"#ff5555":"white"} strokeWidth="2.5">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
            </svg>
          </button>
        </div>
        <div>
          <span style={{ display:"inline-block", padding:"3px 12px", background:`${t.accent2}14`, color:t.accent2, border:`1px solid ${t.accent2}25`, borderRadius:6, fontSize:10, fontFamily:"'Poppins',sans-serif", fontWeight:700, letterSpacing:"0.08em", textTransform:"uppercase", marginBottom:14 }}>{product.category}</span>
          <h1 style={{ fontFamily:"'Poppins',sans-serif", fontWeight:800, fontSize:"clamp(26px,4vw,38px)", letterSpacing:"-0.03em", lineHeight:1.15, color:t.text, marginBottom:12 }}>{product.name}</h1>
          <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:16 }}>
            <Stars rating={product.rating} size={15}/>
            <span style={{ fontSize:13, color:t.muted }}>{product.rating} · {product.reviews} reviews</span>
          </div>
          <p style={{ color:t.muted, fontSize:15, lineHeight:1.7, marginBottom:24 }}>{product.description}</p>
          <div style={{ background:t.card, border:`1px solid ${t.border}`, borderRadius:12, padding:"14px 18px", marginBottom:28, display:"flex", flexDirection:"column", gap:9 }}>
            {["In Stock — Ships within 24h","Free shipping on orders over ₦50,000","30-day hassle-free returns"].map(perk => (
              <div key={perk} style={{ display:"flex", alignItems:"center", gap:10 }}>
                <div style={{ width:20, height:20, borderRadius:"50%", background:`${t.accent}14`, display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
                  <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke={t.accent} strokeWidth="3"><polyline points="20 6 9 17 4 12"/></svg>
                </div>
                <span style={{ fontSize:13, color:t.muted }}>{perk}</span>
              </div>
            ))}
          </div>
          <div className="price-action">
            <span style={{ fontFamily:"'Poppins',sans-serif", fontWeight:800, fontSize:36, letterSpacing:"-0.03em", color:t.text }}>{"₦" + product.price.toLocaleString("en-NG")}</span>
            <button onClick={() => { onAddToCart(product); setAdded(true); setTimeout(()=>setAdded(false),2000); }} style={{
              background: added ? `${t.accent}18` : t.accent,
              color: added ? t.accent : t.textInverse,
              border: added ? `1px solid ${t.accent}40` : "none",
              borderRadius:12, padding:"13px 28px", fontFamily:"'Poppins',sans-serif",
              fontWeight:700, fontSize:14, letterSpacing:"0.04em", textTransform:"uppercase",
              cursor:"pointer", transition:"all 0.25s ease", display:"flex", alignItems:"center", gap:8,
            }}>
              {added ? (<><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><polyline points="20 6 9 17 4 12"/></svg>Added to Cart</>) : (<><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>Add to Cart</>)}
            </button>
          </div>
        </div>
        </div>
      </ScrollReveal>

      {/* Reviews */}
      <div style={{ marginTop:56, borderTop:`1px solid ${t.border}`, paddingTop:40 }}>
        <h2 style={{ fontFamily:"'Poppins',sans-serif", fontWeight:800, fontSize:22, letterSpacing:"-0.02em", marginBottom:28, color:t.text }}>Customer Reviews</h2>
        <div style={{ background:t.card, border:`1px solid ${t.border}`, borderRadius:14, padding:20, marginBottom:24 }}>
          <p style={{ fontFamily:"'Poppins',sans-serif", fontWeight:700, fontSize:14, marginBottom:12, color:t.text }}>
            {user ? `Leave a review as ${user.name}` : "Sign in to leave a review"}
          </p>
          <div style={{ display:"flex", gap:4, marginBottom:12 }}>
            {[1,2,3,4,5].map(s => (
              <button key={s} onClick={() => setReviewRating(s)} style={{ background:"none", border:"none", cursor:"pointer", padding:2 }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill={s<=reviewRating?"#afe507":"none"} stroke="#afe507" strokeWidth="2">
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
                </svg>
              </button>
            ))}
          </div>
          <textarea value={reviewText} onChange={e => setReviewText(e.target.value)} disabled={!user}
            placeholder={user ? "Share your experience..." : "Sign in to write a review"}
            style={{ width:"100%", background:t.bg2, border:`1px solid ${t.border}`, borderRadius:10, padding:"11px 14px", color:t.text, fontSize:14, fontFamily:"'Poppins',sans-serif", outline:"none", resize:"vertical", minHeight:80, opacity:user?1:0.5 }}
            onFocus={e => e.target.style.borderColor=t.accent} onBlur={e => e.target.style.borderColor=t.border}/>
          <button onClick={submitReview} style={{ marginTop:10, background:t.accent, color:t.textInverse, border:"none", borderRadius:9, padding:"9px 20px", fontFamily:"'Poppins',sans-serif", fontWeight:700, fontSize:12, letterSpacing:"0.05em", cursor:"pointer" }}>
            {user ? "Post Review" : "Sign In to Review"}
          </button>
        </div>
        <div style={{ display:"flex", flexDirection:"column", gap:12 }}>
          {reviews.map((r, ri) => (
            <ScrollReveal key={r.id} delay={ri * 0.06}>
              <div style={{ background:t.card, border:`1px solid ${t.border}`, borderRadius:12, padding:18 }}>
                <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:10 }}>
                  <div style={{ width:34, height:34, borderRadius:"50%", background:t.accent, color:t.textInverse, display:"flex", alignItems:"center", justifyContent:"center", fontFamily:"'Poppins',sans-serif", fontWeight:700, fontSize:13, flexShrink:0 }}>{r.avatar}</div>
                  <div>
                    <p style={{ fontWeight:600, fontSize:13, color:t.text }}>{r.user}</p>
                    <div style={{ display:"flex", alignItems:"center", gap:6 }}>
                      <Stars rating={r.rating} size={11}/> <span style={{ fontSize:11, color:t.muted }}>{r.date}</span>
                    </div>
                  </div>
                </div>
                <p style={{ fontSize:14, color:t.muted, lineHeight:1.6 }}>{r.text}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── CART ITEM ────────────────────────────────────────────────────────────────
function CartItem({ item, onRemove, onUpdateQty, t, index = 0 }) {
  return (
    <ScrollReveal delay={index * 0.06}>
      <div style={{ display:"flex", alignItems:"center", gap:16, padding:16, background:t.card, border:`1px solid ${t.border}`, borderRadius:14 }}>
        <div style={{ width:72, height:72, borderRadius:10, overflow:"hidden", flexShrink:0, background:t.bg3 }}>
          <img src={item.image} alt={item.name} style={{ width:"100%", height:"100%", objectFit:"cover" }}/>
        </div>
        <div style={{ flex:1, minWidth:0 }}>
          <p style={{ fontFamily:"'Poppins',sans-serif", fontWeight:700, fontSize:14, color:t.text, whiteSpace:"nowrap", overflow:"hidden", textOverflow:"ellipsis" }}>{item.name}</p>
          <p style={{ fontSize:12, color:t.muted, marginTop:2 }}>{"₦" + item.price.toLocaleString("en-NG")} each</p>
          <div style={{ display:"flex", alignItems:"center", gap:8, marginTop:10 }}>
            <button onClick={() => onUpdateQty(item.id, item.qty-1)} style={{ width:26, height:26, borderRadius:6, background:t.bg3, border:`1px solid ${t.border}`, color:t.text, cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center", fontWeight:700, fontSize:16 }}>−</button>
            <span style={{ fontFamily:"'Poppins',sans-serif", fontWeight:600, fontSize:14, minWidth:20, textAlign:"center" }}>{item.qty}</span>
            <button onClick={() => onUpdateQty(item.id, item.qty+1)} style={{ width:26, height:26, borderRadius:6, background:t.bg3, border:`1px solid ${t.border}`, color:t.text, cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center", fontWeight:700, fontSize:16 }}>+</button>
          </div>
        </div>
        <div style={{ display:"flex", flexDirection:"column", alignItems:"flex-end", gap:10, flexShrink:0 }}>
          <span style={{ fontFamily:"'Poppins',sans-serif", fontWeight:700, fontSize:16, color:t.text }}>{"₦" + (item.price*item.qty).toLocaleString("en-NG")}</span>
          <button onClick={() => onRemove(item.id)} style={{ background:"none", border:"none", cursor:"pointer", color:t.muted, display:"flex", alignItems:"center", gap:4, fontSize:12, padding:4, borderRadius:4, transition:"color 0.15s" }}
            onMouseEnter={e => e.currentTarget.style.color=t.red} onMouseLeave={e => e.currentTarget.style.color=t.muted}>
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14H6L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4h6v2"/></svg>
            Remove
          </button>
        </div>
      </div>
    </ScrollReveal>
  );
}

// ─── CART PAGE ────────────────────────────────────────────────────────────────
function CartPage({ cart, onRemove, onUpdateQty, onGoHome, t, theme }) {
  const total = cart.reduce((s,i) => s+i.price*i.qty, 0);
  const itemCount = cart.reduce((s,i) => s+i.qty, 0);
  const shipping = total >= 50000 ? 0 : 2500;

  if (cart.length === 0) return (
    <div style={{ textAlign:"center", padding:"80px 24px" }}>
      <div className="fade-up" style={{ width:80, height:80, borderRadius:"50%", background:t.card, border:`1px solid ${t.border}`, display:"flex", alignItems:"center", justifyContent:"center", margin:"0 auto 24px" }}>
        <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke={t.muted} strokeWidth="1.5"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>
      </div>
      <h2 style={{ fontFamily:"'Poppins',sans-serif", fontWeight:800, fontSize:24, marginBottom:10, color:t.text }}>Your cart is empty</h2>
      <p style={{ color:t.muted, marginBottom:28 }}>Browse our store and find something you love.</p>
      <button onClick={onGoHome} style={{ background:t.accent, color:t.textInverse, border:"none", borderRadius:11, padding:"11px 24px", fontFamily:"'Poppins',sans-serif", fontWeight:700, fontSize:13, letterSpacing:"0.04em", textTransform:"uppercase", cursor:"pointer" }}>← Continue Shopping</button>
    </div>
  );

  return (
    <div className="section-pad" style={{ width:"100%" }}>
      <div style={{ display:"flex", alignItems:"baseline", justifyContent:"space-between", marginBottom:28, flexWrap:"wrap", gap:12 }}>
        <div>
          <h1 style={{ fontFamily:"'Poppins',sans-serif", fontWeight:800, fontSize:30, letterSpacing:"-0.03em", color:t.text }}>Your Cart</h1>
          <p style={{ color:t.muted, fontSize:13, marginTop:4 }}>{itemCount} {itemCount===1?"item":"items"}</p>
        </div>
        <button onClick={onGoHome} style={{ background:"none", border:"none", color:t.muted, cursor:"pointer", fontSize:13, fontFamily:"'Poppins',sans-serif" }}>← Keep shopping</button>
      </div>
      <div className="cart-grid">
        <div style={{ display:"flex", flexDirection:"column", gap:12 }}>
          {cart.map((item, i) => <CartItem key={item.id} item={item} index={i} onRemove={onRemove} onUpdateQty={onUpdateQty} t={t}/>)}
        </div>
        <div className="fade-up" style={{ background:t.card, border:`1px solid ${t.border}`, borderRadius:16, padding:24, position:"sticky", top:84 }}>
          <h2 style={{ fontFamily:"'Poppins',sans-serif", fontWeight:700, fontSize:16, marginBottom:20, color:t.text }}>Order Summary</h2>
          <div style={{ display:"flex", flexDirection:"column", gap:9, marginBottom:18 }}>
            {cart.map(item => (
              <div key={item.id} style={{ display:"flex", justifyContent:"space-between", fontSize:13 }}>
                <span style={{ color:t.muted }}>{item.name} <span style={{ opacity:.4 }}>x{item.qty}</span></span>
                <span style={{ color:t.text }}>{"₦" + (item.price*item.qty).toLocaleString("en-NG")}</span>
              </div>
            ))}
          </div>
          <div style={{ borderTop:`1px solid ${t.border}`, paddingTop:14, marginBottom:18, display:"flex", flexDirection:"column", gap:8 }}>
            <div style={{ display:"flex", justifyContent:"space-between", fontSize:13, color:t.muted }}>
              <span>Subtotal</span><span>{"₦" + total.toLocaleString("en-NG")}</span>
            </div>
            <div style={{ display:"flex", justifyContent:"space-between", fontSize:13 }}>
              <span style={{ color:t.muted }}>Shipping</span>
              <span style={{ color:t.accent, fontWeight:600 }}>{shipping===0?"Free!":"₦"+shipping.toLocaleString("en-NG")}</span>
            </div>
            {shipping > 0 && (
              <p style={{ fontSize:11, color:t.muted, background:`${t.accent}0a`, border:`1px solid ${t.accent}18`, borderRadius:6, padding:"6px 10px" }}>
                Add ₦{(50000-total).toLocaleString("en-NG")} more for free shipping!
              </p>
            )}
          </div>
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"baseline", marginBottom:18 }}>
            <span style={{ fontFamily:"'Poppins',sans-serif", fontWeight:700, fontSize:15, color:t.text }}>Total</span>
            <span style={{ fontFamily:"'Poppins',sans-serif", fontWeight:800, fontSize:24, letterSpacing:"-0.02em", color:t.text }}>{"₦" + (total+shipping).toLocaleString("en-NG")}</span>
          </div>
          <button onClick={() => alert("Checkout coming soon!")} style={{ width:"100%", background:t.accent, color:t.textInverse, border:"none", borderRadius:12, padding:14, fontFamily:"'Poppins',sans-serif", fontWeight:700, fontSize:14, letterSpacing:"0.04em", textTransform:"uppercase", cursor:"pointer" }}>Proceed to Checkout →</button>
          <p style={{ textAlign:"center", fontSize:11, color:t.muted, marginTop:12, display:"flex", alignItems:"center", justifyContent:"center", gap:5 }}>
            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
            Secure checkout
          </p>
        </div>
      </div>
    </div>
  );
}

// ─── ABOUT PAGE ───────────────────────────────────────────────────────────────
function AboutPage({ t, theme }) {
  const team = [{ name:"Abiodun-Onajobi Treasure", role:"Community Lead", av:"A" },{ name:"Ajewole Priscilla", role:"Community Manager", av:"A" },{ name:"Afeez Lawal Babatunde", role:"Community Coordinator", av:"S" },{ name:"Bhadmus Mercy", role:"Lead Developer", av:"B" }];
  const values = [
    { icon:"⚡", title:"Quality First", desc:"Every product is vetted by our team before it hits the store." },
    { icon:"🚀", title:"Fast Delivery", desc:"Same-day dispatch on orders placed before 2pm." },
    { icon:"🔒", title:"Secure Shopping", desc:"SSL encryption and trusted payment gateways only." },
    { icon:"💬", title:"Real Support", desc:"Humans respond to every ticket within 4 hours." },
  ];
  return (
    <div className="page-pad" style={{ width:"100%" }}>
      <ScrollReveal delay={0}>
        <div style={{ maxWidth:640, marginBottom:64 }}>
          <span style={{ display:"inline-block", padding:"3px 12px", background:`${t.accent}12`, color:t.accent, border:`1px solid ${t.accent}22`, borderRadius:6, fontSize:10, fontFamily:"'Poppins',sans-serif", fontWeight:700, letterSpacing:"0.08em", textTransform:"uppercase", marginBottom:16 }}>Our Story</span>
          <h1 style={{ fontFamily:"'Poppins',sans-serif", fontWeight:800, fontSize:"clamp(30px,5vw,50px)", letterSpacing:"-0.03em", lineHeight:1.1, color:t.text, marginBottom:18 }}>
            Official Merchandise for<br/>the Ilesa Tech Community.
          </h1>
          <p style={{ color:t.muted, fontSize:15, lineHeight:1.8, fontFamily:"'DM Sans',sans-serif" }}>Ilesa Tech Store was launched in 2025 as the official merchandise platform for the Ilesa Tech Community. Our goal is to give developers, designers, creators, and tech enthusiasts a way to express their identity through quality wears. Every hoodie, jogger, and accessory we produce reflects the spirit of innovation, unity, and growth that defines the Ilesa tech movement.</p>
          <p style={{ color:t.muted, fontSize:15, lineHeight:1.8, marginTop:14, fontFamily:"'DM Sans',sans-serif" }}>Today, our wears represent the spirit of Ilesa Tech.</p>
        </div>
      </ScrollReveal>
      <div style={{ marginBottom:64 }}>
        <h2 style={{ fontFamily:"'Poppins',sans-serif", fontWeight:800, fontSize:22, letterSpacing:"-0.02em", marginBottom:26, color:t.text }}>What we stand for</h2>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(240px,1fr))", gap:16 }}>
          {values.map((v,i) => (
            <ScrollReveal key={i} delay={i * 0.08}>
              <div style={{
                background:t.card, border:`1px solid ${t.border}`, borderRadius:14, padding:22,
                transition:"all 0.3s cubic-bezier(0.22,1,0.36,1)", cursor:"default", height:"100%",
              }}
                onMouseEnter={e => { e.currentTarget.style.transform="translateY(-6px)"; e.currentTarget.style.borderColor=t.accent+"40"; e.currentTarget.style.boxShadow=`0 20px 50px rgba(0,0,0,0.2)`; }}
                onMouseLeave={e => { e.currentTarget.style.transform="translateY(0)"; e.currentTarget.style.borderColor=t.border; e.currentTarget.style.boxShadow="none"; }}
              >
                <div style={{ fontSize:28, marginBottom:12 }}>{v.icon}</div>
                <h3 style={{ fontFamily:"'Poppins',sans-serif", fontWeight:700, fontSize:15, color:t.text, marginBottom:8 }}>{v.title}</h3>
                <p style={{ fontSize:13, color:t.muted, lineHeight:1.65, fontFamily:"'DM Sans',sans-serif" }}>{v.desc}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
      <div>
        <h2 style={{ fontFamily:"'Poppins',sans-serif", fontWeight:800, fontSize:22, letterSpacing:"-0.02em", marginBottom:24, color:t.text }}>The team</h2>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(170px,1fr))", gap:14 }}>
          {team.map((m,i) => (
            <ScrollReveal key={i} delay={i * 0.07}>
              <div style={{ background:t.card, border:`1px solid ${t.border}`, borderRadius:14, padding:"26px 18px", textAlign:"center" }}>
                <div style={{ width:58, height:58, borderRadius:"50%", background:t.accent, color:t.textInverse, display:"flex", alignItems:"center", justifyContent:"center", fontFamily:"'Poppins',sans-serif", fontWeight:800, fontSize:22, margin:"0 auto 14px" }}>{m.av}</div>
                <p style={{ fontFamily:"'Poppins',sans-serif", fontWeight:700, fontSize:14, color:t.text }}>{m.name}</p>
                <p style={{ fontSize:12, color:t.muted, marginTop:3 }}>{m.role}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── CONTACT PAGE ─────────────────────────────────────────────────────────────
function ContactPage({ t, theme }) {
  const [form, setForm] = useState({ name:"", email:"", subject:"", message:"" });
  const [sent, setSent] = useState(false);
  const iS = { width:"100%", background:t.card, border:`1px solid ${t.border}`, borderRadius:8, padding:"12px 16px", color:t.text, fontSize:14, fontFamily:"'Poppins',sans-serif", outline:"none", transition:"border-color 0.2s" };
  const contactInfo = [
    { icon:<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>, label:"Email", value:"hello@ilesa.tech", href:"mailto:hello@ilesa.tech" },
    { icon:<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 2.18h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 9.91a16 16 0 0 0 6.18 6.18l.91-.91a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>, label:"Phone", value:"+234 905 964 9599", href:"tel:+2349059649599" },
    { icon:<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>, label:"Address", value:" Ilesa, Osun State, Nigeria", href:"https://maps.google.com/?q=Ilesa+Osun+Nigeria" },
  ];
  return (
    <div className="page-pad" style={{ width:"100%" }}>
      <ScrollReveal delay={0}>
        <div style={{ maxWidth:520, marginBottom:48 }}>
          <span style={{ display:"inline-block", padding:"3px 12px", background:`${t.accent}12`, color:t.accent, border:`1px solid ${t.accent}22`, borderRadius:6, fontSize:10, fontFamily:"'Poppins',sans-serif", fontWeight:700, letterSpacing:"0.08em", textTransform:"uppercase", marginBottom:16 }}>Get In Touch</span>
          <h1 style={{ fontFamily:"'Poppins',sans-serif", fontWeight:800, fontSize:"clamp(28px,4vw,44px)", letterSpacing:"-0.03em", lineHeight:1.1, color:t.text, marginBottom:14 }}>Get in touch.</h1>
          <p style={{ color:t.muted, fontSize:15, lineHeight:1.7 }}>Questions, product recommendations, or partnerships — our team responds fast.</p>
        </div>
      </ScrollReveal>
      <div className="contact-grid">
        {sent ? (
          <ScrollReveal delay={0}>
            <div style={{ background:t.card, border:`1px solid ${t.border}`, borderRadius:16, padding:"48px 32px", textAlign:"center" }}>
              <div style={{ fontSize:48, marginBottom:16 }}>✅</div>
              <h3 style={{ fontFamily:"'Poppins',sans-serif", fontWeight:800, fontSize:20, marginBottom:8, color:t.text }}>Message sent!</h3>
              <p style={{ color:t.muted, fontSize:14 }}>We'll get back to you within 4 hours.</p>
              <button onClick={() => { setSent(false); setForm({ name:"",email:"",subject:"",message:"" }); }} style={{ marginTop:20, background:t.accent, color:t.textInverse, border:"none", borderRadius:9, padding:"9px 20px", fontFamily:"'Poppins',sans-serif", fontWeight:700, fontSize:12, cursor:"pointer" }}>Send Another</button>
            </div>
          </ScrollReveal>
        ) : (
          <ScrollReveal delay={0.1}>
            <div style={{ background:t.card, border:`1px solid ${t.border}`, borderRadius:16, padding:28 }}>
              <div style={{ display:"flex", flexDirection:"column", gap:14 }}>
                {[{k:"name",p:"Your name",type:"text"},{k:"email",p:"Email address",type:"email"},{k:"subject",p:"Subject",type:"text"}].map(f => (
                  <input key={f.k} type={f.type} placeholder={f.p} value={form[f.k]} onChange={e => setForm(p=>({...p,[f.k]:e.target.value}))} style={iS}
                    onFocus={e => e.target.style.borderColor=t.accent} onBlur={e => e.target.style.borderColor=t.border}/>
                ))}
                <textarea placeholder="Your message" value={form.message} onChange={e => setForm(p=>({...p,message:e.target.value}))} style={{...iS, resize:"vertical", minHeight:110}}
                  onFocus={e => e.target.style.borderColor=t.accent} onBlur={e => e.target.style.borderColor=t.border}/>
              </div>
              <button onClick={() => { if(form.name&&form.email&&form.message) setSent(true); }} style={{ marginTop:16, width:"100%", background:t.accent, color:t.textInverse, border:"none", borderRadius:8, padding:"13px", fontFamily:"'Poppins',sans-serif", fontWeight:700, fontSize:14, letterSpacing:"0.04em", textTransform:"uppercase", cursor:"pointer" }}>Send Message →</button>
            </div>
          </ScrollReveal>
        )}
        <div style={{ display:"flex", flexDirection:"column", gap:14 }}>
          {contactInfo.map((c,i) => (
            <ScrollReveal key={i} delay={i * 0.08}>
              <div style={{ background:t.card, border:`1px solid ${t.border}`, borderRadius:12, padding:"16px 18px", display:"flex", alignItems:"flex-start", gap:14 }}>
                <div style={{ width:36, height:36, borderRadius:9, background:`${t.accent}12`, color:t.accent, display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>{c.icon}</div>
                <div>
                  <p style={{ fontFamily:"'Poppins',sans-serif", fontWeight:700, fontSize:13, color:t.text }}>{c.label}</p>
                  {c.href ? (
                    <a href={c.href}
                      onClick={() => { if(c.href.startsWith("mailto:") || c.href.startsWith("tel:")) window.location.href = c.href; }}
                      target={c.href.startsWith("mailto:") || c.href.startsWith("tel:") ? "_self" : "_blank"}
                      rel="noopener noreferrer"
                      style={{ fontSize:13, color:t.muted, marginTop:2, display:"block", textDecoration:"none", transition:"color 0.2s" }}
                      onMouseEnter={e => e.currentTarget.style.color = t.accent}
                      onMouseLeave={e => e.currentTarget.style.color = t.muted}>
                      {c.value}
                    </a>
                  ) : (
                    <p style={{ fontSize:13, color:t.muted, marginTop:2 }}>{c.value}</p>
                  )}
                </div>
              </div>
            </ScrollReveal>
          ))}
          <ScrollReveal delay={0.25}>
            <div style={{ background:`${t.accent}08`, border:`1px solid ${t.accent}18`, borderRadius:12, padding:"16px 18px" }}>
              <p style={{ fontFamily:"'Poppins',sans-serif", fontWeight:700, fontSize:13, color:t.accent, marginBottom:4 }}>Support Hours</p>
              <p style={{ fontSize:13, color:t.muted, lineHeight:1.7 }}>Mon – Fri: 8am – 8pm WAT<br/>Saturday: 10am – 4pm WAT<br/>Sunday: 10am – 4pm WAT</p>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </div>
  );
}

// ─── FOOTER ───────────────────────────────────────────────────────────────────
function Footer({ setPage, t }) {
  const socials = [
    {
      label: "Instagram",
      handle: "@ilesatechcom",
      href: "https://www.instagram.com/ilesatech?igsh=ZHk0Nml3bW1naDV0",
      icon: (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/>
          <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor"/>
        </svg>
      ),
      color: "#e1306c",
    },
    {
      label: "X (Twitter)",
      handle: "@ilesatech",
      href: "https://x.com/ilesatech?s=21",
      icon: (
        <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.737-8.835L1.254 2.25H8.08l4.254 5.622L18.244 2.25zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
        </svg>
      ),
      color: "#1d9bf0",
    },
    {
      label: "TikTok",
      handle: "@ilesatech",
      href: "https://www.tiktok.com/@ilesatech?_r=1&_t=ZS-94f39TkXlDj",
      icon: (
        <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
          <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.32 6.32 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.18 8.18 0 0 0 4.78 1.52V6.75a4.85 4.85 0 0 1-1.01-.06z"/>
        </svg>
      ),
      color: "#ff0050",
    },
    {
      label: "Email",
      handle: "hello@ilesa.store",
      href: "mailto:hello@ilesa.store",
      icon: (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
          <polyline points="22,6 12,13 2,6"/>
        </svg>
      ),
      color: "#afe507",
    },
  ];

  return (
    <footer style={{ borderTop:`1px solid ${t.border}`, padding:"48px clamp(20px,5vw,40px) 32px", maxWidth:1200, margin:"0 auto" }}>
      <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(160px,1fr))", gap:32, marginBottom:36 }}>

        {/* Brand */}
        <div>
          <p style={{ fontFamily:"'Poppins',sans-serif", fontWeight:900, fontSize:17, color:t.accent, marginBottom:8, letterSpacing:"-0.02em" }}>ILESA<span style={{ color:t.text }}>.</span></p>
          <p style={{ fontSize:13, color:t.muted, lineHeight:1.7, fontFamily:"'DM Sans',sans-serif" }}>African fashion for the bold.<br/>Delivered fast from Ilesa.</p>
        </div>

        {/* Store & Support */}
        {[{ label:"Store", links:[{l:"All Products",p:"home"},{l:"About Us",p:"about"},{l:"Contact",p:"contact"}] },
          { label:"Support", links:[{l:"Track Order",p:"contact"},{l:"Returns",p:"contact"},{l:"FAQ",p:"contact"}] }].map(col => (
          <div key={col.label}>
            <p style={{ fontFamily:"'Poppins',sans-serif", fontWeight:700, fontSize:11, color:t.text, letterSpacing:"0.06em", textTransform:"uppercase", marginBottom:12 }}>{col.label}</p>
            <div style={{ display:"flex", flexDirection:"column", gap:7 }}>
              {col.links.map(lk => (
                <button key={lk.l} onClick={() => setPage(lk.p)} style={{ background:"none", border:"none", cursor:"pointer", color:t.muted, fontSize:13, textAlign:"left", fontFamily:"'Poppins',sans-serif", padding:0, transition:"color 0.2s" }}
                  onMouseEnter={e => e.target.style.color=t.text} onMouseLeave={e => e.target.style.color=t.muted}>{lk.l}</button>
              ))}
            </div>
          </div>
        ))}

        {/* Community / Social */}
        <div>
          <p style={{ fontFamily:"'Poppins',sans-serif", fontWeight:700, fontSize:11, color:t.text, letterSpacing:"0.06em", textTransform:"uppercase", marginBottom:12 }}>Community</p>
          <div style={{ display:"flex", flexDirection:"column", gap:8 }}>
            {socials.map(s => (
              <a key={s.label}
                href={s.href}
                onClick={() => { if(s.href.startsWith("mailto:")) window.location.href = s.href; }}
                target={s.href.startsWith("mailto:") ? "_self" : "_blank"}
                rel="noopener noreferrer"
                style={{ display:"flex", alignItems:"center", gap:9, textDecoration:"none", color:t.muted, fontSize:12, fontFamily:"'Poppins',sans-serif", transition:"color 0.2s" }}
                onMouseEnter={e => { e.currentTarget.style.color = s.color; e.currentTarget.querySelector(".s-icon").style.color = s.color; }}
                onMouseLeave={e => { e.currentTarget.style.color = t.muted; e.currentTarget.querySelector(".s-icon").style.color = t.muted; }}>
                <span className="s-icon" style={{ color:t.muted, display:"flex", flexShrink:0, transition:"color 0.2s" }}>{s.icon}</span>
                <span>{s.handle}</span>
              </a>
            ))}
          </div>
        </div>

      </div>

      {/* Bottom bar */}
      <div style={{ borderTop:`1px solid ${t.border}`, paddingTop:20, display:"flex", justifyContent:"space-between", flexWrap:"wrap", gap:8 }}>
        <p style={{ fontSize:12, color:t.muted }}>© {new Date().getFullYear()} Ilesa Tech Store. All rights reserved.</p>
        <p style={{ fontSize:12, color:t.muted, fontFamily:"'DM Sans',sans-serif" }}>Crafted in Ilesa, Nigeria 🇳🇬</p>
      </div>
    </footer>
  );
}

// ─── APP ROOT ─────────────────────────────────────────────────────────────────
export default function App() {
  const [theme, setTheme] = useState("dark");
  const t = THEMES[theme];
  const [page, setPage] = useState("home");
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [cartBouncing, setCartBouncing] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [user, setUser] = useState(null);

  const cartCount = cart.reduce((s,i) => s+i.qty, 0);

  const addToCart = (product) => {
    setCart(prev => {
      const ex = prev.find(i => i.id===product.id);
      if (ex) return prev.map(i => i.id===product.id ? {...i, qty:i.qty+1} : i);
      return [...prev, {...product, qty:1}];
    });
    setCartBouncing(true);
    setTimeout(() => setCartBouncing(false), 400);
  };

  const removeFromCart = (id) => setCart(prev => prev.filter(i => i.id!==id));
  const updateQty = (id, qty) => {
    if (qty < 1) { removeFromCart(id); return; }
    setCart(prev => prev.map(i => i.id===id ? {...i, qty} : i));
  };
  const viewProduct = (product) => { setSelectedProduct(product); setPage("product"); };
  const toggleWishlist = (id) => setWishlist(prev => prev.includes(id) ? prev.filter(i=>i!==id) : [...prev, id]);
  const toggleTheme = () => setTheme(th => th==="dark" ? "light" : "dark");

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700;800;900&family=DM+Sans:opsz,wght@9..40,300;9..40,400;9..40,500&display=swap');
        *, *::before, *::after { box-sizing:border-box; margin:0; padding:0; }
        html { scroll-behavior:smooth; }
        body { background:${t.bg}; color:${t.text}; font-family:'DM Sans',sans-serif; min-height:100vh; -webkit-font-smoothing:antialiased; transition:background 0.3s,color 0.3s; }
        ::-webkit-scrollbar{width:5px} ::-webkit-scrollbar-track{background:${t.bg2}} ::-webkit-scrollbar-thumb{background:${t.accent}55;border-radius:3px}
        ::-webkit-scrollbar-thumb:hover{background:${t.accent}}
        input,select,textarea{color:${t.text}}

        @keyframes fadeUp{from{opacity:0;transform:translateY(24px)}to{opacity:1;transform:translateY(0)}}
        @keyframes fadeIn{from{opacity:0}to{opacity:1}}
        @keyframes pulse{0%,100%{opacity:1;transform:scale(1)}50%{opacity:.5;transform:scale(0.85)}}
        @keyframes cartPop{0%,100%{transform:scale(1)}40%{transform:scale(1.45)}70%{transform:scale(0.88)}}
        @keyframes modalIn{from{opacity:0;transform:scale(0.93) translateY(10px)}to{opacity:1;transform:scale(1) translateY(0)}}
        @keyframes spin{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}
        @keyframes slideDown{from{opacity:0;transform:translateY(-10px)}to{opacity:1;transform:translateY(0)}}

        @keyframes float{0%,100%{transform:translateY(0px) rotate(0deg)}33%{transform:translateY(-18px) rotate(3deg)}66%{transform:translateY(-8px) rotate(-2deg)}}
        @keyframes float2{0%,100%{transform:translateY(0px) rotate(0deg)}33%{transform:translateY(-12px) rotate(-4deg)}66%{transform:translateY(-22px) rotate(2deg)}}
        @keyframes float3{0%,100%{transform:translateY(0px)}50%{transform:translateY(-14px)}}
        @keyframes ticker{0%{transform:translateX(0)}100%{transform:translateX(-50%)}}
        @keyframes shimmer{0%{background-position:-200% 0}100%{background-position:200% 0}}
        @keyframes ripple{0%{transform:scale(0);opacity:0.6}100%{transform:scale(4);opacity:0}}
        @keyframes bounceIn{0%{opacity:0;transform:scale(0.3)}50%{opacity:1;transform:scale(1.05)}70%{transform:scale(0.9)}100%{transform:scale(1)}}
        @keyframes slideInLeft{from{opacity:0;transform:translateX(-30px)}to{opacity:1;transform:translateX(0)}}
        @keyframes slideInRight{from{opacity:0;transform:translateX(30px)}to{opacity:1;transform:translateX(0)}}
        @keyframes glow{0%,100%{box-shadow:0 0 10px ${t.accent}30}50%{box-shadow:0 0 30px ${t.accent}70, 0 0 60px ${t.accent}30}}
        @keyframes orb{0%,100%{transform:translate(0,0) scale(1)}25%{transform:translate(30px,-20px) scale(1.05)}50%{transform:translate(-10px,30px) scale(0.95)}75%{transform:translate(-25px,-10px) scale(1.02)}}
        @keyframes orb2{0%,100%{transform:translate(0,0) scale(1)}25%{transform:translate(-20px,15px) scale(0.97)}50%{transform:translate(25px,-25px) scale(1.03)}75%{transform:translate(10px,20px) scale(0.98)}}
        @keyframes countUp{from{opacity:0;transform:translateY(10px) scale(0.8)}to{opacity:1;transform:translateY(0) scale(1)}}
        @keyframes borderDance{0%,100%{border-color:${t.accent}30}50%{border-color:${t.accent}80}}
        @keyframes heartbeat{0%,100%{transform:scale(1)}14%{transform:scale(1.3)}28%{transform:scale(1)}42%{transform:scale(1.15)}70%{transform:scale(1)}}

        .fade-up{animation:fadeUp 0.55s cubic-bezier(0.22,1,0.36,1) both}
        .fade-in{animation:fadeIn 0.3s ease both}
        .slide-left{animation:slideInLeft 0.5s cubic-bezier(0.22,1,0.36,1) both}
        .slide-right{animation:slideInRight 0.5s cubic-bezier(0.22,1,0.36,1) both}

        /* Hover lift for cards */
        .card-hover{transition:all 0.3s cubic-bezier(0.22,1,0.36,1);}
        .card-hover:hover{transform:translateY(-6px) scale(1.01);box-shadow:0 24px 60px rgba(0,0,0,0.35);}

        /* Shimmer on loading states */
        .shimmer{background:linear-gradient(90deg,${t.bg3} 25%,${t.bg2} 50%,${t.bg3} 75%);background-size:200% 100%;animation:shimmer 1.5s infinite;}

        /* Button ripple base */
        .ripple-btn{position:relative;overflow:hidden;}
        .ripple-btn:active::after{content:'';position:absolute;border-radius:50%;background:rgba(255,255,255,0.3);width:100px;height:100px;margin-top:-50px;margin-left:-50px;animation:ripple 0.6s linear;top:var(--y,50%);left:var(--x,50%);}

        /* Accent scrollbar */
        * { scrollbar-width: thin; scrollbar-color: ${t.accent}44 transparent; }

        /* ── Responsive nav ── */
        .desk-nav { display: flex; }
        .mob-nav  { display: none; }
        @media(max-width:720px){
          .desk-nav { display: none !important; }
          .mob-nav  { display: flex !important; }
        }

        /* ── Cart layout: side-by-side → stacked ── */
        .cart-grid { display: grid; grid-template-columns: 1fr min(340px,100%); gap: 24px; align-items: start; }
        @media(max-width:680px){
          .cart-grid { grid-template-columns: 1fr; }
        }

        /* ── Product detail: side-by-side → stacked ── */
        .product-grid { display: grid; grid-template-columns: repeat(auto-fit,minmax(300px,1fr)); gap: 48px; align-items: start; }
        @media(max-width:640px){
          .product-grid { grid-template-columns: 1fr; gap: 28px; }
        }

        /* ── Hero padding ── */
        .hero-wrap { padding: 88px 6vw 72px; max-width:1200px; margin:0 auto; width:100%; }
        @media(max-width:480px){
          .hero-wrap { padding: 52px 20px 48px; }
        }

        /* ── Section padding ── */
        .section-pad { padding: 40px 6vw 80px; max-width:1200px; margin:0 auto; width:100%; }
        @media(max-width:480px){ .section-pad { padding: 20px 12px 60px; } }
        @media(max-width:480px){
          .section-pad { padding: 24px 16px 60px; }
        }
        .page-pad { padding: 64px 6vw 80px; max-width:1200px; margin:0 auto; width:100%; }
        @media(max-width:480px){
          .page-pad { padding: 32px 16px 60px; }
        }

        /* ── Contact grid ── */
        .contact-grid { display: grid; grid-template-columns: repeat(auto-fit,minmax(300px,1fr)); gap: 36px; align-items: start; }
        @media(max-width:620px){
          .contact-grid { grid-template-columns: 1fr; gap: 24px; }
        }

        /* ── Hero CTA buttons full-width on tiny screens ── */
        @media(max-width:380px){
          .hero-ctas { flex-direction: column; }
          .hero-ctas button { width: 100%; justify-content: center; }
        }

        /* ── Stats bar wraps cleanly ── */
        .stats-bar { display: flex; gap: 0; flex-wrap: wrap; }
        @media(max-width:400px){
          .stats-bar > div { flex: 1 1 50%; border-right: none !important; margin-right: 0 !important; padding: 10px 0 0 0; }
        }

        /* ── Product detail price+button row ── */
        .price-action { display: flex; align-items: center; gap: 20px; flex-wrap: wrap; }
        @media(max-width:400px){
          .price-action { flex-direction: column; align-items: stretch; }
          .price-action button { width: 100%; justify-content: center; }
        }

        /* Ticker strip */
        .ticker-wrap{overflow:hidden;white-space:nowrap;}
        .ticker-inner{display:inline-flex;animation:ticker 26s linear infinite;}
        .ticker-inner:hover{animation-play-state:paused;}

        /* ── Global max-width wrapper ── */
        .page-wrap { max-width:1200px; margin:0 auto; width:100%; }

        /* ── Product grid ── */
        .products-grid { display:grid; grid-template-columns:repeat(auto-fill,minmax(220px,1fr)); gap:20px; }
        @media(max-width:480px){ .products-grid { grid-template-columns:repeat(2,1fr); gap:10px; } }

        /* ── Input & select base ── */
        input::placeholder, textarea::placeholder { color: rgba(130,130,150,0.6); }
        button:focus-visible { outline: 2px solid #afe507; outline-offset:2px; }
      `}</style>

      <div style={{ minHeight:"100vh", display:"flex", flexDirection:"column", background:t.bg, color:t.text, transition:"background 0.3s,color 0.3s" }}>
        <Navbar page={page} setPage={setPage} cartCount={cartCount} cartBouncing={cartBouncing}
          theme={theme} toggleTheme={toggleTheme} user={user} setShowLogin={setShowLogin} setUser={setUser} t={t}/>

        <main style={{ flex:1, width:"100%" }}>
          {page==="home" && <Home onAddToCart={addToCart} onViewProduct={viewProduct} wishlist={wishlist} toggleWishlist={toggleWishlist} t={t} theme={theme} setPage={setPage}/>}
          {page==="product" && <ProductPage product={selectedProduct} onAddToCart={addToCart} onBack={() => setPage("home")} wishlist={wishlist} toggleWishlist={toggleWishlist} t={t} theme={theme} user={user} setShowLogin={setShowLogin}/>}
          {page==="cart" && <CartPage cart={cart} onRemove={removeFromCart} onUpdateQty={updateQty} onGoHome={() => setPage("home")} t={t} theme={theme}/>}
          {page==="about" && <AboutPage t={t} theme={theme}/>}
          {page==="contact" && <ContactPage t={t} theme={theme}/>}
        </main>

        <Footer setPage={setPage} t={t}/>
      </div>

      {showLogin && <LoginModal onClose={() => setShowLogin(false)} onLogin={u => setUser(u)} t={t} theme={theme}/>}
    </>
  );
}
