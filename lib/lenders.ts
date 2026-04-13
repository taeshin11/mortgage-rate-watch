import fallbackData from '@/data/lenders-fallback.json';

export interface Lender {
  slug: string;
  name: string;
  rate30yr: number;
  rate15yr: number;
  rateArm: number;
  rateFha: number;
  rateVa: number;
  applyUrl?: string;
  states: string | string[];
  logo?: string;
  logo_url?: string;
}

export async function getLenders(): Promise<Lender[]> {
  return fallbackData as Lender[];
}

export async function getLenderBySlug(slug: string): Promise<Lender | null> {
  const lenders = await getLenders();
  return lenders.find((l) => l.slug === slug) ?? null;
}

export async function getLendersByState(stateAbbr: string): Promise<Lender[]> {
  const lenders = await getLenders();
  return lenders.filter((l) => {
    if (l.states === 'all') return true;
    if (Array.isArray(l.states)) return l.states.includes(stateAbbr);
    return false;
  });
}
