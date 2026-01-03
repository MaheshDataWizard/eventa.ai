import React from "react";
import assets from "../assets/assets";
import { motion } from "motion/react";

const Footer = ({ 
  photographerInfo, 
  className = "",
  showSocial = true,
  dashboardMode = false 
}) => {
  // Default photographer info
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
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true }}
      className={`pt-8 pb-6 border-t border-gray-200 dark:border-gray-800 w-full ${className}`}
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 lg:gap-12">
          
          {/* Brand Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            viewport={{ once: true }}
            className="lg:col-span-1 space-y-4 col-span-1"
          >
            <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">
              eventa.<span className="text-primary">ai</span>
            </h2>
            <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 max-w-sm leading-relaxed">
              {dashboardMode 
                ? "Manage your events, payments, and settings seamlessly. Your photography business, organized."
                : "The ultimate platform for photographers to showcase and sell their event photos. Create beautiful galleries, share with clients, and get paid seamlessly."
              }
            </p>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.2 }}
            viewport={{ once: true }}
            className="lg:col-span-1 space-y-4 col-span-1"
          >
            <h3 className="text-base sm:text-lg font-semibold text-gray-900 dark:text-white">
              Quick Links
            </h3>
            <ul className="space-y-2 text-xs sm:text-sm text-gray-600 dark:text-gray-400">
              <li>
                <a 
                  href="/dashboard" 
                  className="hover:text-primary transition-colors font-medium"
                >
                  Dashboard
                </a>
              </li>
              <li>
                <a 
                  href="/dashboard?tab=events" 
                  className="hover:text-primary transition-colors"
                >
                  Events
                </a>
              </li>
              <li>
                <a 
                  href="/dashboard?tab=payments" 
                  className="hover:text-primary transition-colors"
                >
                  Payments
                </a>
              </li>
            </ul>
          </motion.div>

          {/* Account Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.3 }}
            viewport={{ once: true }}
            className="space-y-4 col-span-1 lg:col-span-1"
          >
            <h3 className="text-base sm:text-lg font-semibold text-gray-900 dark:text-white">
              Account
            </h3>
            <div className="space-y-2 text-xs sm:text-sm text-gray-600 dark:text-gray-400">
              <p className="font-medium text-gray-900 dark:text-white">
                {photographer.name}
              </p>
              <p>
                <a 
                  href={`mailto:${photographer.email}`} 
                  className="hover:text-primary transition-colors break-all"
                >
                  {photographer.email}
                </a>
              </p>
            </div>
          </motion.div>

          {/* Social Media */}
          {showSocial && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.4 }}
              viewport={{ once: true }}
              className="lg:col-span-1 space-y-4 col-span-1 flex flex-col"
            >
              <h3 className="text-base font-semibold text-gray-900 dark:text-white">
                Connect
              </h3>
              <div className="flex items-center gap-3">
                <a
                  href={photographer.socialMedia?.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-gray-200 dark:bg-gray-800 flex items-center justify-center hover:bg-primary hover:scale-110 transition-all shadow-sm hover:shadow-md"
                  aria-label="Facebook"
                >
                  <img src={assets.facebook_icon} alt="Facebook" className="w-5 h-5" />
                </a>
                <a
                  href={photographer.socialMedia?.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-gray-200 dark:bg-gray-800 flex items-center justify-center hover:bg-primary hover:scale-110 transition-all shadow-sm hover:shadow-md"
                  aria-label="Instagram"
                >
                  <img src={assets.instagram_icon} alt="Instagram" className="w-5 h-5" />
                </a>
                <a
                  href={photographer.socialMedia?.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-gray-200 dark:bg-gray-800 flex items-center justify-center hover:bg-primary hover:scale-110 transition-all shadow-sm hover:shadow-md"
                  aria-label="LinkedIn"
                >
                  <img src={assets.linkedin_icon} alt="LinkedIn" className="w-5 h-5" />
                </a>
                <a
                  href={photographer.socialMedia?.twitter}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-gray-200 dark:bg-gray-800 flex items-center justify-center hover:bg-primary hover:scale-110 transition-all shadow-sm hover:shadow-md"
                  aria-label="Twitter"
                >
                  <img src={assets.twitter_icon} alt="Twitter" className="w-5 h-5" />
                </a>
              </div>
            </motion.div>
          )}
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-200 dark:border-gray-700 mt-6 pt-4 flex flex-col sm:flex-row justify-between items-center gap-3 text-xs text-gray-500 dark:text-gray-400">
          <p>© {new Date().getFullYear()} eventa.ai | All rights reserved.</p>
          <p className="text-xs">Made with ❤️ for photographers</p>
        </div>
      </div>
    </motion.footer>
  );
};

export default Footer;
