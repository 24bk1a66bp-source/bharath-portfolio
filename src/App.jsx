import { Routes, Route, Link } from "react-router-dom"
import { useEffect, useState } from "react"

import { motion } from "framer-motion"

import Projects from "./pages/Projects"
import About from "./pages/About"
import Contact from "./pages/Contact"


function HomePage() {
  return (
    <div className="bg-[#050505] text-white min-h-screen overflow-hidden relative group">

      {/* Cursor Glow */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">

        <div className="absolute top-[30%] left-[20%] w-[400px] h-[400px] bg-purple-600/10 blur-[120px] rounded-full animate-pulse"></div>

        <div className="absolute bottom-[10%] right-[10%] w-[350px] h-[350px] bg-blue-500/10 blur-[120px] rounded-full animate-pulse"></div>

      </div>


      {/* Background Glow */}
      <div className="absolute top-[-200px] left-[-100px] w-[500px] h-[500px] bg-purple-700/10 blur-[140px] rounded-full"></div>

      <div className="absolute bottom-[-250px] right-[-100px] w-[500px] h-[500px] bg-blue-500/10 blur-[140px] rounded-full"></div>


      {/* Huge Background Words */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none select-none">

        <h1
          className="absolute top-[-40px] left-10 text-[10rem] md:text-[18rem] text-white/[0.03] leading-none"
          style={{ fontFamily: "Passengers" }}
        >
          DESIGNER
        </h1>

        <h1
          className="absolute bottom-[120px] left-10 text-[8rem] md:text-[14rem] text-white/[0.025] leading-none"
          style={{ fontFamily: "Passengers" }}
        >
          CREATIVE
        </h1>

        <h1
          className="absolute bottom-[-40px] right-0 text-[9rem] md:text-[16rem] text-white/[0.02] leading-none"
          style={{ fontFamily: "Passengers" }}
        >
          DEVELOPER
        </h1>

      </div>


      {/* Grid */}
      <div className="absolute inset-0 opacity-[0.04]">

        <div className="h-full w-full bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:120px_120px]"></div>

      </div>


      {/* Grain */}
      <div className="absolute inset-0 opacity-[0.03] bg-[url('https://www.transparenttextures.com/patterns/asfalt-dark.png')]"></div>


      {/* Navbar */}
      <nav className="flex items-center justify-between px-8 py-6 relative z-10">

        <h1
          className="text-2xl tracking-[0.15em]"
          style={{ fontFamily: "Passengers" }}
        >
          BHARATH
        </h1>


        <ul
          className="hidden md:flex gap-8 text-sm text-gray-400"
          style={{ fontFamily: "Space" }}
        >

          <Link to="/about">
            <li className="hover:text-white transition duration-300 cursor-pointer">
              About
            </li>
          </Link>


          <Link to="/projects">
            <li className="hover:text-white transition duration-300 cursor-pointer">
              Projects
            </li>
          </Link>


          <Link to="/contact">
            <li className="hover:text-white transition duration-300 cursor-pointer">
              Contact
            </li>
          </Link>

        </ul>

      </nav>


      {/* Hero */}
      <motion.section
        className="min-h-[85vh] flex items-center justify-center relative z-10 px-8 md:px-20"
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2 }}
      >

        <div className="grid md:grid-cols-2 gap-20 items-center w-full max-w-[1600px]">


          {/* LEFT */}
          <div className="relative">

            <div className="absolute left-[-20px] top-10 h-[300px] w-[1px] bg-white/20"></div>

            <h1
              className="text-7xl md:text-[9rem] leading-none tracking-[0.05em]"
              style={{ fontFamily: "Passengers" }}
            >
              BHARATH
            </h1>


            <h1
              className="text-5xl md:text-6xl text-gray-300 mt-6 tracking-[0.25em]"
              style={{ fontFamily: "Space" }}
            >
              KURMAPU
            </h1>


            <div
              className="flex gap-4 mt-12 text-sm tracking-[0.3em] text-gray-400 flex-wrap"
              style={{ fontFamily: "Space" }}
            >

              <span>FRONTEND</span>

              <span className="text-purple-500">•</span>

              <span>UI/UX</span>

              <span className="text-purple-500">•</span>

              <span>CREATIVE DEV</span>

            </div>

          </div>


          {/* RIGHT */}
          <div className="relative">

            <div className="absolute left-[-40px] top-0 h-full w-[1px] bg-white/10"></div>

            <div className="absolute left-[-43px] top-1/2 w-2 h-2 bg-purple-500 rounded-full shadow-[0_0_20px_#a855f7]"></div>


            <p
              className="text-gray-300 text-lg md:text-2xl leading-relaxed max-w-xl"
              style={{ fontFamily: "Space" }}
            >
              I design and develop modern websites,
              interactive user experiences, and visually
              engaging digital interfaces focused on
              creativity, usability, and clean design.
            </p>


            {/* Roles */}
            <div
              className="flex gap-4 mt-12 text-lg text-white flex-wrap"
              style={{ fontFamily: "Space" }}
            >

              <span>Frontend Developer</span>

              <span className="text-purple-500">•</span>

              <span>UI/UX Designer</span>

              <span className="text-purple-500">•</span>

              <span>Digital Creator</span>

            </div>


            {/* Buttons */}
            <div className="flex gap-6 mt-16 flex-wrap">

              <Link to="/projects">

                <button
                  className="px-10 py-5 bg-white text-black rounded-full hover:scale-110 active:scale-95 transition duration-300"
                  style={{ fontFamily: "Space" }}
                >
                  Explore Work ↗
                </button>

              </Link>


              <Link to="/contact">

                <button
                  className="px-10 py-5 border border-white/20 rounded-full hover:bg-white hover:text-black transition duration-300"
                  style={{ fontFamily: "Space" }}
                >
                  Contact Me
                </button>

              </Link>

            </div>

          </div>

        </div>

      </motion.section>

    </div>
  )
}


