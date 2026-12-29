#!/usr/bin/env node
// Keycap Squash 스토어 페이지를 만드는 명령 (README의 'Keycap Squash 스토어 페이지').
// 하는 일과 쓰는 법은 _store-pages/pages.mjs에 있다.
import { run } from '../_store-pages/pages.mjs';

run({
  entry: import.meta.url,
  readme: 'Keycap Squash 스토어 페이지',
  repo: 'ProjectKCP',
  docs: 'docs/store/policy',
  translated: true,
});
