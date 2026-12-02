import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { VIDEOS, liveVideos, videoGrades } from '../src/lib/videos.ts';

const v = (o) => ({ id: 'v', title: '영상', file: 'videos/v.mp4', poster: 'videos/v.jpg', length: '1분', note: '', grades: [], until: '2026-12-09', ...o });

test('안내 영상: until 날까지 보이고 다음 날부터 빠진다', () => {
  const list = [v({ id: 'a', until: '2026-12-09' }), v({ id: 'b', until: '2026-12-01' })];
  assert.deepEqual(liveVideos(list, '2026-12-02').map((x) => x.id), ['a']);
  assert.deepEqual(liveVideos(list, '2026-12-09').map((x) => x.id), ['a']);
  assert.deepEqual(liveVideos(list, '2026-12-10'), []);
});

test('안내 영상: 보일 학년(빈 배열은 전 학년)', () => {
  assert.equal(videoGrades(v({ grades: [1, 2] })), '1 2');
  assert.equal(videoGrades(v({ grades: [] })), '1 2 3');
});

test('안내 영상: 목록의 영상·첫 장면 파일이 public/에 있다', () => {
  const pub = resolve(import.meta.dirname, '..', 'public');
  for (const x of VIDEOS) {
    assert.ok(existsSync(resolve(pub, x.file)), x.file);
    assert.ok(existsSync(resolve(pub, x.poster)), x.poster);
    assert.match(x.until, /^\d{4}-\d{2}-\d{2}$/);
  }
});
