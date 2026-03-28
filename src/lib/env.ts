const required = (name: string) => {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Missing environment variable: ${name}`);
  }
  return value;
};

export const env = {
  databaseUrl: process.env.DATABASE_URL || './sqlite.db',
  encryptionKeyBase64: required('ENCRYPTION_KEY_BASE64'),
  sessionSecret: required('SESSION_SECRET'),
};
