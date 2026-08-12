import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  PageId,
  SiteConfig,
  CourseLevel,
  ServiceItem,
  BlogPost,
  Testimonial,
  SiteStats,
  ScheduleItem,
} from '../types';
import {
  initialSiteConfig,
  initialStats,
  initialCourses,
  initialServices,
  initialBlogPosts,
  initialTestimonials,
  initialSchedules,
} from '../data/initialData';

interface SiteContextType {
  activePage: PageId;
  setActivePage: (page: PageId) => void;
  siteConfig: SiteConfig;
  updateSiteConfig: (newConfig: Partial<SiteConfig>) => void;
  stats: SiteStats;
  updateStats: (newStats: Partial<SiteStats>) => void;
  courses: CourseLevel[];
  updateCourse: (id: string, updatedCourse: Partial<CourseLevel>) => void;
  services: ServiceItem[];
  posts: BlogPost[];
  addPost: (post: Omit<BlogPost, 'id'>) => void;
  deletePost: (id: string) => void;
  testimonials: Testimonial[];
  addTestimonial: (t: Omit<Testimonial, 'id'>) => void;
  schedules: ScheduleItem[];
  
  // Modals & Drawers
  isRegistrationModalOpen: boolean;
  openRegistrationModal: (courseName?: string) => void;
  closeRegistrationModal: () => void;
  selectedCourseForRegistration: string;
  
  isQrModalOpen: boolean;
  openQrModal: () => void;
  closeQrModal: () => void;
  
  isAdminOpen: boolean;
  setIsAdminOpen: (open: boolean) => void;

  resetToDefault: () => void;
}

const SiteContext = createContext<SiteContextType | undefined>(undefined);

const STORAGE_KEYS = {
  CONFIG: 'russealome_site_config_v1',
  STATS: 'russealome_stats_v1',
  COURSES: 'russealome_courses_v1',
  POSTS: 'russealome_posts_v1',
  TESTIMONIALS: 'russealome_testimonials_v1',
};

export const SiteProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [activePage, setActivePage] = useState<PageId>('home');
  
  const [siteConfig, setSiteConfig] = useState<SiteConfig>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.CONFIG);
    return saved ? JSON.parse(saved) : initialSiteConfig;
  });

  const [stats, setStats] = useState<SiteStats>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.STATS);
    return saved ? JSON.parse(saved) : initialStats;
  });

  const [courses, setCourses] = useState<CourseLevel[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.COURSES);
    return saved ? JSON.parse(saved) : initialCourses;
  });

  const [posts, setPosts] = useState<BlogPost[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.POSTS);
    return saved ? JSON.parse(saved) : initialBlogPosts;
  });

  const [testimonials, setTestimonials] = useState<Testimonial[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.TESTIMONIALS);
    return saved ? JSON.parse(saved) : initialTestimonials;
  });

  const [services] = useState<ServiceItem[]>(initialServices);
  const [schedules] = useState<ScheduleItem[]>(initialSchedules);

  // Modals
  const [isRegistrationModalOpen, setIsRegistrationModalOpen] = useState(false);
  const [selectedCourseForRegistration, setSelectedCourseForRegistration] = useState('');
  const [isQrModalOpen, setIsQrModalOpen] = useState(false);
  const [isAdminOpen, setIsAdminOpen] = useState(false);

  // Persistence
  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.CONFIG, JSON.stringify(siteConfig));
  }, [siteConfig]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.STATS, JSON.stringify(stats));
  }, [stats]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.COURSES, JSON.stringify(courses));
  }, [courses]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.POSTS, JSON.stringify(posts));
  }, [posts]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.TESTIMONIALS, JSON.stringify(testimonials));
  }, [testimonials]);

  const updateSiteConfig = (newConfig: Partial<SiteConfig>) => {
    setSiteConfig((prev) => ({ ...prev, ...newConfig }));
  };

  const updateStats = (newStats: Partial<SiteStats>) => {
    setStats((prev) => ({ ...prev, ...newStats }));
  };

  const updateCourse = (id: string, updated: Partial<CourseLevel>) => {
    setCourses((prev) =>
      prev.map((c) => (c.id === id ? { ...c, ...updated } : c))
    );
  };

  const addPost = (newPostData: Omit<BlogPost, 'id'>) => {
    const post: BlogPost = {
      ...newPostData,
      id: 'post-' + Date.now(),
    };
    setPosts((prev) => [post, ...prev]);
  };

  const deletePost = (id: string) => {
    setPosts((prev) => prev.filter((p) => p.id !== id));
  };

  const addTestimonial = (tData: Omit<Testimonial, 'id'>) => {
    const t: Testimonial = {
      ...tData,
      id: 'tem-' + Date.now(),
    };
    setTestimonials((prev) => [t, ...prev]);
  };

  const openRegistrationModal = (courseName?: string) => {
    if (courseName) setSelectedCourseForRegistration(courseName);
    setIsRegistrationModalOpen(true);
  };

  const closeRegistrationModal = () => {
    setIsRegistrationModalOpen(false);
  };

  const openQrModal = () => setIsQrModalOpen(true);
  const closeQrModal = () => setIsQrModalOpen(false);

  const resetToDefault = () => {
    localStorage.removeItem(STORAGE_KEYS.CONFIG);
    localStorage.removeItem(STORAGE_KEYS.STATS);
    localStorage.removeItem(STORAGE_KEYS.COURSES);
    localStorage.removeItem(STORAGE_KEYS.POSTS);
    localStorage.removeItem(STORAGE_KEYS.TESTIMONIALS);

    setSiteConfig(initialSiteConfig);
    setStats(initialStats);
    setCourses(initialCourses);
    setPosts(initialBlogPosts);
    setTestimonials(initialTestimonials);
  };

  return (
    <SiteContext.Provider
      value={{
        activePage,
        setActivePage,
        siteConfig,
        updateSiteConfig,
        stats,
        updateStats,
        courses,
        updateCourse,
        services,
        posts,
        addPost,
        deletePost,
        testimonials,
        addTestimonial,
        schedules,
        isRegistrationModalOpen,
        openRegistrationModal,
        closeRegistrationModal,
        selectedCourseForRegistration,
        isQrModalOpen,
        openQrModal,
        closeQrModal,
        isAdminOpen,
        setIsAdminOpen,
        resetToDefault,
      }}
    >
      {children}
    </SiteContext.Provider>
  );
};

export const useSite = () => {
  const context = useContext(SiteContext);
  if (!context) {
    throw new Error('useSite must be used within a SiteProvider');
  }
  return context;
};
