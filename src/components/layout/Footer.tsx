import Image from "next/image";
import Link from "next/link";
import { MapPin, Phone, Mail, Share2 } from "lucide-react";
import { NAV_ITEMS, SOCIAL_LINKS } from "@/lib/constants";
import logo from "@/app/logo.png";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="contact" className="bg-green-dark text-white">
      <div className="container-main grid gap-8 py-12 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="mb-4 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-full bg-green shadow-sm ring-2 ring-green/10">
              <Image src={logo} alt="شعار جماعة الفقيه بن صالح" className="h-6 w-6 object-contain" />
            </div>
            <div>
              <p className="font-bold">جماعة الفقيه بن صالح</p>
              <p className="text-xs text-white/60">Commune de Fkih Ben Salah</p>
            </div>
          </div>
          <p className="text-sm leading-relaxed text-white/70">
            جماعة ترابية تقع بإقليم الفقيه بن صالح، جهة بني ملال خنيفرة. نعمل
            من أجل تطوير مدينتنا وخدمة مواطنينا.
          </p>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-bold text-gold">روابط سريعة</h3>
          <ul className="space-y-2">
            {NAV_ITEMS.slice(0, 6).map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-sm text-white/70 transition-colors hover:text-white"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-bold text-gold">الخدمات</h3>
          <ul className="space-y-2">
            <li>
              <Link href="/services" className="text-sm text-white/70 hover:text-white">
                الخدمات الإلكترونية
              </Link>
            </li>
            <li>
              <Link href="/complaints/submit" className="text-sm text-white/70 hover:text-white">
                تقديم شكاية
              </Link>
            </li>
            <li>
              <Link href="/complaints/track" className="text-sm text-white/70 hover:text-white">
                متابعة شكاية
              </Link>
            </li>
            <li>
              <Link href="/documents" className="text-sm text-white/70 hover:text-white">
                الوثائق الرسمية
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-bold text-gold">تواصل معنا</h3>
          <ul className="space-y-3 text-sm text-white/70">
            <li className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
              <span>شارع محمد الخامس، الفقيه بن صالح 23000</span>
            </li>
            <li className="flex items-center gap-2">
              <Phone className="h-4 w-4 shrink-0 text-gold" />
              <span dir="ltr">+212 523 48 00 00</span>
            </li>
            <li className="flex items-center gap-2">
              <Mail className="h-4 w-4 shrink-0 text-gold" />
              <span>commune@fkihbensalah.ma</span>
            </li>
          </ul>
          <div className="mt-4 flex gap-3">
            <a
              href={SOCIAL_LINKS.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-md bg-white/10 px-3 py-2 text-xs transition-colors hover:bg-gold"
              aria-label="Facebook"
            >
              Facebook
            </a>
            <a
              href={SOCIAL_LINKS.twitter}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-md bg-white/10 px-3 py-2 text-xs transition-colors hover:bg-gold"
              aria-label="Twitter"
            >
              X
            </a>
            <a
              href={SOCIAL_LINKS.youtube}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-md bg-white/10 p-2 transition-colors hover:bg-gold"
              aria-label="YouTube"
            >
              <Share2 className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-main flex flex-col items-center justify-between gap-2 py-4 text-xs text-white/50 sm:flex-row">
          <p>© {currentYear} جماعة الفقيه بن صالح — جميع الحقوق محفوظة</p>
          <p>المملكة المغربية 🇲🇦</p>
        </div>
      </div>
    </footer>
  );
}
