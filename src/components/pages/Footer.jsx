// src/components/Footer.jsx
import { Facebook, Instagram, MessageCircle } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="container mx-auto flex flex-col items-center gap-6 px-6 py-10">
        {/* Brand */}
        <h2 className="text-2xl font-bold text-white">My Shop 🛍️</h2>
        <p className="max-w-md text-center text-sm text-gray-400">
          Discover fashion, style & accessories. Curated collections for your
          unique look ✨
        </p>

        {/* Social */}
        <div className="flex gap-4">
          <a
            href="https://wa.me/9954883546"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-green-600 p-2 transition hover:bg-green-700"
          >
            <MessageCircle className="h-5 w-5 text-white" />
          </a>
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-pink-600 p-2 transition hover:bg-pink-700"
          >
            <Instagram className="h-5 w-5 text-white" />
          </a>
          <a
            href="https://facebook.com"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-blue-600 p-2 transition hover:bg-blue-700"
          >
            <Facebook className="h-5 w-5 text-white" />
          </a>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-gray-700 py-4 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} My Shop. created: bitu das.
      </div>
    </footer>
  );
}
