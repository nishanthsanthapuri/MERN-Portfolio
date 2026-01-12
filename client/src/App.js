import Layout from "./components/Layout/Layout";
import MobileNav from "./components/MobileNav/MobileNav";

import About from "./pages/About/About";
import Education from "./pages/Educations/Education";
import Techstack from "./pages/Techstack/Techstack";
import Projects from "./pages/Projects/Projects";
import WorkExp from "./pages/workExp/WorkExp";
import Contact from "./pages/Contact/Contact";

import ScrollToTop from "react-scroll-to-top";
import { animateScroll as scroll } from "react-scroll";

import { useTheme } from "./context/ThemeContext";

import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

/* 🔹 Initialize react-scroll properly */
scroll.scrollToTop({ duration: 0 });

function App() {
  const [theme] = useTheme();

  return (
    <>
      <div id={theme}>
        {/* Toast notifications */}
        <ToastContainer position="top-right" autoClose={3000} />

        {/* Mobile navigation */}
        <MobileNav />

        {/* Sidebar / Main layout */}
        <Layout />

        {/* Page sections */}
        <div className="container">
          <About />
          <Education />
          <Techstack />
          <Projects />
          <WorkExp />
          <Contact />
        </div>

        {/* Footer */}
        <div className="footer pb-3 ms-3">
          <h4 className="text-center">
            Made With ❤️ by Nishanth &copy; {new Date().getFullYear()}
          </h4>
        </div>
      </div>

      {/* Scroll to top button */}
      <ScrollToTop
        smooth
        color="#f29f67"
        style={{ backgroundColor: "#1e1e2c", borderRadius: "80px" }}
      />
    </>
  );
}

export default App;

// import Layout from "./components/Layout/Layout";
// import About from "./pages/About/About";
// import Contact from "./pages/Contact/Contact";
// import Education from "./pages/Educations/Education";
// import Projects from "./pages/Projects/Projects";
// import Techstack from "./pages/Techstack/Techstack";
// import WorkExp from "./pages/workExp/WorkExp";
// import ScrollToTop from "react-scroll-to-top";
// import { animateScroll as scroll } from "react-scroll";
// import { useTheme } from "./context/ThemeContext";
// import MobileNav from "./components/MobileNav/MobileNav";
// import "react-toastify/dist/ReactToastify.css";
// import { ToastContainer } from "react-toastify";

// scroll.scrollToTop({
//   duration: 0,
// });

// function App() {
//   const [theme] = useTheme();
//   return (
//     <>
//       <div id={theme}>
//         <MobileNav />
//         <Layout />
//         <div className="container">
//           <About />
//           <Education />
//           <Techstack />
//           <Projects />
//           <WorkExp />
//           <Contact />
//         </div>
//         <div className="footer pb-3 ms-3"></div>
//       </div>
//       <ScrollToTop
//         smooth
//         color="#f29f67"
//         style={{ backgroundColor: "#1e1e2c", borderRadius: "80px" }}
//       />
//     </>
//   );
// }

// export default App;
