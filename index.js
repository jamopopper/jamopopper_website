// Rebuild step 1: background only. Scroll the overhanging stage to
// its middle so the photo shows under Safari's floating bars, and
// prevent scrolling input instead of fighting it after the fact.
function pin_scroll() {
    window.scrollTo(0, 100);
}
pin_scroll();
window.addEventListener("load", pin_scroll);
window.addEventListener("resize", pin_scroll);
window.addEventListener("orientationchange", pin_scroll);
window.addEventListener("touchmove", function(e) { e.preventDefault(); }, { passive: false });
window.addEventListener("wheel", function(e) { e.preventDefault(); }, { passive: false });
