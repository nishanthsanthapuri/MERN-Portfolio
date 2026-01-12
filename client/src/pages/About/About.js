import React from "react";
import "./About.css";
import { motion } from "framer-motion";
import profile from "../../assets/profileAbout.jpg";

const About = () => {
  return (
    <motion.div
      className="about"
      id="about"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
    >
      <div className="row">
        <motion.div
          className="col-md-6 col-xl-6 col-lg-6 col-xs-12 about-img"
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <img src={profile} alt="profile_pic" />
        </motion.div>

        <motion.div
          className="col-md-6 col-xl-6 col-lg-6 col-xs-12 about-content"
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h1>About me</h1>
          <p>
            I am a Computer Science graduate with a strong foundation in
            software development and a passion for building scalable,
            user-focused applications. I enjoy working across the full stack and
            have hands-on experience developing web applications using modern
            technologies. I focus on writing clean, maintainable code and
            continuously improving my problem-solving skills. I have worked on
            real-world projects involving authentication, APIs, databases, and
            responsive user interfaces. I am always eager to learn new
            technologies and apply them to create efficient and impactful
            solutions. I am currently looking for opportunities where I can
            contribute as a developer, grow my technical skills, and work on
            meaningful products.
          </p>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default About;
