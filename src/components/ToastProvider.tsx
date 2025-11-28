/**
 * Toast Notification Provider
 * 
 * Context-based toast system for user feedback across the application.
 * 
 * Design Decision: Context API over prop drilling
 * - Single provider wraps entire app in layout
 * - Any component can trigger toasts via useToast hook
 * - Centralized styling and behavior
 * 
 * Features:
 * - Auto-dismiss after 3 seconds
 * - Multiple toast types (success, error, info)
 * - Fixed positioning to avoid layout shifts
 * - Memoized show function prevents unnecessary re-renders
 * 
 * Usage:
 * ```tsx
 * const toast = useToast();
 * toast.show('Course saved!', 'success');
 * ```
 */

"use client";

import { createContext, useContext, useState, ReactNode, useCallback } from 'react';

type Toast = { id: number; message: string; type?: 'success' | 'error' | 'info' };

const ToastContext = createContext<{
  show: (message: string, type?: Toast['type']) => void;
} | null>(null);

/**
 * Hook to access toast functionality
 * @throws Error if used outside ToastProvider
 */
export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error('useToast must be used within ToastProvider');
  return ctx;
}

export default function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const show = useCallback((message: string, type: Toast['type'] = 'info') => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3000);
  }, []);

  return (
    <ToastContext.Provider value={{ show }}>
      {children}
      <div className="fixed bottom-4 right-4 flex flex-col gap-2 z-50">
        {toasts.map((t) => (
          <div
            key={t.id}
            className="rounded-lg px-4 py-3 shadow-lg"
            style={{
              background:
                t.type === 'error'
                  ? '#fee2e2'
                  : t.type === 'success'
                  ? '#dcfce7'
                  : 'var(--background)',
              color:
                t.type === 'error'
                  ? '#7f1d1d'
                  : t.type === 'success'
                  ? '#065f46'
                  : 'var(--foreground)',
              border: '1px solid var(--border)'
            }}
          >
            {t.message}
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}
