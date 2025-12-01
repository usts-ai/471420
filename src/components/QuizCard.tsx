import React from 'react';
import { motion } from 'framer-motion';

interface QuizCardProps {
  title: string;
  questions: number;
  difficulty: 'Facile' | 'Moyen' | 'Difficile';
  completed: boolean;
  score?: number;
  index: number;
}

const QuizCard: React.FC<QuizCardProps> = ({
  title,
  questions,
  difficulty,
  completed,
  score,
  index,
}) => {
  const difficultyColors = {
    Facile: 'from-green-400 to-green-600',
    Moyen: 'from-yellow-400 to-orange-500',
    Difficile: 'from-red-400 to-red-600',
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      whileHover={{ y: -5, scale: 1.02 }}
      className="bg-white rounded-xl shadow-lg p-6 cursor-pointer border-2 border-transparent hover:border-[#87CEFA] transition-all"
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <h3 className="text-lg font-bold text-gray-800 mb-2">{title}</h3>
          <div className="flex items-center space-x-4 text-sm text-gray-600">
            <span className="flex items-center space-x-1">
              <span>❓</span>
              <span>{questions} questions</span>
            </span>
            <span
              className={`px-3 py-1 rounded-full text-xs font-semibold bg-gradient-to-r ${difficultyColors[difficulty]} text-white`}
            >
              {difficulty}
            </span>
          </div>
        </div>
        {completed && score !== undefined && (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="w-16 h-16 rounded-full bg-gradient-to-r from-[#87CEFA] to-[#66BB6A] flex items-center justify-center text-white font-bold text-lg"
          >
            {score}%
          </motion.div>
        )}
      </div>

      {completed ? (
        <div className="mt-4">
          <div className="flex justify-between text-sm text-gray-600 mb-2">
            <span>Score obtenu</span>
            <span className="font-semibold">{score}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${score}%` }}
              transition={{ duration: 1, delay: 0.2 }}
              className="h-full bg-gradient-to-r from-[#87CEFA] to-[#66BB6A] rounded-full"
            />
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="mt-4 w-full py-2 bg-gray-100 text-gray-700 rounded-lg font-semibold hover:bg-gray-200 transition-colors"
          >
            Refaire le quiz
          </motion.button>
        </div>
      ) : (
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="mt-4 w-full py-3 bg-gradient-to-r from-[#87CEFA] to-[#66BB6A] text-white rounded-lg font-semibold shadow-md hover:shadow-lg transition-shadow"
        >
          Commencer le quiz
        </motion.button>
      )}
    </motion.div>
  );
};

export default QuizCard;
