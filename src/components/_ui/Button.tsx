import { forwardRef, type ButtonHTMLAttributes } from 'react';
import { cn } from '@/lib/cn';

export type ButtonVariant = 'primary' | 'outline' | 'crimsonSoft' | 'ghost';
export type ButtonSize = 'sm' | 'md' | 'lg';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    'bg-[hsl(var(--accent-brand))] text-[hsl(var(--accent-brand-fg))] hover:bg-[hsl(var(--accent-brand-press))] active:bg-[hsl(var(--accent-brand-press))]',
  outline:
    'border border-[hsl(0_0%_98%/0.22)] bg-transparent text-[#FAFAFA] hover:bg-[#212121] hover:border-[hsl(0_0%_98%/0.32)] active:bg-[#292929]',
  crimsonSoft:
    'border border-[hsl(351_78%_47%/0.18)] bg-[hsl(351_78%_47%/0.06)] text-brand-crimson hover:bg-[hsl(351_78%_47%/0.10)]',
  ghost: 'bg-transparent text-[#FAFAFA] hover:bg-[hsl(0_0%_98%/0.06)]',
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: 'h-9 rounded-md px-3.5 text-[13px]',
  md: 'h-11 rounded-md px-5 py-2.5 text-sm',
  lg: 'h-12 rounded-md px-6 text-[14px]',
};

const EQ_BAR_HEIGHTS = [42, 74, 56, 92, 64, 84, 48, 88, 60, 78, 46, 70];

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { variant = 'primary', size = 'md', type = 'button', className, children, ...props },
  ref
) {
  const eqBarColor = variant === 'primary' ? 'bg-white/20' : 'bg-brand-crimson/25';

  return (
    <button
      ref={ref}
      type={type}
      className={cn(
        'group relative inline-flex items-center justify-center gap-2 overflow-hidden whitespace-nowrap font-semibold ring-offset-background transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50',
        VARIANT_CLASSES[variant],
        SIZE_CLASSES[size],
        className
      )}
      {...props}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-1 bottom-0 flex h-[62%] items-end justify-between gap-[2px] opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-disabled:opacity-0"
      >
        {EQ_BAR_HEIGHTS.map((height, index) => (
          <span
            key={index}
            className={cn('btn-eq-bar flex-1 rounded-t-full', eqBarColor)}
            style={{
              height: `${height}%`,
              animationDelay: `${(index % 5) * 90}ms`,
              animationDuration: `${560 + (index % 4) * 110}ms`,
            }}
          />
        ))}
      </span>
      <span className="relative z-10 inline-flex items-center justify-center gap-2">
        {children}
      </span>
    </button>
  );
});
