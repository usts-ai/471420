import React from 'react';
import { motion } from 'framer-motion';

const Footer: React.FC = () => {
  const socialLinks = [
    { name: 'Facebook', icon: '📘' },
    { name: 'Twitter', icon: '🐦' },
    { name: 'Instagram', icon: '📷' },
    { name: 'YouTube', icon: '▶️' },
  ];

  const footerLinks = {
    Apprendre: ['Modules', 'Leçons', 'Vocabulaire', 'Grammaire'],
    Pratique: ['Quiz', 'Examens blancs', 'IA Interactive', 'Exercices'],
    Ressources: ['Blog', 'Guide', 'FAQ', 'Support'],
    Légal: ['Mentions légales', 'CGU', 'Confidentialité', 'Cookies'],
  };

  return (
    <footer className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white mt-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="mb-6"
            >
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-[#87CEFA] to-[#66BB6A] rounded-lg flex items-center justify-center">
                  <span className="text-white text-2xl font-bold">ع</span>
                </div>
                <span className="text-2xl font-bold bg-gradient-to-r from-[#87CEFA] to-[#66BB6A] bg-clip-text text-transparent">
                  Arabe Débutants
                </span>
              </div>
              <p className="text-gray-400 mb-4">
                Votre plateforme d'apprentissage de l'arabe pour débutants. 
                Maîtrisez la langue avec des modules interactifs, une IA conversationnelle 
                et des quiz personnalisés.
              </p>
              <div className="flex space-x-4">
                {socialLinks.map((social, index) => (
                  <motion.button
                    key={social.name}
                    type="button"
                    initial={{ opacity: 0, scale: 0 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1, duration: 0.3 }}
                    whileHover={{ scale: 1.2, rotate: 5 }}
                    whileTap={{ scale: 0.9 }}
                    className="w-10 h-10 bg-gray-700 rounded-full flex items-center justify-center text-xl hover:bg-gradient-to-r hover:from-[#87CEFA] hover:to-[#66BB6A] transition-all duration-300"
                    aria-label={social.name}
                  >
                    {social.icon}
                  </motion.button>
                ))}
              </div>
            </motion.div>
          </div>

          {Object.entries(footerLinks).map(([category, links], categoryIndex) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: categoryIndex * 0.1, duration: 0.5 }}
            >
              <h3 className="text-lg font-semibold mb-4 text-[#87CEFA]">{category}</h3>
              <ul className="space-y-2">
                {links.map((link, linkIndex) => (
                  <motion.li
                    key={link}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: (categoryIndex * 0.1) + (linkIndex * 0.05), duration: 0.3 }}
                  >
                    <button
                      type="button"
                      className="text-gray-400 hover:text-[#66BB6A] transition-colors duration-200 inline-block hover:translate-x-1 text-left"
                    >
                      {link}
                    </button>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="border-t border-gray-700 mt-12 pt-8 text-center text-gray-400"
        >
          <p>&copy; {new Date().getFullYear()} Arabe Débutants. Tous droits réservés.</p>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
