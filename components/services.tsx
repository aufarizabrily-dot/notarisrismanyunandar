import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { FileText, Home, Building2, Users, Scale, ClipboardCheck } from "lucide-react"

const services = [
  {
    icon: FileText,
    title: "Akta Notaris",
    description:
      "Pembuatan akta autentik untuk berbagai keperluan hukum seperti perjanjian, pendirian usaha, dan lainnya.",
  },
  {
    icon: Home,
    title: "Jual Beli Tanah",
    description: "Pembuatan akta jual beli tanah dan bangunan dengan proses yang aman dan terpercaya.",
  },
  {
    icon: Building2,
    title: "Pendirian PT/CV",
    description: "Layanan lengkap pendirian perusahaan PT, CV, dan badan usaha lainnya.",
  },
  {
    icon: Users,
    title: "Surat Kuasa",
    description: "Pembuatan surat kuasa untuk berbagai keperluan dengan legalitas yang sah.",
  },
  {
    icon: Scale,
    title: "Perjanjian",
    description: "Pembuatan berbagai jenis perjanjian yang mengikat secara hukum.",
  },
  {
    icon: ClipboardCheck,
    title: "Legalisasi",
    description: "Layanan legalisasi dan pengesahan dokumen-dokumen penting.",
  },
]

export function Services() {
  return (
    <section className="py-20 md:py-32 bg-background" id="layanan">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-serif mb-4 text-balance">Layanan Kami</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto text-pretty">
            Kami menyediakan berbagai layanan notaris dan PPAT yang profesional untuk memenuhi kebutuhan hukum Anda
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {services.map((service, index) => (
            <Card key={index} className="border-2 hover:border-accent transition-colors duration-300 hover:shadow-lg">
              <CardHeader>
                <div className="w-14 h-14 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <service.icon className="w-7 h-7 text-primary" />
                </div>
                <CardTitle className="text-xl font-serif">{service.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">{service.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
