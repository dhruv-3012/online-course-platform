import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  BookOpen, Award, TrendingUp, Play, 
  CheckCircle, ChevronRight
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useData } from '../context/DataContext';

export default function Dashboard() {
  const { user } = useAuth();
  const { courses, enrollments, getEnrollment } = useData();

  const enrolledCourses = courses.filter(course => 
    enrollments.some(e => e.courseId === course.id)
  );

  const stats = [
    { label: 'Enrolled Courses', value: enrollments.length, icon: BookOpen, color: 'from-blue-500 to-cyan-500' },
    { label: 'Completed', value: enrollments.filter(e => {
      const course = courses.find(c => c.id === e.courseId);
      if (!course) return false;
      const totalLessons = course.sections.reduce((a, s) => a + s.lessons.length, 0);
      return e.completedLessons.length === totalLessons;
    }).length, icon: CheckCircle, color: 'from-green-500 to-emerald-500' },
    { label: 'In Progress', value: enrollments.length - enrollments.filter(e => {
      const course = courses.find(c => c.id === e.courseId);
      if (!course) return false;
      const totalLessons = course.sections.reduce((a, s) => a + s.lessons.length, 0);
      return e.completedLessons.length === totalLessons;
    }).length, icon: Play, color: 'from-purple-500 to-pink-500' },
    { label: 'Certificates', value: 2, icon: Award, color: 'from-orange-500 to-red-500' },
  ];

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <div className="flex items-center gap-4 mb-4">
            <img
              src={user?.avatar || 'https://api.dicebear.com/7.x/avataaars/svg?seed=default'}
              alt={user?.name}
              className="w-16 h-16 rounded-full border-2 border-indigo-500"
            />
            <div>
              <h1 className="text-3xl font-bold text-white">Welcome back, {user?.name || 'Learner'}!</h1>
              <p className="text-slate-400">Continue your learning journey</p>
            </div>
          </div>
        </motion.div>

        {/* Stats */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-slate-800/50 border border-white/10 rounded-2xl p-6"
            >
              <div className="flex items-center justify-between mb-4">
                <div className={`p-3 rounded-xl bg-gradient-to-r ${stat.color}`}>
                  <stat.icon className="w-6 h-6 text-white" />
                </div>
                <TrendingUp className="w-5 h-5 text-green-400" />
              </div>
              <div className="text-3xl font-bold text-white mb-1">{stat.value}</div>
              <div className="text-sm text-slate-400">{stat.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Continue Learning */}
        {enrolledCourses.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mb-12"
          >
            <h2 className="text-2xl font-bold text-white mb-6">Continue Learning</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {enrolledCourses.slice(0, 3).map((course) => {
                const enrollment = getEnrollment(course.id);
                const totalLessons = course.sections.reduce((a, s) => a + s.lessons.length, 0);
                const completedLessons = enrollment?.completedLessons.length || 0;
                const progress = Math.round((completedLessons / totalLessons) * 100);
                const nextLesson = course.sections[0]?.lessons[completedLessons] || course.sections[0]?.lessons[0];

                return (
                  <div
                    key={course.id}
                    className="bg-slate-800/50 border border-white/10 rounded-2xl overflow-hidden group hover:border-indigo-500/50 transition-colors"
                  >
                    <div className="relative aspect-video">
                      <img
                        src={course.thumbnail}
                        alt={course.title}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent" />
                      <Link
                        to={`/learn/${course.id}/${nextLesson?.id}`}
                        className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        <div className="p-4 bg-indigo-500 rounded-full">
                          <Play className="w-6 h-6 text-white" fill="white" />
                        </div>
                      </Link>
                    </div>
                    <div className="p-5">
                      <h3 className="text-lg font-semibold text-white mb-2 line-clamp-1">
                        {course.title}
                      </h3>
                      <div className="flex items-center gap-2 mb-3">
                        <div className="flex-1 h-2 bg-slate-700 rounded-full overflow-hidden">
                          <div 
                            className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full"
                            style={{ width: `${progress}%` }}
                          />
                        </div>
                        <span className="text-sm text-slate-400">{progress}%</span>
                      </div>
                      <div className="flex items-center justify-between text-sm text-slate-400">
                        <span>{completedLessons} of {totalLessons} lessons</span>
                        <Link
                          to={`/learn/${course.id}/${nextLesson?.id}`}
                          className="text-indigo-400 hover:text-indigo-300 flex items-center gap-1"
                        >
                          Resume
                          <ChevronRight className="w-4 h-4" />
                        </Link>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        )}

        {/* Empty State */}
        {enrolledCourses.length === 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-center py-16 bg-slate-800/30 border border-white/10 rounded-2xl"
          >
            <div className="inline-flex p-4 bg-indigo-500/20 rounded-full mb-4">
              <BookOpen className="w-8 h-8 text-indigo-400" />
            </div>
            <h3 className="text-xl font-semibold text-white mb-2">Start Your Learning Journey</h3>
            <p className="text-slate-400 mb-6 max-w-md mx-auto">
              You haven't enrolled in any courses yet. Explore our catalog and find the perfect course for you.
            </p>
            <Link
              to="/courses"
              className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-indigo-500 to-purple-500 text-white font-medium rounded-xl hover:opacity-90 transition-opacity"
            >
              Browse Courses
              <ChevronRight className="w-5 h-5" />
            </Link>
          </motion.div>
        )}

        {/* Recent Activity */}
        {enrolledCourses.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <h2 className="text-2xl font-bold text-white mb-6">Recent Activity</h2>
            <div className="bg-slate-800/50 border border-white/10 rounded-2xl p-6">
              <div className="space-y-4">
                {enrolledCourses.slice(0, 3).map((course, index) => {
                  const enrollment = getEnrollment(course.id);
                  const lastLesson = course.sections[0]?.lessons[enrollment?.completedLessons.length || 0];
                  
                  return (
                    <div 
                      key={course.id}
                      className="flex items-center gap-4 p-4 bg-slate-700/30 rounded-xl"
                    >
                      <div className="p-2 bg-indigo-500/20 rounded-lg">
                        <CheckCircle className="w-5 h-5 text-indigo-400" />
                      </div>
                      <div className="flex-1">
                        <p className="text-white font-medium">
                          {index === 0 ? 'Started' : 'Completed lesson in'} "{course.title}"
                        </p>
                        <p className="text-sm text-slate-400">
                          {lastLesson?.title || 'Course enrolled'}
                        </p>
                      </div>
                      <span className="text-sm text-slate-500">Just now</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}