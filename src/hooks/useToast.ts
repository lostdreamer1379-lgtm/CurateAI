import { useContext } from 'react';
import { ToastContext, type ToastContextValue, type ToastMessage, type ToastVariant } from './toastContext';

export type { ToastContextValue, ToastMessage, ToastVariant };

export function useToast(): ToastContextValue {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error('useToast must be used within a ToastProvider');
  return ctx;
}
