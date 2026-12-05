interface Project {
  name: string;
  summary: string;
  contribution: string;
  website?: string;
}

export const selectedProjects: Project[] = [
  {
    name: 'Trade Health',
    summary: 'A telehealth platform where workers can book online doctor visits and employers can manage enrollment.',
    contribution: 'I led the design and development of the platform, including patient intake, clinical records, and employer billing.',
  },
  {
    name: 'PropForce',
    summary: 'A platform that helps real estate teams manage property inquiries and follow up with clients.',
    contribution: 'At Dubizzle Labs, I helped reduce the time it took to retrieve key information by 45% and modernized the tools used by real estate partners.',
    website: 'https://www.propforce.com/en',
  },
];
