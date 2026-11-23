import {
  LucideGraduationCap,
  LucideBookOpen,
  LucideClipboardCheck,
  LucideListChecks,
  LucideEye,
  LucideEyeOff,
  LucideUserRound,
  LucideMail,
  LucideLock,
  LucideArrowLeft,
  LucideArrowRight,
  LucideCheck,
  LucideX,
  LucideMenu,
  LucideLoaderCircle,
} from '@lucide/angular';

export const APP_ICONS = {
  GraduationCap: LucideGraduationCap,
  BookOpen: LucideBookOpen,
  ClipboardCheck: LucideClipboardCheck,
  ListChecks: LucideListChecks,
  Eye: LucideEye,
  EyeOff: LucideEyeOff,
  UserRound: LucideUserRound,
  Mail: LucideMail,
  Lock: LucideLock,
  ArrowLeft: LucideArrowLeft,
  ArrowRight: LucideArrowRight,
  Check: LucideCheck,
  X: LucideX,
  Menu: LucideMenu,
  LoaderCircle: LucideLoaderCircle,
} as const;

export type AppIconName = keyof typeof APP_ICONS;
