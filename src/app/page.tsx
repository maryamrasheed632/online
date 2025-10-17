"use client";




import { Element } from "react-scroll";
import { motion } from "framer-motion";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import BookCard, { Book } from "@/components/bookcard";

const sampleBooks: Book[] = [
  {
    title: "Shakespeare's Book",
    author: "Sheakspeare",
    img: "eng.jpeg",
    desc: ""
  },
  {
    title: "Shakespeare's Book",
    author: "Sheakspeare",
    img: "kitab.jpeg",
    desc: ""
  },
  {
    title: "Shakespeare's Book",
    author: "Sheakspear",
    img: "shek.jpeg",
    desc: ""
  }
];

export default function Page() {
  return (
    <>
      <Navbar />

      <main className="pt-20">
        {/* HERO / HEADER */}
        <Element name="home">
          <header className="relative min-h-[70vh] flex items-center justify-center text-center overflow-hidden">
            <div className="absolute inset-0 animate-gradient-x" style={{ backgroundImage: "linear-gradient(90deg,#0ea5e9 0%,#7c3aed 50%,#fb7185 100%)", opacity: 0.95 }} />
            <div className="absolute inset-0 bg-black/40" />
            <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9 }} className="relative z-10 px-6 max-w-3xl">
              <h1 className="text-4xl md:text-6xl font-extrabold text-white leading-tight mb-4">Discover your next great read</h1>
              <p className="text-gray-100 max-w-xl mx-auto mb-6">ReadVerse — a beautifully designed online library with curated picks and instant previews.</p>
              <a href="#library" className="inline-block bg-white text-blue-700 px-6 py-3 rounded-full font-semibold shadow hover:shadow-lg">Browse Library</a>
            </motion.div>
            {/* hero image floating */}
            <div className="hidden md:block absolute right-8 bottom-8 w-80 h-96 rounded-xl overflow-hidden shadow-2xl transform rotate-6">
              <img src="https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=800&q=80" className="w-full h-full object-cover" alt="hero-aux" />
            </div>
          </header>
        </Element>

        {/* ABOUT */}
        <Element name="about">
          <section className="py-20 bg-white">
            <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-10 items-center">
              <motion.div initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.7 }}>
                <img src="https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&w=900&q=80" alt="about" className="rounded-3xl shadow-xl" />
              </motion.div>
              <motion.div initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.7 }}>
                <h2 className="text-3xl font-bold text-blue-700 mb-4">About ReadVerse</h2>
                <p className="text-gray-600 mb-4">We bring you hand-picked books with clean previews and an experience designed for readers. Mobile-first, fast, and beautiful.</p>
                <ul className="text-gray-600 space-y-2">
                  <li>• Curated library — classics + modern reads</li>
                  <li>• Fast previews & readable layout</li>
                  <li>• Responsive & accessible</li>
                </ul>
              </motion.div>
            </div>
          </section>
        </Element>

        {/* LIBRARY */}
        <Element name="library">
          <section id="library" className="py-20 bg-gradient-to-b from-gray-50 to-blue-50">
            <div className="max-w-7xl mx-auto px-6">
              <motion.h3 initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} className="text-3xl font-bold text-center text-blue-700 mb-10">Featured Books</motion.h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {sampleBooks.map((b, i) => (
                  <BookCard key={i} book={b} />
                ))}
              </div>
            </div>
          </section>
        </Element>

        {/* CONTACT */}
        <Element name="contact">
          <section className="py-20 bg-white">
            <div className="max-w-2xl mx-auto px-6 text-center">
              <motion.h3 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} className="text-3xl font-bold text-blue-700 mb-4">Contact Us</motion.h3>
              <p className="text-gray-600 mb-6">Questions, suggestions, or partnership ideas — send us a message.</p>
              <motion.form initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} className="bg-gray-50 p-6 rounded-2xl shadow">
                <input type="text" placeholder="Your name" className="w-full p-3 border rounded mb-3" />
                <input type="email" placeholder="Email" className="w-full p-3 border rounded mb-3" />
                <textarea placeholder="Message" className="w-full p-3 border rounded mb-3"></textarea>
                <button type="submit" className="bg-blue-600 text-white px-6 py-3 rounded">Send Message</button>
              </motion.form>
            </div>
          </section>
        </Element>

      </main>

      <Footer />
    </>
  );
}
