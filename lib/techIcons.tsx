import * as SiIcons from 'react-icons/si';
import { IconType } from 'react-icons';
import { FaMicrosoft, FaCode } from 'react-icons/fa';

type TechIconProps = {
  tech: string;
  className?: string;
};

type TechInfo = {
  component: keyof typeof SiIcons | 'FaMicrosoft' | 'FaCode';
  color: string;
  isFa?: boolean;
  url: string;
};

type IconMap = {
  [key: string]: TechInfo;
};

const iconMap: IconMap = {
  'React + Vite': { 
    component: 'SiReact', 
    color: 'text-cyan-500',
    url: 'https://vitejs.dev/'
  },
  'Next.js': { 
    component: 'SiNextdotjs', 
    color: 'text-black dark:text-white',
    url: 'https://nextjs.org/'
  },
  'Node.js': { 
    component: 'SiNodedotjs', 
    color: 'text-green-600',
    url: 'https://nodejs.org/'
  },
  'Spring Boot': {
    component: 'SiSpringboot',
    color: 'text-green-500',
    url: 'https://spring.io/projects/spring-boot'
  },
  'NestJS': {
    component: 'SiNestjs',
    color: 'text-red-600',
    url: 'https://nestjs.com/'
  },
  'MySQL': { 
    component: 'SiMysql', 
    color: 'text-blue-600',
    url: 'https://www.mysql.com/'
  },
  'MongoDB': { 
    component: 'SiMongodb', 
    color: 'text-green-600',
    url: 'https://www.mongodb.com/'
  },
  'Supabase': {
    component: 'SiSupabase',
    color: 'text-emerald-500',
    url: 'https://supabase.com/'
  },
  'GitHub': { 
    component: 'SiGithub', 
    color: 'text-gray-800 dark:text-gray-200',
    url: 'https://github.com/'
  },
  'Microsoft Azure': { 
    component: 'FaMicrosoft', 
    color: 'text-blue-500', 
    isFa: true,
    url: 'https://azure.microsoft.com/'
  },
  'Google Cloud Platform': { 
    component: 'SiGooglecloud', 
    color: 'text-blue-400',
    url: 'https://cloud.google.com/'
  },
  'Docker': { 
    component: 'SiDocker', 
    color: 'text-blue-400',
    url: 'https://www.docker.com/'
  },
  'Vite': { 
    component: 'SiVite', 
    color: 'text-purple-500',
    url: 'https://vitejs.dev/'
  },
  'Tailwind CSS': {
    component: 'SiTailwindcss',
    color: 'text-cyan-500',
    url: 'https://tailwindcss.com/'
  },
  'shadcn/ui': {
    component: 'SiShadcnui',
    color: 'text-slate-700 dark:text-slate-200',
    url: 'https://ui.shadcn.com/'
  },
  '3js': {
    component: 'SiThreedotjs',
    color: 'text-gray-800 dark:text-gray-200',
    url: 'https://threejs.org/'
  },
  'Axios': {
    component: 'SiAxios',
    color: 'text-blue-500',
    url: 'https://axios-http.com/'
  },
  'Hibernate': {
    component: 'SiHibernate',
    color: 'text-yellow-700',
    url: 'https://hibernate.org/'
  },
  'Git': {
    component: 'SiGit',
    color: 'text-orange-600',
    url: 'https://git-scm.com/'
  },
  'Vercel': {
    component: 'SiVercel',
    color: 'text-black dark:text-white',
    url: 'https://vercel.com/'
  },
  'Render': {
    component: 'SiRender',
    color: 'text-blue-600',
    url: 'https://render.com/'
  },
  'Figma': {
    component: 'SiFigma',
    color: 'text-pink-600',
    url: 'https://www.figma.com/'
  },
  'Canva': {
    component: 'SiCanva',
    color: 'text-cyan-600',
    url: 'https://www.canva.com/'
  },
  'VS Code': {
    component: 'FaCode',
    color: 'text-blue-600',
    isFa: true,
    url: 'https://code.visualstudio.com/'
  },
  'VS Code + Claude Code': {
    component: 'FaCode',
    color: 'text-blue-600',
    isFa: true,
    url: 'https://code.visualstudio.com/'
  },
  'bolt.new': {
    component: 'SiStackblitz',
    color: 'text-orange-500',
    url: 'https://bolt.new/'
  }
};

export const TechIcon = ({ tech, className = '' }: TechIconProps) => {
  const iconInfo = iconMap[tech];

  // Concepts/tools without a brand icon (e.g. "State Management", "Unit Testing",
  // "JWT") render as plain text so they aren't squeezed into the icon-sized box.
  const textOnly = <span className="text-muted-foreground leading-tight">{tech}</span>;

  if (!iconInfo) {
    return textOnly;
  }

  // Create the icon component
  let icon;
  if (iconInfo.isFa) {
    if (iconInfo.component === 'FaMicrosoft') {
      icon = <FaMicrosoft className={`${iconInfo.color} ${className}`} />;
    } else if (iconInfo.component === 'FaCode') {
      icon = <FaCode className={`${iconInfo.color} ${className}`} />;
    } else {
      return textOnly;
    }
  } else {
    const IconComponent = SiIcons[iconInfo.component as keyof typeof SiIcons] as IconType;
    if (!IconComponent) {
      console.warn(`Icon component not found for: ${tech}`);
      return textOnly;
    }
    icon = <IconComponent className={`${iconInfo.color} ${className}`} />;
  }

  // Wrap with link if URL is available
  return (
    <a 
      href={iconInfo.url} 
      target="_blank" 
      rel="noopener noreferrer"
      className="inline-flex items-center hover:opacity-80 transition-opacity"
      aria-label={`Visit ${tech} website`}
    >
      {icon}
      <span className="ml-2 text-muted-foreground leading-tight">{tech}</span>
    </a>
  );
};
