import React from "react";
import { SiReact } from "react-icons/si";
import { motion } from "framer-motion";
import "./WorkExp.css";

const workData = [
  {
    year: "2023 - present",
    role: "Full Stack Developer",
    company: "Self-Initiated / Academic Projects",
    description:
      "Designed and developed full-stack web applications using modern technologies.Built REST APIs, implemented authentication, and integrated databases.Worked on real-world projects like Hospital Management and University Management systems.Focused on clean architecture, reusable components, and responsive UI design.",
  },
  {
    year: " May 2025-June 2025",
    role: "Cyber Security & Ethical Hacking Intern",
    company: " Cyberhope Help Initiative Foundation ",
    description:
      "Completed a 40-day internship focused on cybersecurity and ethical hacking. Engaged in technical projects, awareness campaigns, and research assignments.",
  },

  // {
  //   year: "2018 - 2020",
  //   role: "Full Stack Developer",
  //   company: "XYZ Pvt Ltd",
  //   description:
  //     "Creative Direction, User Experience, Visual Design, Project Management, Team Leading",
  // },
];

const WorkExp = () => {
  return (
    <div className="work" id="work">
      <div className="container work-exp">
        <h2 className="col-12 mt-3 mb-1 text-center text-uppercase">
          Work Experience
        </h2>
        <hr />

        <div className="work-timeline">
          {workData.map((item, index) => (
            <motion.div
              key={index}
              className="work-item"
              initial={{ opacity: 0, x: index % 2 === 0 ? -60 : 60 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <div className="work-icon">
                <SiReact size={30} />
              </div>

              <div className="work-content">
                <span className="work-year">{item.year}</span>
                <h3>{item.role}</h3>
                <h4>{item.company}</h4>
                <p>{item.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default WorkExp;
