var stage = document.querySelector(".stage");
var yapper_img = document.getElementById("yapping_man");
var parts = document.querySelectorAll(".yapper, .tail");
var bubble = document.querySelector(".speech_bubble");
var yap_box = document.getElementById("yap_text");
var icon_rail = document.querySelector(".icon_rail");
var icon_links = icon_rail.querySelectorAll("a");
var yap_array = [
    "That tickles!", "Don't do that!", "I'm not an icon!", "Whoops!", "Hey there!", "Hehe!",
    "UwU", "OwO", "Yay!", "Ligma Balls", "Sugma Nuts", "Xiaohongshu!"
];
var last_timeout, icons_timeout;

function layout_icons(seat_x, seat_y, char_w) {
    var size = Math.max(40, Math.min(72, char_w * 0.34));
    var radius = Math.min(char_w * 0.88, seat_x - size / 2 - 4,
        (seat_y - char_w * 0.45 - 104 - size / 2) / 0.55);
    size = Math.min(size, radius * 0.34);
    icon_links.forEach(function(link, i) {
        var angle = (151.5 + i * 19 - 180) * Math.PI / 180;
        var x = seat_x - Math.cos(angle) * radius;
        var y = seat_y - char_w * 0.45 + Math.sin(angle) * radius * 1.15;
        link.style.width = size + "px";
        link.style.left = x + "px";
        link.style.top = y + "px";
        link.style.setProperty("--dx", ((seat_x - x) * 0.9) + "px");
        link.style.setProperty("--dy", ((seat_y - char_w * 0.45 - y) * 0.9) + "px");
        link.style.setProperty("--d", (i * 0.02) + "s");
    });
}

function layout_character() {
    var W = stage.clientWidth, H = stage.clientHeight;
    var scale = Math.max(W / 3448, H / 4592);
    var rw = 3448 * scale, rh = 4592 * scale;
    var seat_x = (W - rw) / 2 + 0.5 * rw;
    var seat_y = H - rh + 0.8 * rh;
    parts.forEach(function(part) {
        part.style.width = (0.2 * rw) + "px";
        part.style.left = seat_x + "px";
        part.style.top = seat_y + "px";
    });
    layout_icons(seat_x, seat_y, 0.2 * rw);
}

function place_bubble() {
    if (bubble.style.display !== "block") return;
    var r = yapper_img.getBoundingClientRect();
    var sr = stage.getBoundingClientRect();
    var cx = r.left - sr.left, cy = r.top - sr.top;
    var side_avail = window.innerWidth - r.right + r.width * 0.08 - 24;
    if (side_avail >= 200) {
        bubble.style.maxWidth = Math.min(420, side_avail) + "px";
        bubble.style.left = (cx + r.width * 0.92 + 12) + "px";
        bubble.style.top = (cy + r.height * 0.1) + "px";
    } else {
        bubble.style.maxWidth = Math.min(420, window.innerWidth - 24) + "px";
        bubble.style.left = ((window.innerWidth - bubble.offsetWidth) / 2) + "px";
        bubble.style.top = (cy - bubble.offsetHeight - 24) + "px";
    }
}

function settle_layout() {
    window.scrollTo(0, 100);
    layout_character();
    place_bubble();
}
["load", "resize", "orientationchange"].forEach(function(event) {
    window.addEventListener(event, settle_layout);
});
document.addEventListener("DOMContentLoaded", settle_layout);
if (window.visualViewport) window.visualViewport.addEventListener("resize", settle_layout);
["touchmove", "wheel"].forEach(function(event) {
    window.addEventListener(event, function(e) { e.preventDefault(); }, { passive: false });
});
settle_layout();
requestAnimationFrame(settle_layout);
[100, 300, 1000].forEach(function(ms) { setTimeout(settle_layout, ms); });

function show_bubble(text) {
    yap_box.textContent = text;
    bubble.style.display = "block";
    place_bubble();
}
function talking_start() {
    yapper_img.src = "images/yapping.png";
    show_bubble("Hello!");
    last_timeout = setTimeout(function() {
        show_bubble("Click or tap on me to see what I'm up to!");
        last_timeout = setTimeout(talking_end, 4000);
    }, 2000);
}
function talking_end() {
    yapper_img.src = "images/silent.png";
    bubble.style.display = "none";
    last_timeout = setTimeout(talking_start, Math.random() * 10000 + 10000);
}
function interrupt_yapping() {
    clearTimeout(last_timeout);
    yapper_img.src = "images/yapping.png";
    show_bubble(yap_array[Math.floor(Math.random() * yap_array.length)]);
    last_timeout = setTimeout(talking_end, 2000);
    icon_rail.classList.add("show");
    clearTimeout(icons_timeout);
    icons_timeout = setTimeout(function() { icon_rail.classList.remove("show"); }, 2500);
}
last_timeout = setTimeout(talking_start, Math.random() * 750 + 750);
