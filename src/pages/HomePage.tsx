import React from 'react';
import { motion } from 'framer-motion';
import Header from '../components/Header';
import Footer from '../components/Footer';
import ModuleCard from '../components/ModuleCard';
import IAChat from '../components/IAChat';
import QuizCard from '../components/QuizCard';

const HomePage: React.FC = () => {
  const modules = [
    {
      title: 'Alphabet et Prononciation',
      description: 'Apprenez les 28 lettres de l\'alphabet arabe avec leur prononciation et leurs formes selon leur position dans le mot.',
      lessons: 12,
      progress: 75,
      image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&h=600&fit=crop',
    },
    {
      title: 'Vocabulaire de Base',
      description: 'Maîtrisez les mots essentiels du quotidien : salutations, famille, nombres, couleurs et objets courants.',
      lessons: 15,
      progress: 45,
      image: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=800&h=600&fit=crop',
    },
    {
      title: 'Grammaire Fondamentale',
      description: 'Découvrez les règles de base de la grammaire arabe : genres, pluriels, conjugaisons et structures de phrases.',
      lessons: 20,
      progress: 30,
      image: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=800&h=600&fit=crop',
    },
    {
      title: 'Conversation Pratique',
      description: 'Pratiquez des dialogues de la vie quotidienne : au restaurant, à l\'hôtel, dans les transports et au marché.',
      lessons: 18,
      progress: 20,
      image: 'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=800&h=600&fit=crop',
    },
  ];

  const quizzes = [
    { title: 'Quiz Alphabet', questions: 10, difficulty: 'Facile' as const, completed: true, score: 85 },
    { title: 'Quiz Vocabulaire 1', questions: 15, difficulty: 'Facile' as const, completed: true, score: 92 },
    { title: 'Examen Blanc Module 1', questions: 30, difficulty: 'Moyen' as const, completed: false },
    { title: 'Quiz Grammaire', questions: 20, difficulty: 'Moyen' as const, completed: true, score: 78 },
    { title: 'Examen Final', questions: 50, difficulty: 'Difficile' as const, completed: false },
  ];

  const stats = [
    { label: 'Leçons complétées', value: '47', icon: '📚' },
    { label: 'Quiz réussis', value: '12', icon: '✅' },
    { label: 'Mots appris', value: '324', icon: '📖' },
    { label: 'Jours consécutifs', value: '15', icon: '🔥' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#87CEFA]/10 via-white to-[#66BB6A]/10">
      <Header />

      <main>
        <section id="accueil" className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
          <div className="container mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center max-w-4xl mx-auto mb-16"
            >
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.6 }}
                className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 bg-gradient-to-r from-[#87CEFA] via-[#66BB6A] to-[#FFD700] bg-clip-text text-transparent"
              >
                Apprenez l'Arabe
                <br />
                <span className="text-5xl sm:text-6xl lg:text-7xl">بسهولة</span>
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.6 }}
                className="text-lg sm:text-xl text-gray-600 mb-8 leading-relaxed"
              >
                Maîtrisez la langue arabe avec des modules interactifs, une IA conversationnelle 
                et des quiz personnalisés. Votre parcours d'apprentissage commence ici.
              </motion.p>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6, duration: 0.6 }}
                className="flex flex-col sm:flex-row gap-4 justify-center"
              >
                <motion.button
                  whileHover={{ scale: 1.05, boxShadow: '0 10px 30px rgba(135, 206, 250, 0.4)' }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-4 bg-gradient-to-r from-[#87CEFA] to-[#66BB6A] text-white rounded-full font-bold text-lg shadow-xl hover:shadow-2xl transition-all"
                >
                  Commencer maintenant
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-4 bg-white text-gray-700 rounded-full font-bold text-lg shadow-lg hover:shadow-xl border-2 border-gray-200 transition-all"
                >
                  Découvrir les modules
                </motion.button>
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.6 }}
              className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 max-w-5xl mx-auto mb-20"
            >
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.9 + index * 0.1, duration: 0.4 }}
                  whileHover={{ scale: 1.1, y: -5 }}
                  className="bg-white rounded-2xl p-6 shadow-lg text-center"
                >
                  <div className="text-4xl mb-2">{stat.icon}</div>
                  <div className="text-3xl font-bold bg-gradient-to-r from-[#87CEFA] to-[#66BB6A] bg-clip-text text-transparent mb-1">
                    {stat.value}
                  </div>
                  <div className="text-sm text-gray-600">{stat.label}</div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        <section id="modules" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
          <div className="container mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-4">
                Modules de Formation
              </h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Explorez nos modules structurés pour progresser étape par étape dans votre apprentissage de l'arabe.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
              {modules.map((module, index) => (
                <ModuleCard key={module.title} {...module} index={index} />
              ))}
            </div>
          </div>
        </section>

        <section id="ia" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-[#87CEFA]/10 to-[#66BB6A]/10">
          <div className="container mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <h2 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-6">
                  Dialoguez avec notre IA
                </h2>
                <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                  Pratiquez vos conversations en arabe avec notre assistant IA intelligent. 
                  Simulez des situations réelles et recevez des corrections instantanées 
                  pour améliorer votre prononciation et votre grammaire.
                </p>
                <ul className="space-y-3 text-gray-700">
                  <li className="flex items-start space-x-3">
                    <span className="text-[#66BB6A] text-xl">✓</span>
                    <span>Corrections en temps réel</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <span className="text-[#66BB6A] text-xl">✓</span>
                    <span>Adaptation à votre niveau</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <span className="text-[#66BB6A] text-xl">✓</span>
                    <span>Scénarios de la vie quotidienne</span>
                  </li>
                </ul>
              </motion.div>
              <IAChat />
            </div>
          </div>
        </section>

        <section id="quiz" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
          <div className="container mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-4">
                Quiz et Examens Blancs
              </h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Testez vos connaissances avec nos quiz interactifs et préparez-vous aux examens 
                avec nos examens blancs complets.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {quizzes.map((quiz, index) => (
                <QuizCard key={quiz.title} {...quiz} index={index} />
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-[#87CEFA]/10 to-[#66BB6A]/10">
          <div className="container mx-auto max-w-4xl">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-4">
                Prêt à commencer votre apprentissage ?
              </h2>
              <p className="text-lg text-gray-600 mb-8">
                Rejoignez des milliers d'apprenants qui maîtrisent déjà l'arabe avec notre plateforme.
              </p>
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: '0 10px 30px rgba(135, 206, 250, 0.4)' }}
                whileTap={{ scale: 0.95 }}
                className="px-10 py-4 bg-gradient-to-r from-[#87CEFA] to-[#66BB6A] text-white rounded-full font-bold text-lg shadow-xl hover:shadow-2xl transition-all"
              >
                Créer mon compte gratuit
              </motion.button>
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default HomePage;
