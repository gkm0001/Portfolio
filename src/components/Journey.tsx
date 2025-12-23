
import React from 'react';
import { motion } from 'framer-motion';
import { JOURNEY } from '../constants';
 
const Journey: React.FC = () => {
  return (
    <section className="py-32 px-6 md:px-24 bg-zinc-900/30">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-4 lg:sticky lg:top-24 h-fit">
          <h2 className="text-4xl font-bold mb-8">The Professional <br /> Path.</h2>
          <p className="text-zinc-500 text-lg font-light">
            A decade of scaling technical architectures and building product cultures.
          </p>
          <div className="mt-12">
            <a href="#" className="inline-flex items-center gap-4 text-zinc-400 hover:text-white transition-colors group">
              <span className="font-mono text-sm uppercase tracking-widest">Download CV</span>
              <div className="w-8 h-[1px] bg-zinc-600 group-hover:w-12 transition-all" />
            </a>
          </div>
        </div>

        <div className="lg:col-span-8 space-y-24">
          {JOURNEY.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative pl-8 md:pl-16 border-l border-zinc-800"
            >
              <div className="absolute top-0 left-[-5px] w-[10px] h-[10px] bg-blue-500 rounded-full" />
              
              <div className="font-mono text-sm text-blue-500 mb-2">{step.year}</div>
              <h3 className="text-2xl font-bold mb-1">{step.role}</h3>
              <div className="text-lg text-zinc-200 mb-4">{step.company}</div>
              <p className="text-zinc-400 font-light max-w-lg leading-relaxed">
                {step.impact}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Journey;
