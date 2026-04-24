import { getStatusDotClass } from '@/lib/demo-data';

interface StatusDotProps {
  status: string;
  size?: 'sm' | 'md' | 'lg';
}

export default function StatusDot({ status, size = 'md' }: StatusDotProps) {
  const sizeClass = {
    sm: 'w-2 h-2',
    md: 'w-2.5 h-2.5',
    lg: 'w-3 h-3',
  }[size];

  return (
    <span className={`inline-block rounded-full flex-shrink-0 ${sizeClass} ${getStatusDotClass(status)}`} />
  );
}
