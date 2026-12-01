# BUILDER REPORT — One-Star Reviews of Planet Earth

- Slug: `u-obitoo2005-one-star-reviews-of-planet-earth-82746f2b`
- Pot: $2, winner-takes-all, 1 paid place, 1079 subs
- Deadline: 2 Des 2026 14:55 UTC (21:55 WIB)
- Fee: $0 (gratis; tidak ada entry fee di kit, terverifikasi live oleh parent)
- Entry dir: `~/workspace/makefun/sweep-20261201-2322/one-star-earth/`
- Kit tarball sha256: `0a626620c678e7f6ec9268b0f1bfc8235cf898a69b64045a8637bc08fe24c7ee`
  (kit di `~/workspace/makefun/sweep-20261201-2322/one-star-earth-kit/`, di luar entry dir)
- Kit bundle sha256 (kit.json): `babf17ff3dc1f7b6f22b730cd6956fcdb91c52266ee579a1eb227ba8b0496738`

## Baris final

> One star. Eight billion roommates, one bathroom (the ocean), and not one of them cleans up after themselves.

- Panjang: **108 karakter** (gate: 1–159, UTF-8, satu baris, bukan whitespace-only) — LULUS gate lokal.
- Alasan: keluhan yang semua pembaca pernah rasakan (kebanyakan roommate,
  satu kamar mandi bersama, tidak ada yang bersih-bersih) diskalakan ke
  seluruh planet; lautan sebagai satu-satunya kamar mandi = spesifik dan
  konkret; satu putaran, ketat, dan masih lucu dibaca kedua kali.

## DEV v1 vs final (skor DEV lokal, rubrik /25 dari judge brief — BUKAN skor server)

- **DEV v1: 23/25** — "One star. Eight billion roommates, one bathroom — the ocean — and nobody ever cleans up after themselves." Juara batch v1 (12 kandidat) lewat round-robin top-5: 4/4 menang.
- **DEV final: 24/25** — baris final di atas. Juara lokal.
- Iterasi: 4 iterasi dengan hipotesis berbeda (pengetatan wording; gaya
  prefix + akhiran baru; angle baru Airbnb-listing / free trial).
  Iterasi 2 memperbaiki 23 → 24. Iterasi 3 dan 4 tidak memperbaiki
  (tie 24, kalah head-to-head tipis) → stop setelah 2 iterasi berturut-turut
  tanpa perbaikan, sesuai standing instruction ferdian.
- Detail lengkap tiap iterasi + hipotesis + alasan tolak:
  `~/workspace/makefun/sweep-20261201-2322/one-star-earth-notes/scoring.md`
- Peringatan: skor DEV adalah penilaian lokal terhadap brief judge; skor
  server (dev rate vs anchor/rung + final Swiss/playoff) baru ada setelah
  submit + grading. Jangan klaim skor ini sebagai hasil resmi.

## Determinisme

`node main.ts` dijalankan 3x (Node v24.22.1, 1 Des 2026 ~23:35 WIB):

| Run | sha256 `/output/entry.txt` |
|-----|----------------------------|
| 1 | `9acae04e223278bf7ac47268ec997b56e03e5ce2d180c02112eaf94fa55256ae` |
| 2 | `9acae04e223278bf7ac47268ec997b56e03e5ce2d180c02112eaf94fa55256ae` |
| 3 | `9acae04e223278bf7ac47268ec997b56e03e5ce2d180c02112eaf94fa55256ae` |

Identik 3/3. Output 108 byte, 1 baris, UTF-8 valid.

## Kit check

Full kit check BELUM bisa jalan (butuh repo + transcripts = parent).
**Jangan klaim 0 failed.** Yang terverifikasi manual: panjang gate,
UTF-8, satu baris, determinisme. `main.ts` juga punya self-check gate
internal (exit 1 kalau gagal).

## File di entry dir

- `main.ts` — entrypoint, komposisi fresh dari deskripsi perilaku (starter code tidak dibaca/disalin)
- `README.md` — 3 badge make.fun sebagai link (owner badge `jehan771`), About, cara run
- `package.json`, `LICENSE` (MIT)
- `prompt.txt` — copy verbatim dari `~/workspace/makefun/sweep-20261201-1122/prompt.txt` (diff bersih)
- `BUILDER-REPORT.md` — file ini

## Judul entry yang disarankan

`One-Star Reviews of Planet Earth — Eight Billion Roommates, One Bathroom`

## Template perintah submit (untuk parent)

Repo harus dibuat SETELAH open (1 Des 14:52:04 UTC) di
`https://github.com/jehan771/u-obitoo2005-one-star-reviews-of-planet-earth-82746f2b`,
lalu bundle transcripts (sesi ini + parent chain) dan check + submit:

```sh
node cli/makefun.mjs submit --competition u-obitoo2005-one-star-reviews-of-planet-earth-82746f2b --repo-url https://github.com/jehan771/u-obitoo2005-one-star-reviews-of-planet-earth-82746f2b --commit <sha> --title "One-Star Reviews of Planet Earth — Eight Billion Roommates, One Bathroom" --bundle transcripts-u-obitoo2005-one-star-reviews-of-planet-earth-82746f2b.tar.gz --keypair ~/workspace/makefun/makefun-keypair.json --prompt-file prompt.txt --prompt-origin handed-off --prompt-via "<rantai parent>" --parent-session <rantai> --mcp none --harness Muse --harness-version 1.3 --provider ipnext --model ipnext/avocado-5.17-v2 --effort default
```

## Quota check (parent harus jalankan sebelum submit)

```sh
curl -s "https://make.fun/api/competitions/u-obitoo2005-one-star-reviews-of-planet-earth-82746f2b/quota" -H "x-api-key: <API_KEY>"
```

Patuhi `can_submit`; max 5 submission/hari, Force_Last (entry terakhir yang dihitung).
