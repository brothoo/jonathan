document.getElementById('regForm').addEventListener('submit', function(e) {
  e.preventDefault();
  // ambil nilai
  const nama = document.getElementById('nama').value.trim();
  const umur = document.getElementById('umur').value;
  const profesi = document.getElementById('profesi').value.trim();
  const alamat = document.getElementById('alamat').value.trim();

  // validasi sederhana
  if (!nama || !umur || !profesi || !alamat) {
    alert('Harap isi semua kolom!');
    return;
  }

  // tampilkan hasil
  const hasil = document.getElementById('hasil');
  hasil.innerHTML = `
    <h3>Data Terkirim:</h3>
    <ul>
      <li><strong>Nama:</strong> ${nama}</li>
      <li><strong>Umur:</strong> ${umur}</li>
      <li><strong>Profesi:</strong> ${profesi}</li>
      <li><strong>Alamat:</strong> ${alamat}</li>
    </ul>
  `;

  // reset form
  this.reset();
});
