// Import icons by name (not `import * as`) so only the icons used here end up
// in the production bundle — react-icons/si alone is ~5 MB. Font Awesome comes
// from fa6 (shared with ContactForm) so dev builds don't load a second icon set.
import {
  SiReact,
  SiNextdotjs,
  SiNodedotjs,
  SiSpringboot,
  SiNestjs,
  SiMysql,
  SiMongodb,
  SiSupabase,
  SiGithub,
  SiGooglecloud,
  SiDocker,
  SiVite,
  SiTailwindcss,
  SiShadcnui,
  SiThreedotjs,
  SiAxios,
  SiHibernate,
  SiGit,
  SiVercel,
  SiRender,
  SiFigma,
  SiCanva,
  SiTypescript,
  SiFramer,
  SiExpress,
  SiPostgresql,
  SiJest,
} from 'react-icons/si';
import { IconType } from 'react-icons';
import { FaMicrosoft, FaCode } from 'react-icons/fa6';

type TechIconProps = {
  tech: string;
  className?: string;
};

type TechInfo = {
  icon: IconType;
  color: string;
  url: string;
};

type IconMap = {
  [key: string]: TechInfo;
};

const iconMap: IconMap = {
  'React + Vite': {
    icon: SiReact,
    color: 'text-cyan-500',
    url: 'https://vitejs.dev/'
  },
  'Next.js': {
    icon: SiNextdotjs,
    color: 'text-black dark:text-white',
    url: 'https://nextjs.org/'
  },
  'Node.js': {
    icon: SiNodedotjs,
    color: 'text-green-600',
    url: 'https://nodejs.org/'
  },
  'Spring Boot': {
    icon: SiSpringboot,
    color: 'text-green-500',
    url: 'https://spring.io/projects/spring-boot'
  },
  'NestJS': {
    icon: SiNestjs,
    color: 'text-red-600',
    url: 'https://nestjs.com/'
  },
  'MySQL': {
    icon: SiMysql,
    color: 'text-blue-600',
    url: 'https://www.mysql.com/'
  },
  'MongoDB': {
    icon: SiMongodb,
    color: 'text-green-600',
    url: 'https://www.mongodb.com/'
  },
  'Supabase': {
    icon: SiSupabase,
    color: 'text-emerald-500',
    url: 'https://supabase.com/'
  },
  'GitHub': {
    icon: SiGithub,
    color: 'text-gray-800 dark:text-gray-200',
    url: 'https://github.com/'
  },
  'Microsoft Azure': {
    icon: FaMicrosoft,
    color: 'text-blue-500',
    url: 'https://azure.microsoft.com/'
  },
  'Google Cloud Platform': {
    icon: SiGooglecloud,
    color: 'text-blue-400',
    url: 'https://cloud.google.com/'
  },
  'Docker': {
    icon: SiDocker,
    color: 'text-blue-400',
    url: 'https://www.docker.com/'
  },
  'Vite': {
    icon: SiVite,
    color: 'text-purple-500',
    url: 'https://vitejs.dev/'
  },
  'Tailwind CSS': {
    icon: SiTailwindcss,
    color: 'text-cyan-500',
    url: 'https://tailwindcss.com/'
  },
  'shadcn/ui': {
    icon: SiShadcnui,
    color: 'text-slate-700 dark:text-slate-200',
    url: 'https://ui.shadcn.com/'
  },
  '3js': {
    icon: SiThreedotjs,
    color: 'text-gray-800 dark:text-gray-200',
    url: 'https://threejs.org/'
  },
  'Axios': {
    icon: SiAxios,
    color: 'text-blue-500',
    url: 'https://axios-http.com/'
  },
  'Hibernate': {
    icon: SiHibernate,
    color: 'text-yellow-700',
    url: 'https://hibernate.org/'
  },
  'Git': {
    icon: SiGit,
    color: 'text-orange-600',
    url: 'https://git-scm.com/'
  },
  'Vercel': {
    icon: SiVercel,
    color: 'text-black dark:text-white',
    url: 'https://vercel.com/'
  },
  'Render': {
    icon: SiRender,
    color: 'text-blue-600',
    url: 'https://render.com/'
  },
  'Figma': {
    icon: SiFigma,
    color: 'text-pink-600',
    url: 'https://www.figma.com/'
  },
  'Canva': {
    icon: SiCanva,
    color: 'text-cyan-600',
    url: 'https://www.canva.com/'
  },
  'VS Code': {
    icon: FaCode,
    color: 'text-blue-600',
    url: 'https://code.visualstudio.com/'
  },
  'VS Code + Claude Code': {
    icon: FaCode,
    color: 'text-blue-600',
    url: 'https://code.visualstudio.com/'
  },
  'React': {
    icon: SiReact,
    color: 'text-cyan-500',
    url: 'https://react.dev/'
  },
  'TypeScript': {
    icon: SiTypescript,
    color: 'text-blue-600',
    url: 'https://www.typescriptlang.org/'
  },
  'Framer Motion': {
    icon: SiFramer,
    color: 'text-blue-500',
    url: 'https://www.framer.com/motion/'
  },
  'React Native': {
    icon: SiReact,
    color: 'text-cyan-500',
    url: 'https://reactnative.dev/'
  },
  'Express': {
    icon: SiExpress,
    color: 'text-black dark:text-white',
    url: 'https://expressjs.com/'
  },
  'PostgreSQL': {
    icon: SiPostgresql,
    color: 'text-sky-600',
    url: 'https://www.postgresql.org/'
  },
  'Jest': {
    icon: SiJest,
    color: 'text-pink-600',
    url: 'https://jestjs.io/'
  }
};

export const TechIcon = ({ tech, className = '' }: TechIconProps) => {
  const iconInfo = iconMap[tech];

  // Concepts/tools without a brand icon (e.g. "State Management", "Unit Testing",
  // "JWT") render as plain text so they aren't squeezed into the icon-sized box.
  if (!iconInfo) {
    return <span className="text-muted-foreground leading-tight">{tech}</span>;
  }

  const Icon = iconInfo.icon;

  // Wrap with link if URL is available
  return (
    <a
      href={iconInfo.url}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center hover:opacity-80 transition-opacity"
      aria-label={`Visit ${tech} website`}
    >
      <Icon className={`${iconInfo.color} ${className}`} />
      <span className="ml-2 text-muted-foreground leading-tight">{tech}</span>
    </a>
  );
};
