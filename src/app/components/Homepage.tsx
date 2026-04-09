import { Link } from "react-router";
import { Award, Users, Building2, MapPin, Home, Key, Building, Star } from "lucide-react";
import { motion } from "motion/react";

export function Homepage() {
  return (
    <div>
      <HeroSection />
      <WhyChooseUs />
      <OurServices />
      <Testimonials />
    </div>
  );
}

function HeroSection() {
  return (
    <section className="relative bg-gradient-to-br from-[#1A3C5E] via-[#1A3C5E] to-[#0F2642] min-h-[calc(100vh-70px)] flex items-center overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-20 w-64 h-64 border border-white/20 rotate-45" />
        <div className="absolute bottom-40 right-32 w-96 h-96 border border-white/20 rotate-12" />
        <div className="absolute top-1/2 left-1/2 w-72 h-72 border border-white/20 -rotate-6" />
      </div>

      <div className="max-w-[1400px] mx-auto px-6 py-20 relative z-10 text-center">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-white mb-6"
          style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(2.5rem, 5vw, 3.5rem)', fontWeight: 700, lineHeight: 1.2 }}
        >
          Real Estate Co.
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-gray-200 mb-12"
          style={{ fontSize: 'clamp(1.125rem, 2vw, 1.5rem)', maxWidth: '800px', margin: '0 auto 3rem' }}
        >
          Building Trust, Delivering Excellence Since 2005
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <Link
            to="/about"
            className="px-8 py-4 bg-[#C9A84C] text-white font-semibold rounded-md hover:bg-[#B89840] transition-colors min-w-[160px] text-center"
          >
            About Us
          </Link>
          <Link
            to="/contact"
            className="px-8 py-4 bg-transparent border-2 border-white text-white font-semibold rounded-md hover:bg-white hover:text-[#1A3C5E] transition-colors min-w-[160px] text-center"
          >
            Contact Us
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

function WhyChooseUs() {
  const stats = [
    { icon: Award, number: "20+", label: "Years Experience", description: "Two decades of proven expertise in real estate" },
    { icon: Users, number: "10,000+", label: "Happy Clients", description: "Trusted by thousands of satisfied customers" },
    { icon: Building2, number: "5,000+", label: "Properties Sold", description: "Successfully completed property transactions" },
    { icon: MapPin, number: "25", label: "Cities Covered", description: "Expanding our services across major cities" },
  ];

  return (
    <section className="bg-white py-20">
      <div className="max-w-[1400px] mx-auto px-6">
        <h2
          className="text-center mb-16 text-[#1A3C5E]"
          style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(2rem, 4vw, 2.5rem)', fontWeight: 700 }}
        >
          Why Choose Us
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="text-center"
            >
              <div className="w-20 h-20 rounded-full bg-[#C9A84C] flex items-center justify-center mx-auto mb-6">
                <stat.icon size={36} className="text-white" />
              </div>
              <div className="text-[#1A3C5E] mb-2" style={{ fontFamily: 'var(--font-heading)', fontSize: '2.25rem', fontWeight: 700 }}>
                {stat.number}
              </div>
              <div className="font-semibold text-lg mb-2 text-[#2D2D2D]">{stat.label}</div>
              <p className="text-gray-600 text-sm leading-relaxed">{stat.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function OurServices() {
  const services = [
    {
      icon: Home,
      title: "Residential Properties",
      description: "Find your dream home from our extensive collection of residential properties tailored to your needs.",
    },
    {
      icon: Building,
      title: "Commercial Properties",
      description: "Premium commercial spaces for your business growth and investment opportunities.",
    },
    {
      icon: Key,
      title: "Property Consultation",
      description: "Expert guidance and consultation to make informed real estate decisions with confidence.",
    },
  ];

  return (
    <section className="bg-[#F8F8F8] py-20">
      <div className="max-w-[1400px] mx-auto px-6">
        <h2
          className="text-center mb-16 text-[#1A3C5E]"
          style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(2rem, 4vw, 2.5rem)', fontWeight: 700 }}
        >
          What We Offer
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white p-8 rounded-lg shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="w-16 h-16 rounded-full bg-[#C9A84C] flex items-center justify-center mb-6">
                <service.icon size={28} className="text-white" />
              </div>
              <h3 className="font-semibold text-xl mb-3 text-[#1A3C5E]">{service.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed mb-4">{service.description}</p>
              <Link to="/services" className="text-[#C9A84C] font-medium text-sm hover:underline">
                Learn More →
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  const testimonials = [
    {
      name: "Rajesh Kumar",
      city: "Mumbai",
      rating: 5,
      text: "Exceptional service! The team helped us find our dream home within our budget. Highly professional and responsive throughout the entire process.",
    },
    {
      name: "Priya Sharma",
      city: "Delhi",
      rating: 5,
      text: "Best real estate company I've worked with. Their expertise and market knowledge made our property investment smooth and profitable.",
    },
    {
      name: "Amit Patel",
      city: "Bangalore",
      rating: 5,
      text: "Outstanding professionalism and transparency. They guided us through every step and ensured we got the best deal possible.",
    },
  ];

  return (
    <section className="bg-[#1A3C5E] py-20">
      <div className="max-w-[1400px] mx-auto px-6">
        <h2
          className="text-center mb-16 text-white"
          style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(2rem, 4vw, 2.5rem)', fontWeight: 700 }}
        >
          What Our Clients Say
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white p-8 rounded-lg shadow-lg"
            >
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} size={18} className="fill-[#C9A84C] text-[#C9A84C]" />
                ))}
              </div>
              <p className="text-gray-700 mb-6 leading-relaxed italic">"{testimonial.text}"</p>
              <div>
                <div className="font-semibold text-[#1A3C5E]">{testimonial.name}</div>
                <div className="text-sm text-gray-500">{testimonial.city}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
