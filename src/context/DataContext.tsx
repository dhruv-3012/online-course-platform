import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';

export interface Lesson {
  id: string;
  title: string;
  duration: string;
  videoUrl: string;
  description: string;
}

export interface Section {
  id: string;
  title: string;
  lessons: Lesson[];
}

export interface Review {
  id: string;
  userId: string;
  userName: string;
  userAvatar: string;
  rating: number;
  comment: string;
  date: string;
}

export interface Course {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  instructor: {
    name: string;
    avatar: string;
    bio: string;
    students: number;
    courses: number;
  };
  thumbnail: string;
  price: number;
  originalPrice: number;
  rating: number;
  reviewCount: number;
  studentCount: number;
  duration: string;
  lessons: number;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  category: string;
  tags: string[];
  sections: Section[];
  reviews: Review[];
  createdAt: string;
  lastUpdated: string;
}

interface Enrollment {
  courseId: string;
  enrolledAt: string;
  progress: Record<string, number>;
  completedLessons: string[];
}

interface DataContextType {
  courses: Course[];
  enrollments: Enrollment[];
  enrollInCourse: (courseId: string) => void;
  updateProgress: (courseId: string, lessonId: string, progress: number) => void;
  completeLesson: (courseId: string, lessonId: string) => void;
  getEnrollment: (courseId: string) => Enrollment | undefined;
  addReview: (courseId: string, rating: number, comment: string) => void;
}

const DataContext = createContext<DataContextType | null>(null);

