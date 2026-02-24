import { useParams, Link } from 'react-router-dom';

import { 
  Play, Pause, Volume2, VolumeX, Maximize, Settings, 
  ChevronLeft, CheckCircle, ArrowLeft
} from 'lucide-react';
import { useState, useRef, useEffect } from 'react';
import { useData } from '../context/DataContext';
import { useAuth } from '../context/AuthContext';

export default function VideoPlayer() {
  const { courseId, lessonId } = useParams();
  const { courses, getEnrollment, updateProgress, completeLesson } = useData();
  const { user: _user } = useAuth();
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [progress, setProgress] = useState(0);
  const [showSidebar, setShowSidebar] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);

  const course = courses.find(c => c.id === courseId);
  const enrollment = course ? getEnrollment(course.id) : undefined;
  
  let currentLesson = null;
  let currentSection = null;
  let lessonIndex = -1;
  let sectionIndex = -1;
  
  if (course) {
    for (let i = 0; i < course.sections.length; i++) {
      const lesson = course.sections[i].lessons.find(l => l.id === lessonId);
      if (lesson) {
        currentLesson = lesson;
        currentSection = course.sections[i];
        sectionIndex = i;
        lessonIndex = course.sections[i].lessons.findIndex(l => l.id === lessonId);
        break;
      }
    }
  }

  // Get next and previous lessons
  let nextLesson = null;
  let prevLesson = null;
  
  if (course && currentSection && currentLesson) {
    if (lessonIndex < currentSection.lessons.length - 1) {
      nextLesson = currentSection.lessons[lessonIndex + 1];
    } else if (sectionIndex < course.sections.length - 1) {
      nextLesson = course.sections[sectionIndex + 1].lessons[0];
    }
    
    if (lessonIndex > 0) {
      prevLesson = currentSection.lessons[lessonIndex - 1];
    } else if (sectionIndex > 0) {
      const prevSection = course.sections[sectionIndex - 1];
      prevLesson = prevSection.lessons[prevSection.lessons.length - 1];
    }
  }

  useEffect(() => {
    if (enrollment && currentLesson) {
      const savedProgress = enrollment.progress[currentLesson.id] || 0;
      setProgress(savedProgress);
    }
  }, [enrollment, currentLesson]);

  const handleTimeUpdate = () => {
    if (videoRef.current && currentLesson && courseId) {
      const currentProgress = (videoRef.current.currentTime / videoRef.current.duration) * 100;
      setProgress(currentProgress);
      updateProgress(courseId, currentLesson.id, currentProgress);
    }
  };

  const handleVideoEnd = () => {
    if (courseId && currentLesson) {
      completeLesson(courseId, currentLesson.id);
    }
  };

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  if (!course || !currentLesson) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-white mb-4">Lesson not found</h2>
          <Link to="/courses" className="text-indigo-400 hover:text-indigo-300">
            Browse all courses
          </Link>
        </div>
      </div>
    );
  }

  const totalLessons = course.sections.reduce((acc, s) => acc + s.lessons.length, 0);
  const completedCount = enrollment?.completedLessons.length || 0;
  const overallProgress = Math.round((completedCount / totalLessons) * 100);

  return (
    <div className="min-h-screen bg-slate-950">
      {/* Header */}
      <div className="bg-slate-900 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link 
              to={`/course/${course.id}`}
              className="p-2 hover:bg-white/5 rounded-lg transition-colors"
            >
              <ArrowLeft className="w-5 h-5 text-slate-400" />
            </Link>
            <div>
              <h1 className="text-lg font-semibold text-white">{course.title}</h1>
              <p className="text-sm text-slate-400">{currentLesson.title}</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="hidden md:flex items-center gap-2">
              <div className="w-32 h-2 bg-slate-700 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full"
                  style={{ width: `${overallProgress}%` }}
                />
              </div>
              <span className="text-sm text-slate-400">{overallProgress}% complete</span>
            </div>
            <button
              onClick={() => setShowSidebar(!showSidebar)}
              className="p-2 hover:bg-white/5 rounded-lg transition-colors md:hidden"
            >
              <ChevronLeft className="w-5 h-5 text-slate-400" />
            </button>
          </div>
        </div>
      </div>

      <div className="flex">
        {/* Video Player */}
        <div className={`flex-1 ${showSidebar ? 'md:mr-80' : ''}`}>
          <div className="aspect-video bg-black relative group">
            <video
              ref={videoRef}
              src={currentLesson.videoUrl}
              className="w-full h-full"
              onTimeUpdate={handleTimeUpdate}
              onEnded={handleVideoEnd}
              onClick={togglePlay}
            />
            
            {/* Video Controls */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/60 opacity-0 group-hover:opacity-100 transition-opacity">
              <div className="absolute inset-0 flex items-center justify-center">
                <button
                  onClick={togglePlay}
                  className="p-6 bg-white/20 backdrop-blur-sm rounded-full hover:bg-white/30 transition-colors"
                >
                  {isPlaying ? (
                    <Pause className="w-10 h-10 text-white" />
                  ) : (
                    <Play className="w-10 h-10 text-white" fill="white" />
                  )}
                </button>
              </div>
              
              <div className="absolute bottom-0 left-0 right-0 p-4">
                {/* Progress Bar */}
                <div className="w-full h-1 bg-white/30 rounded-full mb-4 cursor-pointer">
                  <div 
                    className="h-full bg-indigo-500 rounded-full relative"
                    style={{ width: `${progress}%` }}
                  >
                    <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 bg-white rounded-full" />
                  </div>
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <button onClick={togglePlay} className="text-white hover:text-indigo-300">
                      {isPlaying ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6" />}
                    </button>
                    <button onClick={toggleMute} className="text-white hover:text-indigo-300">
                      {isMuted ? <VolumeX className="w-6 h-6" /> : <Volume2 className="w-6 h-6" />}
                    </button>
                  </div>
                  <div className="flex items-center gap-4">
                    <button className="text-white hover:text-indigo-300">
                      <Settings className="w-6 h-6" />
                    </button>
                    <button className="text-white hover:text-indigo-300">
                      <Maximize className="w-6 h-6" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Lesson Info */}
          <div className="p-6 bg-slate-900">
            <div className="max-w-4xl">
              <div className="flex items-center gap-3 mb-4">
                <span className="text-sm text-indigo-400">{currentSection?.title}</span>
                <span className="text-slate-600">•</span>
                <span className="text-sm text-slate-400">Lesson {lessonIndex + 1}</span>
              </div>
              <h2 className="text-2xl font-bold text-white mb-4">{currentLesson.title}</h2>
              <p className="text-slate-300 mb-6">{currentLesson.description}</p>
              
              {/* Navigation */}
              <div className="flex gap-4">
                {prevLesson && (
                  <Link
                    to={`/learn/${courseId}/${prevLesson.id}`}
                    className="px-4 py-2 bg-slate-800 border border-white/10 rounded-lg text-slate-300 hover:text-white hover:border-white/20 transition-colors"
                  >
                    ← Previous Lesson
                  </Link>
                )}
                {nextLesson && (
                  <Link
                    to={`/learn/${courseId}/${nextLesson.id}`}
                    className="px-4 py-2 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-lg text-white hover:opacity-90 transition-opacity"
                  >
                    Next Lesson →
                  </Link>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className={`fixed right-0 top-[57px] bottom-0 w-80 bg-slate-900 border-l border-white/10 overflow-y-auto transform transition-transform ${
          showSidebar ? 'translate-x-0' : 'translate-x-full'
        }`}>
          <div className="p-4 border-b border-white/10">
            <h3 className="font-semibold text-white mb-2">Course Content</h3>
            <div className="flex items-center gap-2 text-sm text-slate-400">
              <span>{completedCount} of {totalLessons} completed</span>
              <span className="text-indigo-400">({overallProgress}%)</span>
            </div>
            <div className="w-full h-2 bg-slate-700 rounded-full overflow-hidden mt-2">
              <div 
                className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full"
                style={{ width: `${overallProgress}%` }}
              />
            </div>
          </div>
          
          <div className="p-4">
            {course.sections.map((section) => (
              <div key={section.id} className="mb-4">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="text-sm font-medium text-slate-300">{section.title}</h4>
                  <span className="text-xs text-slate-500">{section.lessons.length} lessons</span>
                </div>
                <div className="space-y-1">
                  {section.lessons.map((lesson) => {
                    const isCompleted = enrollment?.completedLessons.includes(lesson.id);
                    const isCurrent = lesson.id === lessonId;
                    
                    return (
                      <Link
                        key={lesson.id}
                        to={`/learn/${courseId}/${lesson.id}`}
                        className={`flex items-center gap-3 p-2 rounded-lg transition-colors ${
                          isCurrent 
                            ? 'bg-indigo-500/20 border border-indigo-500/30' 
                            : 'hover:bg-white/5'
                        }`}
                      >
                        <div className={`w-5 h-5 rounded-full flex items-center justify-center ${
                          isCompleted 
                            ? 'bg-green-500' 
                            : 'border border-slate-600'
                        }`}>
                          {isCompleted && <CheckCircle className="w-3 h-3 text-white" />}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className={`text-sm truncate ${
                            isCurrent ? 'text-white' : 'text-slate-400'
                          }`}>
                            {lesson.title}
                          </p>
                          <p className="text-xs text-slate-500">{lesson.duration}</p>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}