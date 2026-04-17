interface AlertBadgeProps {
  count: number;
}

export function AlertBadge({ count }: AlertBadgeProps) {
  if (count === 0) return null;

  return (
    <div className="flex items-center justify-center w-5 h-5 bg-red-500 text-white text-xs font-medium rounded-full">
      {count}
    </div>
  );
}
