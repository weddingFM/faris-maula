// AOS init
AOS.init();

document.addEventListener("DOMContentLoaded", function () {
  const music = document.getElementById("bg-music");
  const openBtn = document.getElementById("openBtn");
  const cover = document.getElementById("cover");
  const mainContent = document.getElementById("main-content");

  if (openBtn) {
    openBtn.addEventListener("click", function () {
      // Sembunyikan cover
      cover.classList.add("d-none");

      // Tampilkan konten
      mainContent.classList.remove("d-none");

      // Play musik
      if (music) {
        music.play().catch(err => {
          console.log("Autoplay dicegah:", err);
        });
      }
    });
  }
});
