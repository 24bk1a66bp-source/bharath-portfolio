import { Link } from "react-router-dom"

function About() {
  return (
    <div className="bg-[#050505] text-white min-h-screen overflow-hidden relative">

      {/* Background Glow */}
      <div className="absolute top-[-200px] left-[-100px] w-[500px] h-[500px] bg-purple-700/10 blur-[140px] rounded-full"></div>

      <div className="absolute bottom-[-200px] right-[-100px] w-[500px] h-[500px] bg-blue-700/10 blur-[140px] rounded-full"></div>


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
            About
          </li>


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
      <section className="relative z-10 px-8 md:px-20 py-32">

        <p
          className="uppercase tracking-[0.3em] text-sm text-gray-500"
          style={{ fontFamily: "Space" }}
        >
          About Me
        </p>


        <h1
          className="text-6xl md:text-[8rem] leading-none mt-8"
          style={{ fontFamily: "Passengers" }}
        >
          CREATIVE
          <br />
          DEVELOPER
        </h1>


        <p
          className="mt-16 text-gray-400 text-lg leading-relaxed max-w-3xl"
          style={{ fontFamily: "Space" }}
        >
          I’m Bharath Kurmapu — a frontend developer
          and digital creator focused on building
          modern, visually immersive, and user-focused
          web experiences.

          My work combines clean design, modern UI,
          branding, interaction, and performance-driven
          development to create websites that feel
          professional, engaging, and memorable.
        </p>

      </section>


      {/* Info Grid */}
      <section className="relative z-10 px-8 md:px-20 pb-32">

        <div className="grid md:grid-cols-2 gap-20">

          {/* LEFT */}
          <div>

            <h1
              className="text-4xl mb-8"
              style={{ fontFamily: "Passengers" }}
            >
              WHAT I DO
            </h1>


            <div
              className="space-y-6 text-gray-400"
              style={{ fontFamily: "Space" }}
            >

              <p>• Frontend Web Development</p>

              <p>• UI/UX Design</p>

              <p>• Responsive Website Design</p>

              <p>• Branding & Visual Identity</p>

              <p>• Interactive Digital Experiences</p>

            </div>

          </div>


          {/* RIGHT */}
          <div>

            <h1
              className="text-4xl mb-8"
              style={{ fontFamily: "Passengers" }}
            >
              APPROACH
            </h1>


            <p
              className="text-gray-400 leading-relaxed"
              style={{ fontFamily: "Space" }}
            >
              I focus on creating websites that are
              modern, clean, visually engaging,
              and user-friendly.

              My goal is to build digital experiences
              that not only look premium but also
              communicate ideas clearly and leave
              a strong impression.
            </p>

          </div>

        </div>

      </section>

    </div>
  )
}

export default About