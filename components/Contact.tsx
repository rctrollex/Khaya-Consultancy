import React from 'react';
import { 
  FaEnvelope, 
  FaPhone, 
  FaWhatsapp, 
  FaClock, 
  FaFacebook, 
  FaTwitter, 
  FaLinkedin,
  FaInstagram
} from 'react-icons/fa';
import { FaXTwitter } from "react-icons/fa6";

// Define the contact details outside the component for clean data management
const contactDetails = [
  { 
    icon: FaEnvelope, 
    title: 'Email Us', 
    detail: 'contact@khayaconsultancy.com', 
    link: 'mailto:contact@khayaconsultancy.com' 
  },
  { 
    icon: FaPhone, 
    title: 'Call Us', 
    detail: '+1 (555) 123-4567', 
    link: 'tel:+15551234567' 
  },
  { 
    icon: FaWhatsapp, 
    title: 'WhatsApp Chat', 
    detail: '+1 (555) 890-1234', 
    link: 'https://wa.me/15558901234' 
  },
];

const socialLinks = [
  { icon: FaLinkedin, link: '#', name: 'LinkedIn', color: 'text-[#0A66C2]' },
  { icon: FaFacebook, link: '#', name: 'Facebook', color: 'text-[#1877F2]' },
  { icon: FaXTwitter, link: '#', name: 'Twitter', color: 'text-black' },
  { icon: FaInstagram, link: '#', name: 'Instagram', color: 'text-pink-600' },
];

export default function ContactSection() {
  return (
    <section className="py-20 bg-[#F8FBFF] font-sans">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">

        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-extrabold text-[#2D2D2D] mb-4">
            Get In Touch
          </h2>
          <p className="text-gray-500 text-lg">
            We're ready to answer your questions and help your business thrive.
          </p>
        </div>

        {/* Contact Channels Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {contactDetails.map((item, index) => (
            <a 
              key={index}
              href={item.link}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white p-8 rounded-xl shadow-lg border border-gray-100 flex flex-col items-center text-center transition-transform duration-300 hover:scale-[1.03] hover:shadow-xl"
            >
              <div className="text-3xl text-white bg-blue-600 p-3 rounded-full mb-4 shadow-md">
                <item.icon />
              </div>
              <h3 className="text-xl font-bold text-[#2D2D2D] mb-2">{item.title}</h3>
              <p className="text-gray-600 text-sm font-medium">{item.detail}</p>
            </a>
          ))}
        </div>
        
        {/* Separator */}
        <hr className="border-gray-200 mb-16" />

        {/* Business Hours & Social Media */}
        <div className="flex flex-col lg:flex-row justify-between items-center gap-12 text-center lg:text-left">
          
          {/* Business Hours */}
          <div className="lg:w-1/3">
            <h3 className="text-2xl font-bold text-[#2D2D2D] mb-4 flex items-center justify-center lg:justify-start gap-3">
              <FaClock className="text-blue-700" />
              Business Hours
            </h3>
            <div className="text-gray-600 space-y-2">
              <p>Monday - Friday: <span className="font-semibold">9:00 AM – 5:00 PM</span></p>
              <p>Saturday: <span className="font-semibold">9:00 AM – 1:00 PM</span></p>
              <p>Sunday: <span className="font-semibold text-red-500">Closed</span></p>
            </div>
          </div>
          
          {/* Social Media Links */}
          <div className="lg:w-2/3 flex justify-center lg:justify-end flex-col">
            <h3 className="text-2xl font-bold text-[#2D2D2D] mb-6 justify-center lg:justify-end flex">
              Connect With Us
            </h3>
            <div className="flex justify-center lg:justify-end space-x-6">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Visit our ${social.name} page`}
                  className={`text-4xl ${social.color} hover:text-opacity-80 transition-opacity duration-300 transform hover:scale-110`}
                >
                  <social.icon />
                </a>
              ))}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}