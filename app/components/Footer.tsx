import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, Phone, ArrowRight } from "lucide-react";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaYoutube,
} from "react-icons/fa6";

export default function Footer() {
  return (
    <footer className="bg-[#0A1414] text-white">
      <div className="mx-auto max-w-7xl px-4 py-16">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_0.8fr_0.8fr_1fr]">
          <div>
            <Image
              src="/logo2.png"
              alt="UCA UAE"
              width={260}
              height={90}
              className="h-auto w-[300px] brightness-0 invert"
            />

            <p className="mt-6 max-w-sm text-sm leading-7 text-white">
              UCA UAE empowers creative minds through future-focused education,
              practical learning and global opportunities.
            </p>

            {/* <p className="font-garage mt-8 text-[36px] uppercase leading-[0.9] text-[#C8EB00]">
              Think Creative.
              <br />
              Think UCA.
            </p> */}
          </div>

          <div>
            <h3 className="font-garage text-[26px] uppercase text-[#C8EB00]">
              Programmes
            </h3>

            <div className="mt-5 space-y-3 text-sm text-white">
              {[
                "Computer Science",
                "Games Development",
                "Graphic Design",
                "Business & Management",
                "Visual Communication",
                "Digital Marketing",
              ].map((item) => (
                <Link
                  key={item}
                  href="/programmes"
                  className="block hover:text-[#C8EB00]"
                >
                  {item}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-garage text-[26px] uppercase text-[#C8EB00]">
              Quick Links
            </h3>

            <div className="mt-5 space-y-3 text-sm text-white">
              {[
                ["About UCA UAE", "/about"],
                ["Admissions", "/admissions"],
                ["Student Life", "/experience"],
                ["Scholarships", "/scholarships"],
                ["Apply Now", "/#"],
                ["Contact", "/contact"],
              ].map(([label, href]) => (
                <Link key={label} href={href} className="block hover:text-[#C8EB00]">
                  {label}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-garage text-[26px] uppercase text-[#C8EB00]">
              Contact
            </h3>

            <div className="mt-5 space-y-4 text-sm text-white">
              <p className="flex gap-3">
                <MapPin className="mt-1 h-5 w-5 shrink-0 text-[#C8EB00]" />
                University for the Creative Arts, UAE Campus
              </p>

              <p className="flex gap-3">
                <Phone className="h-5 w-5 shrink-0 text-[#C8EB00]" />
                +971 00 000 0000
              </p>

              <p className="flex gap-3">
                <Mail className="h-5 w-5 shrink-0 text-[#C8EB00]" />
                info@uca-uae.com
              </p>
            </div>

            <Link
              href="#"
              className="font-garage mt-7 inline-flex items-center gap-3 bg-[#C8EB00] px-6 py-3 text-[17px] font-black uppercase text-[#0A1414] hover:bg-white"
            >
             
              Apply Now
              <ArrowRight className="h-5 w-5" />
            </Link>
            <div className="mt-7 flex gap-3">
              {[FaFacebookF, FaInstagram, FaLinkedinIn, FaYoutube].map(
                (Icon, i) => (
                  <Link
                    key={i}
                    href="#" 
                    className="flex h-10 w-10 items-center justify-center border border-white/15 text-white hover:border-[#C8EB00] hover:bg-[#C8EB00] hover:text-[#0A1414]"
                  >
                    <Icon className="h-4 w-4" />
                  </Link>
                )
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-5 text-xs text-white/50 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} UCA UAE. All rights reserved.</p>

          <div className="flex gap-5">
            <Link href="/privacy-policy" className="hover:text-[#C8EB00]">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-[#C8EB00]">
              Terms & Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}