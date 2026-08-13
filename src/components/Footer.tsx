"use client";

export default function Footer() {
  return (
    <footer className="bg-noir-950 border-t border-white/5">
      <div className="max-w-6xl mx-auto px-6 md:px-8 py-16 md:py-20">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 mb-16">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <div className="mb-4">
              <span className="font-[family-name:var(--font-playfair)] text-xl tracking-[0.25em] text-white">
                NOIR
              </span>
              <br />
              <span className="text-[7px] tracking-[0.4em] text-amber-gold/60 uppercase">
                Coffee
              </span>
            </div>
            <p className="text-white/20 text-xs leading-relaxed max-w-[200px]">
              Premium specialty coffee crafted for the moments that matter.
            </p>
          </div>

          {/* Links */}
          {[
            {
              title: "Explore",
              links: ["Our Coffee", "The Story", "The Craft", "Shop"],
            },
            {
              title: "Support",
              links: ["Contact", "Shipping", "Returns", "FAQ"],
            },
            {
              title: "Connect",
              links: ["Instagram", "Twitter", "YouTube", "TikTok"],
            },
          ].map((col) => (
            <div key={col.title}>
              <h4 className="text-[10px] tracking-[0.3em] text-white/30 uppercase mb-4">
                {col.title}
              </h4>
              <ul className="space-y-2.5">
                {col.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="link-underline text-xs text-white/40 hover:text-white/70 transition-colors"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom */}
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-white/15 text-[10px] tracking-wider">
            © 2024 Noir Coffee. All rights reserved.
          </p>
          <div className="flex gap-6">
            {["Privacy", "Terms", "Cookies"].map((link) => (
              <a
                key={link}
                href="#"
                className="text-white/15 text-[10px] tracking-wider hover:text-white/30 transition-colors"
              >
                {link}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
