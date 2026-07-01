const variants = {
  primary: "btn-primary",
  secondary: "btn-secondary",
  ghost: "btn-ghost",
  danger: "btn-danger",
};

const Button = ({
  variant = "primary",
  size = "default",
  className = "",
  children,
  ...props
}) => (
  <button
    className={`${variants[variant]} ${size === "sm" ? "btn-sm" : ""} ${className}`}
    {...props}
  >
    {children}
  </button>
);

export default Button;
