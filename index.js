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

// Speech bubble: same behavior as main — yap cycle, click to
// interrupt. Placement measured: side by default, above only
// when the side does not fit.
var yapper_img = document.getElementById("yapping_man");
var bubble = document.querySelector(".speech_bubble");
var yap_box = document.getElementById("yap_text");
var yap_array = [
    "That tickles!", "Don't do that!", "I'm not an icon!", "Whoops!", "Hey there!", "Hehe!",
    "UwU", "OwO", "Yay!", "Ligma Balls", "Sugma Nuts", "Xiaohongshu!"
];
var last_timeout;

function place_bubble() {
    if (bubble.style.display !== "block") return;
    var stage = document.querySelector(".stage");
    var r = yapper_img.getBoundingClientRect();
    var sr = stage.getBoundingClientRect();
    // character rect in stage coordinates
    var cx = r.left - sr.left, cy = r.top - sr.top;
    var vw = window.innerWidth;
    bubble.style.maxWidth = "420px";
    bubble.style.left = "0px"; bubble.style.top = "0px";
    var bw = bubble.offsetWidth, bh = bubble.offsetHeight;
    var side_x = cx + r.width * 0.92 + 12;
    var side_avail = vw - (r.right - r.width * 0.08 + 12) - 12;
    if (side_avail >= 200) {
        bubble.style.maxWidth = Math.min(420, side_avail) + "px";
        bubble.style.left = side_x + "px";
        bubble.style.top = (cy + r.height * 0.10) + "px";
    } else {
        bubble.style.maxWidth = Math.min(420, vw - 24) + "px";
        bw = bubble.offsetWidth; bh = bubble.offsetHeight;
        bubble.style.left = Math.max(12, cx + r.width / 2 - bw / 2) + "px";
        bubble.style.top = (cy - bh - 8) + "px";
    }
}
window.addEventListener("resize", place_bubble);
window.addEventListener("orientationchange", place_bubble);

function show_bubble(text) {
    yap_box.textContent = text;
    bubble.style.display = "block";
    place_bubble();
}
var talking_start = function() {
    yapper_img.src = "images/yapping.png";
    show_bubble("Hello!");
    last_timeout = setTimeout(function() {
        show_bubble("Click or tap on the icons below to see what I'm up to!");
        last_timeout = setTimeout(talking_end, 4000);
    }, 2000);
};
var talking_end = function() {
    yapper_img.src = "images/silent.png";
    bubble.style.display = "none";
    yap_box.textContent = "";
    last_timeout = setTimeout(talking_start, Math.floor(Math.random() * 10000 + 10000));
};
var interrupt_yapping = function() {
    clearTimeout(last_timeout);
    if (yapper_img.src.includes("silent.png")) yapper_img.src = "images/yapping.png";
    show_bubble(yap_array[Math.floor(Math.random() * yap_array.length)]);
    last_timeout = setTimeout(talking_end, 2000);
};
last_timeout = setTimeout(talking_start, Math.floor(Math.random() * 750 + 750));
