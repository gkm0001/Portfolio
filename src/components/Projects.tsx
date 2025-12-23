
import React from 'react';
import { motion } from 'framer-motion';
import { PROJECTS } from '../constants';
 

const ProjectCard: React.FC<{ project: any; index: number }> = ({ project, index }) => {
  const isEven = index % 2 === 0;

  return (
    <div className={`flex flex-col ${isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-12 lg:gap-24 items-center mb-32 lg:mb-64`}>
      <motion.div 
        className="w-full lg:w-3/5 group"
        initial={{ opacity: 0, x: isEven ? -50 : 50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
      >
        <div className="relative aspect-video overflow-hidden bg-zinc-900">
          <motion.img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700 ease-out"
            whileHover={{ scale: 1.05 }}
          />
          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
            <button className="px-8 py-3 border border-white text-white font-mono text-sm uppercase tracking-widest hover:bg-white hover:text-black transition-colors">
              Case Study
            </button>
          </div>
        </div>
      </motion.div>

      <motion.div 
        className="w-full lg:w-2/5"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        <div className="font-mono text-xs text-zinc-500 mb-4 flex items-center gap-4">
          <span>{project.id}</span>
          <div className="w-8 h-[1px] bg-zinc-800" />
          <span className="uppercase tracking-widest">Featured Project</span>
        </div>
        <h3 className="text-4xl md:text-5xl font-bold mb-6 tracking-tighter">{project.title}</h3>
        <p className="text-blue-500 font-medium text-lg mb-8">{project.tagline}</p>
        
        <div className="space-y-6 text-zinc-400 font-light text-lg">
          <p><strong className="text-zinc-200">The Problem:</strong> {project.description}</p>
          <p><strong className="text-zinc-200">The Insight:</strong> {project.solution}</p>
        </div>

        <div className="flex flex-wrap gap-4 mt-10">
          {project.tags.map((tag: string) => (
            <span key={tag} className="text-xs font-mono uppercase text-zinc-500 border border-zinc-800 px-3 py-1">
              {tag}
            </span>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

const Projects: React.FC = () => {
  return (
    <section className="py-32 px-6 md:px-24">
      <div className="max-w-7xl mx-auto">
        <div className="mb-24 md:mb-48">
          <h2 className="text-[10vw] md:text-[6vw] font-bold leading-none tracking-tighter mb-8">
            SELECTED <br />
            <span className="text-zinc-800 outline-text">ARTIFACTS.</span>
          </h2>
          <style>{`.outline-text { -webkit-text-stroke: 1px #3f3f46; color: transparent; }`}</style>
          <p className="text-xl text-zinc-500 max-w-xl">
            A curation of systems designed to solve real architectural bottlenecks 
            with performant, beautiful code.
          </p>
        </div>

        <div>
          {PROJECTS.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
