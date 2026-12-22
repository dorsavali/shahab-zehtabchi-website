import { createPayloadConfig, migrationDir } from "./cms/config";

const adapterConfig = process.env.PAYLOAD_DATABASE === "d1"
  ? await import("./cms/cloudflare").then(({ getCloudflareConfig }) => getCloudflareConfig(migrationDir))
  : await import("./cms/sqlite").then(({ getSQLiteConfig }) => getSQLiteConfig(migrationDir));

export default createPayloadConfig(adapterConfig);
