import { useEffect, useState } from 'react';
import { checkHealth } from '../api';

interface HealthBadgeProps {
  onHealthChange?: (healthy: boolean) => void;
}

export function HealthBadge({ onHealthChange }: HealthBadgeProps) {
  const [status, setStatus] = useState<'checking' | 'online' | 'offline'>('checking');

  useEffect(() => {
    const check = async () => {
      try {
        const res = await checkHealth();
        setStatus(res.status === 'healthy' ? 'online' : 'offline');
        onHealthChange?.(res.status === 'healthy');
      } catch {
        setStatus('offline');
        onHealthChange?.(false);
      }
    };

    check();
    const interval = setInterval(check, 10000);
    return () => clearInterval(interval);
  }, [onHealthChange]);

  const colors = {
    checking: 'bg-amber-400',
    online: 'bg-emerald-500',
    offline: 'bg-rose-500',
  };

  const labels = {
    checking: 'Checking...',
    online: 'API Online',
    offline: 'API Offline',
  };

  return (
    <div className="flex items-center gap-2 text-sm">
      <span className={`w-2 h-2 rounded-full ${colors[status]}`} />
      <span className="text-slate-600">{labels[status]}</span>
    </div>
  );
}