import { BookOpen, CalendarDays, CookingPot, FolderKanban, Heart, House, NotebookPen, Settings2, WalletCards, type LucideIcon } from 'lucide-react';

export type SectionId = 'inicio' | 'calendario' | 'habitos' | 'finanzas' | 'estudios' | 'proyectos' | 'journal' | 'comidas' | 'configuracion';

export type NavigationItem = {
  id: SectionId;
  label: string;
  description: string;
  icon: LucideIcon;
  group: 'principal' | 'vida' | 'preferencias';
  accent: string;
};

export const navigationItems: NavigationItem[] = [
  { id: 'inicio', label: 'Inicio', description: 'Tu resumen y espacio de enfoque.', icon: House, group: 'principal', accent: 'blue' },
  { id: 'calendario', label: 'Mi calendario', description: 'Un lugar para organizar tus días y fechas importantes.', icon: CalendarDays, group: 'principal', accent: 'lavender' },
  { id: 'habitos', label: 'Hábitos', description: 'Pequeños pasos que acompañan tus rutinas.', icon: Heart, group: 'vida', accent: 'pink' },
  { id: 'finanzas', label: 'Finanzas', description: 'Un espacio para tener tus números en orden.', icon: WalletCards, group: 'vida', accent: 'sage' },
  { id: 'estudios', label: 'Estudios', description: 'Tus materias, apuntes y sesiones de estudio.', icon: BookOpen, group: 'vida', accent: 'blue' },
  { id: 'proyectos', label: 'Proyectos', description: 'Ideas y objetivos, de principio a fin.', icon: FolderKanban, group: 'vida', accent: 'lavender' },
  { id: 'journal', label: 'Journal', description: 'Un rincón para escribir y reflexionar.', icon: NotebookPen, group: 'vida', accent: 'peach' },
  { id: 'comidas', label: 'Comidas', description: 'Planificación de comidas e ideas para cocinar.', icon: CookingPot, group: 'vida', accent: 'peach' },
  { id: 'configuracion', label: 'Configuración', description: 'Preferencias para adaptar tu espacio.', icon: Settings2, group: 'preferencias', accent: 'neutral' },
];
