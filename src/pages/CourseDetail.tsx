import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Star, Clock, Users, Play, Check, Globe, Award, 
  ChevronDown, Lock, ThumbsUp
} from 'lucide-react';
import { useState } from 'react';
import { useData } from '../context/DataContext';
import { useAuth } from '../context/AuthContext';

interface CourseDetailProps {
  openAuth: (mode: 'login' | 'signup') => void;
}

export default function CourseDetail({ openAuth }: CourseDetailProps) {
  const { id } = useParams();
  const { courses, enrollInCourse, getEnrollment } = useData();
  const { user } = useAuth();
  const [expandedSections, setExpandedSections] = useState<string[]>([]);
  const course = courses.find(c => c.id === id);
  const enrollment = course ? getEnrollment(course.id) : undefined;

  if (!course) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-white mb-4">Course not found</h2>
          <Link to="/courses" className="text-indigo-400 hover:text-indigo-300">
            Browse all courses
          </Link>
        </div>
      </div>
    );
  }

  const toggleSection = (sectionId: string) => {
    setExpandedSections(prev => 
      prev.includes(sectionId) 
        ? prev.filter(id => id !== sectionId)
        : [...prev, sectionId]
    );
  };

  const handleEnroll = () => {
    if (!user) {
      openAuth('signup');
      return;
    }
    enrollInCourse(course.id);
  };

  const totalLessons = course.sections.reduce((acc, s) => acc + s.lessons.length, 0);
  const totalDuration = course.sections.reduce((acc, s) => {
    return acc + s.lessons.reduce((lAcc, l) => {
      const [min] = l.duration.split(':').map(Number);
      return lAcc + min;
    }, 0);
  }, 0);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <div className="bg-gradient-to-b from-slate-800 to-slate-900 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Left Content */}
            <div className="lg:col-span-2">
              <div className="flex items-center gap-2 mb-4">
                <span className="px-3 py-1 bg-indigo-500/20 text-indigo-400 text-sm font-medium rounded-full">
                  {course.category}
                </span>
                <span className="px-3 py-1 bg-slate-700 text-slate-300 text-sm rounded-full">
                  {course.level}
                </span>
              </div>

              <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">
                {course.title}
              </h1>
              <p className="text-lg text-slate-300 mb-6">
                {course.subtitle}
              </p>

              <div className="flex flex-wrap items-center gap-4 mb-6">
                <div className="flex items-center gap-1">
                  <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                  <span className="text-white font-medium">{course.rating}</span>
                  <span className="text-slate-400">({course.reviewCount.toLocaleString()} ratings)</span>
                </div>
                <div className="flex items-center gap-1 text-slate-400">
                  <Users className="w-4 h-4" />
                  <span>{course.studentCount.toLocaleString()} students</span>
                </div>
              </div>

              <div className="flex items-center gap-3 mb-6">
                <img
                  src={course.instructor.avatar}
                  alt={course.instructor.name}
                  className="w-10 h-10 rounded-full"
                />
                <div>
                  <p className="text-white font-medium">Created by</p>
                  <p className="text-indigo-400">{course.instructor.name}</p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-6 text-sm text-slate-400">
                <div className="flex items-center gap-1">
                  <Clock className="w-4 h-4" />
                  <span>Last updated {course.lastUpdated}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Globe className="w-4 h-4" />
                  <span>English</span>
                </div>
              </div>
            </div>

            {/* Right - Course Card */}
            <div className="lg:col-span-1">
              <div className="sticky top-24 bg-slate-800 border border-white/10 rounded-2xl overflow-hidden">
                <div className="relative aspect-video">
                  <img
                    src={course.thumbnail}
                    alt={course.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                    <button className="p-4 bg-white/20 backdrop-blur-sm rounded-full hover:bg-white/30 transition-colors">
                      <Play className="w-8 h-8 text-white" fill="white" />
                    </button>
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-baseline gap-3 mb-4">
                    <span className="text-3xl font-bold text-white">${course.price}</span>
                    <span className="text-lg text-slate-500 line-through">${course.originalPrice}</span>
                    <span className="px-2 py-1 bg-green-500/20 text-green-400 text-sm font-medium rounded">
                      {Math.round((1 - course.price / course.originalPrice) * 100)}% off
                    </span>
                  </div>

                  {enrollment ? (
                    <Link
                      to={`/learn/${course.id}/${course.sections[0]?.lessons[0]?.id}`}
                      className="block w-full py-3 bg-gradient-to-r from-indigo-500 to-purple-500 text-white font-semibold rounded-xl text-center hover:opacity-90 transition-opacity mb-4"
                    >
                      Continue Learning
                    </Link>
                  ) : (
                    <button
                      onClick={handleEnroll}
                      className="w-full py-3 bg-gradient-to-r from-indigo-500 to-purple-500 text-white font-semibold rounded-xl hover:opacity-90 transition-opacity mb-4"
                    >
                      Enroll Now
                    </button>
                  )}

                  <button className="w-full py-3 border border-white/20 text-white font-medium rounded-xl hover:bg-white/5 transition-colors mb-6">
                    Add to Wishlist
                  </button>

                  <div className="space-y-3 text-sm">
                    <h4 className="font-semibold text-white">This course includes:</h4>
                    <div className="flex items-center gap-2 text-slate-300">
                      <Clock className="w-4 h-4 text-indigo-400" />
                      <span>{course.duration} of video content</span>
                    </div>
                    <div className="flex items-center gap-2 text-slate-300">
                      <Globe className="w-4 h-4 text-indigo-400" />
                      <span>{totalLessons} lessons</span>
                    </div>
                    <div className="flex items-center gap-2 text-slate-300">
                      <Award className="w-4 h-4 text-indigo-400" />
                      <span>Certificate of completion</span>
                    </div>
                    <div className="flex items-center gap-2 text-slate-300">
                      <Check className="w-4 h-4 text-indigo-400" />
                      <span>Full lifetime access</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Content Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="lg:w-2/3">
          {/* What You'll Learn */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-slate-800/50 border border-white/10 rounded-2xl p-8 mb-8"
          >
            <h2 className="text-2xl font-bold text-white mb-6">What you'll learn</h2>
            <div className="grid md:grid-cols-2 gap-4">
              {course.tags.map((tag, i) => (
                <div key={i} className="flex items-start gap-2">
                  <Check className="w-5 h-5 text-green-400 mt-0.5 flex-shrink-0" />
                  <span className="text-slate-300">Master {tag} fundamentals and advanced concepts</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Course Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-slate-800/50 border border-white/10 rounded-2xl p-8 mb-8"
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-white">Course Content</h2>
              <span className="text-slate-400">
                {course.sections.length} sections • {totalLessons} lessons • {Math.floor(totalDuration / 60)}h total
              </span>
            </div>

            <div className="space-y-3">
              {course.sections.map((section) => (
                <div key={section.id} className="border border-white/10 rounded-xl overflow-hidden">
                  <button
                    onClick={() => toggleSection(section.id)}
                    className="w-full flex items-center justify-between p-4 bg-slate-700/30 hover:bg-slate-700/50 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <ChevronDown className={`w-5 h-5 text-slate-400 transition-transform ${
                        expandedSections.includes(section.id) ? '' : '-rotate-90'
                      }`} />
                      <span className="font-medium text-white">{section.title}</span>
                    </div>
                    <span className="text-sm text-slate-400">
                      {section.lessons.length} lessons
                    </span>
                  </button>
                  {expandedSections.includes(section.id) && (
                    <div className="bg-slate-800/50">
                      {section.lessons.map((lesson) => (
                        <div
                          key={lesson.id}
                          className="flex items-center justify-between p-4 border-t border-white/5 hover:bg-white/5 transition-colors"
                        >
                          <div className="flex items-center gap-3">
                            {enrollment ? (
                              <Link
                                to={`/learn/${course.id}/${lesson.id}`}
                                className="p-1.5 bg-indigo-500/20 rounded hover:bg-indigo-500/30 transition-colors"
                              >
                                <Play className="w-4 h-4 text-indigo-400" />
                              </Link>
                            ) : (
                              <Lock className="w-4 h-4 text-slate-500" />
                            )}
                            <span className="text-slate-300">{lesson.title}</span>
                          </div>
                          <span className="text-sm text-slate-500">{lesson.duration}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </motion.div>

          {/* Instructor */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-slate-800/50 border border-white/10 rounded-2xl p-8 mb-8"
          >
            <h2 className="text-2xl font-bold text-white mb-6">Instructor</h2>
            <div className="flex items-start gap-4">
              <img
                src={course.instructor.avatar}
                alt={course.instructor.name}
                className="w-20 h-20 rounded-full"
              />
              <div>
                <h3 className="text-xl font-semibold text-white mb-1">{course.instructor.name}</h3>
                <p className="text-indigo-400 mb-3">Course Instructor</p>
                <div className="flex gap-6 mb-4 text-sm text-slate-400">
                  <div className="flex items-center gap-1">
                    <Users className="w-4 h-4" />
                    <span>{course.instructor.students.toLocaleString()} students</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Globe className="w-4 h-4" />
                    <span>{course.instructor.courses} courses</span>
                  </div>
                </div>
                <p className="text-slate-300">{course.instructor.bio}</p>
              </div>
            </div>
          </motion.div>

          {/* Reviews */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-slate-800/50 border border-white/10 rounded-2xl p-8"
          >
            <h2 className="text-2xl font-bold text-white mb-6">Student Reviews</h2>
            
            <div className="flex items-center gap-8 mb-8 p-6 bg-slate-700/30 rounded-xl">
              <div className="text-center">
                <div className="text-5xl font-bold text-white mb-1">{course.rating}</div>
                <div className="flex items-center gap-1 justify-center mb-1">
                  {[...Array(5)].map((_, i) => (
                    <Star 
                      key={i} 
                      className={`w-5 h-5 ${i < Math.floor(course.rating) ? 'text-yellow-400 fill-yellow-400' : 'text-slate-600'}`} 
                    />
                  ))}
                </div>
                <div className="text-sm text-slate-400">Course Rating</div>
              </div>
              <div className="flex-1">
                {[5, 4, 3, 2, 1].map(star => (
                  <div key={star} className="flex items-center gap-2 mb-1">
                    <span className="text-sm text-slate-400 w-4">{star}</span>
                    <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                    <div className="flex-1 h-2 bg-slate-700 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-yellow-400 rounded-full" 
                        style={{ width: `${star === 5 ? 70 : star === 4 ? 20 : 10}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-6">
              {course.reviews.length > 0 ? course.reviews.map(review => (
                <div key={review.id} className="border-b border-white/10 pb-6 last:border-0">
                  <div className="flex items-start gap-4">
                    <img
                      src={review.userAvatar}
                      alt={review.userName}
                      className="w-12 h-12 rounded-full"
                    />
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <div>
                          <h4 className="font-medium text-white">{review.userName}</h4>
                          <div className="flex items-center gap-2">
                            <div className="flex">
                              {[...Array(5)].map((_, i) => (
                                <Star 
                                  key={i} 
                                  className={`w-4 h-4 ${i < review.rating ? 'text-yellow-400 fill-yellow-400' : 'text-slate-600'}`} 
                                />
                              ))}
                            </div>
                            <span className="text-sm text-slate-500">{review.date}</span>
                          </div>
                        </div>
                        <button className="text-slate-400 hover:text-white">
                          <ThumbsUp className="w-4 h-4" />
                        </button>
                      </div>
                      <p className="text-slate-300">{review.comment}</p>
                    </div>
                  </div>
                </div>
              )) : (
                <p className="text-center text-slate-400 py-8">No reviews yet. Be the first to review!</p>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}