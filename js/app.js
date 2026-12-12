// Ini file JS-nya. Tugasnya cuma bikin web-nya bisa interaksi.
// Tanpa file ini, web-nya tetep muncul, cuma tombolnya gak ngapa-ngapain.

document.getElementById('btnCekHarga').addEventListener('click', function() {
  document.getElementById('hasilCek').innerText = "Harga hari ini: CP 1.0 Rp 35.000, CP 1.2 Rp 37.000. Stok aman! Order via WA ya bosku.";
  alert("Harga udah di-update! Langsung chat WA buat order.");
});
