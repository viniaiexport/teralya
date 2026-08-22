import { describe, expect, it } from 'vitest';
import { validateEnvironment } from '../src/config/environment.js';

const baseEnvironment: Record<string, unknown> = {
  NODE_ENV: 'test',
  DATABASE_URL: 'postgresql://teralya:test@localhost:5432/teralya',
  REDIS_URL: 'redis://localhost:6379',
  PUBLIC_BASE_URL: 'https://staging.teralya.eu',
  STRIPE_WEBHOOK_SECRET: 'whsec_test_placeholder_0000000000',
  STRIPE_MODE: 'test',
  STRIPE_SECRET_KEY: 'sk_test_placeholder',
  STRIPE_CHECKOUT_SUCCESS_URL: 'https://staging.teralya.eu/checkout/success',
  STRIPE_CHECKOUT_CANCEL_URL: 'https://staging.teralya.eu/checkout/cancel',
  MINIMUM_PURCHASE_AGE: 18,
  ALCOHOL_TERMS_VERSION: 'LEGAL-06-v1.0',
  LOGIN_RATE_LIMIT_MAX_ATTEMPTS: 5,
  LOGIN_RATE_LIMIT_WINDOW_SECONDS: 60,
  PASSWORD_RECOVERY_TOKEN_TTL_SECONDS: 3600,
  PASSWORD_RECOVERY_RATE_LIMIT_MAX_ATTEMPTS: 3,
  PASSWORD_RECOVERY_RATE_LIMIT_WINDOW_SECONDS: 900,
  PASSWORD_RECOVERY_URL: 'https://staging.teralya.eu/restablecer-password',
  PASSWORD_RECOVERY_FROM_EMAIL: 'no-reply@staging.teralya.eu',
  SMTP_HOST: 'localhost',
  SMTP_PORT: 1025,
  SMTP_SECURE: 'false',
  SMTP_USER: 'test',
  SMTP_PASSWORD: 'test',
  OBJECT_STORAGE_REGION: 'auto',
  OBJECT_STORAGE_BUCKET: 'teralya-test',
  OBJECT_STORAGE_CDN_BASE_URL: 'https://media-staging.teralya.eu',
  IMAGE_CONFIRMATION_HMAC_SECRET: 'test-secret-with-at-least-32-characters',
};

describe('separación Stripe test/live', () => {
  it('acepta una clave test solo cuando STRIPE_MODE es test', () => {
    expect(validateEnvironment(baseEnvironment).STRIPE_MODE).toBe('test');
    const withoutMode = { ...baseEnvironment };
    delete withoutMode.STRIPE_MODE;
    expect(validateEnvironment(withoutMode).STRIPE_MODE).toBe('test');
    expect(() => validateEnvironment({ ...baseEnvironment, STRIPE_MODE: 'live' })).toThrow(
      'STRIPE_MODE=live no coincide con STRIPE_SECRET_KEY (test).',
    );
  });

  it('acepta una clave live solo cuando STRIPE_MODE es live', () => {
    const live = {
      ...baseEnvironment,
      STRIPE_MODE: 'live',
      STRIPE_SECRET_KEY: 'sk_live_placeholder',
    };
    expect(validateEnvironment(live).STRIPE_MODE).toBe('live');
    expect(() => validateEnvironment({ ...live, STRIPE_MODE: 'test' })).toThrow(
      'STRIPE_MODE=test no coincide con STRIPE_SECRET_KEY (live).',
    );
  });

  it('rechaza claves que no declaran explícitamente el modo', () => {
    expect(() => validateEnvironment({
      ...baseEnvironment,
      STRIPE_SECRET_KEY: 'replace-with-stripe-test-secret',
    })).toThrow();
  });
});
