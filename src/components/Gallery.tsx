import { motion } from 'framer-motion';
const images = [
{
  src: 'https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?w=500&q=80',
  alt: 'Tea Plantations',
  span: 'row-span-2'
},
{
  src: 'https://images.unsplash.com/photo-1596402184320-417e7178b2cd?w=500&q=80',
  alt: 'Train Ride',
  span: 'row-span-1'
},
{
  src: 'https://images.unsplash.com/photo-1583417319070-4a69db38a482?w=500&q=80',
  alt: 'Elephant',
  span: 'row-span-1'
},
{
  src: 'https://images.unsplash.com/photo-1559494007-9f5847c49d94?w=500&q=80',
  alt: 'Beach',
  span: 'row-span-2'
},
{
  src: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=500&q=80',
  alt: 'Temple',
  span: 'row-span-1'
},
{
  src: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=500&q=80',
  alt: 'Mountains',
  span: 'row-span-1'
},
{
  src: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=500&q=80',
  alt: 'Food',
  span: 'row-span-1'
},
{
  src: 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=500&q=80',
  alt: 'Culture',
  span: 'row-span-1'
}];

export function Gallery() {
  return (
    <section id="gallery" className="py-28 bg-white">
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
            Visual
          </span>
          <h2 className="text-4xl md:text-5xl font-serif font-light text-navy-900">
            A Visual Journey
          </h2>
          <div className="w-12 h-px bg-seafoam-300 mt-6" />
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 auto-rows-[200px]">
          {images.map((img, index) =>
          <motion.div
            key={index}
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
              delay: index * 0.06
            }}
            className={`relative overflow-hidden group ${img.span}`}>

              <img
              src={img.src}
              alt={img.alt}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />

              <div className="absolute inset-0 bg-navy-900/20 opacity-0 group-hover:opacity-100 transition-opacity duration-400" />
            </motion.div>
          )}
        </div>
      </div>
    </section>);

}