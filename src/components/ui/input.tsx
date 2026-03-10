import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

/**
 * Lovable Input Text Component
 * Framework: React/TypeScript (Building block for React applications)
 * Meets accessibility standards with proper label linking and ARIA attributes
 */

const inputVariants = cva(
  "flex w-full rounded-md border-2 bg-background px-3 text-base ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 read-only:bg-neutral-50 read-only:cursor-default md:text-sm",
  {
    variants: {
      inputState: {
        default: "border-input focus-visible:border-ring",
        error: "border-error focus-visible:border-error focus-visible:ring-ring",
        warning: "border-warning focus-visible:border-warning focus-visible:ring-ring",
        success: "border-success focus-visible:border-success focus-visible:ring-ring",
      },
      inputSize: {
        sm: "h-5 text-sm",
        md: "h-6 text-sm",
        lg: "h-8 text-base",
      },
    },
    defaultVariants: {
      inputState: "default",
      inputSize: "md",
    },
  }
);

export interface InputProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'>,
    VariantProps<typeof inputVariants> {
  /** Required text label for accessibility */
  label?: string;
  /** Optional text below the input field */
  helperText?: string;
  /** Validation or error message, overrides helperText in error/warning state */
  validationMessage?: string;
  /** Current visual state of the input */
  inputState?: "default" | "error" | "warning" | "success";
  /** Size (sm, md, lg) for vertical consistency with buttons */
  inputSize?: "sm" | "md" | "lg";
  /** Optional icon component for context (e.g., search, visibility) */
  iconLeft?: React.ReactNode;
  /** Optional icon component on the right side */
  iconRight?: React.ReactNode;
  /** If the input is full-width (fluid) */
  isFluid?: boolean;
  /** Additional className for the container wrapper */
  containerClassName?: string;
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  (
    {
      className,
      type = "text",
      label,
      helperText,
      validationMessage,
      inputState = "default",
      inputSize = "md",
      iconLeft,
      iconRight,
      isFluid = true,
      disabled,
      readOnly,
      id,
      containerClassName,
      ...props
    },
    ref
  ) => {
    // Generate unique ID if not provided
    const inputId = id || React.useId();
    
    // Determine text displayed below the input
    const displayedHelperText = 
      inputState === "error" || inputState === "warning" 
        ? validationMessage 
        : helperText;

    const inputElement = (
      <input
        type={type}
        id={inputId}
        className={cn(
          inputVariants({ inputState, inputSize }),
          iconLeft && "pl-10",
          iconRight && "pr-10",
          className
        )}
        disabled={disabled}
        readOnly={readOnly}
        aria-describedby={displayedHelperText ? `${inputId}-description` : undefined}
        aria-invalid={inputState === "error"}
        ref={ref}
        {...props}
      />
    );

    // If no label or helper text, return just the input
    if (!label && !displayedHelperText) {
      if (iconLeft || iconRight) {
        return (
          <div className={cn("relative", isFluid && "w-full", containerClassName)}>
            {iconLeft && (
              <div className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none">
                {iconLeft}
              </div>
            )}
            {inputElement}
            {iconRight && (
              <div className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                {iconRight}
              </div>
            )}
          </div>
        );
      }
      return inputElement;
    }

    return (
      <div className={cn("flex flex-col gap-1.5", isFluid && "w-full", containerClassName)}>
        {label && (
          <label
            htmlFor={inputId}
            className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
          >
            {label}
          </label>
        )}

        <div className="relative">
          {iconLeft && (
            <div className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none">
              {iconLeft}
            </div>
          )}
          {inputElement}
          {iconRight && (
            <div className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground">
              {iconRight}
            </div>
          )}
        </div>

        {displayedHelperText && (
          <p
            id={`${inputId}-description`}
            className={cn(
              "text-xs",
              inputState === "error" && "text-error",
              inputState === "warning" && "text-warning",
              inputState === "success" && "text-success",
              inputState === "default" && "text-muted-foreground"
            )}
          >
            {displayedHelperText}
          </p>
        )}
      </div>
    );
  }
);

Input.displayName = "Input";

export { Input, inputVariants };
