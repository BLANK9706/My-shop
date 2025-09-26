// src/components/pages/About.jsx
import Tilt from "react-parallax-tilt";
import { motion } from "framer-motion";
import OwnerImg from "../../assets/owner.jpg";
import Team1 from "../../assets/team1.jpg";
import Team2 from "../../assets/team2.jpg";
import Team3 from "../../assets/team3.jpg";

export default function About() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
    >
      <div id="about" className="bg-white py-20">
        <div className="container mx-auto px-6">
          {/* Section Title */}
          <h2 className="mb-20 text-center text-4xl font-bold text-gray-900">
            About Us
          </h2>

          {/* Owner Section */}
          <div className="mb-20 grid items-center gap-12 md:grid-cols-2">
            <img
              src={OwnerImg}
              alt="Shop Owner"
              className="w-full max-w-xl transform rounded-xl shadow-2xl transition duration-500 hover:scale-105"
            />
            <div>
              <h3 className="text-2xl font-semibold text-gray-800">
                Meet Our Founder
              </h3>
              <p className="mt-4 leading-relaxed text-gray-600">
                Hi, I’m <span className="font-semibold">John Doe</span>, the
                proud owner of this shop. With a passion for fashion and style,
                I started this journey to bring unique and affordable
                collections for everyone. Our goal is to make you feel confident
                and stylish every day!
              </p>
            </div>
          </div>

          {/* Team Section */}
          <h3 className="mb-10 text-center text-2xl font-semibold text-gray-800">
            Meet the Team
          </h3>

          <div className="grid gap-12 sm:grid-cols-2 md:grid-cols-3">
            {/* Team Member 1 */}
            <div className="text-center">
              <Tilt>
                <img
                  src={Team1}
                  alt="Team Member 1"
                  className="mx-auto h-40 w-40 rounded-full object-cover shadow-md"
                />
              </Tilt>
              <h4 className="mt-4 text-lg font-semibold">Mondip </h4>
              <p className="text-gray-500">Producer</p>
            </div>

            {/* Team Member 2 */}
            <div className="text-center">
              <Tilt>
                <img
                  src={Team2}
                  alt="Team Member 2"
                  className="mx-auto h-40 w-40 rounded-full object-cover shadow-md"
                />
              </Tilt>
              <h4 className="mt-4 text-lg font-semibold">Bitu</h4>
              <p className="text-gray-500">software engineer</p>
            </div>
            {/* Team Member 3 */}
            <div className="text-center">
              <Tilt>
                <img
                  src={Team3}
                  alt="Team Member 3"
                  className="mx-auto h-40 w-40 rounded-full object-cover shadow-md"
                />
              </Tilt>
              <h4 className="mt-4 text-lg font-semibold">Sophia</h4>
              <p className="text-gray-500">Customer Support</p>
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
