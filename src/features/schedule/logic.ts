import type { Plan } from '@/state/store';

export function autoReschedule(plan: Plan, missedDate: string): Plan {
  const idx = plan.days.findIndex((d) => d.date === missedDate);
  if (idx < 0) return plan;
  const cp = [...plan.days];
  const missed = cp.splice(idx, 1)[0];
  cp.push({ ...missed, date: nextDate(cp.at(-1)?.date || missedDate) });
  return { days: cp };
}

function nextDate(isoDate: string): string {
  const d = new Date(isoDate);
  d.setDate(d.getDate() + 1);
  return d.toISOString().slice(0, 10);
}
