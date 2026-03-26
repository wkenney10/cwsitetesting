import { NAV_LINKS, CONTACT_INFO } from "@/lib/constants";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-purple-dark text-white py-16 px-6">
      <div className="container-max">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          {/* About */}
          <div>
            <h3 className="font-serif text-2xl font-bold mb-4">College Way</h3>
            <p className="text-white/70 text-sm leading-relaxed">
              A program at LaGuardia Community College (CUNY) that opens
              pathways to higher education for incarcerated individuals.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-gold mb-4 uppercase text-sm tracking-wide">
              Quick Links
            </h4>
            <ul className="space-y-2">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-white/70 hover:text-gold text-sm transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold text-gold mb-4 uppercase text-sm tracking-wide">
              Contact
            </h4>
            <div className="space-y-2 text-sm text-white/70">
              <p>
                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  className="hover:text-gold transition-colors"
                >
                  {CONTACT_INFO.email}
                </a>
              </p>
              <p>{CONTACT_INFO.website}</p>
              <p className="mt-4">
                LaGuardia Community College
                <br />
                City University of New York (CUNY)
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-white/20 pt-8 text-center text-sm text-white/50">
          <p>&copy; 2025 College Way, LaGuardia Community College (CUNY). All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
