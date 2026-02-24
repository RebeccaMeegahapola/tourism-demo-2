import { motion } from 'framer-motion';
import { Landmark, Trees, Waves, ArrowRight } from 'lucide-react';
const experiences = [
{
  title: 'Culture & Heritage',
  description:
  'Walk through centuries of history in ancient cities, sacred temples, and colonial fortresses that tell the story of a rich civilization.',
  icon: Landmark
},
{
  title: 'Nature & Wildlife',
  description:
  'Encounter majestic elephants, elusive leopards, and colorful birdlife in our world-renowned national parks and rainforests.',
  icon: Trees
},
{
  title: 'Sun & Beaches',
  description:
  'Relax on pristine golden sands, surf world-class waves, or watch whales in the deep blue waters of the Indian Ocean.',
  icon: Waves
}];

export function Experiences() {
  return (
    <section id="experiences" className="py-28 bg-sky-50">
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
            Discover
          </span>
          <h2 className="text-4xl md:text-5xl font-serif font-light text-navy-900">
            Unforgettable Experiences
          </h2>
          <div className="w-12 h-px bg-seafoam-300 mt-6" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {experiences.map((exp, index) =>
          <motion.div
            key={index}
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
              duration: 0.6,
              delay: index * 0.12
            }}
            className="bg-white border border-seafoam-200 p-10 group">

              <div className="w-10 h-10 border border-ocean-600/30 flex items-center justify-center mb-8 text-ocean-600">
                <exp.icon className="w-5 h-5" strokeWidth={1.5} />
              </div>

              <h3 className="text-xl font-serif font-light text-navy-900 mb-4">
                {exp.title}
              </h3>
              <p className="text-sm font-light text-navy-900/60 leading-relaxed mb-8">
                {exp.description}
              </p>

              <a
              href="#"
              className="inline-flex items-center gap-2 text-xs font-light tracking-widest uppercase text-ocean-600 hover:text-ocean-500 transition-colors group">

                Learn More
                <ArrowRight className="w-3 h-3 transform group-hover:translate-x-1 transition-transform" />
              </a>
            </motion.div>
          )}
        </div>
      </div>
    </section>);

}