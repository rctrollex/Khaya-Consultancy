import React from 'react';
import { 
  FaAward, 
  FaCheckDouble, 
  FaComments, 
  FaCogs 
} from 'react-icons/fa';

export default function WhyChooseUs() {
  const features = [
    {
      title: "Trusted Expertise & Professionalism",
      description: "Our certified and experienced consultants bring years of industry knowledge to ensure your business receives the highest standard of service.",
      icon: <FaAward />,
    },
    {
      title: "Accuracy & Compliance Guaranteed",
      description: "We keep your business filings and accounting spotless, ensuring full regulatory compliance and eliminating costly errors or penalties.",
      icon: <FaCheckDouble />,
    },
    {
      title: "Transparent & Client-Focused Service",
      description: "Clear communication and dedicated support mean you're always informed and confident in our partnership with your business.",
      icon: <FaComments />,
    },
    {
      title: "Customized Solutions for Every Business",
      description: "Whether you're an SME or a large corporation, we tailor our services to match your unique needs and growth objectives.",
      icon: <FaCogs />,
    }
  ];

  return (
    // Background gradient matches the subtle blue glow in your reference image
    <section className="py-24 bg-gradient-to-br from-[#EAF6FF] to-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        
        <div className="flex flex-col lg:flex-row items-center gap-16">
          
          {/* Left Side: Image */}
          {/* Note: In a real project, replace the src with your local image path */}
          <div className="w-full lg:w-1/2 relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl transform transition-transform duration-500 hover:scale-[1.01]">
              <img 
                src="/image3.jpeg" 
                alt="Consultancy team meeting" 
                className="w-full h-full object-cover"
              />
              {/* Optional: Subtle overlay to blend image better if needed */}
              <div className="absolute inset-0 bg-blue-900/10 mix-blend-multiply"></div>
            </div>
            
            {/* Decorative decorative element behind image (optional for flair) */}
            <div className="absolute -z-10 top-[-20px] left-[-20px] w-full h-full border-2 border-[#509C9C]/20 rounded-2xl hidden lg:block"></div>
          </div>

          {/* Right Side: Content */}
          <div className="w-full lg:w-1/2">
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#2D2D2D] mb-6 leading-tight">
              Why Choose Khaya Consultancy
            </h2>
            
            <p className="text-gray-500 text-lg mb-10 leading-relaxed">
              We go beyond traditional accounting — delivering personalized, professional services that give you peace of mind and time to focus on growing your business.
            </p>

            <div className="space-y-8">
              {features.map((feature, index) => (
                <div key={index} className="flex items-start group">
                  {/* Icon Box */}
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 rounded-lg bg-gradient-to-r from-blue-300 to-cyan-600 flex items-center justify-center text-white text-xl shadow-md transform transition-transform duration-300 group-hover:rotate-6">
                      {feature.icon}
                    </div>
                  </div>
                  
                  {/* Text Content */}
                  <div className="ml-6">
                    <h3 className="text-lg font-bold text-[#2D2D2D] mb-2 group-hover:text-blue-600 transition-colors duration-300">
                      {feature.title}
                    </h3>
                    <p className="text-gray-500 text-sm leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}