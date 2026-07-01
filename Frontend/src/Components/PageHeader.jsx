const PageHeader = ({ title, subtitle, action }) => (
  <div className="flex items-start justify-between gap-4 mb-1">
    <div>
      <h1 className="text-2xl font-semibold text-heading tracking-tight">
        {title}
      </h1>
      {subtitle && (
        <p className="text-sm text-muted mt-1">{subtitle}</p>
      )}
    </div>
    {action}
  </div>
);

export default PageHeader;
