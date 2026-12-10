// Tiny cart counter so "Add to cart" clicks feel real (stored only in this browser).
(function () {
  function read() {
    try { return Number(localStorage.getItem("bb_cart") || 0); } catch (e) { return 0; }
  }
  function write(n) {
    try { localStorage.setItem("bb_cart", String(n)); } catch (e) { /* storage unavailable */ }
  }
  function render() {
    var el = document.getElementById("cart-count");
    if (el) el.textContent = read();
  }
  document.addEventListener("click", function (e) {
    var btn = e.target.closest("[data-add-to-cart]");
    if (!btn) return;
    write(read() + 1);
    render();
    var old = btn.textContent;
    btn.textContent = "Added ✓";
    setTimeout(function () { btn.textContent = old; }, 1200);
  });
  render();
})();
