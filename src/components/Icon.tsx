import {
  Activity, ArrowRight, Atom, Award, BatteryCharging, BookOpen, Brain, Calculator, CalendarCheck, CalendarClock, ChartLine, Dumbbell,
  FlaskConical, Flame, Footprints, Gem, Hand, Heart, Lightbulb, Medal, Microscope, Orbit, Rocket, RotateCcw, Ruler, Scale, ScrollText, ShieldCheck,
  Sigma, Snowflake, Sprout, Star, Swords, Target, TrendingUp, TriangleAlert, Trophy, UserPlus, Waves, Wrench, Zap, type LucideIcon, type LucideProps,
} from 'lucide-react';

/** Icons referenced by name from data files (courses, achievements, recommendations, toasts). */
const ICONS: Record<string, LucideIcon> = {
  Activity, ArrowRight, Atom, Award, BatteryCharging, BookOpen, Brain, Calculator, CalendarCheck, CalendarClock, ChartLine, Dumbbell,
  FlaskConical, Flame, Footprints, Gem, Hand, Heart, Lightbulb, Medal, Microscope, Orbit, Rocket, RotateCcw, Ruler, Scale, ScrollText, ShieldCheck,
  Sigma, Snowflake, Sprout, Swords, Target, TrendingUp, TriangleAlert, Trophy, UserPlus, Waves, Wrench, Zap,
};

export function Icon({ name, ...props }: { name: string } & LucideProps) {
  const C = ICONS[name] ?? Star;
  return <C {...props} />;
}
