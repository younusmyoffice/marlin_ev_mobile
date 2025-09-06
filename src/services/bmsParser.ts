// Parses a noisy text stream that contains repeated JSON objects, e.g.
// ...{"State_Of_Charge":91, "PackVoltage":52920, ... } {"State_Of_Charge":92,...}
// The stream can include timestamps or stray characters. We:
// - Accumulate into a buffer
// - Extract balanced {...} objects while accounting for quotes
// - Parse each JSON object safely and return the ones that succeed

export type BmsSample = {
  State_Of_Charge?: number;
  PackVoltage?: number; // in volts*10? (example shows 52920 mV)
  Current?: number;
  [k: string]: unknown;
};

export class BmsJsonStream {
  private buf = '';

  pushChunk(chunkUtf8: string): BmsSample[] {
    // Normalize whitespace glitches the sample shows (stray spaces in keys/values)
    const cleaned = chunkUtf8.replace(/\r|\n/g, ' ');
    this.buf += cleaned;
    const out: BmsSample[] = [];

    let start = this.buf.indexOf('{');
    while (start !== -1) {
      const [end, jsonText] = this.extractBalancedObject(this.buf, start);
      if (end === -1) break; // need more data
      // Remove consumed part from buffer
      this.buf = this.buf.slice(end + 1);

      const normalized = this.normalizeJson(jsonText);
      try {
        const obj = JSON.parse(normalized) as BmsSample;
        out.push(obj);
      } catch {
        // Ignore malformed object and continue
      }
      start = this.buf.indexOf('{');
    }

    // Clamp buffer to avoid unbounded growth
    if (this.buf.length > 10_000) this.buf = this.buf.slice(-2_000);
    return out;
  }

  private extractBalancedObject(src: string, startIndex: number): [number, string] {
    let depth = 0;
    let inStr = false;
    let esc = false;
    for (let i = startIndex; i < src.length; i++) {
      const ch = src[i];
      if (inStr) {
        if (esc) {
          esc = false;
        } else if (ch === '\\') {
          esc = true;
        } else if (ch === '"') {
          inStr = false;
        }
        continue;
      }
      if (ch === '"') {
        inStr = true;
      } else if (ch === '{') {
        if (depth === 0) startIndex = i; // adjust to exact brace
        depth++;
      } else if (ch === '}') {
        depth--;
        if (depth === 0) {
          const jsonText = src.slice(startIndex, i + 1);
          return [i, jsonText];
        }
      }
    }
    return [-1, ''];
  }

  private normalizeJson(input: string): string {
    let s = input;
    // Remove stray spaces inside identifier tokens like "Temper ature1" -> "Temperature1"
    s = s.replace(/\"\s*([A-Za-z]+)\s+([A-Za-z0-9_]+)\s*\"/g, '"$1$2"');
    // Remove spaces inside numbers like 408 4 -> 4084
    s = s.replace(/(\d)\s+(\d)/g, '$1$2');
    // Fix common key typos seen in the sample
    s = s.replace(/\"Fau\s*It_Status\"/g, '"Fault_Status"');
    return s;
  }
}

