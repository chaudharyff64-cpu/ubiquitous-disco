/*
 * http://love.hackerzhou.me
 * Modified version (Timer Removed)
 */

// variables
var $win = $(window);
var clientWidth = $win.width();
var clientHeight = $win.height();

// reload page if window size changes
$(window).resize(function () {
    var newWidth = $win.width();
    var newHeight = $win.height();

    if (newWidth != clientWidth && newHeight != clientHeight) {
        location.replace(location);
    }
});

// typewriter effect
(function ($) {
    $.fn.typewriter = function () {
        this.each(function () {
            var $ele = $(this);
            var str = $ele.html();
            var progress = 0;

            $ele.html("");

            var timer = setInterval(function () {
                var current = str.substr(progress, 1);

                if (current == "<") {
                    progress = str.indexOf(">", progress) + 1;
                } else {
                    progress++;
                }

                $ele.html(str.substring(0, progress) + (progress & 1 ? "_" : ""));

                if (progress >= str.length) {
                    clearInterval(timer);
                    $ele.html(str);
                }
            }, 75);
        });

        return this;
    };
})(jQuery);

// Timer function disabled (no date calculation)
function timeElapse() {
    $("#clock").html("");
}