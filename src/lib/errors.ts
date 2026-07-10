/**
 * Typed error surfaced by the service layer so UI code can branch on
 * `.code` instead of parsing Supabase's raw PostgrestError message strings.
 */
export class AppError extends Error {
  code: 'NOT_FOUND' | 'VALIDATION' | 'NETWORK' | 'UNKNOWN';

  constructor(message: string, code: AppError['code'] = 'UNKNOWN') {
    super(message);
    this.name = 'AppError';
    this.code = code;
  }
}

export function toAppError(error: unknown): AppError {
  if (error instanceof AppError) return error;

  if (typeof navigator !== 'undefined' && !navigator.onLine) {
    return new AppError('You appear to be offline. Check your connection and try again.', 'NETWORK');
  }

  if (error instanceof TypeError && /fetch|network/i.test(error.message)) {
    return new AppError('Could not reach the server. Please try again.', 'NETWORK');
  }

  if (error instanceof Error) return new AppError(error.message, 'UNKNOWN');
  return new AppError('An unexpected error occurred.', 'UNKNOWN');
}
