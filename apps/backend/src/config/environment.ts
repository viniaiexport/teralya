import { z } from 'zod';

const environmentSchema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  PORT: z.coerce.number().int().min(1).max(65_535).default(3001),
  DATABASE_URL: z.string().min(1),
  REDIS_URL: z.string().min(1),
  PUBLIC_BASE_URL: z.url(),
  STRIPE_WEBHOOK_SECRET: z.string().min(16),
  STRIPE_MODE: z.enum(['test', 'live']).default('test'),
  STRIPE_SECRET_KEY: z.string().regex(/^sk_(test|live)_.+$/),
  STRIPE_CHECKOUT_SUCCESS_URL: z.url(),
  STRIPE_CHECKOUT_CANCEL_URL: z.url(),
  STRIPE_CHECKOUT_TTL_SECONDS: z.coerce.number().int().min(1800).max(86400).default(1800),
  STRIPE_CONNECT_DEFAULT_COUNTRY: z.string().regex(/^[A-Z]{2}$/).default('ES'),
  STRIPE_CONNECT_REFRESH_URL: z.url().default('http://localhost:3000/bodega/pagos?stripe=refresh'),
  STRIPE_CONNECT_RETURN_URL: z.url().default('http://localhost:3000/bodega/pagos?stripe=return'),
  MINIMUM_PURCHASE_AGE: z.coerce.number().int().min(1).max(120),
  ALCOHOL_TERMS_VERSION: z.string().trim().min(1).max(100),
  LOGIN_RATE_LIMIT_MAX_ATTEMPTS: z.coerce.number().int().min(1).max(1_000),
  LOGIN_RATE_LIMIT_WINDOW_SECONDS: z.coerce.number().int().min(1).max(86_400),
  PASSWORD_RECOVERY_TOKEN_TTL_SECONDS: z.coerce.number().int().min(300).max(86_400),
  PASSWORD_RECOVERY_RATE_LIMIT_MAX_ATTEMPTS: z.coerce.number().int().min(1).max(100),
  PASSWORD_RECOVERY_RATE_LIMIT_WINDOW_SECONDS: z.coerce.number().int().min(60).max(86_400),
  PASSWORD_RECOVERY_URL: z.url(),
  PASSWORD_RECOVERY_FROM_EMAIL: z.email(),
  SMTP_HOST: z.string().trim().min(1),
  SMTP_PORT: z.coerce.number().int().min(1).max(65_535),
  SMTP_SECURE: z.stringbool(),
  SMTP_USER: z.string().min(1),
  SMTP_PASSWORD: z.string().min(1),
  OBJECT_STORAGE_REGION: z.string().trim().min(1),
  OBJECT_STORAGE_BUCKET: z.string().trim().min(1),
  OBJECT_STORAGE_ENDPOINT: z.url().optional(),
  OBJECT_STORAGE_FORCE_PATH_STYLE: z.stringbool().default(false),
  OBJECT_STORAGE_ACCESS_KEY_ID: z.string().min(1).optional(),
  OBJECT_STORAGE_SECRET_ACCESS_KEY: z.string().min(1).optional(),
  OBJECT_STORAGE_CDN_BASE_URL: z.url(),
  IMAGE_CONFIRMATION_HMAC_SECRET: z.string().min(32),
});

export type Environment = z.infer<typeof environmentSchema>;

export function validateEnvironment(input: Record<string, unknown>): Environment {
  const environment=environmentSchema.parse(input);
  const stripeKeyMode=environment.STRIPE_SECRET_KEY.startsWith('sk_live_')?'live':'test';
  if(environment.STRIPE_MODE!==stripeKeyMode){
    throw new Error(`STRIPE_MODE=${environment.STRIPE_MODE} no coincide con STRIPE_SECRET_KEY (${stripeKeyMode}).`);
  }
  if((environment.OBJECT_STORAGE_ACCESS_KEY_ID===undefined)!==(environment.OBJECT_STORAGE_SECRET_ACCESS_KEY===undefined)){
    throw new Error('Las credenciales de object storage deben configurarse juntas.');
  }
  return environment;
}
