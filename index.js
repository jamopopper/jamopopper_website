

function pin_scroll() {
    window.scrollTo(0, 100);
}
pin_scroll();
window.addEventListener("load", pin_scroll);
window.addEventListener("resize", pin_scroll);
window.addEventListener("orientationchange", pin_scroll);
window.addEventListener("touchmove", function(e) { e.preventDefault(); }, { passive: false });
window.addEventListener("wheel", function(e) { e.preventDefault(); }, { passive: false });

var SEAT_X = 0.50, SEAT_Y = 0.80;
var CHAR_W_FRAC = 0.20;
var IMG_W = 3448, IMG_H = 4592;
function layout_character() {
    var stage = document.querySelector(".stage");
    var parts = document.querySelectorAll(".yapper, .tail");
    if (!stage || !parts.length) return;
    var W = stage.clientWidth, H = stage.clientHeight;
    var scale = Math.max(W / IMG_W, H / IMG_H);
    var rw = IMG_W * scale, rh = IMG_H * scale;
    var ox = (W - rw) / 2;
    var oy = (H - rh) * 1.0;
    layout_icons(ox + SEAT_X * rw, oy + SEAT_Y * rh, CHAR_W_FRAC * rw);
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
        bubble.style.left = ((vw - bw) / 2) + "px";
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
        show_bubble("Click or tap on me to see what I'm up to!");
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

function settle_layout() {
    pin_scroll();
    layout_character();
    place_bubble();
}
window.addEventListener("load", settle_layout);
document.addEventListener("DOMContentLoaded", settle_layout);
if (window.visualViewport) {
    window.visualViewport.addEventListener("resize", settle_layout);
}
requestAnimationFrame(settle_layout);
setTimeout(settle_layout, 100);
setTimeout(settle_layout, 300);
setTimeout(settle_layout, 1000);

var icon_rail = document.querySelector(".icon_rail");
var icon_links = icon_rail.querySelectorAll("a");
var icons_timeout;
function layout_icons(seat_x, seat_y, char_w) {
    if (typeof icon_links === "undefined" || !icon_links) return;
    var radius = char_w * 0.82;
    var size = Math.max(36, Math.min(64, char_w * 0.29));
    icon_links.forEach(function(link, i) {
        var angle = (151.5 + i * 19) * Math.PI / 180;
        var x = seat_x - Math.cos(angle - Math.PI) * radius;
        var y = seat_y - char_w * 0.45 + Math.sin(angle - Math.PI) * radius * 1.15;
        link.style.width = size + "px";
        link.style.left = x + "px";
        link.style.top = y + "px";
        link.style.setProperty("--dx", ((seat_x - x) * 0.55) + "px");
        link.style.setProperty("--dy", ((seat_y - char_w * 0.45 - y) * 0.55) + "px");
        link.style.transitionDelay = (i * 0.04) + "s";
    });
}
function show_icons() {
    icon_rail.classList.add("show");
    clearTimeout(icons_timeout);
    icons_timeout = setTimeout(function() {
        icon_rail.classList.remove("show");
    }, 2500);
}
var base_interrupt = interrupt_yapping;
interrupt_yapping = function() {
    base_interrupt();
    show_icons();
};
layout_character();
