import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Star, Clock, Users, Play } from 'lucide-react';
import type { Course } from '../context/DataContext';

interface CourseCardProps {
  course: Course;
  index?: number;
}

export default function CourseCard({ course, index = 0 }: CourseCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      className="group relative bg-slate-800/50 border border-white/10 rounded-2xl overflow-hidden hover:border-indigo-500/50 transition-all duration-300"
    >
      <Link to={`/course/${course.id}`}>
        {/* Thumbnail */}
        <div className="relative aspect-video overflow-hidden">
          <img
            src={course.thumbnail}
            alt={course.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent" />
          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
            <div className="p-4 bg-white/20 backdrop-blur-sm rounded-full">
              <Play className="w-8 h-8 text-white" fill="white" />
            </div>
          </div>
          {/* Level Badge */}
          <div className="absolute top-3 left-3">
            <span className={`px-3 py-1 text-xs font-medium rounded-full ${
              course.level === 'Beginner' ? 'bg-green-500/20 text-green-400 border border-green-500/30' :
              course.level === 'Intermediate' ? 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30' :
              'bg-red-500/20 text-red-400 border border-red-500/30'
            }`}>
              {course.level}
            </span>
          </div>
        </div>

        {/* Content */}
        <div className="p-5">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-xs text-indigo-400 font-medium">{course.category}</span>
          </div>
          <h3 className="text-lg font-semibold text-white mb-2 line-clamp-2 group-hover:text-indigo-300 transition-colors">
            {course.title}
          </h3>
          <p className="text-sm text-slate-400 mb-4 line-clamp-2">
            {course.subtitle}
          </p>

          {/* Instructor */}
          <div className="flex items-center gap-2 mb-4">
            <img
              src={course.instructor.avatar}
              alt={course.instructor.name}
              className="w-6 h-6 rounded-full"
            />
            <span className="text-sm text-slate-400">{course.instructor.name}</span>
          </div>

          {/* Stats */}
          <div className="flex items-center gap-4 text-sm text-slate-500 mb-4">
            <div className="flex items-center gap-1">
              <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
              <span className="text-white font-medium">{course.rating}</span>
              <span>({course.reviewCount.toLocaleString()})</span>
            </div>
            <div className="flex items-center gap-1">
              <Users className="w-4 h-4" />
              <span>{(course.studentCount / 1000).toFixed(0)}k</span>
            </div>
            <div className="flex items-center gap-1">
              <Clock className="w-4 h-4" />
              <span>{course.duration}</span>
            </div>
          </div>

          {/* Price */}
          <div className="flex items-center gap-2">
            <span className="text-2xl font-bold text-white">${course.price}</span>
            <span className="text-sm text-slate-500 line-through">${course.originalPrice}</span>
            <span className="ml-auto px-2 py-1 bg-green-500/20 text-green-400 text-xs font-medium rounded">
              {Math.round((1 - course.price / course.originalPrice) * 100)}% off
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}