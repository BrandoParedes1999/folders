interface KPICardProps {
  value: string | number;
  label: string;
  trend?: string;
  variant?: 'default' | 'accent';
}

export function KPICard({ value, label, trend, variant = 'default' }: KPICardProps) {
  return (
    <div className="bg-white p-6 rounded-lg border border-gray-200">
      <div className={`text-4xl font-bold ${variant === 'accent' ? 'text-blue-600' : 'text-gray-900'}`}>
        {value}
      </div>
      <div className="text-sm text-gray-600 mt-2">{label}</div>
      {trend && (
        <div className="text-xs text-gray-500 mt-1">{trend}</div>
      )}
    </div>
  );
}
