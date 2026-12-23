// Kaynakları sırayla dener; biri yanıt vermiyorsa hata ile biter (GitHub e-posta gönderir).
const SOURCES = [
  ['Arşiv film bilgisi', 'https://archive.org/metadata/bb_not_now'],
  ['Arşiv film dosyası', 'https://archive.org/download/bb_not_now/bb_not_now_512kb.mp4'],
  ['Wikimedia Commons', 'https://commons.wikimedia.org/w/api.php?action=query&format=json&meta=siteinfo'],
  ['Türkçe Vikipedi', 'https://tr.wikipedia.org/w/api.php?action=query&format=json&meta=siteinfo'],
  ['Vikikaynak', 'https://tr.wikisource.org/w/api.php?action=query&format=json&meta=siteinfo'],
  ['NASA görselleri', 'https://images-api.nasa.gov/search?q=moon&media_type=image&page_size=1'],
  ['Cleveland Müzesi', 'https://openaccess-api.clevelandart.org/api/artworks/?limit=1'],
  ['Minneapolis Müzesi', 'https://search.artsmia.org/monet?size=1'],
  ['Met Müzesi', 'https://collectionapi.metmuseum.org/public/collection/v1/objects/436532'],
  ['TVMaze', 'https://api.tvmaze.com/shows/1'],
];

async function probe(url) {
  const res = await fetch(url, {
    headers: { Range: 'bytes=0-1023', 'User-Agent': 'vitrin-kontrol/1.0' },
    signal: AbortSignal.timeout(30000),
  });
  await res.body?.cancel();
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
}

let broken = 0;
for (const [name, url] of SOURCES) {
  let error;
  for (let attempt = 0; attempt < 3; attempt += 1) {
    error = await probe(url).then(() => null, (e) => e);
    if (!error) break;
    await new Promise((r) => setTimeout(r, 5000));
  }
  console.log(`${error ? 'BOZUK' : 'tamam'}  ${name}${error ? `  (${error.message})  ${url}` : ''}`);
  if (error) broken += 1;
}
process.exitCode = broken ? 1 : 0;
