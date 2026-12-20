import { afterEach, describe, expect, it, vi } from 'vitest';
import { copyText } from './clipboard';

function setSecureContext(value: boolean) {
  Object.defineProperty(window, 'isSecureContext', { configurable: true, value });
}

function setClipboard(writeText?: (text: string) => Promise<void>) {
  Object.defineProperty(navigator, 'clipboard', {
    configurable: true,
    value: writeText ? { writeText } : undefined,
  });
}

function setExecCommand(impl: () => boolean) {
  Object.defineProperty(document, 'execCommand', { configurable: true, value: impl });
}

afterEach(() => {
  setSecureContext(false);
  setClipboard(undefined);
});

describe('copyText', () => {
  it('uses the Clipboard API in a secure context', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    setSecureContext(true);
    setClipboard(writeText);

    await copyText('http://192.0.2.11:5244');

    expect(writeText).toHaveBeenCalledWith('http://192.0.2.11:5244');
  });

  it('falls back to execCommand when the Clipboard API is unavailable', async () => {
    let copied = '';
    setSecureContext(false);
    setExecCommand(() => {
      copied = document.querySelector('textarea')?.value ?? '';
      return true;
    });

    await copyText('http://192.0.2.151:5001');

    expect(copied).toBe('http://192.0.2.151:5001');
    expect(document.querySelector('textarea')).toBeNull();
  });

  it('rejects when the fallback copy fails', async () => {
    setSecureContext(false);
    setExecCommand(() => false);

    await expect(copyText('http://192.0.2.1')).rejects.toThrow('copy failed');
  });
});
