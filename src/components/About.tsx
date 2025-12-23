
import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const About: React.FC = () => {
  const container = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ["start end", "end start"]
  });

  const x = useTransform(scrollYProgress, [0, 1], [0, -200]);

  return (
    <section ref={container} className="min-h-screen py-32 px-6 md:px-24 overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        <div className="lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-6xl font-bold mb-12 tracking-tight">
              A story told in <br />
              <span className="text-blue-500">binary and light.</span>
            </h2>
            <div className="space-y-8 text-xl md:text-2xl text-zinc-400 font-light leading-relaxed">
              <p>
                Engineering is often seen as a purely logical endeavor. I see it as a form of 
                choreography—moving data across networks and pixels across screens in a 
                seamless, invisible dance.
              </p>
              <p>
                My work exists at the intersection of robust backend principles and 
                expressive frontend execution. I don't just write code; I craft 
                environments that react, breathe, and persist.
              </p>
              <p>
                With a decade of experience across fintech, creative tech, and AI, 
                I focus on the "how" as much as the "what." Because the way a button 
                feels is as important as the function it triggers.
              </p>
            </div>
          </motion.div>
        </div>

        <div className="lg:col-span-5 relative hidden lg:block">
           <motion.div 
             style={{ x }}
             className="absolute top-0 right-0 opacity-10 pointer-events-none select-none"
           >
             <div className="text-[20vw] font-bold whitespace-nowrap leading-none tracking-tighter">
               NARRATIVE ARCHITECTURE
             </div>
           </motion.div>
           
           <div className="aspect-[4/5] bg-zinc-900 border border-zinc-800 p-8 flex flex-col justify-between overflow-hidden relative group">
              <div className="space-y-1">
                <div className="w-full h-1 bg-zinc-800" />
                <div className="w-2/3 h-1 bg-zinc-800" />
                <div className="w-3/4 h-1 bg-zinc-800" />
              </div>
              
              <div className="text-zinc-600 font-mono text-xs uppercase space-y-2">
                <div>[001] Core philosophy</div>
                <div>[002] Spatial systems</div>
                <div>[003] Reactivity layers</div>
              </div>

              <div className="absolute bottom-[-10%] right-[-10%] w-64 h-64 bg-blue-500/10 rounded-full blur-3xl group-hover:bg-blue-500/20 transition-colors" />
           </div>
        </div>
      </div>
    </section>
  );
};

export default About;
