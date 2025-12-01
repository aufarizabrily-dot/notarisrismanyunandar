export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto mb-8">
          {/* About */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-accent rounded-full flex items-center justify-center text-accent-foreground">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                  />
                </svg>
              </div>
              <h3 className="font-serif text-xl">
                Notaris PPAT
                <br />
                Risman Yunandar
              </h3>
            </div>
            <p className="text-primary-foreground/80 text-sm leading-relaxed">
              Layanan notaris dan PPAT profesional untuk kebutuhan hukum Anda di Tasikmalaya.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Link Cepat</h4>
            <ul className="space-y-2">
              <li>
                <a href="#layanan" className="text-primary-foreground/80 hover:text-accent transition-colors">
                  Layanan
                </a>
              </li>
              <li>
                <a href="#tentang" className="text-primary-foreground/80 hover:text-accent transition-colors">
                  Tentang Kami
                </a>
              </li>
              <li>
                <a href="#kontak" className="text-primary-foreground/80 hover:text-accent transition-colors">
                  Kontak
                </a>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold mb-4">Layanan Utama</h4>
            <ul className="space-y-2 text-sm">
              <li className="text-primary-foreground/80">Akta Notaris</li>
              <li className="text-primary-foreground/80">Jual Beli Tanah</li>
              <li className="text-primary-foreground/80">Pendirian PT/CV</li>
              <li className="text-primary-foreground/80">Surat Kuasa</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 pt-8 text-center">
          <p className="text-primary-foreground/70 text-sm">
            © {new Date().getFullYear()} Notaris PPAT Risman Yunandar, SH. MKn. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
