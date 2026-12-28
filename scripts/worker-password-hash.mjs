import { pbkdf2 } from "node:crypto";
import { pbkdf2Async } from "@noble/hashes/pbkdf2.js";
import { sha256 } from "@noble/hashes/sha2.js";

export async function derivePasswordHash({ iterations, keyLength, password, salt }) {
  try {
    return await new Promise((resolve, reject) => {
      pbkdf2(password, salt, iterations, keyLength, "sha256", (error, hash) => {
        if (error) reject(error);
        else resolve(hash);
      });
    });
  } catch (error) {
    // Keep Payload's existing SHA-256 parameters when Workers rejects the native call.
    if (error?.name !== "NotSupportedError" || iterations !== 600_000 || keyLength !== 32) throw error;

    return Buffer.from(await pbkdf2Async(sha256, password, salt, { c: iterations, dkLen: keyLength }));
  }
}
