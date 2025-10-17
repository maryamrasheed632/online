export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-200 py-8 mt-12">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <div className="mb-3">📚 ReadVerse</div>
        <p className="text-sm">© {new Date().getFullYear()} ReadVerse. All rights reserved.</p>
      </div>
    </footer>
  );
}
