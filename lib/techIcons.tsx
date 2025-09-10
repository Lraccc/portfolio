import * as SiIcons from 'react-icons/si';
import { IconType } from 'react-icons';
import { FaMicrosoft } from 'react-icons/fa';

type TechIconProps = {
  tech: string;
  className?: string;
};

type TechInfo = {
  component: keyof typeof SiIcons | 'FaMicrosoft';
  color: string;
  isFa?: boolean;
  url: string;
};

type IconMap = {
  [key: string]: TechInfo;
};

const iconMap: IconMap = {
  'HTML': { 
    component: 'SiHtml5', 
    color: 'text-orange-500',
    url: 'https://developer.mozilla.org/en-US/docs/Web/HTML'
  },
  'CSS': { 
    component: 'SiCss3', 
    color: 'text-blue-500',
    url: 'https://developer.mozilla.org/en-US/docs/Web/CSS'
  },
  'JavaScript': { 
    component: 'SiJavascript', 
    color: 'text-yellow-400',
    url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript'
  },
  'TypeScript': { 
    component: 'SiTypescript', 
    color: 'text-blue-600',
    url: 'https://www.typescriptlang.org/'
  },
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
  'Express': { 
    component: 'SiExpress', 
    color: 'text-gray-800 dark:text-gray-200',
    url: 'https://expressjs.com/'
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
};

export const TechIcon = ({ tech, className = '' }: TechIconProps) => {
  const iconInfo = iconMap[tech];
  
  if (!iconInfo) {
    return <span className={className}>{tech}</span>;
  }

  // Create the icon component
  let icon;
  if (iconInfo.isFa && iconInfo.component === 'FaMicrosoft') {
    icon = <FaMicrosoft className={`${iconInfo.color} ${className}`} />;
  } else {
    const IconComponent = SiIcons[iconInfo.component as keyof typeof SiIcons] as IconType;
    if (!IconComponent) {
      console.warn(`Icon component not found for: ${tech}`);
      return <span className={className}>{tech}</span>;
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
