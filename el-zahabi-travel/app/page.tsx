"use client";

import { motion } from "framer-motion";

const packages = [
  {
    title: "Paket Umroh Reguler",
    location: "Mekkah & Madinah",
    price: "Rp 28.500.000",
    image:
      "https://images.unsplash.com/photo-1589187155478-6f0b8a0c9c9d",
  },
  {
    title: "Wisata Religi Wali 9",
    location: "Jawa",
    price: "Rp 3.500.000",
    image:
      "https://images.unsplash.com/photo-1564760055775-d63b17a55c44",
  },
  {
    title: "Liburan Keluarga Bali",
    location: "Bali",
    price: "Rp 2.800.000",
    image:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-800">
      {/* NAVBAR */}
      <nav className="bg-white shadow-sm px-8 py-4 flex justify-between items-center">
        <h1 className="text-xl font-bold text-blue-600">
          El Zahabi Travel
        </h1>
        <div className="flex gap-4 text-sm">
          <button className="hover:text-blue-600">Paket</button>
          <button className="hover:text-blue-600">Promo</button>
          <button className="bg-blue-600 text-white px-4 py-2 rounded-lg">
            Login
          </button>
        </div>
      </nav>

      {/* HERO */}
      <section className="max-w-6xl mx-auto px-6 py-16 text-center">
        <h2 className="text-4xl font-bold mb-4">
          Solusi Perjalanan & Ibadah Anda
        </h2>
        <p className="text-slate-500 mb-8">
          Aman, nyaman, dan terpercaya bersama El Zahabi Travel
        </p>

        {/* SEARCH BAR */}
        <div className="bg-white p-4 rounded-xl shadow flex flex-wrap gap-3 justify-center">
          <input className="border p-2 rounded w-40" placeholder="Dari" />
          <input className="border p-2 rounded w-40" placeholder="Tujuan" />
          <input type="date" className="border p-2 rounded" />
          <button className="bg-blue-600 text-white px-6 rounded">
            Cari Paket
          </button>
        </div>
      </section>

      {/* PACKAGE LIST */}
      <section className="max-w-6xl mx-auto px-6 pb-16">
        <h3 className="text-2xl font-semibold mb-6">
          Paket Unggulan
        </h3>

        <div className="grid md:grid-cols-3 gap-6">
          {packages.map((item, index) => (
            <motion.div
              key={index}
              whileHover={{ y: -8, scale: 1.03 }}
              transition={{ duration: 0.3 }}
              className="bg-white rounded-xl shadow hover:shadow-lg overflow-hidden cursor-pointer"
            >
              <img
                src={item.image}
                alt={item.title}
                className="h-48 w-full object-cover"
              />
              <div className="p-4">
                <h4 className="font-semibold">{item.title}</h4>
                <p className="text-sm text-slate-500">
                  {item.location}
                </p>
                <p className="text-blue-600 font-bold mt-2">
                  {item.price}
                </p>
                <button className="mt-4 w-full bg-green-600 text-white py-2 rounded-lg text-sm">
                  Booking Sekarang
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section className="bg-white py-12">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-8">
          <div>
            <h4 className="text-xl font-semibold mb-4">
              Kontak Kami
            </h4>
            <p className="text-slate-600">
              El Zahabi Travel <br />
              Jl. H. Boejasin, Angsau <br />
              Kec. Pelaihari, Kab. Tanah Laut <br />
              Kalimantan Selatan
            </p>
            <p className="mt-4 text-slate-600">
              📞 WhatsApp: 08xxxxxxxxxx <br />
              ✉️ Email: elzahabitravel@gmail.com
            </p>
          </div>
          <div className="rounded-xl overflow-hidden shadow">
            <iframe
              src="https://www.google.com/maps?q=Jl.%20H.%20Boejasin%20Pelaihari&output=embed"
              className="w-full h-64 border-0"
              loading="lazy"
            ></iframe>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-slate-100 text-center py-6 text-sm text-slate-500">
        © 2026 El Zahabi Travel — Pelaihari, Kalimantan Selatan
      </footer>
    </main>
  );
}
