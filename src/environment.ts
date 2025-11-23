/**
 * This file centralizes all environment variables for the application.
 * It reads from `process.env` and provides default values for development.
 */

const environment = {
  // The environment the application is running in (e.g., 'development', 'production')
  type: process.env.NODE_ENV || "development",

  // The port the server will listen on
  port: parseInt(process.env.PORT ?? "3200", 10),

  // The host the server will bind to
  host: process.env.HOST || "0.0.0.0",

  // The secret key used to sign JSON Web Tokens (JWTs)
  jwtSecret: process.env.JWT_SECRET || "secret",
};

// In a production environment, it's crucial to ensure critical variables are set.
if (environment.type === "production" && !environment.jwtSecret) {
  console.error("FATAL ERROR: JWT_SECRET is not defined in the environment.");
  process.exit(1);
}

export default environment;
