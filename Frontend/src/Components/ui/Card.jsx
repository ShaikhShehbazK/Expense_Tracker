const Card = ({ children, compact = false, className = "" }) => (
  <div className={`${compact ? "card-compact" : "card"} ${className}`}>
    {children}
  </div>
);

export default Card;
