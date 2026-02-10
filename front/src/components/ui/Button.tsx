interface ButtonProps {
  title: string;
  className?: string;
  icon?: React.ReactNode;
  onClick?: () => void;
}

const Button = ({ title, className, icon, onClick }: ButtonProps) => {
  return (
    <button onClick={onClick} className={`flex items-center gap-2 px-3 py-2.5 rounded-md ${className || ''}`}>
      {icon && <span>{icon}</span>}
      {title}
    </button>
  )
}

export default Button