import { getPlatformProxy } from "wrangler";

import { cloudflareStorage } from "../src/cms/cloudflare";
import { createPayloadConfig, migrationDir } from "../src/cms/config";

const { env } = await getPlatformProxy<CloudflareEnv>({ envFiles: [], remoteBindings: true });

export default createPayloadConfig(cloudflareStorage(env, migrationDir));