const sampleCourses: Course[] = [
  {
    id: '1',
    title: 'Complete Web Development Bootcamp 2024',
    subtitle: 'Become a full-stack web developer with just one course. HTML, CSS, Javascript, Node, React, MongoDB, and more!',
    description: 'This comprehensive course takes you from beginner to professional web developer. You\'ll learn front-end technologies like HTML, CSS, JavaScript, and React, as well as back-end development with Node.js, Express, and MongoDB. By the end, you\'ll have built multiple real-world projects to showcase in your portfolio.',
    instructor: {
      name: 'Sarah Johnson',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=sarah',
      bio: 'Senior Software Engineer at Google with 10+ years of experience in web development.',
      students: 150000,
      courses: 12
    },
    thumbnail: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800',
    price: 89.99,
    originalPrice: 199.99,
    rating: 4.8,
    reviewCount: 45230,
    studentCount: 156000,
    duration: '52 hours',
    lessons: 428,
    level: 'Beginner',
    category: 'Web Development',
    tags: ['JavaScript', 'React', 'Node.js', 'MongoDB', 'HTML', 'CSS'],
    sections: [
      {
        id: 's1',
        title: 'Getting Started',
        lessons: [
          { id: 'l1', title: 'Welcome to the Course', duration: '5:30', videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4', description: 'Introduction to the course and what you will learn.' },
          { id: 'l2', title: 'Setting Up Your Environment', duration: '12:45', videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4', description: 'Install all necessary tools and software.' },
          { id: 'l3', title: 'How the Internet Works', duration: '18:20', videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4', description: 'Understanding the basics of web architecture.' }
        ]
      },
      {
        id: 's2',
        title: 'HTML Fundamentals',
        lessons: [
          { id: 'l4', title: 'Introduction to HTML', duration: '15:00', videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4', description: 'Learn the basics of HTML structure.' },
          { id: 'l5', title: 'HTML Elements and Tags', duration: '22:30', videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4', description: 'Deep dive into HTML elements.' },
          { id: 'l6', title: 'Forms and Input', duration: '28:15', videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4', description: 'Create interactive forms.' },
          { id: 'l7', title: 'Semantic HTML', duration: '19:45', videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4', description: 'Write accessible and semantic markup.' }
        ]
      },
      {
        id: 's3',
        title: 'CSS Mastery',
        lessons: [
          { id: 'l8', title: 'CSS Basics', duration: '20:00', videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4', description: 'Introduction to styling with CSS.' },
          { id: 'l9', title: 'Flexbox Layout', duration: '35:20', videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4', description: 'Master flexbox for modern layouts.' },
          { id: 'l10', title: 'Grid Layout', duration: '32:10', videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4', description: 'CSS Grid for complex designs.' },
          { id: 'l11', title: 'Responsive Design', duration: '45:30', videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4', description: 'Build mobile-first responsive websites.' }
        ]
      }
    ],
    reviews: [
      { id: 'r1', userId: 'u1', userName: 'Michael Chen', userAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=michael', rating: 5, comment: 'Best web development course I have ever taken! Sarah explains everything so clearly and the projects are amazing.', date: '2024-01-15' },
      { id: 'r2', userId: 'u2', userName: 'Emily Rodriguez', userAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=emily', rating: 5, comment: 'This course changed my career. I went from knowing nothing about coding to landing my first developer job!', date: '2024-01-10' },
      { id: 'r3', userId: 'u3', userName: 'David Kim', userAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=david', rating: 4, comment: 'Great content and well-structured. Would love more advanced topics in future updates.', date: '2024-01-05' }
    ],
    createdAt: '2023-01-15',
    lastUpdated: '2024-01-20'
  },
  {
    id: '2',
    title: 'Machine Learning A-Z: AI, Python & R',
    subtitle: 'Learn to create Machine Learning Algorithms in Python and R from two Data Science experts. Code templates included.',
    description: 'Master Machine Learning on Python & R. Learn to create Deep Learning algorithms with hands-on exercises. This course includes Python and R code templates that you can download and use in your own projects.',
    instructor: {
      name: 'Dr. James Smith',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=james',
      bio: 'Data Scientist with PhD in Machine Learning from MIT. Former AI researcher at OpenAI.',
      students: 280000,
      courses: 8
    },
    thumbnail: 'https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=800',
    price: 94.99,
    originalPrice: 249.99,
    rating: 4.7,
    reviewCount: 67890,
    studentCount: 285000,
    duration: '44 hours',
    lessons: 312,
    level: 'Intermediate',
    category: 'Data Science',
    tags: ['Python', 'Machine Learning', 'AI', 'Deep Learning', 'R'],
    sections: [
      {
        id: 's1',
        title: 'Introduction to Machine Learning',
        lessons: [
          { id: 'l1', title: 'What is Machine Learning?', duration: '18:30', videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4', description: 'Introduction to ML concepts.' },
          { id: 'l2', title: 'Setting Up Python Environment', duration: '15:00', videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4', description: 'Install Python and required libraries.' },
          { id: 'l3', title: 'Python Crash Course', duration: '45:20', videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4', description: 'Quick Python refresher.' }
        ]
      }
    ],
    reviews: [
      { id: 'r1', userId: 'u4', userName: 'Anna Lee', userAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=anna', rating: 5, comment: 'Comprehensive ML course that covers everything from basics to advanced topics.', date: '2024-01-18' }
    ],
    createdAt: '2022-06-20',
    lastUpdated: '2024-01-15'
  },
  {
    id: '3',
    title: 'iOS & Swift - Complete iOS App Development',
    subtitle: 'From beginner to iOS App developer with just one course! Swift 5, ARKit, CoreML, and much more!',
    description: 'Become an iOS Developer. Master Swift 5, ARKit, CoreML, and more. Build iOS apps like a pro. This comprehensive course covers everything you need to know to become an iOS developer.',
    instructor: {
      name: 'Alex Turner',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=alex',
      bio: 'Senior iOS Developer at Apple. 8+ years of experience in mobile development.',
      students: 95000,
      courses: 6
    },
    thumbnail: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800',
    price: 79.99,
    originalPrice: 179.99,
    rating: 4.9,
    reviewCount: 23450,
    studentCount: 98000,
    duration: '38 hours',
    lessons: 256,
    level: 'Beginner',
    category: 'Mobile Development',
    tags: ['Swift', 'iOS', 'Xcode', 'ARKit', 'Mobile'],
    sections: [
      {
        id: 's1',
        title: 'Getting Started with iOS',
        lessons: [
          { id: 'l1', title: 'Welcome to iOS Development', duration: '8:00', videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4', description: 'Introduction to iOS development.' },
          { id: 'l2', title: 'Installing Xcode', duration: '12:30', videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4', description: 'Set up your development environment.' }
        ]
      }
    ],
    reviews: [],
    createdAt: '2023-03-10',
    lastUpdated: '2024-01-22'
  },
  {
    id: '4',
    title: 'Advanced React & Next.js Masterclass',
    subtitle: 'Build production-ready React applications with Next.js, TypeScript, Tailwind CSS, and modern best practices.',
    description: 'Take your React skills to the next level. Learn Next.js 14, Server Components, App Router, and build full-stack applications. This course covers advanced patterns, performance optimization, and deployment strategies.',
    instructor: {
      name: 'Rachel Green',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=rachel',
      bio: 'Frontend Architect at Vercel. Core contributor to Next.js framework.',
      students: 78000,
      courses: 4
    },
    thumbnail: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800',
    price: 129.99,
    originalPrice: 299.99,
    rating: 4.9,
    reviewCount: 18920,
    studentCount: 82000,
    duration: '32 hours',
    lessons: 198,
    level: 'Advanced',
    category: 'Web Development',
    tags: ['React', 'Next.js', 'TypeScript', 'Tailwind', 'Server Components'],
    sections: [
      {
        id: 's1',
        title: 'Next.js Fundamentals',
        lessons: [
          { id: 'l1', title: 'Introduction to Next.js 14', duration: '15:00', videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4', description: 'Learn what makes Next.js special.' },
          { id: 'l2', title: 'App Router Deep Dive', duration: '28:30', videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4', description: 'Master the new App Router.' }
        ]
      }
    ],
    reviews: [],
    createdAt: '2023-09-01',
    lastUpdated: '2024-01-25'
  },
  {
    id: '5',
    title: 'UI/UX Design Masterclass: Design System & Figma',
    subtitle: 'Learn UI/UX design from scratch. Master Figma, create design systems, and build stunning user interfaces.',
    description: 'Become a professional UI/UX designer. Learn design principles, user research, wireframing, prototyping, and how to create beautiful, user-centered designs. Master Figma from beginner to advanced.',
    instructor: {
      name: 'Sophie Williams',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=sophie',
      bio: 'Lead Designer at Figma. Previously Design Director at Airbnb.',
      students: 120000,
      courses: 7
    },
    thumbnail: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800',
    price: 84.99,
    originalPrice: 189.99,
    rating: 4.8,
    reviewCount: 34560,
    studentCount: 125000,
    duration: '28 hours',
    lessons: 186,
    level: 'Beginner',
    category: 'Design',
    tags: ['Figma', 'UI Design', 'UX Design', 'Prototyping', 'Design Systems'],
    sections: [
      {
        id: 's1',
        title: 'Design Fundamentals',
        lessons: [
          { id: 'l1', title: 'What is UI/UX Design?', duration: '12:00', videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4', description: 'Introduction to design.' }
        ]
      }
    ],
    reviews: [],
    createdAt: '2023-05-15',
    lastUpdated: '2024-01-18'
  },
  {
    id: '6',
    title: 'Python for Data Science & Visualization',
    subtitle: 'Master Python for data analysis with Pandas, NumPy, Matplotlib, and Seaborn. Build real-world projects.',
    description: 'Learn Python for Data Science from scratch. This course covers Pandas, NumPy, Matplotlib, Seaborn, and real-world data analysis projects. Perfect for aspiring data scientists and analysts.',
    instructor: {
      name: 'Dr. Maria Garcia',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=maria',
      bio: 'Data Science Lead at Netflix. PhD in Statistics from Stanford.',
      students: 180000,
      courses: 9
    },
    thumbnail: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=800',
    price: 74.99,
    originalPrice: 169.99,
    rating: 4.7,
    reviewCount: 28900,
    studentCount: 185000,
    duration: '35 hours',
    lessons: 245,
    level: 'Intermediate',
    category: 'Data Science',
    tags: ['Python', 'Pandas', 'NumPy', 'Data Visualization', 'Data Analysis'],
    sections: [
      {
        id: 's1',
        title: 'Python for Data Science',
        lessons: [
          { id: 'l1', title: 'Introduction to Data Science', duration: '10:00', videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4', description: 'Getting started with data science.' }
        ]
      }
    ],
    reviews: [],
    createdAt: '2023-02-28',
    lastUpdated: '2024-01-20'
  }
];

export function DataProvider({ children }: { children: ReactNode }) {
  const [courses] = useState<Course[]>(sampleCourses);
  const [enrollments, setEnrollments] = useState<Enrollment[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem('coursehub_enrollments');
    if (saved) {
      setEnrollments(JSON.parse(saved));
    }
  }, []);

  const saveEnrollments = (newEnrollments: Enrollment[]) => {
    setEnrollments(newEnrollments);
    localStorage.setItem('coursehub_enrollments', JSON.stringify(newEnrollments));
  };

  const enrollInCourse = (courseId: string) => {
    const newEnrollment: Enrollment = {
      courseId,
      enrolledAt: new Date().toISOString(),
      progress: {},
      completedLessons: []
    };
    saveEnrollments([...enrollments, newEnrollment]);
  };

  const updateProgress = (courseId: string, lessonId: string, progress: number) => {
    const updated = enrollments.map(e => {
      if (e.courseId === courseId) {
        return { ...e, progress: { ...e.progress, [lessonId]: progress } };
      }
      return e;
    });
    saveEnrollments(updated);
  };

  const completeLesson = (courseId: string, lessonId: string) => {
    const updated = enrollments.map(e => {
      if (e.courseId === courseId && !e.completedLessons.includes(lessonId)) {
        return { ...e, completedLessons: [...e.completedLessons, lessonId] };
      }
      return e;
    });
    saveEnrollments(updated);
  };

  const getEnrollment = (courseId: string) => {
    return enrollments.find(e => e.courseId === courseId);
  };

  const addReview = (courseId: string, rating: number, comment: string) => {
    // In a real app, this would update the course
    console.log('Review added:', { courseId, rating, comment });
  };

  return (
    <DataContext.Provider value={{ 
      courses, 
      enrollments, 
      enrollInCourse, 
      updateProgress, 
      completeLesson, 
      getEnrollment,
      addReview 
    }}>
      {children}
    </DataContext.Provider>
  );
}

export function useData() {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error('useData must be used within DataProvider');
  }
  return context;
}