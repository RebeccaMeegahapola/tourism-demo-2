import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
export function Hero() {
  return (
    <section className="relative h-screen w-full overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1586500036706-41963de24d8b?w=1920&q=80"
          alt="Sigiriya Rock Fortress"
          className="w-full h-full object-cover" />

        {/* Deep blue coastal gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-navy-900/80 via-ocean-600/40 to-navy-900/70" />
      </div>

      {/* Content */}
      <div className="relative h-full flex flex-col justify-center items-center text-center px-4 sm:px-6 lg:px-8 pt-20">
        <motion.div
          initial={{
            opacity: 0,
            y: 24
          }}
          animate={{
            opacity: 1,
            y: 0
          }}
          transition={{
            duration: 1,
            ease: 'easeOut'
          }}
          className="max-w-4xl mx-auto">

          <motion.span
            initial={{
              opacity: 0,
              letterSpacing: '0.3em'
            }}
            animate={{
              opacity: 1,
              letterSpacing: '0.4em'
            }}
            transition={{
              duration: 1.2,
              delay: 0.2
            }}
            className="inline-block text-seafoam-300 tracking-[0.4em] text-xs font-light uppercase mb-8">

            Discover Sri Lanka
          </motion.span>

          <motion.h1
            initial={{
              opacity: 0,
              y: 20
            }}
            animate={{
              opacity: 1,
              y: 0
            }}
            transition={{
              duration: 0.9,
              delay: 0.4
            }}
            className="text-5xl md:text-7xl lg:text-8xl font-serif font-light text-white leading-[1.1] mb-8">

            The Pearl of the <br />
            <span className="italic text-seafoam-300">Indian Ocean</span>
          </motion.h1>

          <motion.p
            initial={{
              opacity: 0
            }}
            animate={{
              opacity: 1
            }}
            transition={{
              duration: 0.9,
              delay: 0.7
            }}
            className="text-base md:text-lg text-white/60 max-w-xl mx-auto mb-12 font-light leading-relaxed tracking-wide">

            Where ancient wonders meet pristine beaches and lush highlands.
          </motion.p>

          <motion.div
            initial={{
              opacity: 0,
              y: 10
            }}
            animate={{
              opacity: 1,
              y: 0
            }}
            transition={{
              duration: 0.8,
              delay: 0.9
            }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4">

            <button className="bg-ocean-600 hover:bg-ocean-500 text-white px-10 py-3.5 text-sm font-light tracking-widest uppercase transition-all duration-300 min-w-[200px]">
              Explore Destinations
            </button>
            <button className="border border-white/30 hover:border-seafoam-300 text-white/80 hover:text-seafoam-300 px-10 py-3.5 text-sm font-light tracking-widest uppercase transition-all duration-300 min-w-[200px]">
              Watch Story
            </button>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{
          opacity: 0
        }}
        animate={{
          opacity: 1
        }}
        transition={{
          delay: 1.8,
          duration: 1
        }}
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-2">

        <span className="text-white/30 text-[10px] tracking-[0.3em] uppercase">
          Scroll
        </span>
        <ChevronDown className="w-4 h-4 text-white/40 animate-bounce" />
      </motion.div>
    </section>);

}