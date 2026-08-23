// components/ui/Button.tsx
import React from "react";
import clsx from "clsx";

/* ================= TYPES ================= */

type Variant = "primary" | "secondary" | "danger";
type ButtonType = "solid" | "outline" | "ghost";
type Size = "sm" | "md" | "lg";

interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  btnType?: ButtonType;
  size?: Size;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  loading?: boolean;
}

/* ================= STYLES ================= */

const base =
  "inline-flex items-center justify-center gap-2 rounded font-medium transition";

const sizeStyles: Record<Size, string> = {
  sm: "px-3 py-1 text-sm",
  md: "px-4 py-2",
  lg: "px-6 py-3 text-lg",
};

const styles = {
  primary: {
    solid: "bg-blue-500 text-white hover:bg-blue-600",
    outline:
      "border border-blue-500 text-blue-500 hover:bg-blue-50",
    ghost: "text-blue-500 hover:bg-blue-50",
  },
  secondary: {
    solid: "bg-gray-200 text-black",
    outline: "border border-gray-400 text-gray-700",
    ghost: "text-gray-700 hover:bg-gray-100",
  },
  danger: {
    solid: "bg-red-500 text-white hover:bg-red-600",
    outline:
      "border border-red-500 text-red-500 hover:bg-red-50",
    ghost: "text-red-500 hover:bg-red-50",
  },
};

/* ================= COMPONENT ================= */

const Button: React.FC<ButtonProps> = ({
  children,
  variant = "primary",
  btnType = "solid",
  size = "md",
  leftIcon,
  rightIcon,
  loading,
  className,
  ...props
}) => {
  return (
    <button
      className={clsx(
        base,
        sizeStyles[size],
        styles[variant][btnType], // 🔥 key change
        className
      )}
      {...props}
    >
      {leftIcon && !loading && <span>{leftIcon}</span>}

      {loading ? "Loading..." : children}

      {rightIcon && !loading && <span>{rightIcon}</span>}
    </button>
  );
};

export default Button;