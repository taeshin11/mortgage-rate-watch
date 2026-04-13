'use client';

export async function trackEvent(
  eventType: string,
  page: string,
  locale: string
): Promise<void> {
  const webhookUrl = process.env.NEXT_PUBLIC_GS_WEBHOOK_URL;
  if (!webhookUrl) return;

  try {
    await fetch(webhookUrl, {
      method: 'POST',
      mode: 'no-cors',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        timestamp: new Date().toISOString(),
        event_type: eventType,
        page,
        locale,
        user_agent: navigator.userAgent.slice(0, 100),
        referrer: document.referrer,
      }),
    });
  } catch {
    // fail silently
  }
}
