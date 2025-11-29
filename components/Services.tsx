import React from 'react';
import { 
  FaFileContract, 
  FaCalculator, 
  FaClipboardCheck, 
  FaBalanceScale, 
  FaChartLine, 
  FaFileInvoiceDollar,
  FaArrowRight
} from 'react-icons/fa';

export default function Services() {
  const services = [
    {
      title: "Company Secretarial Services",
      description: "We ensure your corporate governance is seamless and compliant, handling all statutory filings, board resolutions, and regulatory requirements with precision.",
      icon: <FaFileContract />,
    },
    {
      title: "Accounting & Bookkeeping",
      description: "Keep your financials accurate and transparent with our expert bookkeeping and accounting services, providing you with real-time insights for better decision-making.",
      icon: <FaCalculator />,
    },
    {
      title: "Audit & Assurance Services",
      description: "Independent and thorough audit services that provide stakeholders with confidence in your financial statements and internal controls.",
      icon: <FaClipboardCheck />,
    },
    {
      title: "Corporate Compliance & Filing",
      description: "Stay ahead of regulatory deadlines with our comprehensive compliance management, ensuring your business meets all legal obligations on time, every time.",
      icon: <FaBalanceScale />,
    },
    {
      title: "Business Advisory",
      description: "Strategic guidance to help your business grow, optimize operations, and navigate complex financial decisions with expert advice tailored to your goals.",
      icon: <FaChartLine />,
    },
    {
      title: "Financial Reporting",
      description: "Clear, comprehensive financial reports that provide actionable insights into your business performance, helping you make informed strategic decisions.",
      icon: <FaFileInvoiceDollar />,
    }
  ];

  return (
    <section className="py-20 bg-white font-sans text-gray-900">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        
        {/* Header Section */}
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-extrabold text-[#2D2D2D] mb-4">
            What We Do
          </h2>
          <p className="text-gray-500 text-lg">
            Comprehensive solutions tailored to your business needs — from compliance to growth strategy
          </p>
        </div>

        {/* Grid Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {services.map((service, index) => (
            <div 
              key={index} 
              className="bg-[#F4F9FD] rounded-xl p-8 hover:shadow-lg transition-shadow duration-300 ease-in-out group"
            >
              {/* Icon Container */}
              <div className="w-12 h-12 bg-gradient-to-r from-blue-300 to-cyan-600  rounded-lg flex items-center justify-center text-white text-xl mb-6 shadow-sm group-hover:scale-110 transition-transform duration-300">
                {service.icon}
              </div>
              
              {/* Content */}
              <h3 className="text-xl font-bold text-[#2D2D2D] mb-3">
                {service.title}
              </h3>
              <p className="text-gray-500 leading-relaxed text-sm">
                {service.description}
              </p>
            </div>
          ))}
        </div>

        {/* Button Section */}
        <div className="flex justify-center">
          <button className="bg-blue-500 hover:bg-blue-700 text-white font-semibold py-3 px-8 rounded-md transition-colors duration-300 flex items-center gap-2 shadow-md">
            View All Services
            <FaArrowRight className="text-sm" />
          </button>
        </div>

      </div>
    </section>
  );
}