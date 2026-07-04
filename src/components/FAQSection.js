'use client';
// components/KalapkaarFAQSection.js
import { useState } from 'react';

const FAQSection = () => {
  const faqData = [
    {
      id: 1,
      question: "What services does Kalapkaar Productions offer?",
      answer: "Kalapkaar Productions offers a comprehensive range of production services including film production, music video production, corporate video production, commercial production, and post-production services. Our team specializes in bringing creative visions to life with exceptional quality and artistic direction."
    },
    {
      id: 2,
      question: "How do I begin a project with Kalapkaar Productions?",
      answer: "Starting a project with us is simple. Contact us through our website or call our office to schedule an initial consultation. During this meeting, we'll discuss your vision, goals, budget, and timeline. Our team will then develop a customized proposal tailored to your specific needs."
    },
    {
      id: 3,
      question: "What is your typical production timeline?",
      answer: "Production timelines vary depending on the scope and complexity of each project. A standard project typically includes pre-production (2-4 weeks), production (1-2 weeks), and post-production (3-6 weeks). During our initial consultation, we'll provide a detailed timeline specific to your project requirements."
    },
    {
      id: 4,
      question: "Does Kalapkaar Productions work with clients internationally?",
      answer: "Yes, we work with clients globally and have experience managing productions across different countries and cultures. Our team is equipped to handle international logistics, cultural considerations, and can adapt to various time zones to ensure seamless collaboration regardless of location."
    },
    {
      id: 5,
      question: "What makes Kalapkaar Productions different from other production companies?",
      answer: "What sets us apart is our unique blend of artistic vision and technical excellence. We approach each project with a commitment to craftsmanship and storytelling. Our team combines traditional filmmaking techniques with cutting-edge technology to create visually stunning and emotionally impactful content that resonates with audiences."
    }
  ];

  const [activeIndex, setActiveIndex] = useState(null);

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="py-16 w-full pt-24 min-h-screen px-4 md:px-8 lg:px-16" style={{ backgroundColor: '#26180A', color: '#E6C78C' }}>
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-5" style={{ color: '#DBAE67' }}>Frequently Asked Questions</h2>
          <div className="relative w-32 h-2 mx-auto">
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-yellow-400 to-transparent"></div>
          </div>
          <p className="text-lg mt-6 max-w-2xl mx-auto" style={{ color: '#D3BF9C' }}>
            Find answers to common questions about our services and process. If you need more information, our team is always ready to assist you.
          </p>
        </div>
        
        <div className="space-y-5">
          {faqData.map((faq, index) => (
            <div 
              key={faq.id}
              className="overflow-hidden transition-all duration-300 rounded-lg p-4 md:p-5"
              style={{ background: 'linear-gradient(145deg, #352412, #1D1208)', boxShadow: '0 4px 20px rgba(0,0,0,0.3)' }}
            >
              <button
                className="w-full text-left flex justify-between items-center focus:outline-none"
                onClick={() => toggleFAQ(index)}
              >
                <span className="text-base md:text-lg font-medium" style={{ color: '#DBAE67' }}>{faq.question}</span>
                <div className="relative h-8 w-8 flex items-center justify-center">
                  <div 
                    className={`w-6 h-0.5 bg-yellow-400 absolute transition-transform duration-300 ${
                      activeIndex === index ? 'rotate-0' : 'rotate-90'
                    }`}
                    style={{ backgroundColor: '#DBAE67' }}
                  ></div>
                  <div className="w-6 h-0.5 absolute" style={{ backgroundColor: '#DBAE67' }}></div>
                </div>
              </button>
              <div 
                className={`px-5 overflow-hidden transition-all duration-300 ${
                  activeIndex === index ? 'max-h-96 pb-5' : 'max-h-0'
                }`}
              >
                <p className="text-sm md:text-base" style={{ color: '#D3BF9C' }}>{faq.answer}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
