import Image from "next/image";
import {
  FaWhatsapp,
  FaMoneyBillWave,
  FaCreditCard,
  FaApple
} from "react-icons/fa";
import { SiGoogle } from "react-icons/si";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative pt-24 pb-28 bg-gradient-to-b from-orange-50 via-white to-white text-center scroll-mt-24 overflow-hidden"
    >
      {/* Blur dekor fonlar */}
      <div className="absolute -top-24 -left-24 w-80 h-80 bg-orange-200 rounded-full blur-3xl opacity-30" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-yellow-200 rounded-full blur-3xl opacity-30" />

      <div className="relative max-w-6xl mx-auto px-4">

        <h2 className="text-4xl sm:text-5xl font-extrabold leading-tight">
          Əsl dad, isti servis 🔥
        </h2>

        <p className="mt-6 text-gray-600 max-w-2xl mx-auto text-lg">
          Dönər, pizza və burgerlər. Sürətli çatdırılma və münasib qiymət.
        </p>

        {/* 🚚 ÇATDIRILMA PLATFORMALARI */}
        <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">

          <div className="bg-white/90 backdrop-blur p-5 rounded-2xl shadow-md">
            <Image src="/icons/moto.png" alt="Delivery" width={40} height={40} className="mx-auto" />
            <p className="font-semibold mt-3">Öz çatdırılmamız</p>
          </div>

          <div className="bg-white/90 backdrop-blur p-5 rounded-2xl shadow-md">
            <Image src="/icons/wolt.png" alt="Wolt" width={40} height={40} className="mx-auto" />
            <p className="font-semibold mt-3">Wolt</p>
          </div>

          <div className="bg-white/90 backdrop-blur p-5 rounded-2xl shadow-md">
            <Image src="/icons/boltfood.png" alt="Bolt Food" width={40} height={40} className="mx-auto" />
            <p className="font-semibold mt-3">Bolt Food</p>
          </div>

          <div className="bg-white/90 backdrop-blur p-5 rounded-2xl shadow-md">
            <FaWhatsapp className="text-3xl mx-auto text-green-600" />
            <p className="font-semibold mt-3">WhatsApp</p>
          </div>
        </div>

        {/* CTA */}
        <div className="mt-10 flex justify-center gap-4 flex-wrap">
          <a
            href="#menu"
            className="bg-orange-600 text-white px-7 py-3 rounded-xl font-semibold hover:bg-orange-700 transition shadow-lg"
          >
            Menyuya bax
          </a>

          <a
            href="https://wa.me/994555556963"
            target="_blank"
            className="border border-gray-300 px-7 py-3 rounded-xl font-semibold hover:bg-gray-100 transition"
          >
            WhatsApp sifariş
          </a>
        </div>

        {/* 💳 ÖDƏNİŞ ÜSULLARI */}
        <div className="mt-14">
          <p className="text-xs uppercase tracking-wider text-gray-500 mb-4">
            Ödəniş üsulları
          </p>

          <div className="flex flex-wrap justify-center gap-5 text-sm">

            <div className="flex items-center gap-2 bg-white px-4 py-3 rounded-xl shadow">
              <FaMoneyBillWave className="text-green-600 text-xl" />
              Nağd
            </div>

            <div className="flex items-center gap-2 bg-white px-4 py-3 rounded-xl shadow">
              <FaCreditCard className="text-blue-600 text-xl" />
              POS Terminal
            </div>

            <div className="flex items-center gap-2 bg-white px-4 py-3 rounded-xl shadow">
              <FaApple className="text-black text-xl" />
              Apple Pay
            </div>

            <div className="flex items-center gap-2 bg-white px-4 py-3 rounded-xl shadow">
              <SiGoogle className="text-red-500 text-xl" />
              Google Pay
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
