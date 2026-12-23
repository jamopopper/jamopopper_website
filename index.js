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

// Bubble placement by measurement: side if it fits on the side
// (default when both fit), above only when the side does not fit
// but above does, side with wrapping as the last resort.
place_bubble = function() {
    if (yap_text == undefined || yap_text.style.display == "none") return;
    var wrap = document.getElementsByClassName("yapper_wrap")[0];
    var wrap_rect = wrap.getBoundingClientRect();
    yap_text.className = "speech_bubble side";
    yap_text.style.maxWidth = "";
    var avail_side = window.innerWidth - 8 - (wrap_rect.right + 12);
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
        place_bubble();
    });
}

talking_start = function() {
    console.log("yapper yapping normally");
    yapper.src = "images/yapping.png";
    yap_text.style.display = "flex";
    yap_box.textContent = "Hello!";
    place_bubble();

    last_timeout = setTimeout(function() {
        console.log("yapper yapping normally 2");
        yap_box.textContent = "Click or tap on the icons below to see what I'm up to!";
        place_bubble();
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
    place_bubble();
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
