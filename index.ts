export interface Product {
  id: string;
  name: string;
  description: string;
  category: string;
  subcategory?: string;
  image?: string;
  features?: string[];
  pdf?: string;
}

export interface ProductCategory {
  id: string;
  name: string;
  slug: string;
  description: string;
  image?: string;
  subcategories?: string[];
  products: Product[];
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon?: string;
  features: string[];
}

export interface TimelineEvent {
  year: number;
  title: string;
  description: string;
}

export interface Brand {
  id: string;
  name: string;
  logo: string;
  website?: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  category: string;
  image: string;
  year?: number;
}

export interface Certificate {
  id: string;
  title: string;
  issuer: string;
  year?: number;
  image?: string;
}

export interface Event {
  id: string;
  title: string;
  description: string;
  date: string;
  image?: string;
}

export interface NavItem {
  label: string;
  href: string;
  children?: NavItem[];
}

export interface SEOMetadata {
  title: string;
  description: string;
  keywords?: string[];
  ogImage?: string;
  canonical?: string;
}
