import React from "react";
import "./Menus.css";
import { motion } from "framer-motion";
import { Link } from "react-scroll";
import profile from "../../assets/profilePic.jpg";
import {
  FcAbout,
  FcBiotech,
  FcBusinessContact,
  FcHome,
  FcPortraitMode,
  FcReadingEbook,
  FcVideoProjector,
} from "react-icons/fc";

const Menus = ({ toggle }) => {
  return (
    <>
      {toggle ? (
        <>
          {/* Profile Picture (replaces Zoom) */}
          <motion.div
            className="navbar-profile-pic"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.4 }}
          >
            {/* <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSzHQv_th9wq3ivQ1CVk7UZRxhbPq64oQrg5Q&usqp=CAU"
              alt="profile pic"
            /> */}
            <img src={profile} alt="profile pic" />
          </motion.div>

          {/* Menu Items (replaces Fade left) */}
          <motion.div
            className="nav-items"
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4 }}
          >
            <div className="nav-item">
              <NavLink to="home" icon={<FcHome />} label="Home" />
              <NavLink to="about" icon={<FcAbout />} label="About" />
              <NavLink
                to="education"
                icon={<FcReadingEbook />}
                label="Education"
              />
              <NavLink to="techstack" icon={<FcBiotech />} label="Tech Stack" />
              <NavLink
                to="projects"
                icon={<FcVideoProjector />}
                label="Projects"
              />
              <NavLink
                to="work"
                icon={<FcPortraitMode />}
                label="Work Experience"
              />
              <NavLink
                to="contact"
                icon={<FcBusinessContact />}
                label="Contact"
              />
            </div>
          </motion.div>
        </>
      ) : (
        <>
          <div className="nav-items">
            <div className="nav-item">
              <IconOnlyLink to="home" icon={<FcHome />} />
              <IconOnlyLink to="about" icon={<FcAbout />} />
              <IconOnlyLink to="education" icon={<FcReadingEbook />} />
              <IconOnlyLink to="techstack" icon={<FcBiotech />} />
              <IconOnlyLink to="projects" icon={<FcVideoProjector />} />
              <IconOnlyLink to="work" icon={<FcPortraitMode />} />
              <IconOnlyLink to="contact" icon={<FcBusinessContact />} />
            </div>
          </div>
        </>
      )}
    </>
  );
};

/* ---------- Reusable Components ---------- */

const NavLink = ({ to, icon, label }) => (
  <div className="nav-link">
    <Link to={to} spy smooth offset={-100} duration={100}>
      {icon}
      {label}
    </Link>
  </div>
);

const IconOnlyLink = ({ to, icon }) => (
  <div className="nav-link">
    <Link to={to} spy smooth offset={-100} duration={100}>
      {icon}
    </Link>
  </div>
);

export default Menus;
