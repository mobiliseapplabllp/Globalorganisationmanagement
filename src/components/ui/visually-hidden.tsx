import * as React from "react";
import * as VisuallyHiddenPrimitive from "@radix-ui/react-visually-hidden@1.1.1";

/**
 * VisuallyHidden component for accessibility
 * Hides content visually while keeping it accessible to screen readers
 * Used for DialogTitle and DialogDescription when they shouldn't be visible
 */
export const VisuallyHidden = React.forwardRef<
  React.ElementRef<typeof VisuallyHiddenPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof VisuallyHiddenPrimitive.Root>
>((props, ref) => (
  <VisuallyHiddenPrimitive.Root ref={ref} {...props} />
));

VisuallyHidden.displayName = "VisuallyHidden";
