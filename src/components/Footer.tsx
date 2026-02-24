import { Anchor, Instagram, Twitter, Facebook, Mail } from 'lucide-react';
export function Footer() {
  return (
    <footer className="bg-navy-900 text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <Anchor className="h-5 w-5 text-seafoam-300" />
              <span className="text-lg font-serif tracking-widest">
                SRI LANKA
              </span>
            </div>
            <p className="text-white/40 text-sm font-light leading-relaxed">
              Discover the wonder of Asia. From pristine beaches to ancient
              ruins, experience the magic of our island paradise.
            </p>
          </div>

          <div>
            <h3 className="text-[10px] font-light tracking-[0.25em] uppercase text-seafoam-300 mb-8">
              Explore
            </h3>
            <ul className="space-y-4">
              {['Destinations', 'Experiences', 'Gallery', 'Itineraries'].map(
                (item) =>
                <li key={item}>
                    <a
                    href="#"
                    className="text-sm font-light text-white/40 hover:text-white transition-colors">

                      {item}
                    </a>
                  </li>

              )}
            </ul>
          </div>

          <div>
            <h3 className="text-[10px] font-light tracking-[0.25em] uppercase text-seafoam-300 mb-8">
              Contact
            </h3>
            <ul className="space-y-4 text-sm font-light text-white/40">
              <li>Colombo, Sri Lanka</li>
              <li>+94 11 234 5678</li>
              <li>
                <a
                  href="mailto:hello@srilanka.travel"
                  className="hover:text-white transition-colors">

                  hello@srilanka.travel
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-[10px] font-light tracking-[0.25em] uppercase text-seafoam-300 mb-8">
              Newsletter
            </h3>
            <p className="text-sm font-light text-white/40 mb-5">
              Subscribe for travel tips and exclusive offers.
            </p>
            <div className="flex gap-0 border border-white/10">
              <input
                type="email"
                placeholder="Your email"
                className="bg-transparent px-4 py-3 text-sm font-light text-white placeholder-white/20 focus:outline-none w-full" />

              <button className="bg-ocean-600 hover:bg-ocean-500 p-3 transition-colors flex-shrink-0">
                <Mail className="w-4 h-4 text-white" />
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-white/20 text-xs font-light tracking-wide">
            © {new Date().getFullYear()} Sri Lanka Tourism. All rights
            reserved.
          </p>
          <div className="flex gap-6">
            <a
              href="#"
              className="text-white/20 hover:text-seafoam-300 transition-colors">

              <Instagram className="w-4 h-4" />
            </a>
            <a
              href="#"
              className="text-white/20 hover:text-seafoam-300 transition-colors">

              <Twitter className="w-4 h-4" />
            </a>
            <a
              href="#"
              className="text-white/20 hover:text-seafoam-300 transition-colors">

              <Facebook className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </footer>);

}