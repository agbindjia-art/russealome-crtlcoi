export type PageId =
  | 'home'
  | 'about'
  | 'courses'
  | 'formations'
  | 'studies'
  | 'services'
  | 'culture'
  | 'news'
  | 'registration'
  | 'contact'
  | 'privacy'
  | 'terms'
  | 'legal';

export interface SiteConfig {
  name: string;
  institutionalName: string;
  sigle: string;
  slogan: string;
  location: string;
  phone: string;
  whatsappNumber: string;
  email: string;
  googleFormsUrl: string;
  facebookUrl: string;
  instagramUrl: string;
  tiktokUrl: string;
  youtubeUrl: string;
  telegramUrl: string;
  whatsappPrefilledMessage: string;
}

export interface CourseLevel {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  description: string;
  syllabus: string[];
  duration: string;
  price: string;
  badge: string;
  recommendedFor: string;
}

export interface ServiceItem {
  id: string;
  iconName: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  features: string[];
}

export interface StudyStep {
  stepNumber: string;
  title: string;
  description: string;
  details: string;
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  category: 'Actualités' | 'Inscriptions' | 'Culture' | 'Études en Russie' | 'Biélorussie';
  date: string;
  author: string;
  excerpt: string;
  content: string;
  imageUrl: string;
  readTime: string;
}

export interface Testimonial {
  id: string;
  name: string;
  roleOrCourse: string;
  photoUrl: string;
  comment: string;
  rating: number;
  isPublished: boolean;
}

export interface SiteStats {
  studentsCount: string;
  coursesCount: string;
  programsCount: string;
  countriesCount: string;
}

export interface ScheduleItem {
  id: string;
  day: string;
  timeSlot: string;
  sessionType: string;
  level: string;
}

export interface RegistrationFormData {
  nom: string;
  prenom: string;
  sexe: 'M' | 'F' | 'Autre';
  dateNaissance: string;
  nationalite: string;
  profession: string;
  niveauEtudes: string;
  telephone: string;
  whatsapp: string;
  email: string;
  quartier: string;
  ville: string;
  formationSouhaitee: string;
  disponibilites: string[];
  motivation: string;
  dejaEtudieRusse: boolean;
  commentConnu: string;
  photoFile?: File | null;
  pieceIdentiteFile?: File | null;
  accepteReglement: boolean;
}
