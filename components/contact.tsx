import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { MapPin, Phone, Clock, Mail } from "lucide-react"

const contactInfo = [
  {
    icon: MapPin,
    title: "Alamat",
    content: "Ruko Jl. Laswi No.4, Cikalang, Tawang, Tasikmalaya Regency, West Java 46114",
  },
  {
    icon: Phone,
    title: "Telepon",
    content: "+62 852-2198-8518",
    link: "tel:+6285221988518",
  },
  {
    icon: Clock,
    title: "Jam Operasional",
    content: "Senin - Jumat: 08.00 - 16.00 WIB\nSabtu: 08.00 - 12.00 WIB",
  },
  {
    icon: Mail,
    title: "Email",
    content: "info@notarisrisman.com",
    link: "mailto:info@notarisrisman.com",
  },
]

export function Contact() {
  return (
    <section className="py-20 md:py-32 bg-background" id="kontak">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-serif mb-4 text-balance">Hubungi Kami</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto text-pretty">
            Kami siap membantu kebutuhan legal Anda. Jangan ragu untuk menghubungi kami
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto mb-12">
          {contactInfo.map((info, index) => (
            <Card key={index} className="text-center hover:shadow-lg transition-shadow duration-300">
              <CardContent className="pt-6">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <info.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-semibold mb-2">{info.title}</h3>
                {info.link ? (
                  <a
                    href={info.link}
                    className="text-muted-foreground hover:text-accent transition-colors whitespace-pre-line"
                  >
                    {info.content}
                  </a>
                ) : (
                  <p className="text-muted-foreground whitespace-pre-line text-sm">{info.content}</p>
                )}
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Map */}
        <Card className="max-w-6xl mx-auto overflow-hidden border-4 border-accent/20">
          <div className="aspect-video w-full">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3956.9876543210!2d108.228!3d-7.335!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zN8KwMjAnMDYuMCJTIDEwOMKwMTMnNDAuOCJF!5e0!3m2!1sen!2sid!4v1234567890"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Lokasi Kantor Notaris"
            />
          </div>
        </Card>

        <div className="text-center mt-12">
          <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 gap-2">
            <Phone className="h-5 w-5" />
            Konsultasi Sekarang
          </Button>
        </div>
      </div>
    </section>
  )
}
