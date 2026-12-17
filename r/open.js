'use strict';
async function openLink() {
  const token = location.hash.slice(1);
  if (!/^[A-Za-z0-9_-]{22}$/.test(token)) throw Error();
  const decode = s => Uint8Array.from(atob(s), char => char.charCodeAt(0));
  const raw = decode(token.replace(/-/g, '+').replace(/_/g, '/'));
  const key = await crypto.subtle.importKey('raw', raw, 'AES-GCM', false, ['decrypt']);
  const sealed = decode('rNPTlbA+5vvLejvDA8sCx11wi8R1cySZeuWCGmKn97w/FPCyCoNAntm4b1SSVjNOZhlvNmhnZahy23tU');
  const data = await crypto.subtle.decrypt({name: 'AES-GCM', iv: sealed.slice(0,12)}, key, sealed.slice(12));
  const fragment = Array.from(new Uint8Array(data), x => x.toString(16).padStart(2, '0')).join('');
  location.replace('/private/f9712647ccad6060dfc0bf13/#' + fragment);
}
openLink().catch(() => { document.body.textContent = 'Please open the full link.'; });
