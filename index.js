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

// Anchor the character to the log: compute where the cover-cropped
// photo actually renders inside the stage, then place the seat
// point (50%, 82% of the photo) in stage pixels.
var SEAT_X = 0.50, SEAT_Y = 0.80;
var CHAR_W_FRAC = 0.20; // character width as fraction of rendered photo width
var IMG_W = 3448, IMG_H = 4592;
function layout_character() {
    var stage = document.querySelector(".stage");
    var parts = document.querySelectorAll(".yapper, .tail");
    if (!stage || !parts.length) return;
    var W = stage.clientWidth, H = stage.clientHeight;
    var scale = Math.max(W / IMG_W, H / IMG_H);
    var rw = IMG_W * scale, rh = IMG_H * scale;
    var ox = (W - rw) / 2;          // background-position: center
    var oy = (H - rh) * 1.0;        // background-position: 100%
    parts.forEach(function(part) {
        part.style.width = (CHAR_W_FRAC * rw) + "px";
        part.style.left = (ox + SEAT_X * rw) + "px";
        part.style.top = (oy + SEAT_Y * rh) + "px";
    });
}
layout_character();
window.addEventListener("load", layout_character);
window.addEventListener("resize", layout_character);
window.addEventListener("orientationchange", layout_character);
