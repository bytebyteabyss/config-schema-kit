import type { ConfigField } from './types';

export function validate(fields: ConfigField[]): boolean {
  return fields.every((f) => typeof f.key === 'string');
}
