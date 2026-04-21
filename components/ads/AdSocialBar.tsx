'use client';
import { useEffect } from 'react';

export function AdSocialBar() {
  useEffect(() => {
    const srcs = ["https://pl29147379.profitablecpmratenetwork.com/a5/15/6e/a5156e2b8e8ade9d053289a96983fb87.js", "https://pl29147376.profitablecpmratenetwork.com/6b/38/16/6b381601077309d6ac0aaf3c1c192e81.js"];
    const scripts = srcs.map((src) => {
      const s = document.createElement('script');
      s.src = src; s.async = true;
      document.head.appendChild(s);
      return s;
    });
    return () => scripts.forEach((s) => s.parentNode?.removeChild(s));
  }, []);
  return null;
}
