const BrandMark = ({ size = "md" }) => {
  const sizes = {
    sm: "w-7 h-7 text-xs",
    md: "w-9 h-9 text-sm",
  };

  return (
    <div
      className={`inline-flex items-center justify-center rounded-[10px] bg-blue-600 text-white font-semibold ${sizes[size]}`}
    >
      ET
    </div>
  );
};

export default BrandMark;
