import React from "react";
import "./Projects.css";
import { motion } from "framer-motion";

const Projects = () => {
  return (
    <div className="continer project" id="projects">
      {/* Section heading */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <h2 className="col-12 mt-3 mb-1 text-center text-uppercase">
          TOP RECENT PROJECTS
        </h2>
        <hr />
        <p className="pb-3 text-center">
          🏥 Hospital Management System A full-stack hospital management system
          designed to streamline hospital operations and improve patient care.
          The application supports role-based access for admins, doctors, and
          patients, enabling efficient management of appointments, medical
          records, and staff details.
        </p>
        <p>
          {" "}
          🎓 University Management System A comprehensive university management
          system that centralizes academic and administrative workflows. The
          platform allows management of students, faculty, courses, departments,
          and academic records through a unified interface. .{" "}
        </p>
        <p>
          🌐 Portfolio Website A personal portfolio website built to showcase my
          skills, projects, and professional experience. The website features a
          modern, responsive design with smooth navigation and interactive UI
          elements. It highlights my technical stack, project work, and contact
          information, and includes a functional contact form with email
          integration.
        </p>
        <p>
          {" "}
          🧑‍🎓 Student CRUD Application A simple yet effective CRUD (Create, Read,
          Update, Delete) application designed to manage student records
          efficiently.
        </p>
      </motion.div>

      {/* Cards */}
      <div className="row" id="ads">
        <motion.div
          className="row"
          initial={{ rotate: -5, opacity: 0 }}
          whileInView={{ rotate: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          {/* Project 1 */}
          <div className="col-md-4">
            <div className="card rounded">
              <div className="card-image">
                <span className="card-notify-badge">Full stack</span>
                <img
                  src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQYAO8bO43HW2MqPVX3lNuevKuwq0ASvNV8CA&s"
                  alt="project1"
                />
              </div>
              <div className="card-image-overly m-auto mt-3">
                <span className="card-detail-badge">Node</span>
                <span className="card-detail-badge">Express</span>
                <span className="card-detail-badge">React</span>
                <span className="card-detail-badge">MongoDB</span>
              </div>
              <div className="card-body text-center">
                <div className="ad-title m-auto">
                  <h6 className="text-uppercase">
                    AI Smart Hospital Management System
                  </h6>
                </div>
                <a
                  className="ad-btn"
                  href="https://github.com/nishanthsanthapuri/ai-smart-hospital"
                  target="_blank"
                  rel="noreferrer"
                >
                  View
                </a>
              </div>
            </div>
          </div>

          {/* Project 2 */}
          <div className="col-md-4">
            <div className="card rounded">
              <div className="card-image">
                <span className="card-notify-badge">Mobile App</span>
                <img
                  src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQtP9cq8dBgtx7vKYfb0fqTJ0HtHpB8rSkRXg&s"
                  alt="project2"
                />
              </div>
              <div className="card-image-overly m-auto mt-3">
                <span className="card-detail-badge">React Js</span>
                <span className="card-detail-badge">Spring boot</span>
                <span className="card-detail-badge">My SQL</span>
              </div>
              <div className="card-body text-center">
                <div className="ad-title m-auto">
                  <h5 className="text-uppercase">
                    University Management System
                  </h5>
                </div>
                <a
                  className="ad-btn"
                  href="https://github.com/nishanthsanthapuri/university-management"
                  target="_blank"
                  rel="noreferrer"
                >
                  View
                </a>
              </div>
            </div>
          </div>

          {/* Project 3 */}
          <div className="col-md-4">
            <div className="card rounded">
              <div className="card-image">
                <span className="card-notify-badge">Backend</span>
                <img
                  src="https://beams360.com/wp-content/uploads/2024/08/School-Management-system-02-1170x580.jpg"
                  alt="project3"
                />
              </div>
              <div className="card-image-overly m-auto mt-3">
                <span className="card-detail-badge">Node</span>
                <span className="card-detail-badge">Express</span>
                <span className="card-detail-badge">React</span>
                <span className="card-detail-badge">MongoDB</span>
              </div>
              <div className="card-body text-center">
                <div className="ad-title m-auto">
                  <h5 className="text-uppercase">
                    🎓 Student Management System{" "}
                  </h5>
                </div>
                <a
                  className="ad-btn"
                  href="https://github.com/nishanthsanthapuri/student-crud-node-mongo.git"
                  target="_blank"
                  rel="noreferrer"
                >
                  View
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Projects;
