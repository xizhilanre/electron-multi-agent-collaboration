/**
 * Centralized branding assets for 多智能体协同通信平台
 * Used by OAuth callback pages
 */

export const CRAFT_LOGO = ['多智能体协同通信平台'] as const;

/** Logo as a single string for HTML templates */
export const CRAFT_LOGO_HTML = CRAFT_LOGO.map((line) => line.trimEnd()).join('\n');

/** Session viewer base URL */
export const VIEWER_URL = (process.env.MULTI_AGENT_SERVICE_URL || 'https://platform.invalid');
