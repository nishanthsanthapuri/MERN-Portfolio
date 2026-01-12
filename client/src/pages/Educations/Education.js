import React from "react";
import { MdSchool } from "react-icons/md";
import { motion } from "framer-motion";
import "./Education.css";

const educationData = [
  {
    year: "2022 - 2026",
    degree: "B.Tech in Computer Science",
    institute: "Rajiv Gandhi University of Knowledge Technologies, Basar, IN",
  },
  {
    year: "2020 - 2022",
    degree: "Pre University Course (PUC)",
    institute: "Rajiv Gandhi University of Knowledge Technologies, Basar, IN",
  },
];

const Education = () => {
  return (
    <div className="education" id="education">
      <h2 className="col-12 mt-3 mb-1 text-center text-uppercase">
        Education Details
      </h2>
      <hr />

      <div className="education-timeline">
        {educationData.map((item, index) => (
          <motion.div
            key={index}
            className="education-item"
            initial={{ opacity: 0, x: index % 2 === 0 ? -60 : 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <div className="education-icon">
              <MdSchool size={30} />
            </div>

            <div className="education-content">
              <span className="education-year">{item.year}</span>
              <h3>{item.degree}</h3>
              <h4>{item.institute}</h4>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Education;
