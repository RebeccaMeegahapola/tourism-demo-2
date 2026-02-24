import { motion } from 'framer-motion';
export function CTASection() {
  return (
    <section className="relative py-40 overflow-hidden" id="cta">
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1920&q=80"
          alt="Tropical Beach"
          className="w-full h-full object-cover" />

        <div className="absolute inset-0 bg-gradient-to-b from-navy-900/90 via-ocean-600/60 to-navy-900/90" />
      </div>

      <div className="relative z-10 max-w-3xl mx-auto px-4 text-center">
        <motion.div
          initial={{
            opacity: 0,
            y: 20
          }}
          whileInView={{
            opacity: 1,
            y: 0
          }}
          viewport={{
            once: true
          }}
          transition={{
            duration: 0.9
          }}>

          <span className="text-seafoam-300 tracking-[0.4em] text-xs font-light uppercase block mb-6">
            Begin Your Journey
          </span>
          <h2 className="text-4xl md:text-6xl font-serif font-light text-white mb-6 leading-tight">
            Ready to Explore Sri Lanka?
          </h2>
          <p className="text-base text-white/50 mb-12 font-light tracking-wide">
            Start planning your dream journey today.
          </p>
          <button className="border border-seafoam-300 text-seafoam-300 hover:bg-seafoam-300 hover:text-navy-900 px-12 py-4 text-sm font-light tracking-widest uppercase transition-all duration-300">
            Start Planning
          </button>
        </motion.div>
      </div>
    </section>);

}