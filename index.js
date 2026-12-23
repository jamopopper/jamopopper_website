// Rebuild step 1: background only. Scroll the overhanging stage to
// its middle so the photo shows under Safari's floating bars.
function pin_scroll() {
    window.scrollTo(0, 100);
}
pin_scroll();
window.addEventListener("load", pin_scroll);
window.addEventListener("resize", pin_scroll);
window.addEventListener("orientationchange", pin_scroll);
window.addEventListener("scroll", function() {
    if (window.scrollY !== 100) window.scrollTo(0, 100);
}, { passive: true });
