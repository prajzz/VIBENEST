/**
 * Input Sanitization Utilities
 * 
 * SECURITY NOTE: These functions help prevent XSS attacks by sanitizing user input.
 * Always sanitize user input before displaying it or storing it in the database.
 */

/**
 * Sanitizes a string by removing potentially harmful HTML/script tags
 * and encoding special characters
 */
export function sanitizeString(input: string): string {
  if (!input) return '';
  
  // Replace dangerous characters with HTML entities
  return input
    .replace(/&/g, '&')
    .replace(/</g, '<')
    .replace(/>/g, '>')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#x27;')
    .replace(/\//g, '&#x2F;');
}

/**
 * Sanitizes email input - removes all characters except valid email characters
 */
export function sanitizeEmail(email: string): string {
  if (!email) return '';
  
  // Remove any characters that aren't valid in email addresses
  // Allow: letters, numbers, @, ., -, _, +
  return email.replace(/[^a-zA-Z0-9@.\-_+]/g, '');
}

/**
 * Validates and sanitizes a URL
 */
export function sanitizeUrl(url: string): string {
  if (!url) return '';
  
  try {
    const urlObj = new URL(url);
    // Only allow http and https protocols
    if (urlObj.protocol === 'http:' || urlObj.protocol === 'https:') {
      return urlObj.href;
    }
  } catch {
    // Invalid URL
    return '';
  }
  
  return '';
}

/**
 * Sanitizes text that will be displayed as plain text
 * More permissive than sanitizeString but still safe
 */
export function sanitizeText(text: string): string {
  if (!text) return '';
  
  // Remove script tags and their content
  let sanitized = text.replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '');
  
  // Remove event handlers
  sanitized = sanitized.replace(/on\w+\s*=\s*["'][^"']*["']/gi, '');
  
  // Remove javascript: URLs
  sanitized = sanitized.replace(/javascript:/gi, '');
  
  return sanitized;
}

/**
 * Validates that a string contains only alphanumeric characters and spaces
 */
export function sanitizeName(name: string): string {
  if (!name) return '';
  
  // Allow letters, numbers, spaces, hyphens, and apostrophes (for names like O'Brien)
  return name.replace(/[^a-zA-Z0-9\s\-']/g, '');
}
