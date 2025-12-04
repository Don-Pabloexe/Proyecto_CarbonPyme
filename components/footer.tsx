import { Instagram, Music } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-[#020617] py-12">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-gray-400 text-sm">© 2025 CarbonPYME · Proyecto académico Universidad Católica de Temuco</p>

          <div className="flex items-center gap-4">
            <span className="text-gray-400 text-sm">Síguenos en:</span>
            <div className="flex gap-3">
              <button
                className="flex items-center gap-2 px-4 py-2 bg-white/10 hover:bg-white/20 rounded-lg text-white text-sm transition-all duration-300 hover:scale-105"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
                <span>Instagram</span>
              </button>
              <button
                className="flex items-center gap-2 px-4 py-2 bg-white/10 hover:bg-white/20 rounded-lg text-white text-sm transition-all duration-300 hover:scale-105"
                aria-label="TikTok"
              >
                <Music className="w-4 h-4" />
                <span>TikTok</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
