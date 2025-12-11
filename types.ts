import React from 'react';

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  description: string[];
  metrics: string[]; // Key achievements/numbers
  type: 'data' | 'content' | 'user' | 'management';
  images?: string[]; // Added: Optional array for image URLs
}

export interface EducationItem {
  school: string;
  degree: string;
  period: string;
  details: string[];
  logoPlaceholder: string;
}

export interface SkillCategory {
  category: string;
  skills: string[];
  icon: React.ReactNode;
}