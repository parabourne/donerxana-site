"use client";
import { useState } from "react";

const menu = [
  { id: 1, name: "Toyuq Dürüm", price: 4.5 },
  { id: 2, name: "Ət Dürüm", price: 5.5 },
  { id: 3, name: "Pepperoni Pizza", price: 9.5 },
  { id: 4, name: "Cheeseburger", price: 7.5 },
  { id: 5, name: "Kartof Fri", price: 2.5 },
];

export default function Sections() {
  const [cart, setCart] = useState<any[]>([]);

  const addToCart = (item: any) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.id === item.id);
      if (existing) {
        return prev.map((i) =>
          i.id === item.id ? { ...i, qty: i.qty + 1 } : i
        );
      }
      return [...prev, { ...item, qty: 1 }];
    });
  };

  const changeQty = (id: number, amount: number) => {
    setCart((prev) =>
      prev
        .map((i) =>
          i.id === id ? { ...i, qty: Math.max(1, i.qty + amount) } : i
        )
    );
  };

  const removeItem = (id: number) => {
    setCart((prev) => prev.filter((i) => i.id !== id));
  };

  const total = cart.reduce((sum, i) => sum + i.price * i.qty, 0);

  const orderWhatsApp = () => {
    let text = "Salam, sifariş vermək istəyirəm:%0A";
    cart.forEach((i) => {
      text += `${i.name} x${i.qty} - ${i.price * i.qty}₼%0A`;
    });
    text += `%0AÜmumi: ${total.toFixed(2)}₼`;
    window.open(`https://wa.me/994555556963?text=${text}`);
  };

  return (
    <section id="menu" className="py-16 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-3 gap-10">

        {/* MENYU */}
        <div className="md:col-span-2">
          <h2 className="text-3xl font-extrabold mb-6">Menyu</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {menu.map((item) => (
              <div key={item.id} className="bg-white p-5 rounded-2xl shadow">
                <p className="font-bold">{item.name}</p>
                <p className="text-orange-600 font-extrabold mt-1">
                  {item.price}₼
                </p>
                <button
                  onClick={() => addToCart(item)}
                  className="mt-3 bg-gray-900 text-white px-4 py-2 rounded-xl text-sm"
                >
                  Səbətə əlavə et
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* SƏBƏT */}
        <div className="bg-white p-6 rounded-2xl shadow h-fit">
          <h3 className="text-xl font-extrabold mb-4">🛒 Səbət</h3>

          {cart.length === 0 && (
            <p className="text-sm text-gray-500">Səbət boşdur</p>
          )}

          {cart.map((item) => (
            <div key={item.id} className="mb-4 border-b pb-3">
              <p className="font-semibold">{item.name}</p>
              <div className="flex items-center gap-2 mt-1">
                <button
                  onClick={() => changeQty(item.id, -1)}
                  className="px-2 bg-gray-200 rounded"
                >
                  -
                </button>
                <span>{item.qty}</span>
                <button
                  onClick={() => changeQty(item.id, 1)}
                  className="px-2 bg-gray-200 rounded"
                >
                  +
                </button>
                <button
                  onClick={() => removeItem(item.id)}
                  className="ml-auto text-red-500 text-sm"
                >
                  Sil
                </button>
              </div>
            </div>
          ))}

          {cart.length > 0 && (
            <>
              <p className="font-bold mt-4">Ümumi: {total.toFixed(2)}₼</p>
              <button
                onClick={orderWhatsApp}
                className="mt-4 w-full bg-green-600 text-white py-3 rounded-xl font-semibold"
              >
                WhatsApp ilə sifariş ver
              </button>
            </>
          )}
        </div>

      </div>
    </section>
  );
}
