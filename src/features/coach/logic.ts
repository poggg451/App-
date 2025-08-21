import { addDays, formatISO } from 'date-fns';
import type { Plan, Day, Profile } from '@/state/store';

export function generateWeeklyPlan(p: Partial<Profile>): Plan {
  const start = new Date();
  const types: Day['type'][] = sequenceFor((p.goal as any) || 'fat_loss');

  const days: Day[] = Array.from({ length: 7 }).map((_, i) => {
    const type = types[i % types.length];
    return {
      date: formatISO(addDays(start, i), { representation: 'date' }),
      title: titleFor(type, p),
      description: describe(type, p),
      type,
    };
  });
  return { days };
}

function sequenceFor(goal: Profile['goal']): Day['type'][] {
  switch (goal) {
    case 'muscle_gain':
      return ['strength', 'mobility', 'strength', 'rest', 'strength', 'cardio', 'rest'];
    case 'endurance':
      return ['cardio', 'mobility', 'cardio', 'rest', 'cardio', 'strength', 'rest'];
    default:
      return ['cardio', 'strength', 'mobility', 'rest', 'cardio', 'strength', 'rest'];
  }
}

function titleFor(type: Day['type'], p: Partial<Profile>): string {
  const eq = (p.equipment as any) || 'bodyweight';
  if (type === 'strength') return `Strength (${eq})`;
  if (type === 'cardio') return 'Cardio Intervals';
  if (type === 'mobility') return 'Mobility & Stretch';
  return 'Rest & Recover';
}

function describe(type: Day['type'], p: Partial<Profile>): string {
  const exp = (p.experience as any) || 'beginner';
  const lvl = exp === 'advanced' ? 'hard' : exp === 'intermediate' ? 'moderate' : 'light';
  switch (type) {
    case 'strength':
      return `Full-body ${lvl} workout. 3× circuits of push/pull/legs core.`;
    case 'cardio':
      return `20–30min intervals at ${lvl} effort.`;
    case 'mobility':
      return '15min hip/shoulder/ankle mobility + light stretch.';
    default:
      return 'Recovery walk, hydrate, sleep 7–8h.';
  }
}
