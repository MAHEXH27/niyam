import React, { useMemo, useState } from 'react';
import {
  CheckCircle2,
  Heart,
  Lock,
  MapPin,
  Search,
  Share2,
  ShieldCheck,
  ShoppingCart,
  SlidersHorizontal,
  Star,
  Truck,
  RefreshCcw,
} from 'lucide-react';
import { BlueScreenShell } from '../components/BlueScreenShell';
import { assetUrl } from '../utils/assetUrl';

const STORE_ITEMS = [
  {
    id: 'helmet',
    brand: 'STEELBIRD',
    name: 'IoT Smart Helmet',
    fullName: 'IoT Smart Full-Face Helmet',
    category: 'Helmets',
    points: 450,
    mrp: '₹2,499',
    rating: '4.9',
    badge: '40% OFF',
    badgeCls: 'bg-[#228cff] text-white',
    favText: '40% OFF, Ready to redeem',
    image: assetUrl('images/store-helmet.jpg'),
    desc: 'Built-in BLE chin-strap sensor pairs with Niyam to log safe rides and protect your waiver score.',
    specs: [
      ['Safety Standard', 'ISI IS 4151 Certified'],
      ['Smart Sensor', 'BLE 5.2 Chin-Strap Alert'],
      ['Battery Life', 'Up to 45 days (USB-C)'],
      ['Shell & Weight', 'ABS | 1,250 g'],
      ['Visor Type', 'Anti-fog, UV400 tinted'],
      ['In the Box', 'Helmet, Pouch, Cable'],
    ],
  },
  {
    id: 'gloves',
    brand: 'RYNOX',
    name: 'Armored Riding Gloves',
    fullName: 'Armored Riding Gloves',
    category: 'Gear',
    points: 300,
    mrp: '₹1,299',
    rating: '4.8',
    badge: '₹400 OFF',
    badgeCls: 'bg-[#10b981] text-white',
    favText: 'In stock, Ready to redeem',
    image: assetUrl('images/store-gloves.jpg'),
    desc: 'Breathable knuckle-protected gloves with touchscreen fingertips and anti-slip palm grip.',
    specs: [
      ['Protection', 'TPU Knuckle Armor'],
      ['Material', '3D AirMesh & Leather'],
      ['Compatibility', 'Touchscreen Fingertips'],
      ['In the Box', '1 Pair Gloves'],
    ],
  },
  {
    id: 'voucher',
    brand: 'ACKO',
    name: 'Policy Renewal Voucher',
    fullName: 'Acko Policy Renewal Voucher',
    category: 'Insurance',
    points: 500,
    mrp: 'Cover',
    rating: '4.9',
    badge: '₹300 OFF',
    badgeCls: 'bg-[#228cff] text-white',
    favText: 'Instant digital voucher',
    image: assetUrl('images/store-voucher.jpg'),
    desc: 'Instant ₹300 credit toward your annual Acko two-wheeler comprehensive insurance renewal.',
    specs: [
      ['Validity', '180 Days from redeem'],
      ['Delivery', 'Instant in-app code'],
      ['Eligible', 'All Acko 2W Policies'],
    ],
  },
  {
    id: 'parking',
    brand: 'MIT PUNE',
    name: 'Campus Parking Pass',
    fullName: 'MIT Pune Campus Parking Pass',
    category: 'Campus',
    points: 700,
    mrp: 'RFID',
    rating: '4.7',
    badge: '1 MONTH',
    badgeCls: 'bg-[#1d4ed8] text-white',
    favText: 'Need 80 more pts to unlock',
    image: assetUrl('images/store-parking.jpg'),
    desc: 'Contactless RFID pass granting 30 days of reserved covered two-wheeler parking at MIT Gate.',
    specs: [
      ['Duration', '30 Days Unlimited'],
      ['Zones', 'MIT Gate & Design Block'],
      ['Format', 'Digital QR + RFID'],
    ],
  },
  {
    id: 'visor',
    brand: 'STUDDS',
    name: 'Anti-Fog Clear Visor',
    fullName: 'Anti-Fog Clear Visor',
    category: 'Helmets',
    points: 220,
    mrp: '₹699',
    rating: '4.6',
    badge: '35% OFF',
    badgeCls: 'bg-[#f59e0b] text-white',
    favText: '35% OFF, Ready to redeem',
    image: assetUrl('images/store-visor.jpg'),
    desc: 'Optical-grade clear replacement visor with UV400 filter and anti-fog inner coating.',
    specs: [
      ['Clarity', '100% Optical Night Clear'],
      ['Coating', 'Anti-fog + Anti-scratch'],
      ['Fit', 'Universal quick-swap'],
    ],
  },
  {
    id: 'mount',
    brand: 'BOBO',
    name: 'Handlebar Phone Mount',
    fullName: 'Handlebar Phone Mount',
    category: 'Gear',
    points: 350,
    mrp: '₹899',
    rating: '4.8',
    badge: 'NEW',
    badgeCls: 'bg-[#228cff] text-white',
    favText: 'NEW, In stock',
    image: assetUrl('images/store-mount.jpg'),
    desc: 'Vibration-damped handlebar mount built for Indian speed breakers and safe hands-free maps.',
    specs: [
      ['Clamp Size', '4.7" – 6.9" Phones'],
      ['Protection', 'Built-in OIS Damper'],
      ['Rotation', '360° Aluminum Joint'],
    ],
  },
  {
    id: 'rain-jacket',
    brand: 'DECATHLON',
    name: 'Waterproof Rain Jacket',
    fullName: 'Waterproof Rain Jacket',
    category: 'Gear',
    points: 280,
    mrp: '₹999',
    rating: '4.7',
    badge: 'NEW',
    badgeCls: 'bg-[#228cff] text-white',
    favText: 'Monsoon essential',
    image: assetUrl('images/store-rain-jacket.jpg'),
    desc: 'Packable seam-sealed riding shell that folds flat inside your Activa 6G under-seat boot.',
    specs: [
      ['Waterproof', '5,000 mm Rated'],
      ['Visibility', 'Reflective back strip'],
      ['Pack Size', 'Palm-sized pouch'],
    ],
  },
  {
    id: 'usb-charger',
    brand: 'PORTONICS',
    name: 'Bike USB-C Charger',
    fullName: 'Bike USB-C Charger',
    category: 'Gear',
    points: 250,
    mrp: '₹799',
    rating: '4.8',
    badge: '20% OFF',
    badgeCls: 'bg-[#10b981] text-white',
    favText: 'IP66 weather-sealed',
    image: assetUrl('images/store-usb-charger.jpg'),
    desc: 'IP66 waterproof fast charger with smart voltage cut-off to protect your scooter battery.',
    specs: [
      ['Output', '18W USB-C PD + USB-A'],
      ['Rating', 'IP66 Splash-Proof'],
      ['Safety', 'Inline fuse protection'],
    ],
  },
];

