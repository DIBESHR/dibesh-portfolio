// Dibesh R Portfolio - Reel Style React Version (with Resume Data)
// Setup: 
// 1. Place 'insta.mp4' in public/assets/insta.mp4
// 2. npm install framer-motion (already done)
// 3. Import this in App.js -> import PortfolioReel from './PortfolioReel'

import React from "react";
import { motion } from "framer-motion";

export default function PortfolioReel() {
  const projects = [
    {
      title: "Integrated Boutique Management System",
      desc: "Built an analytics dashboard to manage sales, income, and expenses with interactive charts and automated Excel imports — reduced manual work by 40%.",
      tags: ["Flask", "SQLite", "Chart.js"],
      link: "#",
    },
    {
      title: "Cloud Box",
      desc: "Developed a cloud storage web app using React.js and Cloudinary API for secure uploads and file organization, improving performance and delivery speed by 30%.",
      tags: ["React.js", "Firebase", "Cloudinary"],
      link: "#",
    },
    {
      title: "Intelligent Vehicle Access Control System",
      desc: "Implemented a secure vehicle entry system using Arduino UNO, C++, and SQL with ML and computer vision concepts — improved entry efficiency by 20%.",
      tags: ["C++", "Arduino", "SQL"],
      link: "#",
    },
  ];

  const container = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { staggerChildren: 0.12 } },
  };

  const item = {
    hidden: { opacity: 0, y: 10 },
    show: { opacity: 1, y: 0 },
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white font-sans">
      {/* HERO Section */}
<section className="relative h-screen flex items-center justify-center bg-gradient-to-b from-gray-900 via-gray-800 to-black text-center">
  <div className="max-w-4xl mx-auto px-6">
    <motion.h1
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2, duration: 0.6 }}
      className="text-5xl md:text-6xl font-extrabold tracking-tight text-white"
    >
      Dibesh R
    </motion.h1>

    <motion.p
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4, duration: 0.6 }}
      className="mt-4 text-lg md:text-2xl text-gray-300"
    >
      Data Engineer • Python Developer • Power BI Enthusiast
    </motion.p>

    <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
      <motion.a
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.6 }}
        href="#projects"
        className="inline-block rounded-2xl bg-blue-600 px-6 py-3 hover:bg-blue-700 transition"
      >
        View Projects
      </motion.a>

      <motion.a
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.75 }}
        href="#contact"
        className="inline-block rounded-2xl border border-white/30 px-6 py-3 hover:bg-white/10 transition"
      >
        Contact
      </motion.a>
    </div>
  </div>
</section>


      {/* About */}
      <section className="max-w-5xl mx-auto px-6 py-16">
        <motion.h2 className="text-3xl font-bold mb-6">About Me</motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="text-gray-300 leading-relaxed"
        >
          Motivated and detail-oriented Computer Science graduate specializing
          in Software Development and Data Analytics. Skilled in Python, SQL,
          Flask, React.js, and Power BI, with practical experience in developing
          cloud-based applications and interactive dashboards. Demonstrates
          strong problem-solving, analytical thinking, and communication skills
          with a focus on creating efficient, data-driven solutions.
        </motion.p>
      </section>

      {/* Skills */}
      <section className="max-w-5xl mx-auto px-6 py-10">
        <motion.h2 className="text-3xl font-bold mb-6">Skills</motion.h2>
        <div className="grid md:grid-cols-2 gap-4 text-gray-300">
          <ul>
            <li>
              <strong>Programming:</strong> Python, Java, C++
            </li>
            <li>
              <strong>Frameworks:</strong> Flask, React.js
            </li>
            <li>
              <strong>Databases & Tools:</strong> SQL, SQLite, Power BI, Excel
            </li>
          </ul>
          <ul>
            <li>
              <strong>Cloud & APIs:</strong> Cloudinary API, REST APIs, Cloud
              Storage Integration
            </li>
            <li>
              <strong>Soft Skills:</strong> Problem Solving, Analytical Thinking,
              Communication, Teamwork
            </li>
          </ul>
        </div>
      </section>

      {/* Projects */}
      <main id="projects" className="max-w-6xl mx-auto px-6 py-16">
        <motion.h2 className="text-3xl font-bold mb-6">Projects</motion.h2>
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {projects.map((p, i) => (
            <motion.article
              key={i}
              variants={item}
              className="rounded-2xl bg-white/5 p-5 hover:bg-white/6 border border-white/6 transition"
            >
              <div className="h-48 rounded-lg overflow-hidden bg-black/20 border border-white/10">
                <img
                    src={
                    i === 0
                        ? `${process.env.PUBLIC_URL}/assets/projects/boutique.png`
                        : i === 1
                        ? `${process.env.PUBLIC_URL}/assets/projects/cloudbox.png`
                        : `${process.env.PUBLIC_URL}/assets/projects/vehicle.png`
                    }
                    alt={p.title}
                    className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                    onError={(e) => {
                    e.target.src = "https://picsum.photos/400/200?random=" + i;
                    }}
                />
                </div>

              <h3 className="mt-4 text-lg font-semibold">{p.title}</h3>
              <p className="mt-2 text-sm text-gray-300">{p.desc}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {p.tags.map((t, idx) => (
                  <span
                    key={idx}
                    className="text-xs px-2 py-1 rounded-full bg-white/6"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </motion.div>
      </main>

      {/* Education */}
      <section className="max-w-5xl mx-auto px-6 py-10">
        <motion.h2 className="text-3xl font-bold mb-6">Education</motion.h2>
        <ul className="space-y-4 text-gray-300">
          <li>
            <strong>M.Sc Computer Science with Data Analytics</strong> – Dr.
            N.G.P. Arts & Science College (2024–2026)
          </li>
          <li>
            <strong>B.Sc Computer Science</strong> – Kongu Arts & Science
            College (2021–2024)
          </li>
          <li>
            <strong>HSC</strong> – Saratha Matric Hr. Sec. School (2021) –
            Secured 86%
          </li>
        </ul>
      </section>

      {/* Certifications */}
      <section className="max-w-5xl mx-auto px-6 py-10">
        <motion.h2 className="text-3xl font-bold mb-6">Certifications</motion.h2>
        <ul className="list-disc list-inside text-gray-300 space-y-2">
          <li>Android App Development – Great Learning</li>
          <li>Front-End Web Development (HTML) – Great Learning</li>
        </ul>
      </section>

      {/* Papers */}
      <section className="max-w-5xl mx-auto px-6 py-10">
        <motion.h2 className="text-3xl font-bold mb-6">Paper Presentations</motion.h2>
        <ul className="list-disc list-inside text-gray-300 space-y-2">
          <li>
            Machine Learning in Communication Networks: Trends and Challenges –
            Dr. N.G.P. Arts & Science College, 2024
          </li>
          <li>
            Task Offloading in IoT Networks: A Q-Learning-Based Approach – Erode
            Sengunthar Engineering College, 2024
          </li>
        </ul>
      </section>

      {/* Contact */}
      <footer id="contact" className="bg-black/80 py-12 mt-12">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <motion.h5
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-lg font-semibold"
          >
            Get in Touch
          </motion.h5>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="mt-3 text-sm text-gray-300"
          >
            Email: dibeshr2004@gmail.com • Phone: 9361929616 • LinkedIn:
            https://www.linkedin.com/feed/
          </motion.p>
          <p className="mt-6 text-xs text-gray-500">
            © {new Date().getFullYear()} Dibesh R — Built with ❤️
          </p>
        </div>
      </footer>
    </div>
  );
}
