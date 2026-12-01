export type Lang = 'pt' | 'en';

export interface Dictionary {
  meta: { title: string; description: string };
  header: {
    logo: string;
    nav: string;
    home: string;
    about: string;
    experience: string;
    contact: string;
    switchLanguage: string;
    otherLang: string;
    toLight: string;
    toDark: string;
    openMenu: string;
    closeMenu: string;
    skip: string;
  };
  hero: {
    eyebrow: string;
    line1: string;
    line2: string;
    highlight: string;
    tagline: string;
    ctaContact: string;
    ctaExperience: string;
    clock: string;
  };
  about: {
    label: string;
    text: string;
    years: string;
    yearsLabel: string;
    cloud: string;
    cloudLabel: string;
    fullstack: string;
    fullstackLabel: string;
  };
  experience: {
    label: string;
    title: string;
    text: string;
    subtitle: string;
    description: string;
    groups: { frontend: string; backend: string; cloud: string; data: string; tools: string };
  };
  contact: {
    label: string;
    title: string;
    text: string;
    textSub: string;
    email: string;
    linkedin: string;
    github: string;
  };
  footer: { text: string; top: string };
}

export const pt: Dictionary = {
  meta: {
    title: 'Andressa | dev',
    description:
      'Portfólio de Andressa Fortuna, desenvolvedora Full Stack com mais de 3 anos de experiência na criação de soluções digitais.',
  },
  header: {
    logo: '<Andressa />',
    nav: 'Navegação principal',
    home: 'Início',
    about: 'Sobre',
    experience: 'Experiência',
    contact: 'Contato',
    switchLanguage: 'Mudar para inglês',
    otherLang: 'EN',
    toLight: 'Ativar tema claro',
    toDark: 'Ativar tema escuro',
    openMenu: 'Abrir menu',
    closeMenu: 'Fechar menu',
    skip: 'Pular para o conteúdo',
  },
  hero: {
    eyebrow: 'Andressa Fortuna · Desenvolvedora Full Stack / Brasil',
    line1: 'Transformo',
    line2: 'ideias em',
    highlight: 'experiências',
    tagline:
      'Desenvolvedora Full Stack com mais de 3 anos de experiência na criação de soluções digitais.',
    ctaContact: 'Vamos conversar',
    ctaExperience: 'Ver experiência',
    clock: 'Brasil',
  },
  about: {
    label: 'Sobre',
    text: 'Apaixonada por transformar ideias em experiências intuitivas e funcionais, entregando valor e qualidade em cada projeto. Tenho perfil colaborativo, foco na melhoria contínua e compromisso com resultados de alto impacto.',
    years: '3+',
    yearsLabel: 'anos de experiência',
    cloud: 'Valor em cada projeto',
    cloudLabel: 'qualidade',
    fullstack: 'Full Stack',
    fullstackLabel: 'do front ao back',
  },
  experience: {
    label: 'Experiência',
    title: 'Experiência',
    text: 'Ao longo da minha jornada profissional, tive a oportunidade de trabalhar com uma ampla gama de tecnologias e frameworks. Minha experiência abrange desde desenvolvimento frontend com frameworks modernos até desenvolvimento backend com tecnologias robustas do lado do servidor. Colaborei em diversos projetos que fortaleceram minhas habilidades em gerenciamento de banco de dados, controle de versão e tecnologias em nuvem.',
    subtitle: 'Tecnologias & Ferramentas',
    description:
      'Estas são as principais tecnologias e ferramentas com as quais trabalhei ao longo da minha carreira, cada uma contribuindo para o meu crescimento.',
    groups: {
      frontend: 'Front-end',
      backend: 'Back-end',
      cloud: 'Cloud · AWS',
      data: 'Dados & cache',
      tools: 'Ferramentas',
    },
  },
  contact: {
    label: 'Contato',
    title: 'Vamos nos Conectar!',
    text: 'Estou sempre aberta para discutir novos projetos, ideias criativas ou oportunidades de fazer parte da sua visão.',
    textSub: 'Vamos criar algo incrível juntos!',
    email: 'E-mail',
    linkedin: 'LinkedIn',
    github: 'GitHub',
  },
  footer: { text: 'Desenvolvido por Andressa Fortuna', top: 'Voltar ao topo' },
};

export const en: Dictionary = {
  meta: {
    title: 'Andressa | dev',
    description:
      "Andressa Fortuna's portfolio: Full Stack developer with over 3 years of experience building digital solutions.",
  },
  header: {
    logo: '<Andressa />',
    nav: 'Main navigation',
    home: 'Home',
    about: 'About',
    experience: 'Work',
    contact: 'Contact',
    switchLanguage: 'Switch to Portuguese',
    otherLang: 'PT',
    toLight: 'Switch to light theme',
    toDark: 'Switch to dark theme',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    skip: 'Skip to content',
  },
  hero: {
    eyebrow: 'Andressa Fortuna · Full Stack Developer / Brazil',
    line1: 'I turn',
    line2: 'ideas into',
    highlight: 'experiences',
    tagline:
      'Full Stack Developer with over 3 years of experience building digital solutions.',
    ctaContact: "Let's talk",
    ctaExperience: 'See my work',
    clock: 'Brazil',
  },
  about: {
    label: 'About',
    text: 'Passionate about turning ideas into intuitive and functional experiences, delivering value and quality in every project. I have a collaborative mindset, focus on continuous improvement, and a strong commitment to impactful results.',
    years: '3+',
    yearsLabel: 'years of experience',
    cloud: 'Value in every project',
    cloudLabel: 'Quality',
    fullstack: 'Full Stack',
    fullstackLabel: 'front to back',
  },
  experience: {
    label: 'Work',
    title: 'Experience',
    text: "Throughout my professional journey, I've had the opportunity to work with a diverse range of technologies and frameworks. My experience spans from frontend development with modern frameworks to backend development with robust server-side technologies. I've collaborated on various projects that have strengthened my skills in database management, version control, and cloud technologies.",
    subtitle: 'Technologies & Tools',
    description:
      "These are the main technologies and tools I've worked with throughout my career, each contributing to my growth.",
    groups: {
      frontend: 'Front-end',
      backend: 'Back-end',
      cloud: 'Cloud · AWS',
      data: 'Data & cache',
      tools: 'Tools',
    },
  },
  contact: {
    label: 'Contact',
    title: "Let's Connect!",
    text: "I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision.",
    textSub: "Let's create something amazing together!",
    email: 'Email',
    linkedin: 'LinkedIn',
    github: 'GitHub',
  },
  footer: { text: 'Developed by Andressa Fortuna', top: 'Back to top' },
};

export const dictionaries: Record<Lang, Dictionary> = { pt, en };
