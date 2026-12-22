import React, { useMemo, useState } from 'react';
import {
  ShoppingCart,
  Heart,
  Star,
  CheckCircle2,
  X,
  Trash2,
  SlidersHorizontal,
} from 'lucide-react';
import { STORE_CATEGORIES, STORE_PRODUCTS } from '../data/niyamData';
import { PhoneHeader } from '../components/PhoneHeader';

export function StoreScreen({ points, onRedeemPoints, onBack }) {
  const [category, setCategory] = useState('All');
  const [sortLowToHigh, setSortLowToHigh] = useState(false);
  const [favorites, setFavorites] = useState({});
  const [cart, setCart] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [redeemedMsg, setRedeemedMsg] = useState('');

  const filtered = useMemo(() => {
    const base =
      category === 'All'
        ? STORE_PRODUCTS
        : STORE_PRODUCTS.filter((p) => p.category === category);
    return sortLowToHigh ? [...base].sort((a, b) => a.points - b.points) : base;
  }, [category, sortLowToHigh]);

  const totalCartPoints = cart.reduce((sum, item) => sum + item.points * item.qty, 0);
  const totalCartQty = cart.reduce((sum, item) => sum + item.qty, 0);

  const toggleFav = (id) =>
    setFavorites((prev) => ({ ...prev, [id]: !prev[id] }));

  const addToCart = (product) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.id === product.id);
      if (existing) {
        return prev.map((i) => (i.id === product.id ? { ...i, qty: i.qty + 1 } : i));
      }
      return [...prev, { ...product, qty: 1 }];
    });
  };

  const removeFromCart = (id) => setCart((prev) => prev.filter((i) => i.id !== id));

  const handleCheckout = () => {
    if (totalCartPoints === 0 || totalCartPoints > points) return;
    onRedeemPoints(totalCartPoints);
    setCart([]);
    setCartOpen(false);
    setRedeemedMsg(`Redeemed successfully for ${totalCartPoints} pts! Order confirmed.`);
    setTimeout(() => setRedeemedMsg(''), 3500);
  };

  // Product Detail View
  if (selectedProduct) {
    const isFav = Boolean(favorites[selectedProduct.id]);
    return (
      <div className="flex flex-col h-full bg-white">
        <PhoneHeader
          title="Product Details"
          subtitle={selectedProduct.brand}
          onBack={() => setSelectedProduct(null)}
          rightSlot={
            <button
              onClick={() => toggleFav(selectedProduct.id)}
              aria-label="Toggle favorite"
              className="w-9 h-9 rounded-full bg-slate-100 flex items-center justify-center cursor-pointer"
            >
              <Heart
                className={`w-4 h-4 ${
                  isFav ? 'fill-[#DC2626] text-[#DC2626]' : 'text-[#475569]'
                }`}
              />
            </button>
          }
        />

        <div className="flex-1 overflow-y-auto phone-scroll pb-6">
          <div className="relative w-full aspect-square bg-[#F5F8FC]">
            <img
              src={selectedProduct.image}
              alt={selectedProduct.name}
              className="w-full h-full object-cover"
            />
            <span className="absolute bottom-3 left-3 px-3 py-1 rounded-full bg-white/95 text-[#0F172A] text-[11px] font-black shadow-sm">
              {selectedProduct.tag}
            </span>
          </div>

          <div className="p-4 space-y-4">
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-black uppercase tracking-wider text-[#1677FF]">
                  {selectedProduct.category}
                </span>
                <span className="inline-flex items-center gap-1 text-[12px] font-bold text-[#0F172A]">
                  <Star className="w-3.5 h-3.5 fill-[#F59E0B] text-[#F59E0B]" />
                  {selectedProduct.rating} ({selectedProduct.reviews})
                </span>
              </div>
              <h2 className="text-[20px] font-black text-[#0F172A] mt-1 leading-snug">
                {selectedProduct.name}
              </h2>
              <div className="flex items-baseline gap-2 mt-2">
                <span className="text-[24px] font-black text-[#1677FF]">
                  {selectedProduct.points} pts
                </span>
                <span className="text-[12.5px] text-[#94A3B8] line-through">
                  MRP ₹{selectedProduct.mrp}
                </span>
              </div>
            </div>

            <p className="text-[13.5px] text-[#475569] leading-relaxed">
              {selectedProduct.description}
            </p>

            <div className="bg-[#F5F8FC] rounded-2xl p-3.5 space-y-2">
              <p className="text-[12px] font-black uppercase tracking-wider text-[#0F172A]">
                Key Highlights
              </p>
              {selectedProduct.highlights.map((h) => (
                <p key={h} className="flex items-center gap-2 text-[12.5px] text-[#334155]">
                  <CheckCircle2 className="w-4 h-4 text-[#16A34A] shrink-0" />
                  <span>{h}</span>
                </p>
              ))}
            </div>
          </div>
        </div>

        <div className="p-4 border-t border-slate-100 bg-white flex items-center gap-3 shrink-0">
          <div className="text-left">
            <p className="text-[10.5px] font-semibold text-[#64748B]">Your Balance</p>
            <p className="text-[15px] font-black text-[#0F172A]">{points} pts</p>
          </div>
          <button
            onClick={() => {
              addToCart(selectedProduct);
              setSelectedProduct(null);
              setCartOpen(true);
            }}
            className="flex-1 py-3.5 rounded-2xl bg-[#1677FF] hover:bg-[#0B57D0] text-white font-bold text-[14.5px] transition cursor-pointer"
          >
            Add to Cart • {selectedProduct.points} pts
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full bg-[#F5F8FC]">
      <PhoneHeader
        title="Rewards Store"
        subtitle={`${points} pts available to redeem`}
        onBack={onBack}
        rightSlot={
          <button
            onClick={() => setCartOpen(true)}
            aria-label="Open cart"
            className="relative w-9 h-9 rounded-full bg-[#EBF4FF] text-[#1677FF] flex items-center justify-center cursor-pointer"
          >
            <ShoppingCart className="w-4 h-4" />
            {totalCartQty > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#DC2626] text-white text-[9.5px] font-black flex items-center justify-center">
                {totalCartQty}
              </span>
            )}
          </button>
        }
      />

      {redeemedMsg && (
        <div className="mx-4 mt-3 px-3.5 py-2.5 rounded-xl bg-[#ECFDF3] border border-green-200 text-[#15803D] text-[12px] font-bold flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>{redeemedMsg}</span>
        </div>
      )}

      {/* Category Chips & Sort */}
      <div className="px-4 pt-3 pb-2 flex items-center gap-2">
        <div className="flex-1 flex items-center gap-1 overflow-x-auto phone-scroll min-w-0">
          {STORE_CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`px-2.5 py-1.5 rounded-full text-[11.5px] font-bold whitespace-nowrap transition cursor-pointer ${
                category === cat
                  ? 'bg-[#1677FF] text-white shadow-sm'
                  : 'bg-white text-[#475569] border border-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
        <button
          onClick={() => setSortLowToHigh((v) => !v)}
          aria-label="Sort by lowest points"
          className={`p-2 rounded-full border shrink-0 cursor-pointer transition ${
            sortLowToHigh
              ? 'bg-[#EBF4FF] border-[#1677FF] text-[#1677FF]'
              : 'bg-white border-slate-200 text-[#475569]'
          }`}
        >
          <SlidersHorizontal className="w-4 h-4" />
        </button>
      </div>

      {/* Product Grid */}
      <div className="flex-1 overflow-y-auto phone-scroll px-4 pt-1 pb-6">
        <div className="grid grid-cols-2 gap-3">
          {filtered.map((product) => {
            const isFav = Boolean(favorites[product.id]);
            return (
              <div
                key={product.id}
                className="bg-white rounded-[22px] overflow-hidden border border-slate-100 shadow-sm flex flex-col"
              >
                <div className="relative aspect-square bg-[#F8FAFC]">
                  <button
                    onClick={() => setSelectedProduct(product)}
                    className="w-full h-full block cursor-pointer"
                  >
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover"
                    />
                  </button>
                  <button
                    onClick={() => toggleFav(product.id)}
                    aria-label="Favorite item"
                    className="absolute top-2 right-2 w-7 h-7 rounded-full bg-white/90 flex items-center justify-center shadow-sm cursor-pointer"
                  >
                    <Heart
                      className={`w-3.5 h-3.5 ${
                        isFav ? 'fill-[#DC2626] text-[#DC2626]' : 'text-[#475569]'
                      }`}
                    />
                  </button>
                  <span className="absolute bottom-2 left-2 px-2 py-0.5 rounded-full bg-white/95 text-[#0F172A] text-[9.5px] font-black shadow-sm">
                    {product.tag}
                  </span>
                </div>

                <div className="p-2.5 flex-1 flex flex-col justify-between gap-2">
                  <button
                    onClick={() => setSelectedProduct(product)}
                    className="text-left cursor-pointer"
                  >
                    <p className="text-[12.5px] font-black text-[#0F172A] leading-tight line-clamp-2">
                      {product.name}
                    </p>
                    <p className="inline-flex items-center gap-1 text-[10.5px] text-[#64748B] mt-1">
                      <Star className="w-3 h-3 fill-[#F59E0B] text-[#F59E0B]" />
                      {product.rating}
                    </p>
                  </button>

                  <div className="flex items-center justify-between gap-1 pt-1">
                    <span className="text-[13.5px] font-black text-[#1677FF]">
                      {product.points} pts
                    </span>
                    <button
                      onClick={() => addToCart(product)}
                      className="px-2.5 py-1 rounded-lg bg-[#EBF4FF] hover:bg-[#1677FF] text-[#1677FF] hover:text-white text-[11px] font-black transition cursor-pointer"
                    >
                      + Add
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Cart Sheet */}
      {cartOpen && (
        <div
          className="absolute inset-0 bg-[#0F172A]/50 backdrop-blur-[2px] flex items-end z-30"
          onClick={() => setCartOpen(false)}
        >
          <div
            className="w-full max-h-[80%] bg-white rounded-t-[30px] p-5 flex flex-col gap-4 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h3 className="text-[18px] font-black text-[#0F172A]">
                Your Cart ({totalCartQty})
              </h3>
              <button
                onClick={() => setCartOpen(false)}
                className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {cart.length === 0 ? (
              <p className="text-[13px] text-[#64748B] py-8 text-center">
                Your cart is empty. Add safety gear or vouchers to redeem your points.
              </p>
            ) : (
              <>
                <div className="flex-1 overflow-y-auto phone-scroll space-y-2.5">
                  {cart.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center gap-3 p-2.5 rounded-2xl bg-[#F5F8FC]"
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-14 h-14 rounded-xl object-cover shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="text-[13px] font-black text-[#0F172A] truncate">
                          {item.name}
                        </p>
                        <p className="text-[11.5px] font-bold text-[#1677FF]">
                          {item.points} pts × {item.qty}
                        </p>
                      </div>
                      <button
                        onClick={() => removeFromCart(item.id)}
                        aria-label="Remove item"
                        className="p-2 text-[#94A3B8] hover:text-[#DC2626] cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>

                <div className="space-y-3 pt-2 border-t border-slate-100">
                  <div className="flex justify-between text-[14px]">
                    <span className="text-[#64748B] font-semibold">Total Required</span>
                    <span
                      className={`font-black ${
                        totalCartPoints > points ? 'text-[#DC2626]' : 'text-[#0F172A]'
                      }`}
                    >
                      {totalCartPoints} pts
                    </span>
                  </div>
                  {totalCartPoints > points && (
                    <p className="text-[11.5px] font-bold text-[#DC2626]">
                      Need {totalCartPoints - points} more points — complete Academy lessons to earn
                      more!
                    </p>
                  )}
                  <button
                    disabled={totalCartPoints > points}
                    onClick={handleCheckout}
                    className={`w-full py-3.5 rounded-2xl font-bold text-[14.5px] transition cursor-pointer ${
                      totalCartPoints > points
                        ? 'bg-slate-200 text-slate-400 cursor-not-allowed'
                        : 'bg-[#1677FF] hover:bg-[#0B57D0] text-white'
                    }`}
                  >
                    Redeem Now ({totalCartPoints} pts)
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
