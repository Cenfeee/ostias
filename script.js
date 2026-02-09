document.addEventListener("DOMContentLoaded", () => {
  const noBtn = document.getElementById("no");
  const yesBtn = document.getElementById("yes");

  noBtn.addEventListener("mouseenter", () => {
    const x = Math.random() * (window.innerWidth - 120);
    const y = Math.random() * (window.innerHeight - 120);

    noBtn.style.position = "absolute";
    noBtn.style.left = x + "px";
    noBtn.style.top = y + "px";
  });

  yesBtn.addEventListener("click", () => {
    document.body.innerHTML = `
      <div class="container">
        <div class="card">
          <h1>Supuse q dirias zi </h1>
          <p class="text">  
            Te quiero muchísimo mianor
          </p>
        </div>
      </div>
    `;
  });
});