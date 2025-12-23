
import React from 'react';
import { motion } from 'framer-motion';

const Hero: React.FC = () => {
  return (
    <section className="h-screen flex flex-col justify-center px-6 md:px-24">
      <div className="max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="font-mono text-zinc-500 uppercase tracking-widest text-sm block mb-8">
             A Engineer
          </span>
          <h1 className="text-[12vw] md:text-[8vw] leading-[0.9] font-bold tracking-tighter">
            ARCHITECTING <br />
            <span className="text-zinc-500 italic">DIGITAL</span> <br />
            TANGIBILITY.
          </h1>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1.5 }}
          className="mt-12 md:mt-24 flex flex-col md:flex-row md:items-end justify-between"
        >
          <p className="text-lg md:text-xl text-zinc-400 max-w-md font-light leading-relaxed">
            I build highly-opinionated software where engineering meets artistic intent. 
            Obsessed with performance, motion, and the pixels in between.
          </p>
          <div className="mt-8 md:mt-0 font-mono text-sm uppercase flex gap-8 text-zinc-600">
            <span>Scroll to explore</span>
            <div className="w-px h-12 bg-zinc-800 animate-pulse" />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
