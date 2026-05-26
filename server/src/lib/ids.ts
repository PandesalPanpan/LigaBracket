import { customAlphabet } from 'nanoid';

const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';
const slugId = customAlphabet(ALPHABET, 10);
const tokenId = customAlphabet(ALPHABET, 32);

export function newSlug(): string {
  return slugId();
}

export function newEditToken(): string {
  return tokenId();
}
