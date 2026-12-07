const GST_NUMBER = "24KGNPS7490P1Z1";

window.addEventListener("DOMContentLoaded", function () {
  const gstBox = document.getElementById("gst-number");
  if (gstBox && GST_NUMBER) {
    gstBox.textContent = "GSTIN: " + GST_NUMBER;
  }
});
