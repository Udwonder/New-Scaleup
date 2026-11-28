import { motion } from 'motion/react';
import { Target, Eye } from 'lucide-react';

export function MissionVision() {
  return (
    <section className="pt-20 pb-0 bg-white dark:bg-slate-900 relative z-20 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, staggerChildren: 0.2 }}
            className="bg-slate-50 dark:bg-slate-800 p-10 rounded-3xl border border-slate-100 dark:border-slate-700 shadow-sm"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="w-16 h-16 bg-[#f2fceb] dark:bg-brand-green/10 rounded-2xl flex items-center justify-center mb-6"
            >
              <Target className="w-8 h-8 text-brand-green" />
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-3xl font-bold text-brand-blue dark:text-white mb-4"
            >
              Our Mission
            </motion.h2>
            <motion.h3
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="text-xl font-semibold text-brand-green mb-4"
            >
              Bridging the Gap Between Ambition and Opportunity.
            </motion.h3>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed"
            >
              ScaleUp was born from a simple truth: talent is universal, but opportunity is not. We provide the tools, technology, and training necessary for individuals in underserved communities to thrive in a rapidly evolving world. By democratizing access to digital skills and resources, we empower the next generation of innovators to turn their local potential into global impact.
            </motion.p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, staggerChildren: 0.2 }}
            className="bg-slate-50 dark:bg-slate-800 p-10 rounded-3xl border border-slate-100 dark:border-slate-700 shadow-sm"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="w-16 h-16 bg-[#f2fceb] dark:bg-brand-green/10 rounded-2xl flex items-center justify-center mb-6"
            >
              <Eye className="w-8 h-8 text-brand-green" />
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-3xl font-bold text-brand-blue dark:text-white mb-4"
            >
              Our Vision
            </motion.h2>
            <motion.h3
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="text-xl font-semibold text-brand-green mb-4"
            >
              A Digitally Empowered Africa.
            </motion.h3>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed"
            >
              We envision a world where every young person, regardless of their background or geography, has the digital fluency to shape their own future.
            </motion.p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
