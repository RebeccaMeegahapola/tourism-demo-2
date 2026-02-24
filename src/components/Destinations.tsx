import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import sigiriya from '../public/images/destinations/sigiriya.jpg';
import galleFort from '../public/images/destinations/galle-fort.jpg';
import ella from '../public/images/destinations/ella.jpg';
import kandy from '../public/images/destinations/kandy.jpg';
import mirissa from '../public/images/destinations/mirissa.jpg';
import yala from '../public/images/destinations/yala.jpg';

const destinations = [
  {
    id: 1,
    name: 'Sigiriya',
    tagline: 'Ancient Palace in the Clouds',
    image: sigiriya
  },
  {
    id: 2,
    name: 'Galle Fort',
    tagline: 'Colonial Charm by the Sea',
    image: galleFort
  },
  {
    id: 3,
    name: 'Ella',
    tagline: 'Misty Mountains & Tea',
    image: ella
  },
  {
    id: 4,
    name: 'Kandy',
    tagline: 'Cultural Capital',
    image: kandy
  },
  {
    id: 5,
    name: 'Mirissa',
    tagline: 'Tropical Paradise',
    image: mirissa
  },
  {
    id: 6,
    name: 'Yala',
    tagline: 'Wild Safari Adventure',
    image: yala
  }];

export function Destinations() {
  return (
    <section id="destinations" className="py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{
            opacity: 0,
            y: 16
          }}
          whileInView={{
            opacity: 1,
            y: 0
          }}
          viewport={{
            once: true
          }}
          transition={{
            duration: 0.7
          }}
          className="mb-20">

          <span className="text-ocean-600 tracking-[0.3em] text-xs font-light uppercase block mb-4">
            Explore
          </span>
          <h2 className="text-4xl md:text-5xl font-serif font-light text-navy-900">
            Iconic Destinations
          </h2>
          <div className="w-12 h-px bg-seafoam-300 mt-6" />
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-seafoam-200">
          {destinations.map((dest, index) =>
          <motion.div
            key={dest.id}
            initial={{
              opacity: 0
            }}
            whileInView={{
              opacity: 1
            }}
            viewport={{
              once: true
            }}
            transition={{
              duration: 0.5,
              delay: index * 0.08
            }}
            className="group relative bg-white overflow-hidden cursor-pointer">

              <div className="relative h-72 overflow-hidden">
                <img
                src={dest.image}
                alt={dest.name}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />

                {/* Minimal coastal overlay - barely there */}
                <div className="absolute inset-0 bg-gradient-to-t from-navy-900/50 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-300" />
              </div>

              <div className="p-6 border-b border-l border-r border-seafoam-200 bg-white">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="text-lg font-serif font-light text-navy-900 mb-1">
                      {dest.name}
                    </h3>
                    <p className="text-xs font-light text-navy-900/50 tracking-wide">
                      {dest.tagline}
                    </p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-ocean-600 opacity-0 group-hover:opacity-100 transition-all duration-300 transform group-hover:translate-x-1 mt-1 flex-shrink-0" />
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </section>);

}