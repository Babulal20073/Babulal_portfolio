import { motion } from 'framer-motion';
import { experience } from '../data/projects';

function Training() {
  return (
    <section id="experience" className="section-gap">
      <div className="layout">
        <div className="max-w-3xl">
          <p className="eyebrow">Experience</p>
          <h2 className="section-title">Internship and training that strengthened my AI, DSA, and software engineering foundations.</h2>
        </div>
        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          {experience.map((item, index) => (
            <motion.article
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ delay: index * 0.08 }}
              className="card-panel p-8"
            >
              <p className="eyebrow">{item.type}</p>
              <h2 className="section-title !mt-3 !text-2xl">{item.title}</h2>
              <p className="mt-2 text-sm uppercase tracking-[0.3em] text-secondary/80">
                <a href={item.link} target="_blank" rel="noreferrer" className="hover:text-white">
                  {item.org}
                </a>{' '}
                • {item.date}
              </p>
              <p className="mt-6 text-white/70">{item.description}</p>
              <ul className="mt-6 space-y-3 text-white/70">
                {item.points.map((point) => (
                  <li key={point}>• {point}</li>
                ))}
              </ul>
              <div className="mt-8 flex flex-wrap gap-3">
                {item.stack.map((tech) => (
                  <span key={tech} className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-secondary">
                    {tech}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Training;
