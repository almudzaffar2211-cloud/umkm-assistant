import { renderBeranda } from './halaman/beranda.js';
import { renderPesanan } from './halaman/pesanan.js';
import { renderPelanggan } from './halaman/pelanggan.js';
import { renderKeuangan } from './halaman/keuangan.js';
import { renderPengaturan } from './halaman/pengaturan.js';

const RUTE = {
  beranda:    { judul: 'Beranda',    tampil: renderBeranda },
  pesanan:    { judul: 'Pesanan',    tampil: renderPesanan },
  pelanggan:  { judul: 'Pelanggan',  tampil: renderPelanggan },
  keuangan:   { judul: 'Keuangan',   tampil: renderKeuangan },
  pengaturan: { judul: 'Pengaturan', tampil: renderPengaturan },
};

const RUTE_AWAL = 'beranda';

const elIsi = document.getElementById('isi');
const elJudul = document.getElementById('judul-halaman');
const daftarTab = document.querySelectorAll('.tabbar a');

function ambilNamaRute() {
  const nama = location.hash.replace(/^#\/?/, '');
  return Object.hasOwn(RUTE, nama) ? nama : RUTE_AWAL;
}

function tampilkanHalaman() {
  const nama = ambilNamaRute();
  const rute = RUTE[nama];

  elJudul.textContent = rute.judul;
  document.title = rute.judul + ' · UMKM Assistant';

  elIsi.replaceChildren();
  rute.tampil(elIsi);

  daftarTab.forEach((tab) => {
    const aktif = tab.dataset.rute === nama;
    tab.classList.toggle('aktif', aktif);
    if (aktif) {
      tab.setAttribute('aria-current', 'page');
    } else {
      tab.removeAttribute('aria-current');
    }
  });

  window.scrollTo(0, 0);
}

window.addEventListener('hashchange', tampilkanHalaman);
tampilkanHalaman();
