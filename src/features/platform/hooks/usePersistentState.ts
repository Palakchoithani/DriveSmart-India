"use client";

import { useCallback, useSyncExternalStore } from "react";

const storageListeners = new Map<string, Set<() => void>>();

function getListeners(storageKey: string) {
  const listeners = storageListeners.get(storageKey);
  if (listeners) {
    return listeners;
  }

  const nextListeners = new Set<() => void>();
  storageListeners.set(storageKey, nextListeners);
  return nextListeners;
}

function readStoredValue<T>(storageKey: string, initialValue: T) {
  try {
    const stored = localStorage.getItem(storageKey);
    return stored === null ? initialValue : (JSON.parse(stored) as T);
  } catch {
    return initialValue;
  }
}

function writeStoredValue<T>(storageKey: string, value: T) {
  try {
    localStorage.setItem(storageKey, JSON.stringify(value));
  } catch {
    // ignore storage failures
  }
}

function emitStoredValueChange(storageKey: string) {
  getListeners(storageKey).forEach((listener) => listener());
}

function subscribeStoredValue(storageKey: string, listener: () => void) {
  const listeners = getListeners(storageKey);
  listeners.add(listener);

  const handleStorage = (event: StorageEvent) => {
    if (event.key === storageKey) {
      listener();
    }
  };

  window.addEventListener("storage", handleStorage);

  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", handleStorage);
  };
}

export function usePersistentState<T>(storageKey: string, initialValue: T) {
  const snapshot = useSyncExternalStore(
    useCallback((listener: () => void) => subscribeStoredValue(storageKey, listener), [storageKey]),
    useCallback(() => readStoredValue(storageKey, initialValue), [initialValue, storageKey]),
    useCallback(() => initialValue, [initialValue])
  );

  const setValue = useCallback(
    (nextValue: T) => {
      writeStoredValue(storageKey, nextValue);
      emitStoredValueChange(storageKey);
    },
    [storageKey]
  );

  return [snapshot, setValue] as const;
}
