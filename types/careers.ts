/** Status values supported for candidate job applications. */
export type ApplicationStatus = "PENDING" | "REVIEWED" | "SHORTLISTED" | "REJECTED";

/** Job posting entity shared between public careers and admin portal. */
export interface JobItem {
  id: string;
  title: string;
  department: string;
  location: string;
  jobType: string;
  experience: string;
  salary?: string | null;
  description: string;
  responsibilities: string[];
  requirements: string[];
  benefits: string[];
  isOpen: boolean;
  isHidden: boolean;
  createdAt: string;
  updatedAt?: string;
  _count?: {
    applications: number;
  };
}

/** Candidate job application record returned from the applications API. */
export interface ApplicationItem {
  id: string;
  jobId: string;
  name: string;
  email: string;
  phone: string;
  experience: string;
  portfolioUrl?: string | null;
  resumeUrl?: string | null;
  message?: string | null;
  status: ApplicationStatus | string;
  createdAt: string;
  job?: {
    id: string;
    title: string;
    department: string;
    location: string;
  };
}

/** Client-side application submission form state. */
export interface CareerApplicationFormData {
  name: string;
  email: string;
  phone: string;
  experience: string;
  portfolioUrl: string;
  resumeUrl: string;
  message: string;
}
