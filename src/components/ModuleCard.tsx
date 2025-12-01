import React from 'react';
import { motion } from 'framer-motion';

interface ModuleCardProps {
  title: string;
  description: string;
  lessons: number;
  progress: number;
  image: string;
  index: number;
}

const ModuleCard: React.FC<ModuleCardProps> = ({
  title,
  description,
  lessons,
  progress,
  image,
  index,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -10, scale: 1.02 }}
      className="bg-white rounded-2xl shadow-lg overflow-hidden cursor-pointer group"
    >
      <div className="relative h-48 overflow-hidden">
        <motion.img
          src={image}
          alt={title}
          className="w-full h-full object-cover"
          whileHover={{ scale: 1.1 }}
          transition={{ duration: 0.3 }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        <div className="absolute bottom-4 left-4 right-4">
          <h3 className="text-white text-xl font-bold mb-2">{title}</h3>
          <div className="flex items-center space-x-2 text-white/90 text-sm">
            <span>{lessons} leçons</span>
            <span>•</span>
            <span>{progress}% complété</span>
          </div>
        </div>
      </div>
      <div className="p-6">
        <p className="text-gray-600 mb-4 line-clamp-2">{description}</p>
        <div className="mb-4">
          <div className="flex justify-between text-sm text-gray-500 mb-2">
            <span>Progression</span>
            <span>{progress}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: `${progress}%` }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: index * 0.1 + 0.3 }}
              className="h-full bg-gradient-to-r from-[#87CEFA] to-[#66BB6A] rounded-full"
            />
          </div>
        </div>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="w-full py-3 bg-gradient-to-r from-[#87CEFA] to-[#66BB6A] text-white rounded-lg font-semibold shadow-md hover:shadow-lg transition-shadow"
        >
          Commencer
        </motion.button>
      </div>
    </motion.div>
  );
};

export default ModuleCard;
