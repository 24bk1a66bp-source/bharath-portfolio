import { Link } from "react-router-dom"
import { motion } from "framer-motion"


import reelmood from "../assets/images/reelmood.jpg"
import reelmoodLogo from "../assets/images/reelmood-logo.png"
import nirvahana from "../assets/images/nirvahana.jpg"
import nirvahanaLogo from "../assets/images/nirvahana-logo.png"

function Projects() {
  return (
    <div className="bg-[#050505] text-white min-h-screen overflow-hidden relative">

      {/* Background Glow */}
      <div className="absolute top-[-200px] left-[-100px] w-[500px] h-[500px] bg-red-700/10 blur-[140px] rounded-full"></div>

      <div className="absolute bottom-[-200px] right-[-100px] w-[500px] h-[500px] bg-purple-700/10 blur-[140px] rounded-full"></div>


      {/* Grid */}
      <div className="absolute inset-0 opacity-[0.04]">

        <div className="h-full w-full bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:120px_120px]"></div>

      </div>


      {/* Grain */}
      <div className="absolute inset-0 opacity-[0.03] bg-[url('https://www.transparenttextures.com/patterns/asfalt-dark.png')]"></div>


      {/* Navbar */}
      <nav className="flex items-center justify-between px-8 py-6 relative z-10">

        <Link to="/">

          <h1
            className="text-2xl tracking-[0.15em]"
            style={{ fontFamily: "Passengers" }}
          >
            BHARATH
          </h1>

        </Link>


        <ul
          className="hidden md:flex gap-8 text-sm text-gray-400"
          style={{ fontFamily: "Space" }}
        >

          <Link to="/">
            <li className="hover:text-white transition duration-300 cursor-pointer">
              Home
            </li>
          </Link>


          <li className="text-white">
            Projects
          </li>

        </ul>

      </nav>


      {/* Heading */}
      <section className="relative z-10 px-8 md:px-20 pt-20">

        <p
          className="uppercase tracking-[0.3em] text-sm text-gray-500"
          style={{ fontFamily: "Space" }}
        >
          Selected Work
        </p>


        <h1
          className="text-6xl md:text-[8rem] leading-none mt-6"
          style={{ fontFamily: "Passengers" }}
        >
          PROJECTS
        </h1>

      </section>


      {/* Project Card */}
      <motion.section
        className="relative z-10 px-8 md:px-20 py-20"
        initial={{ opacity: 0, y: 80 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
      >

        <div className="grid md:grid-cols-2 gap-14 items-center">

          {/* LEFT SIDE */}
          <div>

            <img
              src={nirvahanaLogo}
              alt="Nirvahana Logo"
              className="w-24 h-24 rounded-2xl mb-8"
            />


            <p
              className="uppercase tracking-[0.3em] text-sm text-gray-500"
              style={{ fontFamily: "Space" }}
            >
              Featured Project
            </p>


            <h1
              className="text-5xl md:text-7xl leading-none mt-6"
              style={{ fontFamily: "Space" }}
            >
              NIRVAHANA
              <br />
              NETWORK
            </h1>


            <p
              className="mt-8 text-gray-400 leading-relaxed max-w-xl"
              style={{ fontFamily: "Space" }}
            >
              A cinematic collective of filmmakers,
              storytellers and creators building
              unforgettable film and digital experiences.
            </p>


            {/* Tags */}
            <div
              className="flex gap-3 flex-wrap mt-8"
              style={{ fontFamily: "Space" }}
            >

              <span className="border border-gray-700 px-4 py-2 rounded-full text-sm">
                Web Design
              </span>

              <span className="border border-gray-700 px-4 py-2 rounded-full text-sm">
                Branding
              </span>

              <span className="border border-gray-700 px-4 py-2 rounded-full text-sm">
                Film Network
              </span>

            </div>


            {/* Button */}
            <a
              href="https://nirvahana-network.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
            >

              <button
                className="mt-10 px-8 py-4 bg-white text-black rounded-full hover:scale-110 active:scale-95 transition duration-300"
                style={{ fontFamily: "Space" }}
              >
                View Website ↗
              </button>

            </a>

          </div>


          {/* RIGHT SIDE */}
          <motion.div
            className="relative group"
            whileHover={{ scale: 1.03 }}
            transition={{ duration: 0.4 }}
          >

            <div className="absolute inset-0 bg-gradient-to-tr from-red-500/20 to-purple-500/20 rounded-3xl blur-2xl opacity-0 group-hover:opacity-100 transition duration-500"></div>

            <img
              src={nirvahana}
              alt="Nirvahana"
              className="relative rounded-3xl border border-white/10 group-hover:scale-[1.05] group-hover:rotate-1 transition duration-700"
            />

          </motion.div>

        </div>

      </motion.section>

      {/* ReelMood Project */}
<motion.section
  className="relative z-10 px-8 md:px-20 py-20"
  initial={{ opacity: 0, y: 80 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 1 }}
  viewport={{ once: true }}
>

  <div className="grid md:grid-cols-2 gap-14 items-center">

    {/* LEFT SIDE */}
    <div>

      <img
        src={reelmoodLogo}
        alt="ReelMood Logo"
        className="w-24 h-24 rounded-2xl mb-8"
      />

      <p
        className="uppercase tracking-[0.3em] text-sm text-gray-500"
        style={{ fontFamily: "Space" }}
      >
        Featured Project
      </p>

      <h1
        className="text-5xl md:text-7xl leading-none mt-6"
        style={{ fontFamily: "Space" }}
      >
        REELMOOD
      </h1>

      <p
        className="mt-8 text-gray-400 leading-relaxed max-w-xl"
        style={{ fontFamily: "Space" }}
      >
        A mood-based movie recommendation platform
        where users discover films based on emotions,
        save favorites, review movies and explore OTT content.
      </p>

      {/* Tags */}
      <div
        className="flex gap-3 flex-wrap mt-8"
        style={{ fontFamily: "Space" }}
      >

        <span className="border border-gray-700 px-4 py-2 rounded-full text-sm">
          React
        </span>

        <span className="border border-gray-700 px-4 py-2 rounded-full text-sm">
          Firebase
        </span>

        <span className="border border-gray-700 px-4 py-2 rounded-full text-sm">
          OTT Platform
        </span>

        <span className="border border-gray-700 px-4 py-2 rounded-full text-sm">
          Mood AI
        </span>

      </div>

      <a
        href="https://reelmood.in"
        target="_blank"
        rel="noopener noreferrer"
      >
        <button
          className="mt-10 px-8 py-4 bg-white text-black rounded-full hover:scale-110 active:scale-95 transition duration-300"
          style={{ fontFamily: "Space" }}
        >
          View Website ↗
        </button>
      </a>

    </div>


    {/* RIGHT SIDE */}
    <motion.div
      className="relative group"
      whileHover={{ scale: 1.03 }}
      transition={{ duration: 0.4 }}
    >

      <div className="absolute inset-0 bg-gradient-to-tr from-pink-500/20 to-purple-500/20 rounded-3xl blur-2xl opacity-0 group-hover:opacity-100 transition duration-500"></div>

      <img
        src={reelmood}
        alt="ReelMood"
        className="relative rounded-3xl border border-white/10 group-hover:scale-[1.05] group-hover:rotate-1 transition duration-700"
      />

    </motion.div>

  </div>

</motion.section>

    </div>
  )
}

export default Projects