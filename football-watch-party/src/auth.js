export const DEMO_USERNAME = 'demo';
export const DEMO_PASSWORD = 'portfolio';

export function validateDemoCredentials(username, password) {
  return String(username ?? '').trim().toLowerCase() === DEMO_USERNAME
    && String(password ?? '') === DEMO_PASSWORD;
}
