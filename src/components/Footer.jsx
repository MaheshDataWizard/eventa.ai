import React from "react";
import assets from "../assets/assets";
import { motion } from "motion/react";

const Footer = ({ theme, photographerInfo }) => {
  // Default photographer info if not provided
  const photographer = photographerInfo || {
    name: "Eventa.ai Photography",
    email: "contact@eventa.ai",
    phone: "+91 9876543210",
    socialMedia: {
      facebook: "https://facebook.com",
      instagram: "https://instagram.com",
      linkedin: "https://linkedin.com",
      twitter: "https://twitter.com",
    },
  };

  return (
    <motion.footer
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true }}
      className="bg-gray-50 dark:bg-gray-900 pt-16 sm:pt-20 mt-20 sm:mt-40 px-4 sm:px-12 lg:px-24 xl:px-40"
    >
      <div className="max-w-7xl mx-auto">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-12 mb-12">
          {/* Brand Section */}
          <motion.div
            initial={{ opacity: 0, y: -30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            <h2 className="text-2xl font-bold text-black dark:text-white">
              eventa.<span className="text-primary">ai</span>
            </h2>
            <p className="text-sm text-gray-600 dark:text-gray-400 max-w-md">
              The ultimate platform for photographers to showcase and sell their event photos.
              Create beautiful galleries, share with clients, and get paid seamlessly.
            </p>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: -30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            <h3 className="text-lg font-semibold text-black dark:text-white">Quick Links</h3>
            <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
              <li>
                <a href="#hero" className="hover:text-primary transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#contact-us" className="hover:text-primary transition-colors">
                  Contact Us
                </a>
              </li>
              <li>
                <a href="/dashboard" className="hover:text-primary transition-colors">
                  Dashboard
                </a>
              </li>
            </ul>
          </motion.div>

          {/* Photographer Info */}
          <motion.div
            initial={{ opacity: 0, y: -30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            <h3 className="text-lg font-semibold text-black dark:text-white">Photographer</h3>
            <div className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
              <p className="font-medium text-gray-900 dark:text-white">{photographer.name}</p>
              <p>
                <a href={`mailto:${photographer.email}`} className="hover:text-primary transition-colors">
                  {photographer.email}
                </a>
              </p>
              {photographer.phone && (
                <p>
                  <a href={`tel:${photographer.phone}`} className="hover:text-primary transition-colors">
                    {photographer.phone}
                  </a>
                </p>
              )}
            </div>
          </motion.div>

          {/* Social Media */}
          <motion.div
            initial={{ opacity: 0, y: -30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            <h3 className="text-lg font-semibold text-black dark:text-white">Connect With Us</h3>
            <div className="flex items-center gap-4">
              <a
                href={photographer.socialMedia?.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-gray-200 dark:bg-gray-800 flex items-center justify-center hover:bg-primary hover:scale-110 transition-all"
                aria-label="Facebook"
              >
                <img src={assets.facebook_icon} alt="Facebook" className="w-5 h-5" />
              </a>
              <a
                href={photographer.socialMedia?.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-gray-200 dark:bg-gray-800 flex items-center justify-center hover:bg-primary hover:scale-110 transition-all"
                aria-label="Instagram"
              >
                <img src={assets.instagram_icon} alt="Instagram" className="w-5 h-5" />
              </a>
              <a
                href={photographer.socialMedia?.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-gray-200 dark:bg-gray-800 flex items-center justify-center hover:bg-primary hover:scale-110 transition-all"
                aria-label="LinkedIn"
              >
                <img src={assets.linkedin_icon} alt="LinkedIn" className="w-5 h-5" />
              </a>
              <a
                href={photographer.socialMedia?.twitter}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-gray-200 dark:bg-gray-800 flex items-center justify-center hover:bg-primary hover:scale-110 transition-all"
                aria-label="Twitter"
              >
                <img src={assets.twitter_icon} alt="Twitter" className="w-5 h-5" />
              </a>
            </div>
          </motion.div>
        </div>

        {/* Divider */}
        <hr className="border-gray-300 dark:border-gray-700 my-8" />

        {/* Footer Bottom */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          viewport={{ once: true }}
          className="pb-8 text-sm text-gray-500 dark:text-gray-400 flex flex-col sm:flex-row justify-between items-center gap-4"
        >
          <p>© {new Date().getFullYear()} eventa.ai | All rights reserved.</p>
          <p className="text-xs">
            Made with ❤️ for photographers
          </p>
        </motion.div>
      </div>
    </motion.footer>
  );
};

export default Footer;
