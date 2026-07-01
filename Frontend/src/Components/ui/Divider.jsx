const Divider = ({ label = "or" }) => (
  <div className="relative my-6">
    <div className="absolute inset-0 flex items-center">
      <div className="w-full border-t border-gray-200 dark:border-gray-800" />
    </div>
    <div className="relative flex justify-center">
      <span className="bg-white dark:bg-gray-900 px-3 text-xs text-gray-400 uppercase tracking-wide">
        {label}
      </span>
    </div>
  </div>
);

export default Divider;
