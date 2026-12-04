/**
 * Penjual Hujan — Cerita Pendek Terbaik untuk Animasi AI.
 *
 * In a drought-cracked village, Pak Wiryo sells "rain" in bottles: river
 * water, ten thousand rupiah a bottle. One afternoon, seven-year-old
 * Laras breaks open her chicken-shaped piggy bank and buys a single
 * bottle — not for the garden, but for her grandmother's grave, so
 * "Nenek won't be hot". She pours it out slowly, like tea for an honoured
 * guest. Both of them know the river water is not rain. Then the girl
 * looks up — and the clouds that have held back for months finally break.
 * Real rain falls, the whole village runs out laughing, and Pak Wiryo
 * closes his stall, soaked through, bankrupt for the first time in his
 * life, and happy about it.
 *
 * The story is written in Bahasa Indonesia, 943 characters, and this
 * program writes it verbatim and deterministically to /output/entry.txt.
 * The sealed gate accepts UTF-8 text of 1 to 1000 characters; at 943 the
 * story sits comfortably inside it, with room to spare and nothing cut.
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = `Penjual Hujan

Di desa yang retak oleh kemarau, Pak Wiryo menjual hujan dalam botol. Setiap pagi ia mengangkut air sungai dan berteriak, "Hujan! Sepuluh ribu sebotol!" Orang tertawa, tapi tetap membeli.

Suatu sore, Laras, tujuh tahun, datang dengan celengan ayamnya yang pecah. "Satu botol," katanya. "Untuk Nenek."

Pak Wiryo mengikutinya ke ujung desa, ke bawah pohon randu gundul, tempat gundukan kecil bertabur kamboja kering.

Laras membuka tutup botol dan menuangkan air itu perlahan, seperti menuangkan teh untuk tamu terhormat. "Biar Nenek tidak kepanasan," bisiknya.

Pak Wiryo menelan ludah. Air sungai itu bukan hujan. Ia tahu. Laras tahu. Tapi gadis itu menengadah—dan awan yang berbulan-bulan menahan diri akhirnya pecah.

Hujan turun, bukan dari botol, melainkan dari langit. Seisi desa berlari keluar, tertawa, menengadahkan wajah. Pak Wiryo menutup lapaknya, basah kuyup, dan untuk pertama kalinya, ia bangkrut dengan bahagia.`;

const outDir =
  process.env.MAKEFUN_OUTPUT_DIR || process.env.OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf-8");
console.log(`wrote ${outPath} (${[...ENTRY].length} characters)`);
