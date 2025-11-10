import { ArgumentMetadata, Injectable, PipeTransform } from '@nestjs/common';

@Injectable()
export class TrimPipe implements PipeTransform {
  transform(value: unknown, metadata: ArgumentMetadata) {
    // Trim hanya untuk body/query/param; lewati 'custom'
    if (metadata.type === 'custom') return value;
    return deepTrim(value);
  }
}

function deepTrim(v: unknown): unknown {
  if (typeof v === 'string') return v.trim();
  if (Array.isArray(v)) return v.map(deepTrim);
  if (v && typeof v === 'object') {
    const out: Record<string, unknown> = {};
    for (const k of Object.keys(v)) {
      out[k] = deepTrim((v as Record<string, unknown>)[k]);
    }
    return out;
  }
  return v; // number, boolean, null, undefined, dll — biarkan
}
