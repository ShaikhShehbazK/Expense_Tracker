const EmptyState = ({ title, description }) => (
  <div className="text-center py-10">
    <p className="text-sm font-medium text-heading">{title}</p>
    {description && (
      <p className="text-sm text-muted mt-1">{description}</p>
    )}
  </div>
);

export default EmptyState;
