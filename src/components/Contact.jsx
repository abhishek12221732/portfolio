import { motion } from 'framer-motion';
import { FiMail, FiGithub, FiLinkedin, FiSend, FiMapPin } from 'react-icons/fi';
import { useState } from 'react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [result, setResult] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setResult('');
    
    try {
      const formDataToSend = new FormData(e.target);
      formDataToSend.append("access_key", "ba8c429f-6268-4bf6-afc4-f864215a2ffb");

      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formDataToSend
      });

      const data = await response.json();
      
      if (data.success) {
        setResult('success');
        setFormData({ name: '', email: '', message: '' });
        
        // Reset success message after 5 seconds
        setTimeout(() => {
          setResult('');
        }, 5000);
      } else {
        setResult('error');
      }
    } catch (error) {
      console.error('Error submitting form:', error);
      setResult('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const contactMethods = [
    {
      icon: <FiMail className="text-[#4a9eff]" size={24} />,
      title: 'Email',
      value: 'abhishek91272@gmail.com',
      link: 'mailto:abhishek91272@gmail.com'
    },
    {
      icon: <FiGithub className="text-[#3d9991]" size={24} />,
      title: 'GitHub',
      value: '@abhishek12221732',
      link: 'https://github.com/abhishek12221732'
    },
    {
      icon: <FiLinkedin className="text-[#d4af37]" size={24} />,
      title: 'LinkedIn',
      value: 'Abhishek Kumar Yadav',
      link: 'https://www.linkedin.com/in/abhishekkumar1732/'
    },
    {
      icon: <FiMapPin className="text-[#8b7fd8]" size={24} />,
      title: 'Location',
      value: 'Punjab, India',
      link: null
    }
  ];

  return (
    <section id="contact" className="relative py-32 px-6 bg-gradient-to-b from-[#0a0a0a] to-[#121212] overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 pattern-dots opacity-10"></div>
      
      <div className="container mx-auto max-w-6xl relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 gradient-text">
            Get In Touch
          </h2>
          <p className="text-[#808080] text-lg max-w-2xl mx-auto">
            Have a project in mind? Want to collaborate? Or just want to chat about tech, design, or systems? 
            I'm always open to interesting conversations.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <div className="card">
              <h3 className="text-2xl font-bold text-[#e8e8e8] mb-6">Send a Message</h3>
              
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label htmlFor="name" className="block text-sm text-[#b0b0b0] mb-2">
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-[#0a0a0a] border border-[#ffffff14] rounded-lg text-[#e8e8e8] placeholder-[#808080] focus:border-[#4a9eff] focus:outline-none transition-colors"
                    placeholder="John Doe"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm text-[#b0b0b0] mb-2">
                    Your Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-[#0a0a0a] border border-[#ffffff14] rounded-lg text-[#e8e8e8] placeholder-[#808080] focus:border-[#4a9eff] focus:outline-none transition-colors"
                    placeholder="john@example.com"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm text-[#b0b0b0] mb-2">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="w-full px-4 py-3 bg-[#0a0a0a] border border-[#ffffff14] rounded-lg text-[#e8e8e8] placeholder-[#808080] focus:border-[#4a9eff] focus:outline-none transition-colors resize-none"
                    placeholder="Tell me about your project or idea..."
                  />
                </div>


                <motion.button
                  type="submit"
                  disabled={isSubmitting || result === 'success'}
                  whileHover={{ 
                    scale: 1.02,
                    backgroundColor: "rgba(74, 158, 255, 0.05)"
                  }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ 
                    type: "spring", 
                    stiffness: 400, 
                    damping: 17 
                  }}
                  className={`w-full px-6 py-3 rounded-lg font-medium flex items-center justify-center gap-2 transition-all duration-300 ${
                    (isSubmitting || result === 'success') 
                      ? 'opacity-50 cursor-not-allowed border border-[#4a9eff]/30 text-[#4a9eff]/50' 
                      : 'border border-[#4a9eff]/40 text-[#4a9eff] hover:border-[#4a9eff] hover:text-[#60b0ff]'
                  }`}
                >
                  {result === 'success' ? (
                    <>
                      <span className="text-lg">✓</span>
                      Message Sent Successfully!
                    </>
                  ) : isSubmitting ? (
                    <>
                      <FiSend className="animate-pulse" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <FiSend />
                      Send Message
                    </>
                  )}
                </motion.button>
                
                {result === 'error' && (
                  <p className="text-sm text-red-400 text-center">
                    Failed to send message. Please try again or contact me directly via email.
                  </p>
                )}
              </form>
            </div>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="card">
              <h3 className="text-2xl font-bold text-[#e8e8e8] mb-6">Contact Information</h3>
              
              <div className="space-y-4">
                {contactMethods.map((method, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="flex items-start gap-4 p-4 glass rounded-lg hover:bg-[#ffffff08] transition-colors"
                  >
                    <div className="p-3 glass rounded-lg">
                      {method.icon}
                    </div>
                    <div className="flex-1">
                      <h4 className="text-sm font-bold text-[#e8e8e8] mb-1">{method.title}</h4>
                      {method.link ? (
                        <a
                          href={method.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[#b0b0b0] hover:text-[#4a9eff] transition-colors"
                        >
                          {method.value}
                        </a>
                      ) : (
                        <p className="text-[#b0b0b0]">{method.value}</p>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Quick Links */}
            <div className="card">
              <h3 className="text-xl font-bold text-[#e8e8e8] mb-4">Quick Links</h3>
              <div className="flex flex-wrap gap-3">
                <a href="#projects" className="btn-ghost text-sm">
                  View Projects
                </a>
                <a href="#lab" className="btn-ghost text-sm">
                  Explore Lab
                </a>
                <a href="#thoughts" className="btn-ghost text-sm">
                  Read Thoughts
                </a>
              </div>
            </div>

            {/* Availability */}
            <div className="glass-strong rounded-xl p-6 border border-[#4a9eff]/20">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
                <h4 className="text-lg font-bold text-[#e8e8e8]">Currently Available</h4>
              </div>
              <p className="text-sm text-[#b0b0b0]">
                Open to full-time opportunities, freelance projects, and interesting collaborations.
              </p>
            </div>
          </motion.div>
        </div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          viewport={{ once: true }}
          className="mt-16 pt-8 border-t border-[#ffffff14] text-center"
        >
          <p className="text-[#808080] text-sm">
            © 2025 Abhishek Kumar Yadav. Built with care, designed for impact.
          </p>
          <p className="text-[#808080] text-xs mt-2">
            Made with React, Tailwind CSS, and Framer Motion
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;