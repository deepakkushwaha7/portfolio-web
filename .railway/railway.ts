import { defineRailway, github, postgres, preserve, project, redis, service, volume } from "railway/iac";

/**
 * Railway infrastructure for deepakkushwaha.com.
 *
 * Preview with `railway config plan`, apply with `railway config apply`.
 * Anything removed from this file is DELETED on apply, so review the plan.
 *
 * Cost posture: one always-on web service with hard CPU and memory caps and a
 * single replica. The site is fully static, so it needs no database, cache or
 * worker.
 */
export default defineRailway(() => {
  const web = service("portfolio-web", {
    source: github("deepakkushwaha7/portfolio-web", { checkSuites: false }),
    build: {
      builder: "DOCKERFILE",
      dockerfilePath: "Dockerfile",
      // Rebuild only when the site or its image definition changes.
      watchPatterns: ["frontend/**", "Dockerfile", ".dockerignore"],
    },
    deploy: {
      healthcheckPath: "/robots.txt",
      healthcheckTimeout: 120,
      restartPolicyType: "ON_FAILURE",
      restartPolicyMaxRetries: 3,
      // Production stays awake so the first visitor never waits on a cold start.
      sleepApplication: false,
      // Measured idle use is ~50 MB of RAM; these caps bound the worst case.
      limitOverride: { containers: { cpu: 1, memoryBytes: 512 * 1024 * 1024 } },
    },
    replicas: { "us-west2": 1 },
    domains: ["deepakkushwaha.com", "www.deepakkushwaha.com"],
    // Variables left over from the retired Django backend. The new image reads
    // none of them. Kept so that applying this file deletes nothing; remove
    // them together with the two databases below once that is approved.
    env: {
      ADMIN_EMAIL: preserve(),
      ALLOWED_HOSTS: preserve(),
      AWS_S3_REGION_NAME: preserve(),
      CORS_ALLOWED_ORIGINS: preserve(),
      DATABASE_URL: preserve(),
      DEBUG: preserve(),
      DEFAULT_FROM_EMAIL: preserve(),
      DJANGO_LOG_LEVEL: preserve(),
      DJANGO_SECRET_KEY: preserve(),
      DJANGO_SUPERUSER_EMAIL: preserve(),
      DJANGO_SUPERUSER_PASSWORD: preserve(),
      DJANGO_SUPERUSER_USERNAME: preserve(),
      PHONEPE_ENV: preserve(),
      PHONEPE_SALT_INDEX: preserve(),
      POSTHOG_HOST: preserve(),
      REDIS_URL: preserve(),
      REVALIDATION_SECRET: preserve(),
    },
  });

  // UNUSED: nothing connects to these (DATABASE_URL and REDIS_URL are empty on
  // the web service). They are declared only so `apply` does not delete them
  // without an explicit decision. Removing these six lines and applying with
  // --confirm-destructive deletes both databases and their volumes.
  const Postgres = postgres("Postgres", { region: "us-west2" });
  const Redis = redis("Redis", { region: "us-west2" });
  Redis.deploy = { startCommand: "/bin/sh -c \"rm -rf $RAILWAY_VOLUME_MOUNT_PATH/lost+found/ && exec docker-entrypoint.sh redis-server --requirepass $REDIS_PASSWORD --save 60 1 --dir $RAILWAY_VOLUME_MOUNT_PATH\"" };
  const redisVolume = volume("redis-volume", { alerts: { usage: { "100": {}, "80": {}, "95": {} } }, allowOnlineResize: true, region: "us-west2", sizeMB: 5000 });
  const postgresVolume = volume("postgres-volume", { alerts: { usage: { "100": {}, "80": {}, "95": {} } }, allowOnlineResize: true, region: "us-west2", sizeMB: 5000 });

  return project("my-website", {
    resources: [web, Postgres, Redis, redisVolume, postgresVolume],
  });
});
