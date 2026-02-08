import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Sections from "@/components/Sections";

export const metadata: Metadata = {
  title: "DönərXana | Dönər, Pizza, Burger",
  description: "Təzə dönər, pizza və burgerlər. Sürətli servis və çatdırılma.",
};

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-gray-900">
      <Navbar />

      <main className="flex-1 scroll-smooth">
        <Hero />
        <Sections />
      </main>

      <Footer />
      <WhatsAppButton />
    </div>
  );
}

/* ================= FOOTER ================= */

function Footer() {
  return (
    <footer id="contact" className="border-t border-gray-200 bg-gray-50 mt-20">
      <div className="max-w-6xl mx-auto px-4 py-16 grid md:grid-cols-2 gap-12 items-start">

        {/* SOL TƏRƏF — ƏLAQƏ + SOSİAL */}
        <div className="text-sm text-gray-600 space-y-6">

          <div>
            <h3 className="font-bold text-gray-900 text-xl mb-2">DönərXana</h3>
            <p className="text-gray-500">
              Təzə dönər, pizza və burgerlər. Sürətli servis və isti çatdırılma.
            </p>
          </div>

          <div className="space-y-2">
            <p className="flex items-center gap-2">
              📞 <a href="tel:+994555556963" className="hover:text-orange-600">+994 55 000 00 00</a>
            </p>

            <p className="flex items-center gap-2">
              💬 <a href="https://wa.me/994555556963" target="_blank" className="hover:text-green-600">WhatsApp sifariş</a>
            </p>

            <p className="flex items-center gap-2">
              📍 Bakı şəhəri, mərkəz
            </p>

            <p className="flex items-center gap-2">
              🕒 Hər gün: 10:00 – 01:00
            </p>
          </div>

          {/* Sosial media */}
          <div className="flex gap-4 pt-2 text-xl">
            <a href="#" className="hover:text-pink-600">📸</a>
            <a href="#" className="hover:text-blue-600">📘</a>
            <a href="#" className="hover:text-red-600">▶️</a>
          </div>

        </div>

        {/* SAĞ TƏRƏF — XƏRİTƏ + ÇATDIRILMA */}
        <div className="space-y-6">

          <div className="w-full h-64 rounded-2xl overflow-hidden shadow-lg">
            <iframe
              src="https://maps.google.com/maps?q=Baku&t=&z=13&ie=UTF8&iwloc=&output=embed"
              width="100%"
              height="100%"
              loading="lazy"
            />
          </div>

          <div className="grid grid-cols-2 gap-4 text-sm text-gray-600">
            <div className="bg-white p-4 rounded-xl shadow text-center">
              🚚 <p className="font-semibold mt-1">20–40 dəq çatdırılma</p>
            </div>
            <div className="bg-white p-4 rounded-xl shadow text-center">
              💳 <p className="font-semibold mt-1">Nağd & Kart</p>
            </div>
          </div>

        </div>

      </div>

      {/* ALT BAR */}
      <div className="border-t border-gray-200 py-6 text-center text-xs text-gray-400">
        © {new Date().getFullYear()} DönərXana — Bütün hüquqlar qorunur.
      </div>
    </footer>
  );
}


/* ================= FLOATING WHATSAPP ================= */

function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/994555556963"
      target="_blank"
      className="fixed bottom-5 right-5 bg-green-600 text-white p-4 rounded-full shadow-lg hover:bg-green-700 transition"
    >
      💬
    </a>
  );
}
