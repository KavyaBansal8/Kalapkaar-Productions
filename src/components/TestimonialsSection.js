'use client';
// components/TestimonialsSection.js
import React from 'react';

const TestimonialsSection = () => {
  // Testimonial data
  const testimonials = [
    {
      id: 1,
      name: "Priya Sharma",
      position: "Film Director",
      text: "Kalapkaar Productions delivered exceptional quality that exceeded our expectations. Their attention to detail and creative vision transformed our project into something truly memorable."
    },
    {
      id: 2,
      name: "Raj Mehta",
      position: "Production Manager",
      text: "Working with the Kalapkaar team was a seamless experience from start to finish. Their professionalism and artistic expertise are unmatched in the industry."
    },
    {
      id: 3,
      name: "Ananya Patel",
      position: "Creative Director",
      text: "The level of craftsmanship that Kalapkaar brings to each project is truly remarkable. They don't just meet expectations - they consistently redefine what's possible."
    }
  ];

  return (
    <section 
      className="py-12 px-6 w-full min-h-screen flex items-center" 
      style={{ backgroundColor: '#2D1E0F', color: '#E6C78C' }}
    >
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-[#DBAE67]">
            What Our Clients Say
          </h2>
          <div className="w-24 h-[3px] bg-[#DBAE67] mx-auto"></div>
        </div>
        
        {/* Responsive Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map(testimonial => (
            <div 
              key={testimonial.id} 
              className="p-6 md:p-8 rounded-lg transition-transform duration-300 hover:scale-105"
              style={{ 
                background: 'linear-gradient(145deg, #352412, #1D1208)',
                boxShadow: '0 10px 30px rgba(0,0,0,0.3), 0 1px 3px rgba(219,174,103,0.2), 0 1px 0 rgba(219,174,103,0.02) inset'
              }}
            >
              {/* Decorative element */}
              <div className="mb-4 flex justify-center">
                <div className="h-12 w-12 relative">
                  <div className="absolute inset-0 rounded-full bg-gradient-to-b from-[#DBAE67] to-[#8C6D3F]"></div>
                  <div className="absolute inset-3 rounded-full bg-yellow-100 opacity-20"></div>
                </div>
              </div>
              
              <p className="text-base md:text-lg italic mb-4 text-center text-[#D3BF9C]">
                {testimonial.text}
              </p>
              
              <div className="text-center">
                <h3 className="font-bold text-lg md:text-xl text-[#DBAE67]">
                  {testimonial.name}
                </h3>
                <p className="text-sm opacity-80">{testimonial.position}</p>
              </div>
              
              {/* Decorative leaf elements */}
              <div className="flex justify-center mt-4">
                <div className="flex space-x-1">
                  {[1, 2, 3, 4, 5].map(leaf => (
                    <svg key={leaf} width="14" height="14" viewBox="0 0 24 24" fill="#DBAE67" className="opacity-90">
                      <path d="M12,6.47L19.76,3L16.29,10.76L12,6.47M8.23,10.76L4.76,3L12.53,6.47L8.23,10.76M10.76,16L3,19.76L6.47,12L10.76,16M16,10.76L20.24,3L17.53,10.76L16,10.76M6.47,16.29L3,4.76L10.76,8.23L6.47,16.29M16.29,16.29L13.24,23L9.76,16.29L16.29,16.29M10.76,8.23L3,4.76L16.29,7.53L10.76,8.23M12,16L7.53,23L10.76,16L12,16M16.29,7.53L23,4.76L17.53,15.24L16.29,7.53Z" />
                    </svg>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
