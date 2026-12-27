import { brotliDecompressSync } from "node:zlib";

const MAX_DECOMPRESSED_BYTES = 16 * 1024 * 1024;
const METRICS_TABLE = 6;
const VARIABLE_TABLE = 47;

function weightsFromTables(fvar?: Buffer, metrics?: Buffer) {
  if (fvar && fvar.length >= 16 && fvar.readUInt16BE(0) === 1) {
    const axesOffset = fvar.readUInt16BE(4);
    const axisCount = fvar.readUInt16BE(8);
    const axisSize = fvar.readUInt16BE(10);
    if (axesOffset < 16 || axisSize < 20 || axesOffset + axisSize * axisCount > fvar.length) return;

    for (let i = 0; i < axisCount; i++) {
      const offset = axesOffset + i * axisSize;
      if (fvar.toString("ascii", offset, offset + 4) !== "wght") continue;

      const minWeight = fvar.readInt32BE(offset + 4) / 65536;
      const maxWeight = fvar.readInt32BE(offset + 12) / 65536;
      if (minWeight >= 1 && minWeight < maxWeight && maxWeight <= 1000) return { minWeight, maxWeight };
      return;
    }
  }

  if (!metrics || metrics.length < 6) return;
  const weight = metrics.readUInt16BE(4);
  if (weight >= 1 && weight <= 1000) return { minWeight: weight, maxWeight: weight };
}

function readTrueTypeWeights(file: Buffer) {
  if (file.length < 12 || file.readUInt32BE(0) !== 0x00010000) return;
  const tableCount = file.readUInt16BE(4);
  const directoryEnd = 12 + 16 * tableCount;
  if (directoryEnd > file.length) return;

  let fvar: Buffer | undefined;
  let metrics: Buffer | undefined;
  for (let position = 12; position < directoryEnd; position += 16) {
    const offset = file.readUInt32BE(position + 8);
    const length = file.readUInt32BE(position + 12);
    if (offset < directoryEnd || offset + length > file.length) return;

    const tag = file.toString("ascii", position, position + 4);
    if (tag === "fvar") fvar = file.subarray(offset, offset + length);
    if (tag === "OS/2") metrics = file.subarray(offset, offset + length);
  }
  return weightsFromTables(fvar, metrics);
}

// WOFF2 stores table lengths as UIntBase128 values and Brotli-compresses all table data together.
function readWoff2Weights(file: Buffer) {
  if (file.length < 48 || file.readUInt32BE(8) !== file.length) return;
  if (file.toString("ascii", 4, 8) === "ttcf") return;

  let cursor = 48;
  let total = 0;
  let variationTable: { offset: number; end: number } | undefined;
  let metricsTable: { offset: number; end: number } | undefined;

  function readLength() {
    let length = 0;
    for (let i = 0; i < 5; i++) {
      const byte = file[cursor++];
      if (byte === undefined || (i === 0 && byte === 0x80) || length > 0x1ffffff) throw new Error("Invalid table length");
      length = length * 128 + (byte & 0x7f);
      if (byte < 0x80) return length;
    }
    throw new Error("Invalid table length");
  }

  try {
    for (let i = 0; i < file.readUInt16BE(12); i++) {
      const flags = file[cursor++];
      if (flags === undefined) return;
      const index = flags & 0x3f;
      const tag = index === 63 ? file.toString("ascii", cursor, cursor + 4) : "";
      if (index === 63) cursor += 4;
      const glyphTable = index === 10 || index === 11 || tag === "glyf" || tag === "loca";
      const transformed = (flags >> 6) !== (glyphTable ? 3 : 0);
      const originalLength = readLength();
      const length = transformed ? readLength() : originalLength;
      if (index === VARIABLE_TABLE || tag === "fvar") variationTable = { offset: total, end: total + length };
      if (index === METRICS_TABLE || tag === "OS/2") metricsTable = { offset: total, end: total + length };
      total += length;
      if (total > MAX_DECOMPRESSED_BYTES) return;
    }

    const compressedEnd = cursor + file.readUInt32BE(20);
    if ((!variationTable && !metricsTable) || compressedEnd > file.length) return;

    const data = brotliDecompressSync(file.subarray(cursor, compressedEnd), { maxOutputLength: total });
    if (data.length !== total) return;
    return weightsFromTables(
      variationTable && data.subarray(variationTable.offset, variationTable.end),
      metricsTable && data.subarray(metricsTable.offset, metricsTable.end),
    );
  } catch {
    return;
  }
}

export function readFontWeights(file: Buffer) {
  return file.toString("ascii", 0, 4) === "wOF2"
    ? readWoff2Weights(file)
    : readTrueTypeWeights(file);
}
