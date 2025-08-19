import { registerAs } from '@nestjs/config';
import * as Joi from 'joi';

// Validación de variables de entorno
const envSchema = Joi.object({
  DB_TYPE: Joi.string().valid('postgres', 'mysql', 'sqlite').required(),
  DB_HOST: Joi.string().required(),
  DB_PORT: Joi.number().required(),
  DB_USERNAME: Joi.string().required(),
  DB_PASSWORD: Joi.string().required(),
  DB_NAME: Joi.string().required(),
  NODE_ENV: Joi.string().valid('development','test','production').required(),
});

export default registerAs('database', () => {
  const { error, value: env } = envSchema.validate(process.env, { allowUnknown: true });
  if (error) {
    throw new Error(`Config validation error: ${error.message}`);
  }

  return {
    type: env.DB_TYPE as 'postgres' | 'mysql' | 'sqlite',
    host: env.DB_HOST,
    port: env.DB_PORT,
    username: env.DB_USERNAME,
    password: env.DB_PASSWORD,
    database: env.DB_NAME,
    synchronize: env.NODE_ENV !== 'production', // true solo en dev/test
    autoLoadEntities: true,
  };
});
