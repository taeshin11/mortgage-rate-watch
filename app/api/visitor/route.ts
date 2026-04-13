import { NextResponse } from 'next/server';

// In-memory counter (resets on cold starts)
let totalVisitors = 1000; // start with a baseline
let lastReset = new Date().toDateString();

export async function GET() {
  const today = new Date().toDateString();
  if (today !== lastReset) {
    lastReset = today;
  }
  return NextResponse.json({ total: totalVisitors });
}

export async function POST() {
  totalVisitors++;
  return NextResponse.json({ total: totalVisitors });
}
