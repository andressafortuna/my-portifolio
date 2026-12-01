export type StackGroupKey = 'frontend' | 'backend' | 'cloud' | 'data' | 'tools';

export interface StackGroup {
  key: StackGroupKey;
  items: string[];
}

export const STACK_GROUPS: StackGroup[] = [
  {
    key: 'frontend',
    items: ['TypeScript', 'JavaScript', 'Angular', 'React', 'HTML', 'CSS', 'Tailwind CSS'],
  },
  { key: 'backend', items: ['C#', '.NET', 'Node.js'] },
  { key: 'cloud', items: ['AWS', 'S3', 'SQS', 'SNS'] },
  { key: 'tools', items: ['Git', 'GitHub'] },
  {
    key: 'data',
    items: [
      'PostgreSQL',
      'Aurora PostgreSQL',
      'DynamoDB',
      'Redis',
      'Valkey',
      'SQL',
      'MySQL',
      'SQL Server',
      'MongoDB',
    ],
  },
];

export const ALL_TECH: string[] = STACK_GROUPS.flatMap((g) => g.items);

export const LINKS = {
  email: 'mailto:andressafortuna1@gmail.com',
  linkedin: 'https://www.linkedin.com/in/andressafortuna/',
  github: 'https://github.com/andressafortuna',
};
