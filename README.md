# VİTRİN uzaktan ayar

`ayar.json` dosyasını uygulama her açılışta okur. Kaydettiğin değişiklik birkaç dakika içinde geçerli olur.

```json
{
  "kapali": ["archive.org/download/ornek_film"],
  "yonlendir": { "https://eski.sunucu.org/": "https://yeni.sunucu.org/" },
  "duyuru": { "id": "2026-12-1", "metin": "Bazı filmler geçici olarak açılmıyor." }
}
```

- `kapali`: adresinde bu parça geçen görsel, video ve liste istenmez (en az 8 karakter).
- `yonlendir`: adres başını yenisiyle değiştirir; yalnızca https.
- `duyuru`: ana sayfada bir kutu gösterir. `id` değişince kapatan kullanıcı yeniden görür. Yoksa `null`.

`kontrol.mjs` her gün kaynakları dener; biri bozulursa GitHub e-posta gönderir.
