#!/usr/bin/env node
// 매지컬 비둘기 스토어 페이지를 만드는 명령 (README의 '매지컬 비둘기 스토어 페이지').
// 하는 일과 쓰는 법은 _store-pages/pages.mjs에 있다.
import { run } from '../_store-pages/pages.mjs';

run({
  entry: import.meta.url,
  readme: '매지컬 비둘기 스토어 페이지',
  repo: 'Magical-Dove',
  docs: 'docs/store',
});
