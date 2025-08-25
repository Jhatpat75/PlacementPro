export type Job = {
  id: string;
  title: string;
  company: string;
  sector: string;
  location: string;
  salary: string;
  skills: string[];
  description: string;
  requirements: string[];
};

export type Candidate = {
  id: string;
  name: string;
  email: string;
  phone: string;
  skills: string[];
  experience: string;
  location: string;
  avatar: string;
};

export type CompanyHR = {
  id: string;
  name: string;
  contactPerson: string;
  email: string;
  phone: string;
  sector: string;
};

export type Application = {
  id: string;
  jobId: string;
  candidateId: string;
  status: 'Broadcasted' | 'Applied';
};
