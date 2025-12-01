import { Card } from "@/components/ui/card"
import { CheckCircle2 } from "lucide-react"

const features = [
  "Notaris dan PPAT bersertifikat",
  "Pengalaman bertahun-tahun",
  "Proses cepat dan profesional",
  "Harga kompetitif dan transparan",
]

export function About() {
  return (
    <section className="py-20 md:py-32 bg-muted/30" id="tentang">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
          {/* Image Section */}
          <div className="relative">
            <Card className="overflow-hidden border-4 border-accent/20">
              <img
                src="/placeholder.svg?height=600&width=500"
                alt="Kantor Notaris"
                className="w-full h-[400px] md:h-[500px] object-cover"
              />
            </Card>
            {/* Floating Badge */}
            <div className="absolute -bottom-6 -right-6 bg-accent text-accent-foreground p-6 rounded-lg shadow-xl">
              <div className="text-4xl font-bold">15+</div>
              <div className="text-sm">Tahun Pengalaman</div>
            </div>
          </div>

          {/* Content Section */}
          <div>
            <h2 className="text-3xl md:text-5xl font-serif mb-6 text-balance">Tentang Kami</h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-6 text-pretty">
              Notaris PPAT Risman Yunandar, SH. MKn adalah kantor notaris dan PPAT terpercaya yang berlokasi di
              Tasikmalaya, Jawa Barat. Kami berkomitmen memberikan layanan hukum yang profesional dan terpercaya.
            </p>
            <p className="text-muted-foreground text-lg leading-relaxed mb-8 text-pretty">
              Dengan pengalaman bertahun-tahun di bidang notaris dan PPAT, kami siap membantu Anda dalam berbagai
              kebutuhan legal seperti pembuatan akta, jual beli properti, pendirian usaha, dan layanan hukum lainnya.
            </p>

            <div className="space-y-4">
              {features.map((feature, index) => (
                <div key={index} className="flex items-center gap-3">
                  <CheckCircle2 className="w-6 h-6 text-accent flex-shrink-0" />
                  <span className="text-foreground text-lg">{feature}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
