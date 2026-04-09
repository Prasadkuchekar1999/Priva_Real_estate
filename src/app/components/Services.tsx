import { Link } from "react-router";
import { ChevronRight, Home, Key, Building, Handshake, FileText, Landmark, ArrowRight } from "lucide-react";
import { motion } from "motion/react";

export function Services() {
  return (
    <div>
      <HeroBanner />
      <ServicesGrid />
      <HowWeWork />
      <CTABanner />
    </div>
  );
}

function HeroBanner() {
  return (
    <section className="bg-[#1A3C5E] h-[250px] flex flex-col items-center justify-center">
      <div className="text-center px-6">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-white mb-3"
          style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(2.5rem, 5vw, 3rem)', fontWeight: 700 }}
        >
          Our Services
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-gray-300 mb-4"
        >
          Professional real estate solutions tailored for you
        </motion.p>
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
          <span className="text-[#C9A84C]">Services</span>
        </motion.div>
      </div>
    </section>
  );
}

function ServicesGrid() {
  const services = [
    {
      icon: Home,
      title: "Residential Buying",
      description: "Discover your dream home with our comprehensive residential property solutions. We offer personalized assistance to find the perfect match for your family.",
    },
    {
      icon: Key,
      title: "Residential Renting",
      description: "Explore premium rental properties across multiple locations. Get hassle-free rental agreements and transparent pricing with our expert team.",
    },
    {
      icon: Building,
      title: "Commercial Properties",
      description: "Invest in high-value commercial spaces designed for business growth. We provide strategic locations and competitive pricing.",
    },
    {
      icon: Handshake,
      title: "Property Consultation",
      description: "Get expert advice on property investments, market trends, and pricing strategies. Our consultants help you make informed decisions.",
    },
    {
      icon: FileText,
      title: "Legal Assistance",
      description: "Navigate property documentation and legal formalities with ease. We ensure complete compliance and transparency in all transactions.",
    },
    {
      icon: Landmark,
      title: "Home Loans Guidance",
      description: "Access the best home loan options from leading financial institutions. We guide you through the entire loan approval process.",
    },
  ];

  return (
    <section className="bg-white py-20">
      <div className="max-w-[1400px] mx-auto px-6">
        <h2
          className="text-center mb-16 text-[#1A3C5E]"
          style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(2rem, 4vw, 2.5rem)', fontWeight: 700 }}
        >
          What We Offer
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: (index % 3) * 0.1 }}
              className="bg-white p-8 rounded-xl shadow-md hover:shadow-lg transition-shadow border border-gray-100"
            >
              <div className="w-14 h-14 rounded-full bg-[#C9A84C] flex items-center justify-center mb-6">
                <service.icon size={28} className="text-white" />
              </div>
              <h3 className="font-bold text-xl mb-3 text-[#1A3C5E]">{service.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed mb-4">
                {service.description}
              </p>
              <a href="#" className="text-[#C9A84C] font-medium text-sm hover:underline inline-flex items-center gap-1">
                Know More <ArrowRight size={16} />
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function HowWeWork() {
  const steps = [
    {
      number: "1",
      title: "Consultation",
      description: "We understand your requirements and preferences in detail.",
    },
    {
      number: "2",
      title: "Planning",
      description: "Create a customized strategy based on your needs and budget.",
    },
    {
      number: "3",
      title: "Execution",
      description: "Execute the plan with precision and regular updates.",
    },
    {
      number: "4",
      title: "Handover",
      description: "Complete all formalities and ensure a smooth transition.",
    },
  ];

  return (
    <section className="bg-[#F8F8F8] py-20">
      <div className="max-w-[1400px] mx-auto px-6">
        <h2
          className="text-center mb-16 text-[#1A3C5E]"
          style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(2rem, 4vw, 2.5rem)', fontWeight: 700 }}
        >
          Our Simple Process
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="text-center relative"
            >
              <div className="w-16 h-16 rounded-full bg-[#C9A84C] text-white font-bold text-2xl flex items-center justify-center mx-auto mb-6 relative z-10">
                {step.number}
              </div>
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-8 left-[60%] w-[80%] h-0.5 border-t-2 border-dotted border-gray-400 z-0" />
              )}
              <h3 className="font-bold text-lg mb-2 text-[#1A3C5E]">{step.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{step.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CTABanner() {
  return (
    <section className="bg-[#1A3C5E] py-20">
      <div className="max-w-[1400px] mx-auto px-6 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-white mb-4"
          style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(2rem, 4vw, 2.5rem)', fontWeight: 700 }}
        >
          Ready to Get Started?
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-gray-300 mb-8 text-lg"
        >
          Talk to our experts today — no obligation, free consultation.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <Link
            to="/contact"
            className="inline-block px-12 py-4 bg-[#C9A84C] text-white font-semibold rounded-md hover:bg-[#B89840] transition-colors"
            style={{ height: '56px', lineHeight: '56px', padding: '0 3rem' }}
          >
            Contact Us Now
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
