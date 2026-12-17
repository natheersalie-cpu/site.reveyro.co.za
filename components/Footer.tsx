import Image from "next/image";
import Link from "next/link";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";

const footerLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact us for pricing" },
];

/**
 * Site footer — nav links, copyright, and the WhatsAppFloat button.
 * The top edge carries a subtle teal/indigo glow divider.
 */
export function Footer() {
  return (
    <>
      <footer className="footer-glow mt-auto pt-12 pb-6">
        <div className="mx-auto max-w-[1080px] px-6">
          <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
            {/* Brand + copyright */}
            <div className="flex flex-col items-center gap-2 md:items-start">
              <div className="flex items-center gap-2 text-sm font-medium">
                <Image
                  src="/reveyro-mark.svg"
                  alt="Reveyro"
                  width={30}
                  height={30}
                  className="h-[30px] w-[30px] rounded-[8px]"
                />
                Reveyro
              </div>
              <p className="text-xs text-text-faint">
                {"\u00A9"} {new Date().getFullYear()} Reveyro. All rights reserved.
              </p>
            </div>

            {/* Links */}
            <div className="flex flex-wrap justify-center gap-x-5 gap-y-2">
              {footerLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm text-text-muted transition-colors hover:text-white"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </footer>

      <WhatsAppFloat />
    </>
  );
}
