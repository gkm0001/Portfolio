
import React from 'react';
import { motion } from 'framer-motion';
import { SKILLS } from '../constants';


const Skills: React.FC = () => {
  return (
    <section className="py-32 px-6 md:px-24 bg-zinc-950">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-zinc-500 font-mono text-sm uppercase tracking-widest mb-16">
          Stack / Depth of Knowledge
        </h2>
        
        <div className="space-y-4">
          {SKILLS.map((skill, index) => (
            <motion.div
              key={skill.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative"
            >
              <div className="border border-zinc-800 hover:border-blue-500/50 transition-colors bg-zinc-900/50 p-8 md:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
                <div className="max-w-md">
                  <span className="text-zinc-600 font-mono text-xs mb-2 block">0{index + 1}</span>
                  <h3 className="text-3xl md:text-4xl font-bold mb-4">{skill.title}</h3>
                  <p className="text-zinc-400 font-light">{skill.description}</p>
                </div>

                <div className="flex-1 lg:max-w-md">
                  <div className="flex flex-wrap gap-2 mb-6">
                    {skill.items.map(item => (
                      <span key={item} className="px-3 py-1 bg-zinc-800 text-zinc-300 text-xs font-mono rounded">
                        {item}
                      </span>
                    ))}
                  </div>
                  <div className="w-full h-1 bg-zinc-800 relative overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.depth}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.5, ease: "circOut" }}
                      className="absolute top-0 left-0 h-full bg-blue-500"
                    />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
