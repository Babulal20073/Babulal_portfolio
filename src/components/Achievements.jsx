import { motion } from 'framer-motion';
import { FiArrowUpRight } from 'react-icons/fi';
import { achievements } from '../data/projects';

function Achievements() {
  return (
    <section id="achievements" className="section-gap pt-0">
      <div className="layout">
        <div className="max-w-3xl">
          <p className="eyebrow">Achievements</p>
          <h2 className="section-title !text-2xl md:!text-3xl">Competitive programming and coding practice milestones backed by public profiles.</h2>
        </div>
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {achievements.map((item, index) => (
            <motion.a
              key={item.platform}
              href={item.link}
              target="_blank"
              rel="noreferrer"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ delay: index * 0.08 }}
              className="card-panel p-6 transition-transform duration-200 hover:-translate-y-1"
            >
              <p className="text-sm uppercase tracking-[0.28em] text-secondary/80">{item.platform}</p>
              <h3 className="mt-4 font-display text-2xl text-white">{item.title}</h3>
              <p className="mt-4 text-sm text-white/55">{item.year}</p>
              <p className="mt-6 inline-flex items-center gap-2 text-sm text-secondary">
                Open profile <FiArrowUpRight />
              </p>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Achievements;
