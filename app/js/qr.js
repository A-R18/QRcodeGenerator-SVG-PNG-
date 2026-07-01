document.addEventListener("DOMContentLoaded", () => {
  const imgDiv = document.getElementById("images-container");
  const qrButton = document.getElementById("qr-button");
  const qrInput = document.getElementById("qrInput");
  const qrImage = document.getElementById("qr-image");
  const qrSVGImage = document.getElementById("qr-image-svg");
  const svgAnchor = document.getElementById("downloadSvg");
  const pngAnchor = document.getElementById("downloadPng");


  qrButton.addEventListener("click", (e) => {
    e.preventDefault();
    if (qrInput.value === "") {
      imgDiv.classList.add("hidden");

      return
    } else {
      imgDiv.classList.remove("hidden");
      const inputText = qrInput.value;
      console.log(inputText);
      const pngUrl = `create-qr?text=${encodeURIComponent(inputText)}`;
      const svgUrl = `create-svg-qr?text=${encodeURIComponent(inputText)}`;
      console.log(pngUrl);
      downloadPng.href = pngUrl;
      qrImage.src = pngUrl;

      downloadSvg.href = svgUrl;
      qrSVGImage.src = svgUrl;


      qrInput.value = ""
    }
  });
});