function App() {

  const [loading, setLoading] = useState(true)

  useEffect(() => {

    const timer = setTimeout(() => {
      setLoading(false)
    }, 2800)

    return () => clearTimeout(timer)

  }, [])


  if (loading) {

    return (

      <div className="bg-black text-white h-screen w-full flex items-center justify-center overflow-hidden relative">

        {/* Glow */}
        <div className="absolute w-[500px] h-[500px] bg-purple-700/10 blur-[140px] rounded-full"></div>


        {/* Background Words */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none select-none">

          <h1
            className="absolute top-[10%] left-[10%] text-[8rem] md:text-[16rem] text-white/[0.03] leading-none animate-pulse"
            style={{ fontFamily: "Passengers" }}
          >
            DESIGNER
          </h1>

          <h1
            className="absolute bottom-[15%] right-[10%] text-[7rem] md:text-[14rem] text-white/[0.02] leading-none animate-pulse"
            style={{ fontFamily: "Passengers" }}
          >
            DEVELOPER
          </h1>

        </div>


        {/* Intro */}
        <div className="relative z-10 flex flex-col items-center">

          <h1
            className="text-4xl md:text-6xl tracking-[0.25em] opacity-0 animate-fadeIn"
            style={{ fontFamily: "Passengers" }}
          >
            BHARATH
          </h1>

          <p
            className="mt-5 text-gray-500 tracking-[0.4em] text-xs md:text-sm opacity-0 animate-fadeInSlow"
            style={{ fontFamily: "Space" }}
          >
            FRONTEND DEVELOPER
          </p>

        </div>

      </div>

    )
  }


  return (

    <Routes>

      <Route path="/" element={<HomePage />} />

      <Route path="/about" element={<About />} />

      <Route path="/projects" element={<Projects />} />

      <Route path="/contact" element={<Contact />} />

    </Routes>

  )
}

export default App