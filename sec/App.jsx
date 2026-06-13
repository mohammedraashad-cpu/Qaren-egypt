import { useState, useMemo } from "react";

const PLAT = {
  "Jumia":     { l: "J", c: "#F97316" },
  "Amazon.eg": { l: "A", c: "#0EA5E9" },
  "Noon":      { l: "N", c: "#CA8A04" },
  "B.TECH":    { l: "B", c: "#EF4444" },
  "Carrefour": { l: "C", c: "#2563EB" },
};

const PRODS = [
  // موبايلات
  { id:1,  name:"iPhone 15 Pro Max 256GB",       cat:"موبايلات",    e:"📱",
    prices:[{p:"Jumia",v:42999,s:true},{p:"Amazon.eg",v:41500,s:true},{p:"Noon",v:43200,s:false},{p:"Carrefour",v:42500,s:true}],
    hist:[44000,43500,42800,41900,41200,40900,40900], r:4.8, rv:1247 },
  { id:2,  name:"Samsung Galaxy S24 Ultra",       cat:"موبايلات",    e:"📱",
    prices:[{p:"Jumia",v:38500,s:true},{p:"Amazon.eg",v:37200,s:true},{p:"B.TECH",v:36800,s:true},{p:"Carrefour",v:38000,s:true}],
    hist:[39000,38500,38000,37500,37200,36800,36800], r:4.7, rv:892 },
  { id:3,  name:"Xiaomi 14 Ultra",                cat:"موبايلات",    e:"📱",
    prices:[{p:"Jumia",v:28999,s:true},{p:"Amazon.eg",v:27800,s:true},{p:"Noon",v:29500,s:true}],
    hist:[31000,30500,30000,29500,28999,27800,27800], r:4.6, rv:431 },
  { id:4,  name:"OPPO Reno 11 Pro",               cat:"موبايلات",    e:"📱",
    prices:[{p:"Jumia",v:14999,s:true},{p:"Amazon.eg",v:14500,s:false},{p:"B.TECH",v:14200,s:true}],
    hist:[16000,15500,15200,14999,14700,14200,14200], r:4.5, rv:318 },
  { id:5,  name:"Infinix Note 40 Pro",            cat:"موبايلات",    e:"📱",
    prices:[{p:"Jumia",v:8999,s:true},{p:"Amazon.eg",v:8700,s:true},{p:"Noon",v:9200,s:true}],
    hist:[9500,9200,9000,8999,8800,8700,8700], r:4.3, rv:622 },
  { id:6,  name:"Samsung Galaxy A55",             cat:"موبايلات",    e:"📱",
    prices:[{p:"Jumia",v:12500,s:true},{p:"B.TECH",v:12200,s:true},{p:"Carrefour",v:12800,s:true}],
    hist:[13500,13000,12800,12500,12300,12200,12200], r:4.4, rv:509 },

  // لابتوب
  { id:7,  name:"MacBook Air M2 256GB",           cat:"لابتوب",      e:"💻",
    prices:[{p:"Jumia",v:31999,s:true},{p:"Amazon.eg",v:30500,s:true},{p:"Noon",v:32400,s:true}],
    hist:[33000,32500,31800,31200,30800,30500,30500], r:4.9, rv:563 },
  { id:8,  name:"Dell XPS 15 Core i7",            cat:"لابتوب",      e:"💻",
    prices:[{p:"Jumia",v:28500,s:true},{p:"Amazon.eg",v:27200,s:true},{p:"Noon",v:29000,s:true}],
    hist:[30000,29500,29000,28500,28000,27200,27200], r:4.7, rv:289 },
  { id:9,  name:"Lenovo IdeaPad 5 Core i5",       cat:"لابتوب",      e:"💻",
    prices:[{p:"Jumia",v:18999,s:true},{p:"B.TECH",v:18500,s:true},{p:"Carrefour",v:19500,s:true}],
    hist:[21000,20500,20000,19500,19000,18500,18500], r:4.5, rv:412 },
  { id:10, name:"HP Pavilion 15 Core i7",         cat:"لابتوب",      e:"💻",
    prices:[{p:"Jumia",v:22500,s:false},{p:"Amazon.eg",v:21800,s:true},{p:"B.TECH",v:21500,s:true}],
    hist:[24000,23500,23000,22500,22000,21500,21500], r:4.6, rv:334 },
  { id:11, name:"ASUS ROG Strix G15",             cat:"لابتوب",      e:"💻",
    prices:[{p:"Jumia",v:35999,s:true},{p:"Amazon.eg",v:34500,s:true},{p:"Noon",v:36500,s:false}],
    hist:[38000,37000,36500,35999,35000,34500,34500], r:4.8, rv:198 },
  { id:12, name:"Acer Aspire 5 Core i5",          cat:"لابتوب",      e:"💻",
    prices:[{p:"Jumia",v:15999,s:true},{p:"B.TECH",v:15500,s:true},{p:"Carrefour",v:16200,s:true}],
    hist:[17500,17000,16500,16200,15999,15500,15500], r:4.3, rv:287 },

  // سماعات
  { id:13, name:"AirPods Pro الجيل الثاني",       cat:"سماعات",      e:"🎧",
    prices:[{p:"Jumia",v:4299,s:true},{p:"Amazon.eg",v:4100,s:true},{p:"Noon",v:4450,s:false}],
    hist:[4500,4400,4300,4200,4100,3950,3950], r:4.8, rv:2103 },
  { id:14, name:"Sony WH-1000XM5",                cat:"سماعات",      e:"🎧",
    prices:[{p:"Jumia",v:7800,s:true},{p:"Amazon.eg",v:7400,s:true},{p:"Noon",v:7999,s:true}],
    hist:[8500,8200,7900,7600,7400,7200,7400], r:4.8, rv:1542 },
  { id:15, name:"JBL Tune 770NC",                 cat:"سماعات",      e:"🎧",
    prices:[{p:"Jumia",v:2899,s:true},{p:"Amazon.eg",v:2700,s:true},{p:"Carrefour",v:2999,s:true}],
    hist:[3200,3100,3000,2900,2800,2700,2700], r:4.5, rv:876 },
  { id:16, name:"Samsung Galaxy Buds3 Pro",       cat:"سماعات",      e:"🎧",
    prices:[{p:"Jumia",v:3499,s:true},{p:"B.TECH",v:3299,s:true},{p:"Amazon.eg",v:3400,s:false}],
    hist:[3800,3700,3600,3500,3400,3299,3299], r:4.6, rv:543 },

  // تليفزيونات
  { id:17, name:'Samsung QLED 55" 4K',            cat:"تليفزيونات",  e:"📺",
    prices:[{p:"Jumia",v:18500,s:true},{p:"Amazon.eg",v:17800,s:true},{p:"B.TECH",v:17200,s:true}],
    hist:[19500,19000,18500,18000,17500,17200,17200], r:4.6, rv:344 },
  { id:18, name:'LG OLED 55" 4K',                 cat:"تليفزيونات",  e:"📺",
    prices:[{p:"Jumia",v:24999,s:true},{p:"Amazon.eg",v:23800,s:false},{p:"Carrefour",v:24500,s:true}],
    hist:[27000,26500,26000,25500,25000,23800,23800], r:4.8, rv:231 },
  { id:19, name:'Sony Bravia 65" 4K',             cat:"تليفزيونات",  e:"📺",
    prices:[{p:"Jumia",v:21500,s:true},{p:"B.TECH",v:20800,s:true},{p:"Noon",v:22000,s:true}],
    hist:[23500,23000,22500,22000,21500,20800,20800], r:4.7, rv:189 },
  { id:20, name:'TCL 50" QLED Smart TV',          cat:"تليفزيونات",  e:"📺",
    prices:[{p:"Jumia",v:9999,s:true},{p:"Amazon.eg",v:9500,s:true},{p:"Carrefour",v:10200,s:true}],
    hist:[11000,10500,10200,10000,9800,9500,9500], r:4.4, rv:567 },

  // جيمينج
  { id:21, name:"PlayStation 5 Slim",             cat:"جيمينج",      e:"🎮",
    prices:[{p:"Jumia",v:16999,s:false},{p:"Amazon.eg",v:15800,s:true},{p:"Noon",v:16500,s:true}],
    hist:[17500,17000,16500,16200,15800,15500,15500], r:4.9, rv:1876 },
  { id:22, name:"Xbox Series X",                  cat:"جيمينج",      e:"🎮",
    prices:[{p:"Jumia",v:15999,s:true},{p:"Amazon.eg",v:15500,s:true},{p:"B.TECH",v:15200,s:false}],
    hist:[17000,16500,16200,15999,15700,15200,15200], r:4.8, rv:934 },
  { id:23, name:"Nintendo Switch OLED",           cat:"جيمينج",      e:"🎮",
    prices:[{p:"Jumia",v:8999,s:true},{p:"Amazon.eg",v:8700,s:true},{p:"Noon",v:9200,s:true}],
    hist:[9500,9300,9100,9000,8900,8700,8700], r:4.7, rv:1123 },
  { id:24, name:"PlayStation 5 DualSense",        cat:"جيمينج",      e:"🎮",
    prices:[{p:"Jumia",v:2999,s:true},{p:"Amazon.eg",v:2800,s:true},{p:"Carrefour",v:3100,s:false}],
    hist:[3200,3100,3000,2999,2900,2800,2800], r:4.7, rv:789 },

  // أجهزة منزلية
  { id:25, name:"شاشة LG UltraWide 34\"",         cat:"أجهزة منزلية",e:"🖥️",
    prices:[{p:"Jumia",v:13500,s:true},{p:"Amazon.eg",v:12800,s:true},{p:"B.TECH",v:12500,s:true}],
    hist:[15000,14500,14000,13500,13000,12500,12500], r:4.6, rv:312 },
  { id:26, name:"طباعة HP LaserJet Pro",          cat:"أجهزة منزلية",e:"🖨️",
    prices:[{p:"Jumia",v:5999,s:true},{p:"Amazon.eg",v:5700,s:false},{p:"Carrefour",v:6200,s:true}],
    hist:[6500,6300,6100,5999,5800,5700,5700], r:4.4, rv:223 },
  { id:27, name:"راوتر TP-Link AX3000 WiFi 6",   cat:"أجهزة منزلية",e:"📡",
    prices:[{p:"Jumia",v:2499,s:true},{p:"Amazon.eg",v:2299,s:true},{p:"Noon",v:2599,s:true}],
    hist:[2800,2700,2600,2500,2400,2299,2299], r:4.5, rv:567 },
  { id:28, name:"كاميرا مراقبة Hikvision 4K",    cat:"أجهزة منزلية",e:"📷",
    prices:[{p:"Jumia",v:3999,s:true},{p:"B.TECH",v:3700,s:true},{p:"Carrefour",v:4100,s:false}],
    hist:[4500,4300,4200,4100,4000,3700,3700], r:4.3, rv:189 },
  { id:29, name:"Anker PowerCore 26800 شاحن",    cat:"أجهزة منزلية",e:"🔋",
    prices:[{p:"Jumia",v:1499,s:true},{p:"Amazon.eg",v:1350,s:true},{p:"Noon",v:1599,s:true}],
    hist:[1700,1650,1600,1550,1499,1350,1350], r:4.7, rv:1234 },
  { id:30, name:"Logitech MX Master 3 ماوس",     cat:"أجهزة منزلية",e:"🖱️",
    prices:[{p:"Jumia",v:3299,s:true},{p:"Amazon.eg",v:3100,s:false},{p:"B.TECH",v:3000,s:true}],
    hist:[3600,3500,3400,3300,3200,3000,3000], r:4.8, rv:876 },
];

