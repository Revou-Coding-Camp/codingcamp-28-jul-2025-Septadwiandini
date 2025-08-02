window.addEventListener('DOMContentLoaded', () => {
  const judulEl = document.getElementById('judul');
  const subjudulEl = document.getElementById('subjudul');

  const judulText = "Hi Septa Dwi Andini, Welcome To Website";
  const subjudulText = "Ini adalah website latihan pertama";

  let judulIndex = 0;
  let subjudulIndex = 0;

  function ketikJudul() {
    if (judulIndex < judulText.length) {
      judulEl.textContent += judulText.charAt(judulIndex);
      judulIndex++;
      setTimeout(ketikJudul, 80);
    } else {
      setTimeout(ketikSubjudul, 500); 
    }
  }

  function ketikSubjudul() {
    if (subjudulIndex < subjudulText.length) {
      subjudulEl.textContent += subjudulText.charAt(subjudulIndex);
      subjudulIndex++;
      setTimeout(ketikSubjudul, 60);
    }
  }

  ketikJudul(); 
});


document.getElementById("messageForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const nama = document.getElementById("nama").value;
    const tanggal = document.getElementById("tanggal").value;
    const pesan = document.getElementById("pesan").value;
    const gender = document.querySelector('input[name="gender"]:checked');

    const outputBox = document.getElementById("outputBox");

    if (!gender) {
        alert("Pilih jenis kelamin!");
        return;
    }

    const currentDate = new Date().toString();

    outputBox.innerHTML = `
        <p><strong>Current time:</strong> ${currentDate}</p>
        <p><strong>Nama:</strong> ${nama}</p>
        <p><strong>Tanggal Lahir:</strong> ${tanggal}</p>
        <p><strong>Jenis Kelamin:</strong> ${gender.value}</p>
        <p><strong>Pesan:</strong> ${pesan}</p>
    `;

    // Reset form (opsional)
    this.reset();
});





