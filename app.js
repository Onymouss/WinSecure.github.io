// copy buttons
document.querySelectorAll(".copy").forEach(function (btn) {
  btn.addEventListener("click", function () {
    var holder = btn.closest("[data-copy]") || btn;
    navigator.clipboard.writeText(holder.dataset.copy).then(function () {
      var old = btn.textContent;
      btn.textContent = "Copied";
      setTimeout(function () { btn.textContent = old; }, 1200);
    });
  });
});

// screenshot mockup: keep the "Apply selected (n)" count in sync
var applyBtn = document.getElementById("applySelected");
if (applyBtn) {
  var boxes = document.querySelectorAll("#modules input[type=checkbox]");
  var sync = function () {
    var n = 0;
    boxes.forEach(function (c) { if (c.checked) n++; });
    applyBtn.textContent = "Apply selected (" + n + ")";
  };
  boxes.forEach(function (c) { c.addEventListener("change", sync); });
  sync();
}
