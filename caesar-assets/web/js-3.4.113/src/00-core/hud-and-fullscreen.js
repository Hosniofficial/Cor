function getCityHudScale() {
    if (!window.matchMedia("(max-width: 760px), (max-height: 650px)").matches)
        return 0.80;
    if (window.innerWidth <= 460)
        return 0.65;
    return window.innerWidth <= 600 ? 0.70 : 0.78;
}

function getCityHudChatBottom() {
    return 0;
}

$("#UPDOWN-chat img").click(function() {
    if ($(this).hasClass("smalled")) {
        $(this).css("transform", "rotateZ(180deg)");
        $("#chat-box").removeClass("chat-collapsed").css("bottom", "0px");
        $(this).removeClass("smalled");
    } else {
        $(this).css("transform", "rotateZ(0deg)");
        $("#chat-box").addClass("chat-collapsed").css("bottom", (-Math.max($("#chat-box").outerHeight() - 2, 40)) + "px");
        $(this).addClass("smalled");
    }
    if ($("#msg-area").getNiceScroll && $("#msg-area").getNiceScroll(0)) {
        setTimeout(function() {
            $("#msg-area").getNiceScroll(0).resize();
        }, 360);
    }
});

// Keep Player and City bottom HUD panels permanently pinned in compact form
$("#player-profile").css("left", "0px");
$("#city-profile").css("right", "4px");
$("#godGateBtnWrapper, #helpGateBtnWrapper, #ArenaChallangeBtnWrapper, #PlayerTeamWrapper, #luck-wheel-btn, #city_col").show();


/**
 * Element.requestFullScreen() polyfill
 * @author Chris Ferdinandi
 * @license MIT
 */
if (!Element.prototype.requestFullscreen) {
    Element.prototype.requestFullscreen = Element.prototype.mozRequestFullscreen || Element.prototype.webkitRequestFullscreen || Element.prototype.msRequestFullscreen;
}

/**
 * document.exitFullScreen() polyfill
 * @author Chris Ferdinandi
 * @license MIT
 */
if (!document.exitFullscreen) {
    document.exitFullscreen = document.mozExitFullscreen || document.webkitExitFullscreen || document.msExitFullscreen;
}

/**
 * document.fullscreenElement polyfill
 * Adapted from https://shaka-player-demo.appspot.com/docs/api/lib_polyfill_fullscreen.js.html
 * @author Chris Ferdinandi
 * @license MIT
 */
if (!document.fullscreenElement) {

    Object.defineProperty(document, 'fullscreenElement', {
        get: function() {
            return document.mozFullScreenElement || document.msFullscreenElement || document.webkitFullscreenElement;
        }
    });

    Object.defineProperty(document, 'fullscreenEnabled', {
        get: function() {
            return document.mozFullScreenEnabled || document.msFullscreenEnabled || document.webkitFullscreenEnabled;
        }
    });
}




document.addEventListener('fullscreenchange', function() {
    if (Caesar.GE && typeof Caesar.GE.syncGameScale === "function") {
        Caesar.GE.syncGameScale();
    }
});

document.getElementById('ToggelFullSrc').addEventListener('click', function() {
    var syncScale = function() {
        if (Caesar.GE && typeof Caesar.GE.syncGameScale === "function") {
            Caesar.GE.syncGameScale();
        }
    };
    if (document.fullscreenElement) {
        if (typeof document.exitFullscreen === "function") {
            document.exitFullscreen().then(syncScale).catch(function() {});
        }
    } else if (document.documentElement && typeof document.documentElement.requestFullscreen === "function") {
        document.documentElement.requestFullscreen().then(syncScale).catch(function() {});
    }
});

$(document).on("click", "#ToggelSound", function() {
    if ($(this).attr("data-state") === "on") {
        $(this).attr("data-state", "off");
        if (battleWarSound) {
            battleWarSound.pause();
            battleWarSound.currentTime = 0;
        }
        $(this).css({
            "background-image": "url(images/btns/withBg/buttonSoundOptions.png)"
        });
    } else {
        $(this).attr("data-state", "on");
        $(this).css({
            "background-image": "url(images/btns/withBg/sound_on_off.png)"
        });

    }

});


$(document).on("click", "#player_rank", function() {


    $(".menu-list").each(function() {
        if ($(this).data("show") === "ranks") {
            $(this).trigger("click");
        }
    });


});


/*
 * show player editable data
 * 
 */
$(document).on("click", ".avatar-name h1 , .avatar-img img", function() {

    showEditablePlayerProfile();

});