const CATS = [
  { n:"كل شيء",     i:"✦" },
  { n:"موبايلات",   i:"📱" },
  { n:"لابتوب",     i:"💻" },
  { n:"سماعات",     i:"🎧" },
  { n:"تليفزيونات", i:"📺" },
  { n:"جيمينج",     i:"🎮" },
  { n:"أجهزة منزلية",i:"🏠" },
];

const fmt = n => n.toLocaleString("ar-EG") + " ج.م";
const getAvail = prod => prod.prices.filter(x => x.s);
const getBest = prod => { const a = getAvail(prod); return a.length ? a.reduce((m,x) => x.v < m.v ? x : m) : null; };
const getSavings = prod => { const a = getAvail(prod); return a.length > 1 ? Math.max(...a.map(x=>x.v)) - Math.min(...a.map(x=>x.v)) : 0; };
const stars = r => "★".repeat(Math.floor(r)) + (r % 1 >= 0.5 ? "½" : "");

function Sparkline({ data, color = "#E8390E", w = 90, h = 32 }) {
  const mn = Math.min(...data), mx = Math.max(...data), rng = mx - mn || 1;
  const pts = data.map((v, i) => {
    const x = (i / (data.length - 1)) * w;
    const y = h - 2 - ((v - mn) / rng) * (h - 8);
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  }).join(" ");
  const id = `g${color.replace(/[^a-z0-9]/gi,"")}${w}`;
  const last = data[data.length - 1];
  const lx = w;
  const ly = h - 2 - ((last - mn) / rng) * (h - 8);
  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} style={{ display:"block" }}>
      <defs>
        <linearGradient id={id} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.25"/>
          <stop offset="100%" stopColor={color} stopOpacity="0"/>
        </linearGradient>
      </defs>
      <polygon points={`0,${h} ${pts} ${w},${h}`} fill={`url(#${id})`}/>
      <polyline points={pts} fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
      <circle cx={lx} cy={ly} r="3.5" fill={color} stroke="#fff" strokeWidth="1.5"/>
    </svg>
  );
}

