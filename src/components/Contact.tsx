import React from "react";
import { motion } from "framer-motion";

const Contact: React.FC = () => {
  return (
    <footer className="py-32 px-6 md:px-24 flex flex-col items-center justify-center text-center overflow-hidden">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="relative"
      >
        <div className="absolute inset-0 bg-blue-500/10 blur-[120px] rounded-full scale-150 -z-10" />

        <span className="font-mono text-zinc-500 uppercase tracking-widest text-sm mb-6 block">
          Current Availability: Open for selective collaborations
        </span>

        <h2 className="text-[12vw] md:text-[8vw] font-bold leading-none tracking-tighter mb-12">
          LET'S <span className="italic text-zinc-500">TALK</span>.
        </h2>

        <a
          href="mailto:professionalgkm@gmail.com"
          className="text-2xl md:text-4xl font-light underline underline-offset-[12px] decoration-1 hover:decoration-blue-500 transition-colors"
        >
          professionalgkm@gmail.com
        </a>

        <div className="mt-24 flex flex-wrap justify-center gap-12 font-mono text-sm uppercase tracking-widest text-zinc-600">
          <a
            href="https://www.linkedin.com/in/govind-krishna-mishra/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors"
          >
            LinkedIn
          </a>

          <a
            href="https://www.github.com/gkm0001"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors"
          >
            GitHub
          </a>

          <a
            href="https://drive.google.com/file/d/1lRSaXAGgYJKxV9uxXl4fskicBYj2Q2Xt/view?usp=sharing"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors"
          >
            Resume
          </a>
        </div>

        <div className="mt-32 text-zinc-800 text-xs font-mono uppercase flex flex-col items-center gap-4">
          <div className="w-[1px] h-12 bg-zinc-800" />
          <span>No template was harmed in the making of this site.</span>
        </div>
      </motion.div>
    </footer>
  );
};

export default Contact;
