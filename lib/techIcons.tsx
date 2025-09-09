import * as SiIcons from 'react-icons/si';
import { IconType } from 'react-icons';
import { FaMicrosoft } from 'react-icons/fa';

type TechIconProps = {
  tech: string;
  className?: string;
};

// Define a type for the icon map to improve type safety
type IconMap = {
  [key: string]: {
    component: keyof typeof SiIcons | 'FaMicrosoft';
    color: string;
    isFa?: boolean;
  };
};

const iconMap: IconMap = {
  'HTML': { component: 'SiHtml5', color: 'text-orange-500' },
  'CSS': { component: 'SiCss3', color: 'text-blue-500' },
  'JavaScript': { component: 'SiJavascript', color: 'text-yellow-400' },
  'TypeScript': { component: 'SiTypescript', color: 'text-blue-600' },
  'React + Vite': { component: 'SiReact', color: 'text-cyan-500' },
  'Next.js': { component: 'SiNextdotjs', color: 'text-black dark:text-white' },
  'Node.js': { component: 'SiNodedotjs', color: 'text-green-600' },
  'Spring Boot': { component: 'SiSpringboot', color: 'text-green-500' },
  'Express': { component: 'SiExpress', color: 'text-gray-800 dark:text-gray-200' },
  'MySQL': { component: 'SiMysql', color: 'text-blue-600' },
  'MongoDB': { component: 'SiMongodb', color: 'text-green-600' },
  'GitHub': { component: 'SiGithub', color: 'text-gray-800 dark:text-gray-200' },
  // Microsoft Azure - using Font Awesome's Microsoft icon
  'Microsoft Azure': { component: 'FaMicrosoft', color: 'text-blue-500', isFa: true },
  'Google Cloud Platform': { component: 'SiGooglecloud', color: 'text-blue-400' },
  'Docker': { component: 'SiDocker', color: 'text-blue-400' },
  'Vite': { component: 'SiVite', color: 'text-purple-500' },
};

export const TechIcon = ({ tech, className = '' }: TechIconProps) => {
  const iconInfo = iconMap[tech];
  
  if (!iconInfo) {
    return <span className={className}>{tech}</span>;
  }

  // Handle Font Awesome icons differently
  if (iconInfo.isFa && iconInfo.component === 'FaMicrosoft') {
    return <FaMicrosoft className={`${iconInfo.color} ${className}`} />;
  }

  // Handle Simple Icons
  const IconComponent = SiIcons[iconInfo.component as keyof typeof SiIcons] as IconType;
  
  if (!IconComponent) {
    console.warn(`Icon component not found for: ${tech}`);
    return <span className={className}>{tech}</span>;
  }

  return <IconComponent className={`${iconInfo.color} ${className}`} />;
};