export default function App() {
  const [view, setView] = useState("home");
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("كل شيء");
  const [prod, setProd] = useState(null);
  const [favs, setFavs] = useState(new Set());
  const [sort, setSort] = useState("lowest");
  const [searchInput, setSearchInput] = useState("");

  const goDetail = p => { setProd(p); setView("detail"); window.scrollTo(0,0); };
  const goHome = () => { setView("home"); setQ(""); setSearchInput(""); setCat("كل شيء"); window.scrollTo(0,0); };
  const doSearch = (val) => { setQ(val !== undefined ? val : searchInput); setView("results"); window.scrollTo(0,0); };
  const toggleFav = (id, e) => { e.stopPropagation(); setFavs(f => { const n = new Set(f); n.has(id) ? n.delete(id) : n.add(id); return n; }); };

  const filtered = useMemo(() => {
    let list = PRODS.filter(p =>
      (cat === "كل شيء" || p.cat === cat) &&
      (!q || p.name.toLowerCase().includes(q.toLowerCase()) || p.cat.includes(q))
    );
    if (sort === "savings") list = [...list].sort((a,b) => getSavings(b) - getSavings(a));
    else list = [...list].sort((a,b) => {
      const ba = getBest(a), bb = getBest(b);
      return (ba?.v ?? 99999) - (bb?.v ?? 99999);
    });
    return list;
  }, [q, cat, sort]);

  const app = {
    fontFamily: "'Cairo', sans-serif",
    direction: "rtl",
    minHeight: "100vh",
    background: "#F5F4F0",
    color: "#0D1B2A",
  };

  const Header = () => (
    <nav style={{ background:"#0D1B2A", padding:"0 20px", display:"flex", alignItems:"center", gap:16, height:60, position:"sticky", top:0, zIndex:100, boxShadow:"0 2px 20px #0008" }}>
      <span onClick={goHome} style={{ color:"#F4A931", fontSize:22, fontWeight:900, cursor:"pointer", whiteSpace:"nowrap", letterSpacing:-0.5 }}>
        قارن <span style={{ color:"#ffffff50", fontWeight:400, fontSize:14 }}>مصر</span>
      </span>
      <div style={{ flex:1, position:"relative", maxWidth:520 }}>
        <span style={{ position:"absolute", right:14, top:"50%", transform:"translateY(-50%)", fontSize:16, color:"#9CA3AF", pointerEvents:"none" }}>🔍</span>
        <input
          value={searchInput}
          onChange={e => setSearchInput(e.target.value)}
          onKeyDown={e => e.key === "Enter" && doSearch()}
          placeholder="...ابحث عن أي منتج"
          style={{ width:"100%", padding:"9px 38px 9px 16px", borderRadius:25, border:"none", background:"#1A3A5C", color:"#fff", fontSize:14, outline:"none", boxSizing:"border-box" }}
        />
      </div>
      <div style={{ display:"flex", gap:16, color:"#ffffff70", fontSize:18, flexShrink:0, alignItems:"center" }}>
        <span
          onClick={() => { setCat("كل شيء"); setQ(""); setView("results"); window.scrollTo(0,0); }}
          style={{ cursor:"pointer", color: favs.size > 0 ? "#F4A931" : "#ffffff70", fontSize:14, display:"flex", alignItems:"center", gap:4 }}
          title="المفضلة"
        >
          {favs.size > 0 ? "❤" : "♡"}{favs.size > 0 ? ` ${favs.size}` : ""}
        </span>
      </div>
    </nav>
  );

  const CatBar = () => (
    <div style={{ background:"#fff", borderBottom:"1px solid #E5E7EB", display:"flex", gap:6, padding:"10px 16px", overflowX:"auto", scrollbarWidth:"none" }}>
      {CATS.map(({ n, i }) => {
        const active = cat === n;
        return (
          <button key={n} onClick={() => { setCat(n); doSearch(q); }}
            style={{ display:"flex", alignItems:"center", gap:5, padding:"7px 16px", borderRadius:20, border:"none", cursor:"pointer", whiteSpace:"nowrap", fontSize:13, fontFamily:"'Cairo',sans-serif", fontWeight:600,
              background: active ? "#E8390E" : "#F5F4F0",
              color: active ? "#fff" : "#0D1B2A",
              boxShadow: active ? "0 4px 14px #E8390E40" : "none",
              transition:"all 0.18s" }}>
            {i} {n}
          </button>
        );
      })}
    </div>
  );

  const PlatBadge = ({ name, size = 28 }) => {
    const info = PLAT[name]; if (!info) return null;
    return (
      <div style={{ width:size, height:size, borderRadius:"50%", background:info.c+"22", border:`2px solid ${info.c}`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:size*0.38, fontWeight:900, color:info.c, flexShrink:0 }}>
        {info.l}
      </div>
    );
  };

  const Card = ({ p }) => {
    const best = getBest(p);
    const savings = getSavings(p);
    const isFav = favs.has(p.id);
    const priceDown = p.hist[p.hist.length-1] < p.hist[0];
    return (
      <div onClick={() => goDetail(p)}
        style={{ background:"#fff", borderRadius:18, overflow:"hidden", cursor:"pointer", boxShadow:"0 2px 12px #0001", transition:"transform 0.18s, box-shadow 0.18s", border:"1px solid #F0F0F0" }}
        onMouseEnter={e => { e.currentTarget.style.transform="translateY(-5px)"; e.currentTarget.style.boxShadow="0 12px 32px #0D1B2A18"; }}
        onMouseLeave={e => { e.currentTarget.style.transform=""; e.currentTarget.style.boxShadow="0 2px 12px #0001"; }}>
        <div style={{ padding:"18px 18px 10px", display:"flex", justifyContent:"space-between", alignItems:"flex-start" }}>
          <span style={{ fontSize:52, lineHeight:1 }}>{p.e}</span>
          <button onClick={e => toggleFav(p.id, e)} style={{ background:"none", border:"none", fontSize:20, cursor:"pointer", color: isFav ? "#E8390E" : "#D1D5DB", padding:4 }}>
            {isFav ? "❤" : "♡"}
          </button>
        </div>
        <div style={{ padding:"0 18px", fontSize:14, fontWeight:700, lineHeight:1.4, marginBottom:6, minHeight:42 }}>{p.name}</div>
        <div style={{ margin:"0 18px 10px", display:"inline-block", background:"#F5F4F0", borderRadius:6, padding:"2px 8px", fontSize:11, color:"#6B7280" }}>{p.cat}</div>
        <div style={{ padding:"10px 18px", borderTop:"1px solid #F5F4F0", display:"flex", alignItems:"center", justifyContent:"space-between" }}>
          <div>
            <div style={{ fontSize:11, color:"#9CA3AF", marginBottom:2 }}>أفضل سعر</div>
            <div style={{ fontSize:20, fontWeight:900, color:"#E8390E" }}>{best ? fmt(best.v) : "—"}</div>
            {best && <div style={{ fontSize:11, color:"#6B7280", marginTop:1 }}>عبر {best.p}</div>}
          </div>
          {savings > 500 && (
            <div style={{ background:"#ECFDF5", color:"#059669", padding:"4px 10px", borderRadius:10, fontSize:11, fontWeight:700, textAlign:"center" }}>
              وفر<br/>{fmt(savings)}
            </div>
          )}
        </div>
        <div style={{ padding:"8px 18px 14px", display:"flex", alignItems:"center", gap:4 }}>
          {p.prices.map(px => (
            <div key={px.p} title={px.p} style={{ opacity: px.s ? 1 : 0.3 }}>
              <PlatBadge name={px.p} size={24}/>
            </div>
          ))}
          <div style={{ marginRight:"auto", display:"flex", alignItems:"center", gap:4 }}>
            <span style={{ fontSize:10, color: priceDown ? "#059669" : "#EF4444" }}>{priceDown ? "↓" : "↑"}</span>
            <Sparkline data={p.hist} color={priceDown ? "#059669" : "#E8390E"} w={80} h={28}/>
          </div>
        </div>
        <div style={{ padding:"0 18px 12px", display:"flex", alignItems:"center", gap:4 }}>
          <span style={{ color:"#F59E0B", fontSize:12 }}>{stars(p.r)}</span>
          <span style={{ fontSize:11, color:"#9CA3AF" }}>{p.r} ({p.rv.toLocaleString()})</span>
        </div>
      </div>
    );
  };

  // ── DETAIL VIEW ──
  if (view === "detail" && prod) {
    const sorted = [...prod.prices].sort((a,b) => a.v - b.v);
    const best = getBest(prod);
    const priceDown = prod.hist[prod.hist.length-1] < prod.hist[0];
    const sparkColor = priceDown ? "#059669" : "#E8390E";
    return (
      <div style={app}>
        <style>{`@import url('https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;900&display=swap'); *{box-sizing:border-box;} ::-webkit-scrollbar{display:none;}`}</style>
        <Header/>
        <div style={{ maxWidth:700, margin:"0 auto", padding:"16px 16px 60px" }}>
          <button onClick={() => { setView("results"); window.scrollTo(0,0); }} style={{ background:"none", border:"none", color:"#E8390E", fontSize:14, cursor:"pointer", fontFamily:"'Cairo',sans-serif", fontWeight:600, padding:"8px 0", marginBottom:8 }}>
            ← رجوع للنتائج
          </button>
          <div style={{ background:"#fff", borderRadius:20, padding:24, marginBottom:14, boxShadow:"0 2px 16px #0001" }}>
            <div style={{ fontSize:80, marginBottom:12 }}>{prod.e}</div>
            <div style={{ fontSize:22, fontWeight:900, marginBottom:6 }}>{prod.name}</div>
            <div style={{ display:"inline-block", background:"#F5F4F0", borderRadius:8, padding:"3px 12px", fontSize:12, color:"#6B7280", marginBottom:10 }}>{prod.cat}</div>
            <div style={{ color:"#F59E0B", fontSize:16, marginBottom:12 }}>
              {stars(prod.r)} <span style={{ color:"#6B7280", fontSize:13 }}>{prod.r} ({prod.rv.toLocaleString()} تقييم)</span>
            </div>
            {best && (
              <div style={{ marginTop:8, padding:"16px", background:"#FFF5F3", borderRadius:14, border:"2px solid #E8390E20" }}>
                <div style={{ fontSize:12, color:"#6B7280" }}>أفضل سعر الآن</div>
                <div style={{ fontSize:42, fontWeight:900, color:"#E8390E" }}>{fmt(best.v)}</div>
                <div style={{ fontSize:13, color: priceDown ? "#059669" : "#EF4444", marginTop:4 }}>
                  {priceDown ? "⬇️ السعر في انخفاض — وقت الشراء!" : "⬆️ السعر في ارتفاع"}
                </div>
              </div>
            )}
          </div>

          <div style={{ background:"#fff", borderRadius:20, padding:20, marginBottom:14, boxShadow:"0 2px 16px #0001" }}>
            <div style={{ fontSize:16, fontWeight:800, marginBottom:12 }}>📊 تاريخ السعر (7 أيام)</div>
            <div style={{ display:"flex", justifyContent:"space-between", fontSize:12, color:"#6B7280", marginBottom:8 }}>
              <span>أعلى: {fmt(Math.max(...prod.hist))}</span>
              <span>أدنى: {fmt(Math.min(...prod.hist))}</span>
            </div>
            <Sparkline data={prod.hist} color={sparkColor} w={640} h={70}/>
            <div style={{ display:"flex", justifyContent:"space-between", fontSize:11, color:"#9CA3AF", marginTop:6 }}>
              {["السبت","الأحد","الاثنين","الثلاثاء","الأربعاء","الخميس","الجمعة"].map(d => <span key={d}>{d}</span>)}
            </div>
          </div>

          <div style={{ background:"#fff", borderRadius:20, padding:20, marginBottom:14, boxShadow:"0 2px 16px #0001" }}>
            <div style={{ fontSize:16, fontWeight:800, marginBottom:12 }}>🛒 مقارنة المتاجر</div>
            {sorted.map((px, i) => {
              const isBest = best && px.p === best.p && px.v === best.v;
              return (
                <div key={px.p} style={{ background: isBest ? "#FFF5F3" : "#fff", border: isBest ? "2px solid #E8390E" : "1px solid #F0F0F0", borderRadius:16, padding:"14px 18px", marginBottom:10, display:"flex", alignItems:"center", gap:14, boxShadow: isBest ? "0 4px 18px #E8390E18" : "none" }}>
                  <PlatBadge name={px.p} size={44}/>
                  <div style={{ flex:1 }}>
                    <div style={{ fontWeight:800, fontSize:15 }}>{px.p}</div>
                    <div style={{ fontSize:12, color: px.s ? "#059669" : "#EF4444", marginTop:2 }}>
                      {px.s ? "✓ متاح في المخزون" : "✗ غير متاح حالياً"}
                    </div>
                    {isBest && <span style={{ background:"#E8390E", color:"#fff", fontSize:10, padding:"2px 8px", borderRadius:6, marginTop:4, display:"inline-block" }}>الأفضل سعراً</span>}
                  </div>
                  <div style={{ textAlign:"left" }}>
                    <div style={{ fontSize:20, fontWeight:900, color: isBest ? "#E8390E" : "#0D1B2A" }}>{fmt(px.v)}</div>
                    {i > 0 && best && <div style={{ fontSize:11, color:"#9CA3AF" }}>+{fmt(px.v - best.v)} أغلى</div>}
                    {px.s && (
                      <button style={{ background: isBest ? "#E8390E" : "#0D1B2A", color:"#fff", border:"none", borderRadius:10, padding:"6px 14px", fontSize:12, cursor:"pointer", marginTop:6, fontFamily:"'Cairo',sans-serif", fontWeight:700 }}>
                        ↗️ اشتري
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          <div style={{ background:"linear-gradient(135deg,#0D1B2A 0%,#1A3A5C 100%)", borderRadius:20, padding:24, textAlign:"center" }}>
            <div style={{ fontSize:32, marginBottom:8 }}>🔔</div>
            <div style={{ color:"#fff", fontWeight:900, fontSize:17, marginBottom:6 }}>نبّهني لما ينزل السعر</div>
            <div style={{ color:"#ffffff60", fontSize:13, marginBottom:18 }}>هنبعتلك إشعار فوري</div>
            <div style={{ display:"flex", gap:8, maxWidth:360, margin:"0 auto" }}>
              <input placeholder="أدخل السعر المطلوب" style={{ flex:1, border:"none", borderRadius:12, padding:"10px 16px", fontSize:14, fontFamily:"'Cairo',sans-serif", outline:"none" }}/>
              <button style={{ background:"#F4A931", color:"#0D1B2A", border:"none", padding:"10px 18px", borderRadius:12, fontFamily:"'Cairo',sans-serif", fontWeight:700, cursor:"pointer", fontSize:14 }}>
                ✓ تنبيه
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ── HOME VIEW ──
  if (view === "home") {
    return (
      <div style={app}>
        <style>{`@import url('https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;900&display=swap'); *{box-sizing:border-box;} ::-webkit-scrollbar{display:none;} button,input{font-family:'Cairo',sans-serif;}`}</style>
        <Header/>
        <div style={{ background:"linear-gradient(145deg,#0D1B2A 0%,#1A3A5C 100%)", padding:"48px 20px 40px", textAlign:"center" }}>
          <div style={{ fontSize:13, color:"#F4A931", fontWeight:700, letterSpacing:2, marginBottom:12 }}>🇪🇬 مصر</div>
          <h1 style={{ color:"#fff", fontSize:"clamp(28px,5vw,44px)", fontWeight:900, lineHeight:1.2, margin:"0 0 14px" }}>قارن الأسعار، وفر أكتر</h1>
          <p style={{ color:"#ffffff70", fontSize:15, marginBottom:32, maxWidth:480, margin:"0 auto 32px" }}>
            نقارنلك الأسعار من Jumia، Amazon.eg، Noon، B.TECH، Carrefour — في ثانية واحدة
          </p>
          <div style={{ maxWidth:580, margin:"0 auto", display:"flex", background:"#fff", borderRadius:16, overflow:"hidden", boxShadow:"0 8px 32px #00000040" }}>
            <input
              value={searchInput}
              onChange={e => setSearchInput(e.target.value)}
              onKeyDown={e => e.key === "Enter" && doSearch()}
              placeholder="...ابحث عن iPhone، لابتوب، سماعات"
              style={{ flex:1, border:"none", padding:"16px 20px", fontSize:15, outline:"none" }}
            />
            <button onClick={() => doSearch()} style={{ background:"#E8390E", color:"#fff", border:"none", padding:"0 28px", fontSize:15, fontWeight:700, cursor:"pointer" }}>
              🔍 قارن
            </button>
          </div>
          <div style={{ display:"flex", justifyContent:"center", gap:40, marginTop:36 }}>
            {[["50,000+","منتج مقارن"],["5","متاجر كبرى"],["100%","مجاناً"]].map(([v,l]) => (
              <div key={l} style={{ textAlign:"center" }}>
                <div style={{ color:"#F4A931", fontSize:24, fontWeight:900 }}>{v}</div>
                <div style={{ color:"#ffffff50", fontSize:12, marginTop:2 }}>{l}</div>
              </div>
            ))}
          </div>
        </div>

        <div style={{ background:"#fff", padding:"14px 20px", display:"flex", gap:12, justifyContent:"center", alignItems:"center", flexWrap:"wrap", borderBottom:"1px solid #F0F0F0" }}>
          {Object.entries(PLAT).map(([name, {l, c}]) => (
            <div key={name} style={{ display:"flex", alignItems:"center", gap:6, padding:"6px 14px", borderRadius:20, border:`1px solid ${c}30`, background:`${c}10` }}>
              <span style={{ width:20, height:20, borderRadius:"50%", background:c, color:"#fff", display:"flex", alignItems:"center", justifyContent:"center", fontSize:10, fontWeight:900 }}>{l}</span>
              <span style={{ fontSize:13, fontWeight:600, color:"#0D1B2A" }}>{name}</span>
            </div>
          ))}
        </div>

        <CatBar/>

        <div style={{ padding:"20px 16px 8px", display:"flex", alignItems:"center", justifyContent:"space-between" }}>
          <div style={{ fontSize:18, fontWeight:900 }}>🔥 الأكثر بحثاً</div>
          <button onClick={() => { setCat("كل شيء"); setQ(""); setView("results"); window.scrollTo(0,0); }}
            style={{ background:"none", border:"1px solid #E5E7EB", borderRadius:20, padding:"6px 16px", fontSize:13, cursor:"pointer", fontFamily:"'Cairo',sans-serif", fontWeight:600 }}>
            ← عرض الكل
          </button>
        </div>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(250px,1fr))", gap:16, padding:"8px 16px 24px" }}>
          {PRODS.slice(0,8).map(p => <Card key={p.id} p={p}/>)}
        </div>

        {/* Categories showcase */}
        <div style={{ padding:"8px 16px 24px" }}>
          <div style={{ fontSize:18, fontWeight:900, marginBottom:16 }}>🛍️ تسوق حسب الفئة</div>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(150px,1fr))", gap:10 }}>
            {CATS.filter(c => c.n !== "كل شيء").map(({ n, i }) => (
              <button key={n} onClick={() => { setCat(n); setQ(""); setView("results"); window.scrollTo(0,0); }}
                style={{ background:"#fff", border:"2px solid #F0F0F0", borderRadius:16, padding:"20px 10px", textAlign:"center", cursor:"pointer", fontFamily:"'Cairo',sans-serif", transition:"all 0.18s" }}
                onMouseEnter={e => { e.currentTarget.style.borderColor="#E8390E"; e.currentTarget.style.boxShadow="0 4px 14px #E8390E20"; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor="#F0F0F0"; e.currentTarget.style.boxShadow="none"; }}>
                <div style={{ fontSize:32, marginBottom:8 }}>{i}</div>
                <div style={{ fontSize:13, fontWeight:700 }}>{n}</div>
                <div style={{ fontSize:11, color:"#9CA3AF", marginTop:4 }}>
                  {PRODS.filter(p => p.cat === n).length} منتج
                </div>
              </button>
            ))}
          </div>
        </div>

        <div style={{ margin:"0 16px 24px", background:"linear-gradient(135deg,#E8390E,#C4220A)", borderRadius:20, padding:"24px 28px", display:"flex", alignItems:"center", justifyContent:"space-between", flexWrap:"wrap", gap:16 }}>
          <div>
            <div style={{ color:"#ffffff80", fontSize:12, fontWeight:700, marginBottom:4 }}>وفرنا للمصريين</div>
            <div style={{ color:"#F4A931", fontSize:36, fontWeight:900, lineHeight:1 }}>12,500</div>
            <div style={{ color:"#fff", fontSize:14 }}>جنيه مصري عبر مقارنة الأسعار</div>
          </div>
          <button onClick={() => { setCat("كل شيء"); setQ(""); setView("results"); window.scrollTo(0,0); }}
            style={{ background:"#fff", color:"#E8390E", border:"none", padding:"12px 28px", borderRadius:12, fontFamily:"'Cairo',sans-serif", fontWeight:900, fontSize:15, cursor:"pointer" }}>
            ← ابدأ التوفير
          </button>
        </div>

        <div style={{ background:"#fff", padding:"32px 16px", borderTop:"1px solid #F0F0F0" }}>
          <div style={{ fontSize:18, fontWeight:900, textAlign:"center", marginBottom:24 }}>⚡ إزاي بيشتغل؟</div>
          <div style={{ display:"flex", gap:16, justifyContent:"center", flexWrap:"wrap" }}>
            {[["🔍","ابحث","ادخل اسم المنتج اللي عايزه"],["⚡","شايف","شايف الأسعار من كل المتاجر"],["🛒","اشتري","اشتري من أرخص مكان بضغطة واحدة"]].map(([icon,t,d]) => (
              <div key={t} style={{ background:"#F5F4F0", borderRadius:16, padding:"20px 16px", textAlign:"center", minWidth:160, maxWidth:200, flex:1 }}>
                <div style={{ fontSize:32, marginBottom:8 }}>{icon}</div>
                <div style={{ fontWeight:900, marginBottom:4, fontSize:15 }}>{t}</div>
                <div style={{ fontSize:12, color:"#6B7280" }}>{d}</div>
              </div>
            ))}
          </div>
        </div>

        <div style={{ background:"#0D1B2A", padding:"20px 16px", textAlign:"center", color:"#ffffff50", fontSize:12 }}>
          قارن مصر ©️ 2025 — جميع الأسعار للاستشارة فقط
        </div>
      </div>
    );
  }

  // ── RESULTS VIEW ──
  return (
    <div style={app}>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;900&display=swap'); *{box-sizing:border-box;} ::-webkit-scrollbar{display:none;} button,input,select{font-family:'Cairo',sans-serif;}`}</style>
      <Header/>
      <CatBar/>
      <div style={{ padding:"12px 16px 8px", display:"flex", alignItems:"center", justifyContent:"space-between", flexWrap:"wrap", gap:8 }}>
        <div style={{ fontSize:14, color:"#6B7280" }}>
          <span style={{ fontWeight:700, color:"#0D1B2A" }}>{filtered.length}</span> منتج
          {q && <span> لـ <span style={{ color:"#E8390E" }}>"{q}"</span></span>}
        </div>
        <select value={sort} onChange={e => setSort(e.target.value)}
          style={{ border:"1px solid #E5E7EB", borderRadius:10, padding:"7px 14px", fontSize:13, background:"#fff", cursor:"pointer", outline:"none" }}>
          <option value="lowest">الأقل سعراً</option>
          <option value="savings">الأكثر توفيراً</option>
        </select>
      </div>
      {filtered.length > 0 ? (
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(250px,1fr))", gap:16, padding:"8px 16px 40px" }}>
          {filtered.map(p => <Card key={p.id} p={p}/>)}
        </div>
      ) : (
        <div style={{ textAlign:"center", padding:"60px 20px", color:"#9CA3AF" }}>
          <div style={{ fontSize:56 }}>🔍</div>
          <div style={{ fontSize:18, fontWeight:800, marginTop:12, color:"#0D1B2A" }}>مش لاقي نتائج</div>
          <div style={{ fontSize:14, marginTop:6 }}>جرب تبحث بكلمة تانية</div>
          <button onClick={goHome} style={{ marginTop:20, background:"#E8390E", color:"#fff", border:"none", padding:"12px 28px", borderRadius:12, fontFamily:"'Cairo',sans-serif", fontWeight:700, fontSize:14, cursor:"pointer" }}>
            ارجع للرئيسية
          </button>
        </div>
      )}
    </div>
  );
}
