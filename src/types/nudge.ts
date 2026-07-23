/**
 * Nudge types for API responses
 * Nudge provides financial education and wellbeing content
 */

/**
 * Represents a single nudge message
 */
export interface NudgeMessage {
  title: string;
  body: string;
  link: string | null;
}

/**
 * Metadata for nudge API responses
 */
export interface NudgeMeta {
  timestamp: string;
  correlationId: string;
  path: string;
  method: string;
}

/**
 * Response from /api/user/nudge-messages endpoint
 */
export interface NudgeMessagesResponse {
  data: NudgeMessage[];
  meta: NudgeMeta;
}

/**
 * Error response from nudge endpoints
 */
export interface NudgeErrorResponse {
  success: false;
  error: string;
  message: string;
}

/**
 * Supported locales for nudge messages
 */
export type NudgeLocale = 'en-US' | 'es-ES' | 'es-MX' | 'pt-BR';