const CHIPS = ['All', 'Helmets', 'Gear', 'Insurance', 'Campus'];

export function StoreScreen({ points, onRedeemPoints, onBack, onOpenQuiz }) {
  const [subView, setSubView] = useState('market'); // 'market' | 'detail' | 'cart' | 'favs'
  const [category, setCategory] = useState('All');
  const [query, setQuery] = useState('');
  const [sortLow, setSortLow] = useState(false);
  const [selectedId, setSelectedId] = useState('helmet');
  const [size, setSize] = useState('M');
  const [colorIdx, setColorIdx] = useState(0);
  const [favorites, setFavorites] = useState({ helmet: true, mount: true, parking: true });
  const [cart, setCart] = useState([
    { ...STORE_ITEMS[1], qty: 1, variant: 'Size M' },
    { ...STORE_ITEMS[4], qty: 1, variant: 'Universal' },
  ]);
  const [redeemToast, setRedeemToast] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = STORE_ITEMS.filter(
      (p) =>
        (category === 'All' || p.category === category) &&
        (!q || p.name.toLowerCase().includes(q) || p.brand.toLowerCase().includes(q))
    );
    if (sortLow) list = [...list].sort((a, b) => a.points - b.points);
    return list;
  }, [category, query, sortLow]);

  const toggleFav = (id) => setFavorites((prev) => ({ ...prev, [id]: !prev[id] }));

  const addToCart = (item) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.id === item.id);
      if (existing) {
        return prev.map((i) => (i.id === item.id ? { ...i, qty: i.qty + 1 } : i));
      }
      return [...prev, { ...item, qty: 1, variant: item.category === 'Helmets' ? `Size ${size}` : 'Standard' }];
    });
  };

  const changeQty = (id, delta) => {
    setCart((prev) =>
      prev
        .map((i) => (i.id === id ? { ...i, qty: i.qty + delta } : i))
        .filter((i) => i.qty > 0)
    );
  };

  const cartCount = cart.reduce((s, i) => s + i.qty, 0);
  const cartTotal = cart.reduce((s, i) => s + i.points * i.qty, 0);
  const favItems = STORE_ITEMS.filter((i) => favorites[i.id]);
  const detailItem = STORE_ITEMS.find((i) => i.id === selectedId) || STORE_ITEMS[0];

  /* 2. Product Details (51:1972) */
  if (subView === 'detail') {
    const afterPts = points - detailItem.points;
    const isFav = Boolean(favorites[detailItem.id]);
    const colorNames = ['Matte Black', 'Niyam Blue', 'Pearl White', 'Graphite'];
    const colorHex = ['#0f172a', '#228cff', '#f1f5f9', '#475569'];

    return (
      <div className="relative flex-1 flex flex-col overflow-hidden bg-[#fafbfd]">
        <BlueScreenShell
          title="Details"
          onBack={() => setSubView('market')}
          rightSlot={
            <div className="bg-white rounded-full px-[12px] py-[6px] font-['Lato'] font-bold text-[12px] text-[#228cff] shadow-sm shrink-0">
              {detailItem.rating} ★
            </div>
          }
        >
          {/* Product Image */}
          <div className="relative bg-white rounded-[24px] overflow-hidden border border-[#e2e8f0] shadow-sm">
            <img
              src={detailItem.image}
              alt={detailItem.fullName}
              className="w-full h-[250px] object-cover"
            />
            <span className={`absolute top-[12px] left-[12px] px-[10px] py-[4px] rounded-full font-['Lato'] font-bold text-[10px] ${detailItem.badgeCls}`}>
              {detailItem.badge}
            </span>
            <button
              onClick={() => toggleFav(detailItem.id)}
              aria-label="Favorite"
              className="absolute top-[12px] right-[12px] w-[36px] h-[36px] rounded-full bg-white shadow-sm flex items-center justify-center cursor-pointer"
            >
              <Heart className={`w-4 h-4 ${isFav ? 'fill-[#ef4444] text-[#ef4444]' : 'text-[#475569]'}`} />
            </button>
            <div className="absolute top-[56px] right-[12px] w-[36px] h-[36px] rounded-full bg-white shadow-sm flex items-center justify-center text-[#475569]">
              <Share2 className="w-4 h-4" />
            </div>
          </div>

          {/* Info Block */}
          <div className="space-y-[8px] font-['Lato']">
            <div className="flex items-center justify-between text-[10.5px]">
              <span className="font-bold text-[#228cff] tracking-wider">{detailItem.brand} | ISI CERTIFIED</span>
              <span className="text-[#94a3b8]">142 ratings</span>
            </div>
            <h2 className="text-[21px] font-bold text-[#0f172a] leading-tight">
              {detailItem.fullName}
            </h2>
            <p className="text-[12px] text-[#475569] leading-snug">{detailItem.desc}</p>
            <div className="flex items-center gap-[10px] pt-[2px]">
              <span className="text-[22px] font-bold text-[#0f172a]">{detailItem.points} pts</span>
              <span className="text-[13px] text-[#94a3b8] line-through">{detailItem.mrp}</span>
              <span className="bg-[#ecfdf5] text-[#10b981] font-bold text-[10px] px-[8px] py-[2px] rounded-full">
                In Stock
              </span>
            </div>
          </div>

          {/* Size & Color */}
          <div className="space-y-[10px] font-['Lato']">
            <p className="font-bold text-[12px] text-[#0f172a]">Select Size</p>
            <div className="flex gap-[8px]">
              {['S', 'M', 'L', 'XL'].map((s) => (
                <button
                  key={s}
                  onClick={() => setSize(s)}
                  className={`w-[56px] h-[38px] rounded-[12px] font-bold text-[12.5px] cursor-pointer transition ${
                    size === s
                      ? 'bg-[#eff6ff] border-2 border-[#228cff] text-[#228cff]'
                      : 'bg-white border border-[#e2e8f0] text-[#334155]'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
            <p className="text-[12px] text-[#0f172a]">
              <strong>Color:</strong> <span className="text-[#64748b]">{colorNames[colorIdx]}</span>
            </p>
            <div className="flex gap-[10px]">
              {colorHex.map((hex, idx) => (
                <button
                  key={hex}
                  onClick={() => setColorIdx(idx)}
                  aria-label={colorNames[idx]}
                  className={`w-[30px] h-[30px] rounded-full p-[2px] cursor-pointer ${
                    colorIdx === idx ? 'ring-2 ring-[#228cff]' : 'ring-1 ring-[#cbd5e1]'
                  }`}
                >
                  <span className="block w-full h-full rounded-full" style={{ background: hex }} />
                </button>
              ))}
            </div>
          </div>

          {/* Delivery Pills */}
          <div className="bg-white rounded-[16px] px-[14px] py-[10px] border border-[#e2e8f0] flex items-center justify-between text-[11px] font-['Lato']">
            <span className="inline-flex items-center gap-[6px] text-[#059669] font-bold">
              <Truck className="w-3.5 h-3.5" /> Free campus pickup
            </span>
            <span className="inline-flex items-center gap-[6px] text-[#2563eb] font-bold">
              <ShieldCheck className="w-3.5 h-3.5" /> 1-yr ISI warranty
            </span>
          </div>

          <div className="bg-white rounded-[20px] p-[14px] border border-[#e2e8f0] space-y-[12px] font-['Lato']">
            {[
              [MapPin, 'Pickup at MIT Pune Locker #B12', 'Free. Ready in 2 hours', 'bg-[#eff6ff] text-[#228cff]'],
              [Truck, 'Campus Hostel Delivery', 'Est. delivery in 2 days', 'bg-[#ecfdf5] text-[#10b981]'],
              [RefreshCcw, '7-Day Size Exchange', 'Free doorstep swap if fit is off', 'bg-[#f1f5f9] text-[#475569]'],
            ].map(([Icon, t, s, cls]) => (
              <div key={t} className="flex items-center gap-[12px]">
                <div className={`w-[32px] h-[32px] rounded-full flex items-center justify-center shrink-0 ${cls}`}>
                  <Icon className="w-4 h-4" />
                </div>
                <div>
                  <p className="font-bold text-[12px] text-[#0f172a]">{t}</p>
                  <p className="text-[10.5px] text-[#64748b]">{s}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Product Specifications */}
          <div className="bg-white rounded-[20px] p-[16px] border border-[#e2e8f0] space-y-[10px] font-['Lato']">
            <p className="font-bold text-[14px] text-[#0f172a]">Product Specifications</p>
            {detailItem.specs.map(([k, v], i) => (
              <div
                key={k}
                className={`flex justify-between text-[12px] ${i > 0 ? 'pt-[8px] border-t border-[#f1f5f9]' : ''}`}
              >
                <span className="text-[#64748b]">{k}</span>
                <span className="font-bold text-[#0f172a]">{v}</span>
              </div>
            ))}
          </div>

          {/* Rider Reviews */}
          <div className="bg-white rounded-[20px] p-[16px] border border-[#e2e8f0] space-y-[12px] font-['Lato']">
            <div className="flex justify-between items-center">
              <p className="font-bold text-[14px] text-[#0f172a]">Rider Reviews</p>
              <span className="text-[11px] font-bold text-[#228cff]">See all 142 →</span>
            </div>
            <div className="space-y-[10px]">
              {[
                ['AK', 'Aarav Kulkarni', 'MIT Pune | Size M', 'BLE buckle alert connects instantly when the strap loosens. Super comfy for daily hostel rides.'],
                ['SM', 'Sneha More', 'Verified Rider | Size S', 'Redeemed for 450 pts after a 10-day streak! Build quality rivals ₹2,500+ store helmets.'],
              ].map(([ini, name, meta, text]) => (
                <div key={ini} className="bg-[#f8fafc] rounded-[14px] p-[12px] space-y-[4px]">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-[8px]">
                      <div className="w-[26px] h-[26px] rounded-full bg-[#eff6ff] text-[#228cff] font-bold text-[9.5px] flex items-center justify-center">
                        {ini}
                      </div>
                      <div>
                        <p className="font-bold text-[11.5px] text-[#0f172a]">{name}</p>
                        <p className="text-[9.5px] text-[#94a3b8]">{meta}</p>
                      </div>
                    </div>
                    <span className="text-[#f59e0b] text-[10px]">★★★★★</span>
                  </div>
                  <p className="text-[11px] text-[#475569] leading-snug">{text}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Frequently Redeemed Together */}
          <div className="space-y-[8px]">
            <p className="font-['Lato'] font-bold text-[13.5px] text-[#0f172a]">
              Frequently Redeemed Together
            </p>
            <div className="grid grid-cols-2 gap-[10px]">
              {[STORE_ITEMS[4], STORE_ITEMS[1]].map((rel) => (
                <div key={rel.id} className="bg-white rounded-[16px] p-[8px] border border-[#e2e8f0] space-y-[6px]">
                  <img src={rel.image} alt={rel.name} className="w-full h-[80px] object-cover rounded-[10px]" />
                  <p className="font-['Lato'] font-bold text-[11.5px] text-[#0f172a] truncate">{rel.name}</p>
                  <div className="flex items-center justify-between">
                    <span className="font-['Lato'] font-bold text-[11px] text-[#2563eb]">{rel.points} pts</span>
                    <button
                      onClick={() => addToCart(rel)}
                      className="px-[8px] py-[2px] rounded-md border border-[#bfdbfe] text-[#228cff] font-['Lato'] font-bold text-[9.5px] cursor-pointer"
                    >
                      + ADD
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </BlueScreenShell>

        {/* Sticky Add to Cart Footer */}
        <div className="bg-white border-t border-[#e2e8f0] px-[18px] py-[12px] flex items-center justify-between gap-3 shrink-0">
          <div className="font-['Lato']">
            <p className="text-[18px] font-bold text-[#0f172a] leading-none">{detailItem.points} pts</p>
            <p className={`text-[10.5px] font-bold mt-[2px] ${afterPts >= 0 ? 'text-[#10b981]' : 'text-[#ef4444]'}`}>
              {afterPts >= 0 ? `Balance after: ${afterPts} pts` : `Need ${-afterPts} more pts`}
            </p>
          </div>
          <button
            onClick={() => {
              addToCart(detailItem);
              setSubView('cart');
            }}
            className="flex-1 h-[48px] rounded-[14px] bg-[#228cff] hover:bg-[#1770e5] text-white font-['Lato'] font-bold text-[14px] flex items-center justify-center gap-[8px] cursor-pointer"
          >
            <ShoppingCart className="w-4 h-4" />
            <span>Add to Cart</span>
          </button>
        </div>
      </div>
    );
  }

  /* 3. Cart & Redeem (51:2058) */
  if (subView === 'cart') {
    const balanceAfter = points - cartTotal;
    return (
      <div className="relative flex-1 flex flex-col overflow-hidden bg-[#fafbfd]">
        <BlueScreenShell
          title="Your Cart"
          onBack={() => setSubView('market')}
          rightSlot={
            <div className="bg-white rounded-full px-[12px] py-[6px] font-['Lato'] font-bold text-[11px] text-[#228cff] shadow-sm shrink-0">
              {cartCount} items
            </div>
          }
        >
          {cart.length === 0 ? (
            <div className="bg-white rounded-[22px] p-[28px] border border-[#e2e8f0] text-center space-y-2 font-['Lato']">
              <p className="font-bold text-[15px] text-[#0f172a]">Your cart is empty</p>
              <p className="text-[12px] text-[#64748b]">Add helmets, gear, or passes to redeem your points.</p>
            </div>
          ) : (
            <div className="bg-white rounded-[22px] p-[14px] border border-[#e2e8f0] shadow-sm divide-y divide-[#f1f5f9]">
              {cart.map((item) => (
                <div key={item.id} className="py-[10px] first:pt-0 last:pb-0 flex items-center gap-[12px]">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-[62px] h-[62px] rounded-[14px] object-cover bg-[#f8fafc] shrink-0"
                  />
                  <div className="flex-1 min-w-0 font-['Lato']">
                    <p className="font-bold text-[13.5px] text-[#0f172a] truncate">{item.name}</p>
                    <p className="text-[10.5px] text-[#64748b]">{item.brand} | {item.variant}</p>
                    <p className="font-bold text-[12.5px] text-[#2563eb] mt-[3px]">{item.points} pts</p>
                  </div>
                  <div className="flex items-center gap-[10px] bg-[#eff6ff] border border-[#93c5fd] rounded-[10px] px-[8px] py-[4px] font-['Lato'] font-bold text-[#2563eb] shrink-0">
                    <button onClick={() => changeQty(item.id, -1)} className="cursor-pointer">−</button>
                    <span className="text-[12.5px]">{item.qty}</span>
                    <button onClick={() => changeQty(item.id, 1)} className="cursor-pointer">+</button>
                  </div>
                </div>
              ))}
            </div>
          )}

          <div className="bg-white rounded-[20px] p-[14px] border border-[#e2e8f0] flex items-center justify-between gap-2">
            <div className="flex items-center gap-[12px]">
              <div className="w-[34px] h-[34px] rounded-full bg-[#eff6ff] text-[#228cff] flex items-center justify-center shrink-0">
                <MapPin className="w-4 h-4" />
              </div>
              <div className="font-['Lato']">
                <p className="font-bold text-[12.5px] text-[#0f172a]">Campus Pickup | Free</p>
                <p className="text-[10.5px] text-[#64748b]">MIT Institute of Design, Pune (Locker #B12)</p>
              </div>
            </div>
            <span className="font-['Lato'] font-bold text-[11.5px] text-[#228cff]">Change</span>
          </div>

          <div className="bg-white rounded-[22px] p-[18px] border border-[#e2e8f0] shadow-sm space-y-[12px] font-['Lato']">
            <p className="font-bold text-[14.5px] text-[#0f172a]">Redemption Summary</p>
            <div className="space-y-[10px] text-[12.5px]">
              <div className="flex justify-between">
                <span className="text-[#64748b]">Items Total ({cartCount})</span>
                <span className="font-bold text-[#0f172a]">{cartTotal} pts</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#64748b]">Delivery / Pickup Fee</span>
                <span className="font-bold text-[#10b981]">FREE</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#64748b]">Current Balance</span>
                <span className="font-bold text-[#0f172a]">{points} pts</span>
              </div>
            </div>
            <div className="pt-[12px] border-t border-[#f1f5f9] space-y-[8px]">
              <div className="flex justify-between items-center">
                <span className="text-[13px] text-[#475569]">Total Payable</span>
                <span className="text-[19px] font-bold text-[#228cff]">{cartTotal} pts</span>
              </div>
              <div className="flex justify-between text-[12px]">
                <span className="text-[#64748b]">Balance After Redeem</span>
                <span className={`font-bold ${balanceAfter >= 0 ? 'text-[#10b981]' : 'text-[#ef4444]'}`}>
                  {balanceAfter >= 0 ? `${balanceAfter} pts left` : `Need ${-balanceAfter} more pts`}
                </span>
              </div>
            </div>
          </div>
        </BlueScreenShell>

        <div className="bg-white border-t border-[#e2e8f0] px-[18px] py-[12px] flex items-center justify-between gap-3 shrink-0">
          <div className="font-['Lato']">
            <p className="text-[18px] font-bold text-[#0f172a] leading-none">{cartTotal} pts</p>
            <p className="text-[10.5px] text-[#64748b] mt-[2px]">{cartCount} items | Free pickup</p>
          </div>
          <button
            disabled={cartTotal === 0 || balanceAfter < 0}
            onClick={() => {
              onRedeemPoints(cartTotal);
              setCart([]);
              setRedeemToast(`Order confirmed! Redeemed for ${cartTotal} pts.`);
              setSubView('market');
              setTimeout(() => setRedeemToast(''), 3500);
            }}
            className={`flex-1 h-[48px] rounded-[14px] font-['Lato'] font-bold text-[14px] transition ${
              cartTotal === 0 || balanceAfter < 0
                ? 'bg-slate-200 text-slate-400 cursor-not-allowed'
                : 'bg-[#228cff] hover:bg-[#1770e5] text-white cursor-pointer'
            }`}
          >
            Redeem Now
          </button>
        </div>
      </div>
    );
  }

  /* 4. Favorites (51:2136) */
  if (subView === 'favs') {
    return (
      <BlueScreenShell
        title="Favorites"
        onBack={() => setSubView('market')}
        rightSlot={
          <div className="bg-white rounded-full px-[12px] py-[6px] font-['Lato'] font-bold text-[11px] text-[#228cff] shadow-sm shrink-0">
            {favItems.length} saved
          </div>
        }
      >
        <div className="space-y-[12px]">
          {favItems.map((item) => {
            const locked = item.points > points;
            return (
              <div
                key={item.id}
                className="bg-white rounded-[20px] p-[12px] border border-[#e2e8f0] shadow-sm flex items-center gap-[12px]"
              >
                <div className="relative w-[78px] h-[78px] rounded-[14px] overflow-hidden bg-[#f8fafc] shrink-0">
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                  <button
                    onClick={() => toggleFav(item.id)}
                    aria-label="Remove favorite"
                    className="absolute top-[5px] right-[5px] w-[24px] h-[24px] rounded-full bg-white shadow flex items-center justify-center cursor-pointer"
                  >
                    <Heart className="w-3 h-3 fill-[#ef4444] text-[#ef4444]" />
                  </button>
                </div>
                <div className="flex-1 min-w-0 font-['Lato']">
                  <p className="text-[9.5px] font-bold text-[#94a3b8] tracking-wider">{item.brand}</p>
                  <p className="font-bold text-[14px] text-[#0f172a] truncate">{item.name}</p>
                  <p className={`text-[10.5px] font-bold mt-[1px] ${locked ? 'text-[#f59e0b]' : 'text-[#10b981]'}`}>
                    {locked ? `Need ${item.points - points} more pts to unlock` : item.favText}
                  </p>
                  <div className="flex items-center justify-between mt-[6px]">
                    <span className="font-bold text-[13.5px] text-[#0f172a]">{item.points} pts</span>
                    {locked ? (
                      <span className="inline-flex items-center gap-[4px] px-[12px] py-[4px] rounded-[10px] bg-[#f8fafc] border border-[#cbd5e1] text-[#64748b] font-bold text-[10px]">
                        <Lock className="w-3 h-3" /> LOCKED
                      </span>
                    ) : (
                      <button
                        onClick={() => addToCart(item)}
                        className="px-[14px] py-[4px] rounded-[10px] border border-[#228cff] text-[#228cff] font-bold text-[10.5px] cursor-pointer"
                      >
                        ADD
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <button
          onClick={() => setSubView('market')}
          className="w-full h-[46px] rounded-[14px] bg-[#eff6ff] border border-[#bfdbfe] text-[#228cff] font-['Lato'] font-bold text-[13px] cursor-pointer"
        >
          Browse All 8 Store Products →
        </button>
      </BlueScreenShell>
    );
  }

  /* 1. Store — Rewards Marketplace (43:4607) */
  return (
    <BlueScreenShell
      title="Store"
      onBack={onBack}
      rightSlot={
        <div className="flex items-center gap-[6px] shrink-0">
          <div className="bg-[#f59e0b] text-white font-['Lato'] font-bold text-[10.5px] px-[9px] py-[6px] rounded-full whitespace-nowrap">
            ★ {points} pts
          </div>
          <button
            onClick={() => setSubView('favs')}
            aria-label="Favorites"
            className="w-[34px] h-[34px] rounded-full bg-white flex items-center justify-center text-[#334155] shadow-sm cursor-pointer"
          >
            <Heart className="w-4 h-4" />
          </button>
          <button
            onClick={() => setSubView('cart')}
            aria-label="Cart"
            className="relative w-[34px] h-[34px] rounded-full bg-white flex items-center justify-center text-[#334155] shadow-sm cursor-pointer"
          >
            <ShoppingCart className="w-4 h-4" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 w-[16px] h-[16px] rounded-full bg-[#ef4444] text-white text-[9px] font-bold flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      }
    >
      {redeemToast && (
        <div className="bg-[#ecfdf5] border border-[#bbf7d0] rounded-[14px] px-[12px] py-[10px] flex items-center gap-2 font-['Lato'] font-bold text-[12px] text-[#047857]">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>{redeemToast}</span>
        </div>
      )}

      {/* Search + Filter */}
      <div className="flex items-center gap-[8px]">
        <div className="flex-1 bg-white rounded-[999px] h-[44px] px-[14px] flex items-center gap-[8px] shadow-sm border border-[#e2e8f0]">
          <Search className="w-4 h-4 text-[#94a3b8] shrink-0" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search helmets, gloves, passes..."
            className="flex-1 bg-transparent outline-none font-['Lato'] text-[12px] text-[#0f172a] placeholder:text-[#94a3b8]"
          />
        </div>
        <button
          onClick={() => setSortLow((v) => !v)}
          aria-label="Sort products"
          className={`w-[44px] h-[44px] rounded-[14px] flex items-center justify-center shadow-sm border cursor-pointer shrink-0 ${
            sortLow
              ? 'bg-[#eff6ff] border-[#228cff] text-[#228cff]'
              : 'bg-white border-[#e2e8f0] text-[#334155]'
          }`}
        >
          <SlidersHorizontal className="w-4 h-4" />
        </button>
      </div>

      {/* Category Chips */}
      <div className="flex items-center gap-[6px] overflow-x-auto phone-scroll pb-[2px]">
        {CHIPS.map((c) => (
          <button
            key={c}
            onClick={() => setCategory(c)}
            className={`px-[13px] py-[6px] rounded-full font-['Lato'] font-bold text-[11.5px] whitespace-nowrap cursor-pointer transition ${
              category === c
                ? 'bg-[#228cff] text-white'
                : 'bg-white border border-[#e2e8f0] text-[#475569]'
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      {/* 2-Col Product Grid */}
      <div className="grid grid-cols-2 gap-[12px]">
        {filtered.map((item) => {
          const isFav = Boolean(favorites[item.id]);
          const locked = item.points > points;
          return (
            <div key={item.id} className="space-y-[6px]">
              <div className="relative bg-white rounded-[18px] overflow-hidden border border-[#e2e8f0] shadow-[0_2px_8px_rgba(15,23,42,0.05)] aspect-[4/3]">
                <button
                  onClick={() => {
                    setSelectedId(item.id);
                    setSubView('detail');
                  }}
                  className="w-full h-full block cursor-pointer"
                >
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                </button>
                <span className={`absolute top-[7px] left-[7px] px-[7px] py-[2px] rounded-full font-['Lato'] font-bold text-[8.5px] ${item.badgeCls}`}>
                  {item.badge}
                </span>
                <button
                  onClick={() => toggleFav(item.id)}
                  aria-label="Toggle favorite"
                  className="absolute top-[7px] right-[7px] w-[26px] h-[26px] rounded-full bg-white shadow flex items-center justify-center cursor-pointer"
                >
                  <Heart className={`w-3.5 h-3.5 ${isFav ? 'fill-[#ef4444] text-[#ef4444]' : 'text-[#475569]'}`} />
                </button>
                {locked ? (
                  <span className="absolute bottom-[7px] right-[7px] inline-flex items-center gap-[3px] px-[8px] py-[3px] rounded-[8px] bg-white/95 border border-[#cbd5e1] font-['Lato'] font-bold text-[8.5px] text-[#475569]">
                    <Lock className="w-2.5 h-2.5" /> LOCKED
                  </span>
                ) : (
                  <button
                    onClick={() => addToCart(item)}
                    className="absolute bottom-[7px] right-[7px] px-[10px] py-[3px] rounded-[8px] bg-white border border-[#228cff] font-['Lato'] font-bold text-[9.5px] text-[#228cff] shadow-sm cursor-pointer hover:bg-[#228cff] hover:text-white transition"
                  >
                    GET
                  </button>
                )}
              </div>

              <button
                onClick={() => {
                  setSelectedId(item.id);
                  setSubView('detail');
                }}
                className="w-full text-left font-['Lato'] px-[2px] cursor-pointer"
              >
                <div className="flex items-center justify-between text-[9.5px]">
                  <span className="font-bold text-[#94a3b8]">{item.brand}</span>
                  <span className="inline-flex items-center gap-[2px] font-bold text-[#475569]">
                    <Star className="w-2.5 h-2.5 fill-[#f59e0b] text-[#f59e0b]" /> {item.rating}
                  </span>
                </div>
                <p className="font-bold text-[12px] text-[#0f172a] leading-tight truncate mt-[1px]">
                  {item.name}
                </p>
                <div className="flex items-baseline gap-[6px] mt-[2px]">
                  <span className="font-bold text-[11.5px] text-[#0f172a]">{item.points} pts</span>
                  <span className="text-[10px] text-[#94a3b8] line-through">{item.mrp}</span>
                </div>
              </button>
            </div>
          );
        })}
      </div>

      {/* Gold Tier Streak Strip */}
      <div className="bg-white rounded-[18px] p-[12px] border border-[#e2e8f0] shadow-sm flex items-center gap-[10px]">
        <div className="w-[34px] h-[34px] rounded-[10px] bg-[#f59e0b] text-white flex items-center justify-center shrink-0 text-[16px]">
          🔥
        </div>
        <div className="flex-1 min-w-0 font-['Lato']">
          <div className="flex justify-between text-[10.5px] font-bold">
            <span className="text-[#0f172a]">Gold Tier | 12d streak</span>
            <span className="text-[#2563eb]">{points} / 700</span>
          </div>
          <div className="h-[5px] rounded-full bg-[#e2e8f0] overflow-hidden mt-[4px]">
            <div
              className="h-full rounded-full bg-[#228cff]"
              style={{ width: `${Math.min(100, Math.round((points / 700) * 100))}%` }}
            />
          </div>
        </div>
        <button
          onClick={onOpenQuiz}
          className="bg-[#228cff] text-white font-['Lato'] font-bold text-[10.5px] px-[10px] py-[7px] rounded-full shrink-0 cursor-pointer"
        >
          Quiz +10
        </button>
      </div>
    </BlueScreenShell>
  );
}
