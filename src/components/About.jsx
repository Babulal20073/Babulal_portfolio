import { motion } from 'framer-motion';

function About() {
  return (
    <section id="about" className="section-gap">
      <div className="layout">
        <div className="mb-5">
          <p className="eyebrow w-fit">About Me</p>
        </div>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          className="card-panel w-full p-8 md:p-10"
        >
          <h2 className="section-title">AI/ML engineering backed by full-stack development, strong problem solving, and practical product execution.</h2>
          <div className="mt-8 space-y-6 text-lg leading-8 text-white/72">
            <p>
              I am an aspiring AI/ML engineer with hands-on experience in Python, computer vision, machine learning workflows,
              and intelligent product development, along with strong implementation skills across the web stack.
            </p>
            <p>
              My recent work includes interview simulation platforms, multi-agent application workflows, and PCB defect detection
              systems, combining AI engineering with backend services, databases, and modern frontend development.
            </p>
            <p>
              I enjoy building end-to-end solutions, learning fast, and creating software that is technically solid, useful, and
              ready for real users.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default About;
