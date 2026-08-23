import React from "react";
import { useForm } from "react-hook-form";
import type {
  FieldValues,
  RegisterOptions,
  DefaultValues,
  Path,
} from "react-hook-form";
import clsx from "clsx";

/* ================= TYPES ================= */

type FieldType =
  | "text"
  | "email"
  | "password"
  | "number"
  | "select"
  | "checkbox"
  | "radio"
  | "textarea";

interface Option {
  label: string;
  value: string;
}

interface FieldStyle {
  container?: string;
  label?: string;
  input?: string;
  error?: string;
}

export interface FieldConfig<T extends FieldValues> {
  name: Path<T>;
  label: string;
  type: FieldType;
  placeholder?: string;
  options?: Option[];
  validation?: RegisterOptions<T>;

  className?: string;
  style?: FieldStyle;

  cols?: 1 | 2 | 3 | 4 | 6 | 12;
}

/* ================= BUTTON TYPES ================= */

type ButtonType = "submit" | "reset" | "button";
type ButtonVariant = "primary" | "secondary" | "danger";
type ButtonVariantType = "solid" | "outline" | "ghost";
type ButtonAlign = "left" | "center" | "right" | "between";

interface FormButton {
  label: string;
  type?: ButtonType;
  variant?: ButtonVariant;
  variantType?:ButtonVariantType,
  onClick?: () => void;
  icon?: React.ReactNode;
  className?: string;
}

/* ================= PROPS ================= */

interface DynamicFormProps<T extends FieldValues> {
  fields: readonly FieldConfig<T>[];
  onSubmit: (data: T) => void;
  defaultValues?: DefaultValues<T>;
  formClassName?: string;

  buttons?: FormButton[];
  buttonAlign?: ButtonAlign;
}

/* ================= CONSTANTS ================= */

const colSpanMap = {
  1: "col-span-1",
  2: "col-span-2",
  3: "col-span-3",
  4: "col-span-4",
  6: "col-span-6",
  12: "col-span-12",
};

// const buttonVariants = {
//   primary: "bg-blue-500 text-white hover:bg-blue-600",
//   secondary: "bg-gray-200 text-black",
//   danger: "bg-red-500 text-white hover:bg-red-600",
//   outline: "border border-gray-300",
// };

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

const alignMap = {
  left: "justify-start",
  center: "justify-center",
  right: "justify-end",
  between: "justify-between",
};

/* ================= COMPONENT ================= */

const DynamicForm = <T extends FieldValues>({
  fields,
  onSubmit,
  defaultValues,
  formClassName,
  buttons,
  buttonAlign = "right",
}: DynamicFormProps<T>) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<T>({ defaultValues });

  const baseInput =
    "w-full border p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-400";

  /* ================= FIELD RENDER ================= */

  const renderField = (field: FieldConfig<T>) => {
    const inputClass = clsx(baseInput, field.style?.input, field.className);

    switch (field.type) {
      case "textarea":
        return (
          <textarea
            {...register(field.name, field.validation)}
            placeholder={field.placeholder}
            className={inputClass}
          />
        );

      case "select":
        return (
          <select
            {...register(field.name, field.validation)}
            className={inputClass}
          >
            <option value="">Select {field.label}</option>
            {field.options?.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        );

      case "checkbox":
        return (
          <input
            type="checkbox"
            {...register(field.name, field.validation)}
            className="h-4 w-4"
          />
        );

      case "radio":
        return (
          <div className="flex gap-4">
            {field.options?.map((opt) => (
              <label key={opt.value} className="flex items-center gap-2">
                <input
                  type="radio"
                  value={opt.value}
                  {...register(field.name, field.validation)}
                />
                {opt.label}
              </label>
            ))}
          </div>
        );

      default:
        return (
          <input
            type={field.type}
            {...register(field.name, field.validation)}
            placeholder={field.placeholder}
            className={inputClass}
          />
        );
    }
  };

  /* ================= RENDER ================= */

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className={clsx("grid grid-cols-12 gap-4", formClassName)}
    >
      {fields.map((field) => (
        <div
          key={field.name}
          className={clsx(
            "flex flex-col",
            colSpanMap[field.cols || 12],
            field.style?.container
          )}
        >
          {field.type !== "checkbox" && (
            <label className={clsx("mb-1 font-medium", field.style?.label)}>
              {field.label}
            </label>
          )}

          {field.type === "checkbox" ? (
            <label className="flex items-center gap-2">
              {renderField(field)}
              {field.label}
            </label>
          ) : (
            renderField(field)
          )}

          {errors[field.name] && (
            <p className="text-red-500 text-sm mt-1">
              {String(errors[field.name]?.message || "This field is required")}
            </p>
          )}
        </div>
      ))}

      {/* ================= BUTTONS ================= */}
      {buttons && (
        <div
          className={clsx(
            "col-span-12 flex gap-3 mt-4",
            alignMap[buttonAlign]
          )}
        >
          {buttons.map((btn, index) => (
            <button
              key={index}
              type={btn.type || "button"}
              onClick={btn.onClick}
              className={clsx(
                "px-4 py-2 rounded flex items-center gap-2",
                styles[btn.variant || "primary"][btn.variantType || "solid"],
                btn.className
              )}
            >
              {btn.icon}
              {btn.label}
            </button>
          ))}
        </div>
      )}
    </form>
  );
};

export default DynamicForm;