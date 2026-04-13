'use client';

export async function incrementVisitor(): Promise<{ today: number; total: number }> {
  try {
    const todayKey = new Date().toISOString().split('T')[0];
    const lastDate = localStorage.getItem('mrw_last_date');
    let todayCount =
      lastDate === todayKey ? parseInt(localStorage.getItem('mrw_today') ?? '0', 10) : 0;
    todayCount++;
    localStorage.setItem('mrw_last_date', todayKey);
    localStorage.setItem('mrw_today', String(todayCount));

    const res = await fetch('/api/visitor', { method: 'POST' });
    const data = await res.json();
    return { today: todayCount, total: data.total };
  } catch {
    return { today: 1, total: 1 };
  }
}

export async function getVisitorCount(): Promise<{ today: number; total: number }> {
  try {
    const todayKey = new Date().toISOString().split('T')[0];
    const lastDate = localStorage.getItem('mrw_last_date');
    const today =
      lastDate === todayKey ? parseInt(localStorage.getItem('mrw_today') ?? '0', 10) : 0;

    const res = await fetch('/api/visitor');
    const data = await res.json();
    return { today, total: data.total };
  } catch {
    return { today: 0, total: 0 };
  }
}
