import React from "react";
import { useTheme } from "../../context/ThemeContext";
import Typewriter from "typewriter-effect";
import Resume from "../../assets/docs/Resume.pdf";
import { BsFillMoonStarsFill, BsFillSunFill } from "react-icons/bs";
import { motion } from "framer-motion";
import "./home.css";

const Home = () => {
  const [theme, setTheme] = useTheme();

  // handle theme
  const handleTheme = () => {
    setTheme((prevState) => (prevState === "light" ? "dark" : "light"));
  };

  return (
    <div className="container-fluid home-container" id="home">
      {/* Theme toggle */}
      <div className="theme-btn" onClick={handleTheme}>
        {theme === "light" ? (
          <BsFillMoonStarsFill size={30} />
        ) : (
          <BsFillSunFill size={30} />
        )}
      </div>

      <div className="container home-content">
        {/* Heading + Typewriter (replaces Fade right) */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h2>Hi 👋 I'm a</h2>
          <h1>
            <Typewriter
              options={{
                strings: [
                  "FullStack Developer!",
                  "MERN Stack Developer!",
                  "Tech Enthusiast!",
                  "Problem Solver!",
                ],
                autoStart: true,
                loop: true,
              }}
            />
          </h1>
        </motion.div>

        {/* Buttons (replaces Fade bottom) */}
        <motion.div
          className="home-buttons"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <a
            className="btn btn-hire"
            href="https://api.whatsapp.com/send?phone=8519936011"
            rel="noreferrer"
            target="_blank"
          >
            Hire Me
          </a>

          <a
            className="btn btn-cv"
            href={Resume}
            download="NishanthSanthapuri.pdf"
          >
            My Resume
          </a>
        </motion.div>
      </div>
    </div>
  );
};

export default Home;
