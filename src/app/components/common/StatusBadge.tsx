interface StatusBadgeProps {
  status: 'approved' | 'in-progress' | 'failed' | 'active' | 'completed';
  label?: string;
}

export function StatusBadge({ status, label }: StatusBadgeProps) {
  const styles = {
    approved: 'bg-green-100 text-green-700',
    'in-progress': 'bg-blue-100 text-blue-700',
    failed: 'bg-red-100 text-red-700',
    active: 'bg-blue-100 text-blue-700',
    completed: 'bg-gray-100 text-gray-700'
  };

  const labels = {
    approved: 'Aprobado',
    'in-progress': 'En curso',
    failed: 'Reprobado',
    active: 'Activo',
    completed: 'Cursado'
  };

  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${styles[status]}`}>
      {label || labels[status]}
    </span>
  );
}
