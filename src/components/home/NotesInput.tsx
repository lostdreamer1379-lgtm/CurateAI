import { forwardRef, useEffect, useRef, type TextareaHTMLAttributes } from 'react';
import { cn } from '@lib/cn';
import { NOTES_MAX_LENGTH } from '@utils/validation';

interface NotesInputProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  error?: string;
}

const NotesInput = forwardRef<HTMLTextAreaElement, NotesInputProps>(
  ({ error, className, value, onChange, id = 'notes', ...rest }, forwardedRef) => {
    const localRef = useRef<HTMLTextAreaElement | null>(null);
    const length = typeof value === 'string' ? value.length : 0;

    useEffect(() => {
      const el = localRef.current;
      if (!el) return;
      el.style.height = 'auto';
      el.style.height = `${Math.min(el.scrollHeight, 200)}px`;
    }, [value]);

    return (
      <div className="w-full">
        <div className="relative">
          <textarea
            ref={(node) => {
              localRef.current = node;
              if (typeof forwardedRef === 'function') forwardedRef(node);
              else if (forwardedRef) forwardedRef.current = node;
            }}
            id={id}
            rows={2}
            maxLength={NOTES_MAX_LENGTH}
            value={value}
            onChange={onChange}
            className={cn(
              'input-glass resize-none overflow-hidden pr-16',
              error && 'border-danger/60 focus:border-danger/70',
              className
            )}
            aria-invalid={Boolean(error)}
            {...rest}
          />
          <span className="pointer-events-none absolute bottom-3 right-4 text-[11px] tabular-nums text-text-tertiary">
            {length}/{NOTES_MAX_LENGTH}
          </span>
        </div>
        {error && (
          <p role="alert" className="mt-1.5 pl-1 text-xs text-danger">
            {error}
          </p>
        )}
      </div>
    );
  }
);

NotesInput.displayName = 'NotesInput';

export default NotesInput;
