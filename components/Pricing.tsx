import React from 'react';
import { 
  FaCheckCircle, 
  FaBriefcase, 
  FaShieldAlt, 
  FaHeadset 
} from 'react-icons/fa';

export default function Pricing() {
  const plans = [
    {
      name: "Basic Package",
      description: "Perfect for startups and small businesses",
      price: "99",
      features: [
        "Company registration support",
        "Monthly bookkeeping",
        "Basic tax filing",
        "Email support"
      ],
      isPopular: false,
      buttonText: "Request Quote"
    },
    {
      name: "Standard Package",
      description: "Ideal for growing businesses",
      price: "299",
      features: [
        "Everything in Basic",
        "Management accounts",
        "Compliance updates",
        "Payroll support",
        "Quarterly reviews"
      ],
      isPopular: true, // This triggers the highlighted style
      buttonText: "Request Quote"
    },
    {
      name: "Premium Package",
      description: "Comprehensive solution for enterprises",
      price: "599",
      features: [
        "Full accounting services",
        "Audit preparation",
        "Secretarial services",
        "Monthly financial statements",
        "Priority support",
        "Dedicated account manager"
      ],
      isPopular: false,
      buttonText: "Request Quote"
    }
  ];

  return (
    <section className="py-24 bg-white font-sans relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-block px-4 py-1 rounded-full bg-[#EAF6FF] text-[#5CABEB] text-xs font-bold tracking-wider mb-4 uppercase">
            Pricing Plans
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-[#2D2D2D] mb-4">
            Choose the Right Package for Your Business
          </h2>
          <p className="text-gray-500 text-lg">
            Transparent pricing designed to match your needs — from startups to established enterprises
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center mb-16">
          {plans.map((plan, index) => (
            <div 
              key={index}
              className={`relative rounded-2xl p-8 transition-all duration-300 transform hover:-translate-y-2
                ${plan.isPopular 
                  ? 'bg-gradient-to-b from-cyan-500 to-blue-600   shadow-2xl scale-105 z-10' 
                  : 'bg-[#F8FBFF] text-[#2D2D2D] border border-gray-100 shadow-lg hover:shadow-xl'
                }`}
            >
              {/* Popular Badge */}
              {plan.isPopular && (
                <div className="absolute -top-5 left-1/2 transform -translate-x-1/2 bg-[#FFD700] text-black text-xs font-bold px-6 py-2 rounded-full shadow-md uppercase tracking-wide">
                  Most Popular
                </div>
              )}

              {/* Card Header */}
              <div className="mb-6">
                <h3 className={`text-2xl font-bold mb-2 ${plan.isPopular ? 'text-white' : 'text-[#2D2D2D]'}`}>
                  {plan.name}
                </h3>
                <p className={`text-sm mb-6 ${plan.isPopular ? 'text-blue-50' : 'text-gray-500'}`}>
                  {plan.description}
                </p>
                <div className="flex items-baseline">
                  <span className={`text-lg font-medium mr-1 ${plan.isPopular ? 'text-blue-100' : 'text-[#5CABEB]'}`}>From</span>
                  <span className="text-4xl font-extrabold tracking-tight">${plan.price}</span>
                  <span className={`text-sm ml-1 ${plan.isPopular ? 'text-blue-100' : 'text-gray-400'}`}>/month</span>
                </div>
              </div>

              {/* Features List */}
              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center gap-3">
                    <FaCheckCircle className={`flex-shrink-0 text-lg ${plan.isPopular ? 'text-white' : 'text-[#65C466]'}`} />
                    <span className={`text-sm ${plan.isPopular ? 'text-blue-50' : 'text-gray-600'}`}>
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              {/* Button */}
              <button className={`w-full py-3 px-6 rounded-lg font-bold transition-colors duration-300
                ${plan.isPopular 
                  ? 'bg-white text-blue-700 hover:bg-gray-50 shadow-md' 
                  : 'bg-white border-2 border-[#5CABEB] text-[#5CABEB] hover:bg-[#5CABEB] hover:text-white'
                }`}
              >
                {plan.buttonText}
              </button>
            </div>
          ))}
        </div>

        {/* Custom Solutions Banner */}
        <div className="bg-[#EAF6FF] rounded-2xl p-8 md:p-10 flex flex-col md:flex-row items-center justify-between gap-6 shadow-sm border border-blue-100">
          <div className="flex items-start gap-5">
            <div className="hidden md:flex bg-blue-500 text-white p-4 rounded-full text-xl shadow-md">
              <FaBriefcase />
            </div>
            <div>
              <h4 className="text-xl font-bold text-[#2D2D2D] mb-2">Need Custom Solutions?</h4>
              <p className="text-gray-600">
                Custom pricing available for audit & corporate clients with unique requirements.
              </p>
            </div>
          </div>
          <button className="bg-blue-500 hover:bg-blue-700 text-white font-semibold py-3 px-8 rounded-lg transition-all duration-300 shadow-md whitespace-nowrap">
            Contact Us
          </button>
        </div>

        {/* Trust Signals Footer */}
        <div className="mt-12 flex flex-wrap justify-center gap-6 md:gap-12 text-sm text-gray-500">
          <div className="flex items-center gap-2">
            <FaShieldAlt className="text-[#65C466]" />
            <span>Secure data handling</span>
          </div>
          <div className="flex items-center gap-2">
            <FaCheckCircle className="text-[#5CABEB]" />
            <span>No hidden fees</span>
          </div>
          <div className="flex items-center gap-2">
            <FaHeadset className="text-[#509C9C]" />
            <span>Flexible contracts</span>
          </div>
        </div>

      </div>
    </section>
  );
}