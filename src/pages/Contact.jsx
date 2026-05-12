import { Link } from "react-router-dom"

function Contact() {
  return (
    <div className="bg-[#050505] text-white min-h-screen overflow-hidden relative">

      {/* Glow */}
      <div className="absolute top-[-200px] left-[-100px] w-[500px] h-[500px] bg-purple-700/10 blur-[140px] rounded-full"></div>

      <div className="absolute bottom-[-200px] right-[-100px] w-[500px] h-[500px] bg-blue-700/10 blur-[140px] rounded-full"></div>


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
            <li className="hover:text-white transition">
              Home
            </li>
          </Link>


          <Link to="/about">
            <li className="hover:text-white transition">
              About
            </li>
          </Link>


          <Link to="/projects">
            <li className="hover:text-white transition">
              Projects
            </li>
          </Link>


          <li className="text-white">
            Contact
          </li>

        </ul>

      </nav>


      {/* Hero */}
      <section className="relative z-10 px-8 md:px-20 py-32">

        <p
          className="uppercase tracking-[0.3em] text-sm text-gray-500"
          style={{ fontFamily: "Space" }}
        >
          Contact
        </p>


        <h1
          className="text-6xl md:text-[8rem] leading-none mt-8"
          style={{ fontFamily: "Passengers" }}
        >
          LET'S
          <br />
          CONNECT
        </h1>


        <p
          className="mt-16 text-gray-400 text-lg leading-relaxed max-w-3xl"
          style={{ fontFamily: "Space" }}
        >
          Open for collaborations, freelance projects,
          filmmaking opportunities, creative partnerships,
          and digital experiences.
        </p>

      </section>


      {/* Contact Grid */}
      <section className="relative z-10 px-8 md:px-20 pb-32">

        <div className="grid md:grid-cols-2 gap-20">

          {/* LEFT */}
          <div>

            <h1
              className="text-4xl mb-10"
              style={{ fontFamily: "Passengers" }}
            >
              SOCIALS
            </h1>


            <div
              className="space-y-6 text-gray-400 text-lg"
              style={{ fontFamily: "Space" }}
            >

              <a
                href="https://instagram.com/bharathkurmapu.17"
                target="_blank"
                rel="noopener noreferrer"
                className="block hover:text-white hover:translate-x-2 transition duration-300"
              >
                Instagram ↗
              </a>


              <a
                href="https://github.com/24bk1a66bp-source"
                target="_blank"
                rel="noopener noreferrer"
                className="block hover:text-white hover:translate-x-2 transition duration-300"
              >
                GitHub ↗
              </a>


              <a
                href="https://www.linkedin.com/in/bharath-kurmapu-282553271"
                target="_blank"
                rel="noopener noreferrer"
                className="block hover:text-white hover:translate-x-2 transition duration-300"
              >
                LinkedIn ↗
              </a>

            </div>

          </div>


          {/* RIGHT */}
          <div>

            <h1
              className="text-4xl mb-10"
              style={{ fontFamily: "Passengers" }}
            >
              EMAIL
            </h1>


            <a
              href="mailto:bharathkurmapu745@gmail.com"
              className="text-gray-400 text-lg leading-relaxed hover:text-white transition duration-300"
              style={{ fontFamily: "Space" }}
            >
              bharathkurmapu745@gmail.com
            </a>

          </div>

        </div>

      </section>

    </div>
  )
}

export default Contact