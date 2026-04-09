import { Link } from "react-router";
import { ChevronRight, Target, Eye, Linkedin } from "lucide-react";
import { motion } from "motion/react";

export function AboutUs() {
  return (
    <div>
      <HeroBanner />
      <OurStory />
      <StatsBand />
      <MissionVision />
      <TeamSection />
      <AwardsSection />
    </div>
  );
}

function HeroBanner() {
  return (
    <section className="bg-[#1A3C5E] h-[250px] flex items-center justify-center">
      <div className="text-center">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-white mb-4"
          style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(2.5rem, 5vw, 3rem)', fontWeight: 700 }}
        >
          About Us
        </motion.h1>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex items-center justify-center gap-2 text-gray-300"
        >
          <Link to="/" className="hover:text-[#C9A84C] transition-colors">
            Home
          </Link>
          <ChevronRight size={16} />
          <span className="text-[#C9A84C]">About Us</span>
        </motion.div>
      </div>
    </section>
  );
}

function OurStory() {
  return (
    <section className="bg-white py-20">
      <div className="max-w-[1400px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2
              className="text-[#1A3C5E] mb-4 pb-3 border-b-4 border-[#C9A84C] inline-block"
              style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(1.75rem, 3vw, 2.25rem)', fontWeight: 700 }}
            >
              Our Story
            </h2>
            <div className="space-y-4 text-gray-700 leading-relaxed">
              <p>
                Founded in 2005, Real Estate Co. has grown from a small local agency to one of India's most trusted real estate companies. Our journey began with a simple mission: to help people find their perfect homes and investment opportunities.
              </p>
              <p>
                Over the years, we've built lasting relationships with thousands of clients across the country. Our commitment to transparency, integrity, and exceptional service has been the cornerstone of our success.
              </p>
              <p>
                Today, we continue to innovate and adapt to the changing real estate landscape, leveraging technology and market expertise to deliver outstanding results for our clients.
              </p>
            </div>
            <div className="mt-6 text-[#C9A84C] font-semibold">
              Founded in 2005 · Mumbai, India
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="relative z-10 aspect-[4/3] bg-gray-200 rounded-lg overflow-hidden shadow-lg">
              <div className="w-full h-full bg-gradient-to-br from-gray-300 to-gray-400 flex items-center justify-center">
                <div className="text-center text-gray-500">
                  <div className="text-6xl mb-2">🏢</div>
                  <div className="text-sm">Professional Office</div>
                </div>
              </div>
            </div>
            <div className="absolute top-4 left-4 w-full h-full border-4 border-[#C9A84C] rounded-lg -z-10" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function StatsBand() {
  const stats = [
    { number: "20+", label: "Years in Business" },
    { number: "5,000+", label: "Properties Sold" },
    { number: "10,000+", label: "Happy Clients" },
    { number: "25", label: "Cities Covered" },
  ];

  return (
    <section className="bg-[#1A3C5E] py-16">
      <div className="max-w-[1400px] mx-auto px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="text-center"
            >
              <div className="text-[#C9A84C] mb-2" style={{ fontSize: '3rem', fontWeight: 700 }}>
                {stat.number}
              </div>
              <div className="text-white text-sm">{stat.label}</div>
              {index < stats.length - 1 && (
                <div className="hidden lg:block absolute right-0 top-1/2 -translate-y-1/2 w-px h-16 bg-white/20" />
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function MissionVision() {
  return (
    <section className="bg-white py-20">
      <div className="max-w-[1400px] mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-[#1A3C5E] p-10 rounded-lg text-white"
          >
            <div className="w-14 h-14 rounded-full bg-[#C9A84C] flex items-center justify-center mb-6">
              <Target size={28} className="text-white" />
            </div>
            <h3 className="text-2xl font-bold mb-4" style={{ fontFamily: 'var(--font-heading)' }}>
              Our Mission
            </h3>
            <p className="leading-relaxed text-gray-200">
              To provide exceptional real estate services that exceed our clients' expectations through transparency, integrity, and unwavering commitment to excellence.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-[#C9A84C] p-10 rounded-lg text-[#1A3C5E]"
          >
            <div className="w-14 h-14 rounded-full bg-white flex items-center justify-center mb-6">
              <Eye size={28} className="text-[#1A3C5E]" />
            </div>
            <h3 className="text-2xl font-bold mb-4" style={{ fontFamily: 'var(--font-heading)' }}>
              Our Vision
            </h3>
            <p className="leading-relaxed">
              To be India's most trusted real estate partner, setting industry standards in customer service, innovation, and sustainable property solutions.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function TeamSection() {
  const team = [
    { name: "Rajesh Mehta", title: "CEO & Founder", initial: "RM" },
    { name: "Priya Sharma", title: "Head of Sales", initial: "PS" },
    { name: "Amit Kumar", title: "Operations Manager", initial: "AK" },
    { name: "Sneha Patel", title: "Client Relations", initial: "SP" },
  ];

  return (
    <section className="bg-[#F8F8F8] py-20">
      <div className="max-w-[1400px] mx-auto px-6">
        <h2
          className="text-center mb-16 text-[#1A3C5E]"
          style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(2rem, 4vw, 2.5rem)', fontWeight: 700 }}
        >
          Meet Our Team
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {team.map((member, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white p-6 rounded-lg shadow-sm text-center"
            >
              <div className="w-[120px] h-[120px] rounded-full bg-gradient-to-br from-[#1A3C5E] to-[#2A4C6E] flex items-center justify-center mx-auto mb-4 text-white text-2xl font-bold">
                {member.initial}
              </div>
              <h4 className="font-bold text-lg text-[#1A3C5E] mb-1">{member.name}</h4>
              <p className="text-[#C9A84C] text-sm mb-4">{member.title}</p>
              <a
                href="#"
                className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#1A3C5E] hover:bg-[#C9A84C] transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin size={18} className="text-white" />
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function AwardsSection() {
  const awards = [
    "Award 1",
    "Award 2",
    "Award 3",
    "Award 4",
    "Award 5",
  ];

  return (
    <section className="bg-white py-20">
      <div className="max-w-[1400px] mx-auto px-6">
        <h2
          className="text-center mb-16 text-[#1A3C5E]"
          style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(2rem, 4vw, 2.5rem)', fontWeight: 700 }}
        >
          Our Achievements
        </h2>
        <div className="flex flex-wrap justify-center gap-8">
          {awards.map((award, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="w-[120px] h-[80px] border-2 border-gray-300 rounded-lg flex items-center justify-center text-gray-400 text-sm"
            >
              {award}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
