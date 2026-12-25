import { cn } from "@/lib/utils";

type FieldProps = {
  id: string;
  label: string;
  errors?: string[];
  hint?: React.ReactNode;
  className?: string;
  children: React.ReactNode;
};

/** Label + control + error. The control must use id, aria-invalid and aria-describedby={`${id}-error`}. */
export function Field({ id, label, errors, hint, className, children }: FieldProps) {
  return (
    <div className={cn("grid gap-1.5", className)}>
      <label htmlFor={id} className="text-sm font-medium text-fg">
        {label}
      </label>
      {children}
      {hint}
      {errors?.length ? (
        <p id={`${id}-error`} className="text-sm text-danger">
          {errors[0]}
        </p>
      ) : null}
    </div>
  );
}

/** Props wiring a control to its Field error message. */
export function fieldA11y(id: string, errors?: string[]) {
  const invalid = !!errors?.length;
  return {
    id,
    name: id,
    "aria-invalid": invalid || undefined,
    "aria-describedby": invalid ? `${id}-error` : undefined,
  };
}
