const GST_NUMBER = "";

window.addEventListener("DOMContentLoaded", function () {
  const gstBox = document.getElementById("gst-number");
  if (gstBox && GST_NUMBER) {
    gstBox.textContent = "GSTIN: " + GST_NUMBER;
  }
});
