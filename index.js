var yapper = document.getElementById("yapping_man");
var yapper_tail = document.getElementById("whoosh");
var yap_text = document.getElementsByClassName("speech_bubble")[0];

var yap_box = null;
if (yap_text == undefined) {
    console.log("yap_text is undefined")
} else {
    yap_box = yap_text.childNodes[1]
}
let yap_array = [
    "That tickles!", "Don't do that!", "I'm not an icon!", "Whoops!", "Hey there!", "Hehe!",
    "UwU", "OwO", "Yay!", "Ligma Balls", "Sugma Nuts", "Xiaohongshu!"
];
var last_timeout;
var a = Math.floor(Math.random()*750 + 750);

talking_start = function() {
    console.log("yapper yapping normally");
    yapper.src = "images/yapping.png";
    yap_text.style.display = "flex";
    yap_box.textContent = "Hello!";

    last_timeout = setTimeout(function() {
        console.log("yapper yapping normally 2");
        yap_box.textContent = "Click or tap on the icons below to see what I'm up to!";
        last_timeout = setTimeout(talking_end, 4000);
    }, 2000);
};

talking_end = function() {
    console.log("yapper stopped yapping");
    yapper.src = "images/silent.png";
    yap_text.style.display = "none";
    yap_box.textContent = "";

    a = Math.floor(Math.random()*10000 + 10000);
    last_timeout = setTimeout(talking_start,a);
};

interrupt_yapping = function() {
    console.log("yapper interrupted");
    if (yap_text == undefined) {
        console.log("yap_text is undefined")
        return;
    }
    clearTimeout(last_timeout);
    if (yapper.src.includes("silent.png")) {
        console.log("yapper was silent");
        yapper.src = "images/yapping.png"
    }
    yap_text.style.display = "flex";
    yap_box.textContent = yap_array[Math.floor(Math.random() * yap_array.length)];
    last_timeout = setTimeout(talking_end, 2000);
}

if (yap_text != undefined) {
    console.log("yap_text is defined");
    last_timeout = setTimeout(talking_start,a);
}

document.body.style.transform = 'translateZ(0)';
setTimeout(() => {
    document.body.style.transform = '';
}, 0);

// Scene-lock: the background is a 3448x4592 portrait photo shown with
// background-size: cover and background-position: center 90%. The log's
// top surface at horizontal center is at (50%, 81%) of the image.
// Recompute where that point lands on screen for the current viewport
// (same cover math the browser uses) and put the character's feet
// exactly there, at every aspect ratio.
var BG_W = 3448, BG_H = 4592;
var SEAT_X = 0.50, SEAT_Y = 0.820;
var BG_POS_X = 0.50, BG_POS_Y = 0.90;
var yapper_wrap = document.getElementsByClassName("yapper_wrap")[0];

function layout_scene() {
    var vw = window.innerWidth;
    var vh = window.innerHeight;
    var scale = Math.max(vw / BG_W, vh / BG_H);
    var bg_w = BG_W * scale;
    var bg_h = BG_H * scale;
    var off_x = (vw - bg_w) * BG_POS_X;
    var off_y = (vh - bg_h) * BG_POS_Y;
    var seat_x = off_x + SEAT_X * bg_w;
    var seat_y = off_y + SEAT_Y * bg_h;
    var w = Math.min(420, Math.max(160, 0.42 * Math.min(vw, vh)));
    yapper_wrap.style.width = w + "px";
    yapper_wrap.style.left = seat_x + "px";
    yapper_wrap.style.top = seat_y + "px";
}

var layout_queued = false;
function queue_layout() {
    if (layout_queued) return;
    layout_queued = true;
    requestAnimationFrame(function() {
        layout_queued = false;
        layout_scene();
    });
}

layout_scene();
window.addEventListener("resize", queue_layout);
window.addEventListener("orientationchange", queue_layout);
if (window.visualViewport) {
    window.visualViewport.addEventListener("resize", queue_layout);
}
