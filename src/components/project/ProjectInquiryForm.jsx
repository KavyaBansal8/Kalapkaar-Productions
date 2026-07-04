// components/project/ProjectInquiryForm.jsx
"use client";

import { useState } from "react";

export default function ProjectInquiryForm({ isOpen, onClose, userId }) {
  const [formData, setFormData] = useState({
    name: "",
    contactEmail: "",
    contactPhone: "",
    enquiry: "",
    socialInstagram: "",
    socialTwitter: "",
    socialLinkedin: "",
    socialOther: "",
    bestWorkLinks: ["", "", ""],
    budget: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);

  const handleChange = e => {
    const { name, value } = e.target;

    if (name.startsWith("bestWorkLinks")) {
      const index = parseInt(name.split("[")[1].split("]")[0]);
      const newLinks = [...formData.bestWorkLinks];
      newLinks[index] = value;
      setFormData({ ...formData, bestWorkLinks: newLinks });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = async e => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    // Inside ProjectInquiryForm.jsx in the handleSubmit function
    try {
      const response = await fetch("/api/projects/inquiries", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: formData.name,
          contactDetails: {
            email: formData.contactEmail,
            phone: formData.contactPhone,
          },
          enquiry: formData.enquiry,
          socialMediaHandles: {
            instagram: formData.socialInstagram,
            twitter: formData.socialTwitter,
            linkedin: formData.socialLinkedin,
            other: formData.socialOther,
          },
          bestWorkLinks: formData.bestWorkLinks.filter(
            link => link.trim() !== ""
          ),
          budget: formData.budget,
          userId,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || "Failed to submit inquiry");
      }

      setSuccess(true);
      // Reset form after successful submission
      setFormData({
        name: "",
        contactEmail: "",
        contactPhone: "",
        enquiry: "",
        socialInstagram: "",
        socialTwitter: "",
        socialLinkedin: "",
        socialOther: "",
        bestWorkLinks: ["", "", ""],
        budget: "",
      });

      setTimeout(() => {
        onClose();
        setSuccess(false);
      }, 2000);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50 p-4">
      <div className="bg-[#2A1F14] rounded-xl border border-[#3A2A15] w-full max-w-3xl max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-semibold text-[#D6BC8A]">
              Start New Project
            </h2>
            <button
              onClick={onClose}
              className="text-[#D6BC8A] hover:text-[#E6C78C]"
              aria-label="Close"
            >
              ✕
            </button>
          </div>

          {success && (
            <div className="bg-green-900 bg-opacity-20 border border-green-800 text-green-300 p-4 rounded-md mb-6">
              Your project inquiry has been submitted successfully!
            </div>
          )}

          {error && (
            <div className="bg-red-900 bg-opacity-20 border border-red-800 text-red-300 p-4 rounded-md mb-6">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Name */}
              <div className="col-span-2 md:col-span-1">
                <label htmlFor="name" className="block text-[#E6C78C] mb-2">
                  Name*
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full p-3 bg-[#1A130A] border border-[#3A2A15] rounded-md text-[#D6BC8A] focus:outline-none focus:ring-1 focus:ring-[#D6BC8A]"
                />
              </div>

              {/* Contact Details */}
              <div className="col-span-2 md:col-span-1">
                <label
                  htmlFor="contactEmail"
                  className="block text-[#E6C78C] mb-2"
                >
                  Email*
                </label>
                <input
                  type="email"
                  id="contactEmail"
                  name="contactEmail"
                  value={formData.contactEmail}
                  onChange={handleChange}
                  required
                  className="w-full p-3 bg-[#1A130A] border border-[#3A2A15] rounded-md text-[#D6BC8A] focus:outline-none focus:ring-1 focus:ring-[#D6BC8A]"
                />
              </div>

              <div className="col-span-2 md:col-span-1">
                <label
                  htmlFor="contactPhone"
                  className="block text-[#E6C78C] mb-2"
                >
                  Phone Number
                </label>
                <input
                  type="tel"
                  id="contactPhone"
                  name="contactPhone"
                  value={formData.contactPhone}
                  onChange={handleChange}
                  className="w-full p-3 bg-[#1A130A] border border-[#3A2A15] rounded-md text-[#D6BC8A] focus:outline-none focus:ring-1 focus:ring-[#D6BC8A]"
                />
              </div>

              {/* Enquiry */}
              <div className="col-span-2">
                <label htmlFor="enquiry" className="block text-[#E6C78C] mb-2">
                  Project Enquiry*
                </label>
                <textarea
                  id="enquiry"
                  name="enquiry"
                  value={formData.enquiry}
                  onChange={handleChange}
                  required
                  rows="4"
                  className="w-full p-3 bg-[#1A130A] border border-[#3A2A15] rounded-md text-[#D6BC8A] focus:outline-none focus:ring-1 focus:ring-[#D6BC8A]"
                ></textarea>
              </div>

              {/* Social Media Handles */}
              <div className="col-span-2">
                <h3 className="text-lg font-medium text-[#E6C78C] mb-3">
                  Social Media Handles
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="socialInstagram"
                      className="block text-[#E6C78C] mb-2"
                    >
                      Instagram
                    </label>
                    <input
                      type="text"
                      id="socialInstagram"
                      name="socialInstagram"
                      value={formData.socialInstagram}
                      onChange={handleChange}
                      className="w-full p-3 bg-[#1A130A] border border-[#3A2A15] rounded-md text-[#D6BC8A] focus:outline-none focus:ring-1 focus:ring-[#D6BC8A]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="socialTwitter"
                      className="block text-[#E6C78C] mb-2"
                    >
                      Twitter
                    </label>
                    <input
                      type="text"
                      id="socialTwitter"
                      name="socialTwitter"
                      value={formData.socialTwitter}
                      onChange={handleChange}
                      className="w-full p-3 bg-[#1A130A] border border-[#3A2A15] rounded-md text-[#D6BC8A] focus:outline-none focus:ring-1 focus:ring-[#D6BC8A]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="socialLinkedin"
                      className="block text-[#E6C78C] mb-2"
                    >
                      LinkedIn
                    </label>
                    <input
                      type="text"
                      id="socialLinkedin"
                      name="socialLinkedin"
                      value={formData.socialLinkedin}
                      onChange={handleChange}
                      className="w-full p-3 bg-[#1A130A] border border-[#3A2A15] rounded-md text-[#D6BC8A] focus:outline-none focus:ring-1 focus:ring-[#D6BC8A]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="socialOther"
                      className="block text-[#E6C78C] mb-2"
                    >
                      Other
                    </label>
                    <input
                      type="text"
                      id="socialOther"
                      name="socialOther"
                      value={formData.socialOther}
                      onChange={handleChange}
                      className="w-full p-3 bg-[#1A130A] border border-[#3A2A15] rounded-md text-[#D6BC8A] focus:outline-none focus:ring-1 focus:ring-[#D6BC8A]"
                    />
                  </div>
                </div>
              </div>

              {/* Best Work Links */}
              <div className="col-span-2">
                <h3 className="text-lg font-medium text-[#E6C78C] mb-3">
                  Links to Your Best Work
                </h3>
                {formData.bestWorkLinks.map((link, index) => (
                  <div key={index} className="mb-3">
                    <label
                      htmlFor={`bestWorkLinks[${index}]`}
                      className="block text-[#E6C78C] mb-2"
                    >
                      Link {index + 1}
                    </label>
                    <input
                      type="url"
                      id={`bestWorkLinks[${index}]`}
                      name={`bestWorkLinks[${index}]`}
                      value={link}
                      onChange={handleChange}
                      placeholder="https://"
                      className="w-full p-3 bg-[#1A130A] border border-[#3A2A15] rounded-md text-[#D6BC8A] focus:outline-none focus:ring-1 focus:ring-[#D6BC8A]"
                    />
                  </div>
                ))}
              </div>

              {/* Budget */}
              <div className="col-span-2">
                <label htmlFor="budget" className="block text-[#E6C78C] mb-2">
                  Project Budget*
                </label>
                <select
                  id="budget"
                  name="budget"
                  value={formData.budget}
                  onChange={handleChange}
                  required
                  className="w-full p-3 bg-[#1A130A] border border-[#3A2A15] rounded-md text-[#D6BC8A] focus:outline-none focus:ring-1 focus:ring-[#D6BC8A]"
                >
                  <option value="">Select budget range</option>
                  <option value="Under $1,000">Under $1,000</option>
                  <option value="$1,000 - $5,000">$1,000 - $5,000</option>
                  <option value="$5,000 - $10,000">$5,000 - $10,000</option>
                  <option value="$10,000 - $20,000">$10,000 - $20,000</option>
                  <option value="$20,000+">$20,000+</option>
                </select>
              </div>
            </div>

            <div className="flex justify-end mt-8">
              <button
                type="button"
                onClick={onClose}
                className="px-6 py-3 rounded-md text-[#D6BC8A] hover:bg-[#3A2A15] border border-[#3A2A15] mr-4"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isSubmitting}
                className="px-6 py-3 bg-[#3A2A15] rounded-md text-[#D6BC8A] hover:bg-[#4A3A25] border border-[#D6BC8A]"
              >
                {isSubmitting ? "Submitting..." : "Submit Project Inquiry"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
