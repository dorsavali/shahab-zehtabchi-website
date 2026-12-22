import { withPayload } from "@payloadcms/next/withPayload";

export default withPayload({
  env: { PAYLOAD_DATABASE: process.env.PAYLOAD_DATABASE ?? "sqlite" },
});
