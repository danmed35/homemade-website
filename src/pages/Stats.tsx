import { useState, useEffect, useRef } from 'react';
import './Landing.css';

interface CountUpProps {
  end: number;
  duration?: number;
  suffix?: string;
  prefix?: string;
  separator?: boolean;
}

function CountUp({ end, duration = 2000, suffix = '', prefix = '', separator = false }: CountUpProps) {
  const [count, setCount] = useState(0);
  const [hasStarted, setHasStarted] = useState(false);
  const elementRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasStarted) {
          setHasStarted(true);
        }
      },
      { threshold: 0.5 }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => observer.disconnect();
  }, [hasStarted]);

  useEffect(() => {
    if (!hasStarted) return;

    let startTime: number;
    let animationFrame: number;

    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime;
      const progress = Math.min((currentTime - startTime) / duration, 1);
      
      // Easing function for smooth deceleration
      const easeOut = 1 - Math.pow(1 - progress, 3);
      const currentCount = Math.floor(easeOut * end);
      
      setCount(currentCount);

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      } else {
        setCount(end);
      }
    };

    animationFrame = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(animationFrame);
  }, [hasStarted, end, duration]);

  const formatNumber = (num: number) => {
    if (separator) {
      return num.toLocaleString();
    }
    return num.toString();
  };

  return (
    <span ref={elementRef}>
      {prefix}{formatNumber(count)}{suffix}
    </span>
  );
}

export default function Stats() {
  return (
    <ul className="hm-stats">
      <li>
        <strong><CountUp end={50} suffix="K+" duration={2000} /></strong>
        <span>Active Buyers</span>
      </li>
      <li>
        <strong><CountUp end={2500} suffix="+" duration={2200} separator /></strong>
        <span>Verified Sellers</span>
      </li>
      <li>
        <strong><CountUp end={100} suffix="K+" duration={2400} /></strong>
        <span>Products Listed</span>
      </li>
    </ul>
  );
}