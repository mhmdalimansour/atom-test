import { signal, Signal } from '@angular/core';

const atoms = new Map<string, Signal<any>>();

export function atom<T>(
  key: string,
  defaultValue: T
): Signal<T> & {
  set: (value: T) => void;
  update: (fn: (v: T) => T) => void;
} {
  if (atoms.has(key)) {
    return atoms.get(key) as Signal<T> & {
      set: (value: T) => void;
      update: (fn: (v: T) => T) => void;
    };
  }

  const writableSignal = signal(defaultValue);

  const originalSet = writableSignal.set.bind(writableSignal);
  const originalUpdate = writableSignal.update.bind(writableSignal);

  const s = writableSignal as Signal<T> & {
    set: (value: T) => void;
    update: (fn: (v: T) => T) => void;
  };

  s.set = originalSet;
  s.update = originalUpdate;

  atoms.set(key, s);
  return s;
}
