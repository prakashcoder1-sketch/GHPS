
export enum UserRole {
  ADMIN = 'Admin',
  PRINCIPAL = 'Principal/Director',
  TEACHER = 'Teacher',
  PARENT = 'Parent',
  STUDENT = 'Student'
}

export type IDCardTemplate = 'classic' | 'modern' | 'vertical';

export interface GalleryItem {
  id: string;
  type: 'image' | 'video';
  url: string;
  title: string;
  category: string;
  date: string;
}

export interface User {
  id: string;
  role: UserRole;
  username: string;
  name: string;
  guardianName?: string;
  photoUrl?: string;
  password?: string;
  details?: string;
  childId?: string; 
  classId?: string; 
  idCardUrl?: string; 
  permissions?: string[]; 
  subjects?: string[];
  meta?: {
    dob?: string;
    gender?: string;
    address?: string;
    contactInfo?: string;
    guardianContact?: string;
    guardianRelationship?: string;
    emergencyContactName?: string;
    emergencyContactPhone?: string;
    identityDocs?: string[];
    academicHistory?: {
      previousSchool?: string;
      hasTC?: boolean;
      hasMigration?: boolean;
    };
    healthInfo?: {
      allergies?: string;
      medicalConditions?: string;
      isFit?: boolean;
    };
    socialCategory?: string;
    isMinority?: boolean;
    hasIncomeCertificate?: boolean;
    professional?: {
      references?: string;
      backgroundCheckStatus?: 'Pending' | 'Verified' | 'Failed';
      education?: { degree: string; institution: string; year: string }[];
      licensure?: string;
      experience?: { school: string; years: string; subject: string }[];
      pedagogy?: {
        motivation?: string;
        challengingStudentStrategy?: string;
        differentiationApproach?: string;
        collaborationStyle?: string;
      };
      standardsKnowledge?: string[]; 
    };
  };
}

export interface LessonPlan {
  id: string;
  teacherId: string;
  classId: string;
  subject: string;
  topic: string;
  objectives: string[];
  materialsNeeded: string[];
  date: string;
}

export interface StudyMaterial {
  id: string;
  title: string;
  type: 'PDF' | 'Video' | 'Link' | 'Document';
  classId: string;
  subject: string;
  url: string;
}

export interface VirtualClass {
  id: string;
  title: string;
  subject: string;
  startTime: string;
  duration: number; 
  link: string;
  teacherName: string;
}

export interface Policy {
  id: string;
  title: string;
  content: string;
  category: 'Admission' | 'Conduct' | 'Fees' | 'Safety' | 'General';
  lastUpdated: string;
}

export interface AttendanceRecord {
  studentId: string;
  status: 'P' | 'L' | 'A' | null;
}

export interface LeaveRequest {
  id: string;
  studentId: string;
  studentName: string;
  classId: string;
  startDate: string;
  endDate: string;
  reason: string;
  status: 'Pending' | 'Approved' | 'Rejected';
}

export interface Timetable {
  id: string;
  targetId: string; 
  imageUrl: string;
  lastUpdated: string;
}

export interface SchoolDocument {
  id: string;
  name: string;
  type: 'Certificate' | 'Identity' | 'Academic' | 'Other';
  ownerName: string;
  ownerRole: UserRole;
  url: string;
  date: string;
}

export interface Vehicle {
  id: string;
  plateNumber: string;
  model: string;
  capacity: number;
  status: 'Active' | 'Maintenance' | 'Out of Service';
  lastMaintenance: string;
  driverName: string;
  currentLat?: number;
  currentLng?: number;
}

export interface TransportRoute {
  id: string;
  name: string;
  stops: string[];
  vehicleId: string;
  morningTime: string;
  eveningTime: string;
}

export interface InventoryItem {
  id: string;
  name: string;
  category: 'Electronics' | 'Lab' | 'Uniform' | 'Sports' | 'Stationery';
  quantity: number;
  unit: string;
  threshold: number; 
  lastAudit: string;
}

export interface PurchaseOrder {
  id: string;
  itemName: string;
  quantity: number;
  supplier: string;
  status: 'Pending' | 'Approved' | 'Fulfilled' | 'Rejected';
  date: string;
}

export interface Announcement {
  id: string;
  title: string;
  content: string;
  date: string;
  author: string;
}

export interface Homework {
  id: string;
  classId: string;
  subject: string;
  content: string;
  dueDate: string;
}

export interface ExamResult {
  id: string;
  studentId: string;
  subject: string;
  score: number;
  total: number;
  grade: string;
}

export interface Message {
  id: string;
  fromId: string;
  fromName: string;
  roomId: string;
  content: string;
  timestamp: string;
}

export interface ChatRoom {
  id: string;
  name: string;
  type: 'broadcast' | 'private' | 'group';
  participantIds: string[];
  lastMessage?: string;
  lastMessageTime?: string;
}

export type EventType = 'holiday' | 'exam' | 'assignment' | 'event';

export interface CalendarEvent {
  id: string;
  title: string;
  date: string;
  type: EventType;
  description: string;
  roles: UserRole[];
  classId?: string;
}
