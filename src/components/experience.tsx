
'use client';

import { motion } from "framer-motion";

type ExperienceCard = {
  period: string;
  type: string;
  title: string;
  organization: string;
  description: string;
  technologies: string[];
};

export const Experience = () => {
  const cards: ExperienceCard[] = [
    {
      period: "Completed",
      type: "Training",
      title: "Python Full Stack Development Trainee",
      organization: "SMEC Labs · Kaloor",
      description:
        "Pursuing Python Full Stack Development training with practical learning in Python, Django, SQL, React, and web application development. Applying these skills through independent projects and hands-on practice.",
      technologies: ["Python", "Django", "SQL", "React"],
    },
    {
      period: "Ongoing",
      type: "Freelance",
      title: "Freelance Full Stack Developer",
      organization: "Client Project · Nest Home Builders",
      description:
        "Working on a client website with a React-based frontend and Django REST backend. Contributing to website features, API integration, database functionality, and interactive user experiences.",
      technologies: ["React", "Django REST", "PostgreSQL", "Three.js"],
    },
  ];

  return (
    <section
      className="py-20 px-6 sm:px-10 md:px-20 lg:px-30 flex flex-col items-center justify-center font-primary w-full max-w-6xl mx-auto"
      id="experience"
    >
      <h2 className="text-3xl md:text-4xl lg:text-5xl font-semibold text-header mb-16 text-center">
        Training & Experience
      </h2>

      <div className="relative border-l-2 border-header/20 ml-4 md:ml-32 pl-8 md:pl-12 space-y-16 w-full">
        {cards.map((card, index) => (
          <motion.div
            key={card.title}
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="relative flex flex-col gap-4"
          >
            {/* Timeline dot */}
            <div className="absolute -left-[41px] md:-left-[57px] top-1.5 w-4 h-4 rounded-full bg-secondary border-4 border-primary z-10" />

            {/* Period */}
            <div className="absolute -left-[110px] md:-left-[160px] top-0 text-sm md:text-base font-bold text-secondary hidden sm:block w-20 text-right">
              {card.period}
            </div>

            <div className="text-sm font-bold text-secondary sm:hidden">
              {card.period}
            </div>

            {/* Experience content */}
            <div className="flex flex-col gap-4 w-full max-w-3xl">
              <span className="text-sm font-semibold uppercase tracking-wider text-secondary">
                {card.type}
              </span>

              <div className="flex flex-col gap-2">
                <h3 className="text-xl md:text-2xl font-semibold text-header leading-tight">
                  {card.title}
                </h3>

                <p className="text-base md:text-lg font-medium text-secondary">
                  {card.organization}
                </p>
              </div>

              <p className="text-sm sm:text-base md:text-lg text-cfgray leading-relaxed font-inter">
                {card.description}
              </p>

              <div className="flex flex-wrap gap-3">
                {card.technologies.map((technology) => (
                  <span
                    key={technology}
                    className="rounded-full border border-secondary/50 px-3 py-1 text-sm text-secondary font-inter"
                  >
                    {technology}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
