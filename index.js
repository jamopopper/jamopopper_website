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


// Anchor the stage to the visual viewport (what is actually visible,
// excluding floating browser/OS UI) in exact pixels. The character
// stays at (50%, 82%) inside the stage, i.e. on the log, while the
// stage itself tracks the visible rectangle in every browser.
var stage = document.getElementsByClassName("stage")[0];
var icon_row = document.getElementsByClassName("image_flex")[0];

layout_stage = function() {
    var vv = window.visualViewport;
    var vw = vv ? vv.width : window.innerWidth;
    var vh = vv ? vv.height : window.innerHeight;
    var ox = vv ? vv.offsetLeft : 0;
    var oy = vv ? vv.offsetTop : 0;
    // Stage sized to cover the full layout viewport (including under
    // floating UI) so the photo fills behind it, but positioned so
    // the seat point lands where the visible-viewport framing puts it.
    var lw = Math.max(vw, document.documentElement.clientWidth);
    var lh = Math.max(vh, document.documentElement.clientHeight);
    var w = Math.max(lw, lh * 3448 / 4592);
    var h = w * 4592 / 3448;
    var vw_cover_w = Math.max(vw, vh * 3448 / 4592);
    var vw_cover_h = vw_cover_w * 4592 / 3448;
    var seat_x = ox + vw / 2;
    var seat_y = oy + (vh - vw_cover_h) * 0.9 + 0.82 * vw_cover_h;
    stage.style.width = w + "px";
    stage.style.height = h + "px";
    stage.style.left = (seat_x - 0.5 * w) + "px";
    stage.style.top = (seat_y - 0.82 * h) + "px";
    icon_row.style.top = (oy + vh - icon_row.offsetHeight) + "px";
    icon_row.style.bottom = "auto";
    if (typeof place_bubble == "function") place_bubble();
}

var layout_queued = false;
queue_layout_stage = function() {
    if (layout_queued) return;
    layout_queued = true;
    requestAnimationFrame(function() {
        layout_queued = false;
        layout_stage();
    });
}

layout_stage();
window.addEventListener("resize", queue_layout_stage);
window.addEventListener("orientationchange", queue_layout_stage);
if (window.visualViewport) {
    window.visualViewport.addEventListener("resize", queue_layout_stage);
    window.visualViewport.addEventListener("scroll", queue_layout_stage);
}

// Bubble placement by measurement: side if it fits on the side
// (default when both fit), above only when the side does not fit
// but above does, side with wrapping as the last resort.
place_bubble = function() {
    if (yap_text == undefined || yap_text.style.display == "none") return;
    var wrap = document.getElementsByClassName("yapper_wrap")[0];
    var wrap_rect = wrap.getBoundingClientRect();
    yap_text.className = "speech_bubble side";
    yap_text.style.maxWidth = "";
    var vv_w = window.visualViewport ? window.visualViewport.offsetLeft + window.visualViewport.width : window.innerWidth;
    var avail_side = vv_w - 8 - (wrap_rect.right + 12);
    if (avail_side >= 200) {
        if (yap_text.offsetWidth > avail_side) {
            yap_text.style.maxWidth = avail_side + "px";
        }
        return;
    }
    yap_text.className = "speech_bubble above";
    yap_text.style.maxWidth = "";
    var fits_above = yap_text.offsetHeight + 8 <= wrap_rect.top - 8;
    if (!fits_above) {
        yap_text.className = "speech_bubble side";
    }
}

var place_queued = false;
queue_place_bubble = function() {
    if (place_queued) return;
    place_queued = true;
    requestAnimationFrame(function() {
        place_queued = false;
        if (typeof place_bubble == "function") place_bubble();
    });
}

talking_start = function() {
    console.log("yapper yapping normally");
    yapper.src = "images/yapping.png";
    yap_text.style.display = "flex";
    yap_box.textContent = "Hello!";
    if (typeof place_bubble == "function") place_bubble();

    last_timeout = setTimeout(function() {
        console.log("yapper yapping normally 2");
        yap_box.textContent = "Click or tap on the icons below to see what I'm up to!";
        if (typeof place_bubble == "function") place_bubble();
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
    if (typeof place_bubble == "function") place_bubble();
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


window.addEventListener("resize", queue_place_bubble)
window.addEventListener("orientationchange", queue_place_bubble)
if (window.visualViewport) {
    window.visualViewport.addEventListener("resize", queue_place_bubble)
}
