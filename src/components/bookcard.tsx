import { motion } from "framer-motion";

export interface Book {
  title: string;
  author: string;
  img: string;
  desc?: string;
}

export default function BookCard({ book }: { book: Book }) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="relative rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transform hover:-translate-y-2 transition"
    >
      <img src={book.img} alt={book.title} className="w-full h-80 object-cover" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent p-5 flex flex-col justify-end">
        <h3 className="text-white text-xl font-semibold">{book.title}</h3>
        <p className="text-gray-200 text-sm">{book.author}</p>
        <p className="text-gray-200 text-xs mt-2 line-clamp-2">{book.desc}</p>
        <div className="mt-3">
          <button onClick={() => alert(`Open: ${book.title}`)} className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-full text-sm">
            Read Now
          </button>
        </div>
      </div>
    </motion.article>
  );
}
