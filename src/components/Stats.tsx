import { motion } from 'framer-motion';
const stats = [
{
  label: 'Years of History',
  value: '2,000+'
},
{
  label: 'National Parks',
  value: '27'
},
{
  label: 'Coastline',
  value: '1,340km'
},
{
  label: 'UNESCO Sites',
  value: '8'
}];

export function Stats() {
  return (
    <section className="py-24 bg-navy-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-white/10">
          {stats.map((stat, index) =>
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
              duration: 0.6,
              delay: index * 0.1
            }}
            className="text-center py-12 md:py-0 px-8">

              <div className="text-4xl md:text-5xl font-serif font-light text-seafoam-300 mb-3">
                {stat.value}
              </div>
              <div className="text-[10px] font-light text-white/40 uppercase tracking-[0.25em]">
                {stat.label}
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </section>);

}