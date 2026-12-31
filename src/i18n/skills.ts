import type { ImageMetadata } from 'astro';
import linux from '../images/skills/linux.png';
import windows from '../images/skills/windows.png';
import ubuntu from '../images/skills/ubuntu.png';
import cpp from '../images/skills/cpp.png';
import python from '../images/skills/python.png';
import visualBasic from '../images/skills/visual-basic.png';
import javascript from '../images/skills/javascript.png';
import sqlServer from '../images/skills/sql-server.png';
import html from '../images/skills/html.png';
import css from '../images/skills/css.png';

export interface Skill {
  icon: ImageMetadata;
  name: string;
  href?: string;
  badge?: string;
}

export const skills: Skill[] = [
  { icon: linux, name: 'Linux' },
  { icon: windows, name: 'Windows', badge: 'badge-info' },
  { icon: ubuntu, name: 'Linux Server' },
  { icon: cpp, name: 'C++', badge: 'badge-primary' },
  { icon: python, name: 'Python' },
  { icon: visualBasic, name: 'VB.NET' },
  { icon: sqlServer, name: 'Microsoft SQL Server' },
  { icon: javascript, name: 'Javascript', href: 'https://www.javascript.com/', badge: 'badge-warning' },
  { icon: html, name: 'HTML', badge: 'badge-error' },
  { icon: css, name: 'CSS', badge: 'badge-info' },
];
