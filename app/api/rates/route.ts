import { NextResponse } from 'next/server';
import { fetchFredSeries } from '@/lib/fred';

export const revalidate = 86400;

export async function GET() {
  try {
    const [data30, data15, dataArm] = await Promise.all([
      fetchFredSeries('MORTGAGE30US', 2),
      fetchFredSeries('MORTGAGE15US', 2),
      fetchFredSeries('MORTGAGE5US', 2),
    ]);
    const sorted30 = [...data30].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    const sorted15 = [...data15].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    const sortedArm = [...dataArm].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    return NextResponse.json({
      rate30: parseFloat(sorted30[0]?.value ?? '6.875'),
      rate15: parseFloat(sorted15[0]?.value ?? '6.25'),
      rateArm: parseFloat(sortedArm[0]?.value ?? '6.125'),
      lastUpdated: sorted30[0]?.date ?? new Date().toISOString().split('T')[0],
    });
  } catch {
    return NextResponse.json({ error: 'Failed to fetch rates' }, { status: 500 });
  }
}
