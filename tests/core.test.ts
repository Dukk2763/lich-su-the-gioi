import test from 'node:test';
import assert from 'node:assert/strict';
import {
  normalizeSearchVi,
  formatYearVi,
  parsePeriodRangeVi,
} from '../src/utils/yearParser';
import {
  parseLocationToRoute,
  TAB_BASE_PATHS,
} from '../src/utils/router';

test('normalizeSearchVi strips Vietnamese diacritics and punctuation', () => {
  assert.equal(normalizeSearchVi('Đại Việt — Nhà Trần (1225)'), 'dai viet nha tran 1225');
  assert.equal(normalizeSearchVi('Đinh Bộ Lĩnh'), 'dinh bo linh');
  assert.equal(normalizeSearchVi('Trần Hưng Đạo'), 'tran hung dao');
});

test('formatYearVi formats BCE and CE years accurately', () => {
  assert.equal(formatYearVi(-221), '221 TCN');
  assert.equal(formatYearVi(0), '1 SCN');
  assert.equal(formatYearVi(1288), 'Năm 1288');
});

test('parsePeriodRangeVi parses BCE/CE spans and open-ended ranges', () => {
  const bce = parsePeriodRangeVi('221 – 206 TCN');
  assert.ok(bce && bce[0] === -221 && bce[1] === -206);

  const ce = parsePeriodRangeVi('960 – 1368');
  assert.ok(ce && ce[0] === 960 && ce[1] === 1368);

  const open = parsePeriodRangeVi('1945 – nay');
  assert.ok(open && open[0] === 1945 && open[1] === 2026);
});

test('parseLocationToRoute resolves all primary module base paths', () => {
  for (const [tab, basePath] of Object.entries(TAB_BASE_PATHS)) {
    const parsed = parseLocationToRoute(basePath, '');
    assert.equal(parsed.tab, tab, `Expected ${basePath} to map to tab ${tab}`);
  }
});

test('parseLocationToRoute resolves deep-links and query params', () => {
  const war = parseLocationToRoute('/chien-tranh/bach-dang-938', '');
  assert.equal(war.tab, 'wars');
  assert.equal(war.warId, 'bach-dang-938');

  const country = parseLocationToRoute('/quoc-gia/VNM', '');
  assert.equal(country.tab, 'countries');
  assert.equal(country.countryId, 'VNM');

  const lit = parseLocationToRoute('/van-hoc-kinh-dien/tam-quoc-dien-nghia/chuong/12', '');
  assert.equal(lit.tab, 'literature');
  assert.equal(lit.literatureWorkId, 'tam-quoc-dien-nghia');
  assert.equal(lit.literatureChapterNo, 12);

  const parallel = parseLocationToRoute('/song-song', '?nam=1288');
  assert.equal(parallel.tab, 'parallel');
  assert.equal(parallel.parallelYear, 1288);

  const search = parseLocationToRoute('/tim-kiem', '');
  assert.equal(search.openSearch, true);

  // Public web must NOT expose /admin or /co-so-du-lieu (falls back to default public tab)
  const admin = parseLocationToRoute('/admin', '');
  assert.equal(admin.tab, 'wars');

  const legacyDb = parseLocationToRoute('/co-so-du-lieu', '');
  assert.equal(legacyDb.tab, 'wars');

  assert.equal(parseLocationToRoute('/cung-thoi', '').tab, 'overlap');
  assert.equal(parseLocationToRoute('/mang-lien-ket', '').tab, 'graph');
  assert.equal(parseLocationToRoute('/flashcards', '').tab, 'flashcards');
});
