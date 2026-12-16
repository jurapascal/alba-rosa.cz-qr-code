let qrData = document.getElementById("qr-data"),
    qrcode = new QRCode(document.getElementById("qrcode"), {
        text: "https://www.alba-rosa.cz",
        width: 200,
        height: 200,
        colorDark: "#000000",
        colorLight: "#ffffff00",
        correctLevel: QRCode.CorrectLevel.H
    }),
    generateButton = document.getElementById("generate-button");

generateButton.addEventListener("click", function (e) {
    e.preventDefault();

    let data = qrData.value;
    qrcode.makeCode(data);

    if (data == "") {
        alert("You Cannot Leave Fields Empty!");
    }
});

//Downloading QR Code

let downloadButton = document.getElementById("download-button"),
    qrCanvas = document.querySelector("canvas"),
    generatedQrCode = document.querySelector("img");

downloadButton.addEventListener("click", function (e) {
    e.preventDefault();
    let data = qrData.value;

    if (data == "") {
        alert("Please Generate a QR Code To Download !");
    } else {
        const dataURI = qrCanvas.toDataURL("image / png");
        generatedQrCode.src = dataURI;
        // For Microsoft Edge or Old Browser Only
        if (window.navigator.msSaveBlob) {
            window.navigator.msSaveBlob(qrCanvas.msToBlob(), "qr-code.png")
        } else {
            const a = document.createElement("a");
            document.body.appendChild(a);
            a.href = qrCanvas.toDataURL();
            a.download = "qr-code.png";
            a.click();
            document.body.removeChild(a);
        }
    }
});

  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());

  gtag('config', 'G-N5R1ZPMLWP');

// Google Analytics loads after the first interaction or shortly after the page has loaded,
// so it does not block the main thread while the page renders. Queued calls above are sent then.
(function () {
  var loaded = false;
  function loadAnalytics() {
    if (loaded) return;
    loaded = true;
    var s = document.createElement("script");
    s.async = true;
    s.src = "https://www.googletagmanager.com/gtag/js?id=G-N5R1ZPMLWP";
    document.head.appendChild(s);
  }
  ["pointerdown", "keydown", "touchstart", "scroll"].forEach(function (type) {
    window.addEventListener(type, loadAnalytics, { once: true, passive: true });
  });
  window.addEventListener("load", function () {
    setTimeout(loadAnalytics, 4000);
  });
})();
