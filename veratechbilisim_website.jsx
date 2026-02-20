import React from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Mail, Phone, Server, Shield, Cpu } from "lucide-react";

export default function VeratechWebsite() {
  return (
    <div className="min-h-screen bg-white text-slate-700">
      {/* Header */}
      <header className="flex items-center justify-between px-12 py-5 border-b bg-white">
        <h1 className="text-2xl font-semibold tracking-wide text-slate-800">
          VERATECH <span className="text-orange-500">BİLİŞİM</span>
        </h1>
        <nav className="hidden md:flex gap-8 text-sm font-medium text-slate-600">
          <a href="#hizmetler" className="hover:text-slate-900">Hizmetler</a>
          <a href="#hakkimizda" className="hover:text-slate-900">Hakkımızda</a>
          <a href="#iletisim" className="hover:text-slate-900">İletişim</a>
        </nav>
        <Button className="bg-slate-800 hover:bg-slate-900 text-white rounded-xl px-6">
          Teklif Al
        </Button>
      </header>

      {/* Hero */}
      <section className="px-12 py-28 max-w-7xl mx-auto">
        <div className="max-w-3xl">
          <h2 className="text-5xl font-semibold text-slate-900 leading-tight">
            Kurumsal Teknoloji Çözümleriyle
            <span className="text-orange-500"> Dijital Dönüşümünüzü Güçlendirin</span>
          </h2>
          <p className="mt-6 text-lg text-slate-600 leading-relaxed">
            Veratech Bilişim; yazılım geliştirme, sistem entegrasyonu ve siber güvenlik alanlarında kurumsal firmalara özel, sürdürülebilir ve güvenilir teknoloji çözümleri sunar.
          </p>
          <div className="mt-10 flex gap-5">
            <Button className="bg-slate-800 hover:bg-slate-900 text-white rounded-xl px-8">
              Hizmetlerimiz
            </Button>
            <Button variant="outline" className="rounded-xl px-8 border-slate-300 text-slate-700 hover:bg-slate-50">
              İletişime Geç
            </Button>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="hizmetler" className="px-12 py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto">
          <h3 className="text-3xl font-semibold text-slate-900 mb-16">
            Hizmet Alanlarımız
          </h3>
          <div className="grid md:grid-cols-3 gap-10">
            <Card className="rounded-xl border border-slate-200 shadow-sm bg-white">
              <CardContent className="p-8">
                <Server className="text-slate-700 mb-6" size={36} />
                <h4 className="text-xl font-semibold mb-3 text-slate-900">
                  Sistem & Altyapı Yönetimi
                </h4>
                <p className="text-slate-600 leading-relaxed">
                  Kurumsal BT altyapılarının kurulumu, yönetimi ve optimizasyonu.
                </p>
              </CardContent>
            </Card>

            <Card className="rounded-xl border border-slate-200 shadow-sm bg-white">
              <CardContent className="p-8">
                <Cpu className="text-orange-500 mb-6" size={36} />
                <h4 className="text-xl font-semibold mb-3 text-slate-900">
                  Yazılım Geliştirme
                </h4>
                <p className="text-slate-600 leading-relaxed">
                  Web ve özel yazılım projelerinde ölçeklenebilir çözümler.
                </p>
              </CardContent>
            </Card>

            <Card className="rounded-xl border border-slate-200 shadow-sm bg-white">
              <CardContent className="p-8">
                <Shield className="text-slate-700 mb-6" size={36} />
                <h4 className="text-xl font-semibold mb-3 text-slate-900">
                  Siber Güvenlik
                </h4>
                <p className="text-slate-600 leading-relaxed">
                  Ağ güvenliği, veri koruma ve kurumsal güvenlik danışmanlığı.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="hakkimizda" className="px-12 py-24 bg-white">
        <div className="max-w-4xl">
          <h3 className="text-3xl font-semibold text-slate-900 mb-8">
            Hakkımızda
          </h3>
          <p className="text-slate-600 text-lg leading-relaxed">
            Veratech Bilişim, kurumsal firmalara güvenilir ve sürdürülebilir teknoloji çözümleri sunmak amacıyla kurulmuştur. Uzman kadromuz ile işletmelerin dijital dönüşüm süreçlerini stratejik bir bakış açısıyla yönetiyoruz.
          </p>
        </div>
      </section>

      {/* Contact */}
      <section id="iletisim" className="px-12 py-24 bg-slate-900 text-white">
        <div className="max-w-6xl mx-auto">
          <h3 className="text-3xl font-semibold mb-12">İletişim</h3>
          <div className="flex flex-col md:flex-row gap-12">
            <div className="flex items-center gap-4">
              <Mail />
              <span>info@veratechbilisim.com.tr</span>
            </div>
            <div className="flex items-center gap-4">
              <Phone />
              <span>+90 5XX XXX XX XX</span>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="text-center py-8 bg-white text-slate-500 text-sm border-t">
        © {new Date().getFullYear()} Veratech Bilişim. Tüm hakları saklıdır.
      </footer>
    </div>
  );
}
