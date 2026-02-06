export enum ProjectCategory {
  RESIDENTIAL = 'Residential',
  COMMERCIAL = 'Commercial',
  INTERIOR = 'Interior',
}

export interface Project {
  id: string;
  title: string;
  category: ProjectCategory;
  location: string;
  image: string;
  description: string;
  client?: string;
  area?: string;
  year?: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  iconName: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  content: string;
}