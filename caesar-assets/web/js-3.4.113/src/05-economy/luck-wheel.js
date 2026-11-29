var MATIAL_FOR_LUCK_WHEEL = [
    { Prize: "peace",        amount: 1, rate: "0.05%" },
    { Prize: "food_c",       amount: 1, rate: "12.0%" },
    { Prize: "archit_b",     amount: 1, rate: "2.5%"  },
    { Prize: "wood_c",       amount: 1, rate: "12.0%" },
    { Prize: "shopping_car", amount: 1, rate: "4.0%"  },
    { Prize: "gold_25",      amount: 1, rate: "0.15%" },
    { Prize: "coin_d",       amount: 1, rate: "8.0%"  },
    { Prize: "metal_c",      amount: 1, rate: "12.0%" },
    { Prize: "archit_c",     amount: 1, rate: "1.5%"  },
    { Prize: "food_d",       amount: 1, rate: "6.0%"  },
    { Prize: "gold_10",      amount: 1, rate: "0.3%"  },
    { Prize: "wood_d",       amount: 1, rate: "6.0%"  },
    { Prize: "stone_c",      amount: 1, rate: "12.0%" },
    { Prize: "stone_d",      amount: 1, rate: "6.0%"  },
    { Prize: "trumpet",      amount: 5, rate: "5.0%"  },
    { Prize: "archit_a",     amount: 2, rate: "3.5%"  },
    { Prize: "metal_d",      amount: 1, rate: "6.0%"  },
    { Prize: "necklace_1",   amount: 1, rate: "1.5%"  },
    { Prize: "necklace_2",   amount: 1, rate: "1.0%"  },
    { Prize: "necklace_3",   amount: 1, rate: "0.5%"  }
];

var LuckWheel = {
    isSpinning: false,
    isStarting: false,
    stopRequested: false,
    currentTimers: []
};

LuckWheel.clearAllTimers = function() {
    for (var i = 0; i < LuckWheel.currentTimers.length; i++) {
        clearTimeout(LuckWheel.currentTimers[i]);
    }
    LuckWheel.currentTimers = [];
};

LuckWheel.updateCells = function(prizeList) {
    if (!Array.isArray(prizeList) || !prizeList.length) return;
    MATIAL_FOR_LUCK_WHEEL = prizeList;
    var getItemImg = function(key) {
        if (Caesar.BaseData && Caesar.BaseData.Items && Caesar.BaseData.Items[key]) {
            return Caesar.BaseData.Items[key].image;
        }
        return "images/items/luck_play.png";
    };
    $("#luck-wheel ul li.cell").each(function(i) {
        var p = prizeList[i];
        if (p) {
            $(this).css("background-image", "url(" + getItemImg(p.Prize) + ")");
            $(this).attr("data-matrial-name", p.Prize);
            $(this).find("h1").text(p.amount);
        }
    });
};

LuckWheel.holes = function() {
    var getItemImg = function(key) {
        if (Caesar.BaseData && Caesar.BaseData.Items && Caesar.BaseData.Items[key]) {
            return Caesar.BaseData.Items[key].image;
        }
        return "images/items/luck_play.png";
    };

    return '<ul>' +
        '<li class="cell corner" style="left: 50%; margin-top: 13px; margin-left: -32px; background-image: url(' + getItemImg(MATIAL_FOR_LUCK_WHEEL[0]["Prize"]) + ')" data-matrial-name="' + MATIAL_FOR_LUCK_WHEEL[0]["Prize"] + '">' +
            '<div class="left-gate pull-L"></div><div class="right-gate pull-R"></div><div class="pulse"></div><h1>' + MATIAL_FOR_LUCK_WHEEL[0]["amount"] + '</h1>' +
        '</li>' +
        '<li class="cell" style="left: 313px; top: 30.5px; background-image: url(' + getItemImg(MATIAL_FOR_LUCK_WHEEL[1]["Prize"]) + ')" data-matrial-name="' + MATIAL_FOR_LUCK_WHEEL[1]["Prize"] + '">' +
            '<div class="left-gate pull-L"></div><div class="right-gate pull-R"></div><div class="pulse"></div><h1>' + MATIAL_FOR_LUCK_WHEEL[1]["amount"] + '</h1>' +
        '</li>' +
        '<li class="cell" style="left: 375px; top: 62.5px; background-image: url(' + getItemImg(MATIAL_FOR_LUCK_WHEEL[2]["Prize"]) + ')" data-matrial-name="' + MATIAL_FOR_LUCK_WHEEL[2]["Prize"] + '">' +
            '<div class="left-gate pull-L"></div><div class="right-gate pull-R"></div><div class="pulse"></div><h1>' + MATIAL_FOR_LUCK_WHEEL[2]["amount"] + '</h1>' +
        '</li>' +
        '<li class="cell" style="left: 425px; top: 112.5px; background-image: url(' + getItemImg(MATIAL_FOR_LUCK_WHEEL[3]["Prize"]) + ')" data-matrial-name="' + MATIAL_FOR_LUCK_WHEEL[3]["Prize"] + '">' +
            '<div class="left-gate pull-L"></div><div class="right-gate pull-R"></div><div class="pulse"></div><h1>' + MATIAL_FOR_LUCK_WHEEL[3]["amount"] + '</h1>' +
        '</li>' +
        '<li class="cell" style="right: 32px; top: 175.8px; background-image: url(' + getItemImg(MATIAL_FOR_LUCK_WHEEL[4]["Prize"]) + ')" data-matrial-name="' + MATIAL_FOR_LUCK_WHEEL[4]["Prize"] + '">' +
            '<div class="left-gate pull-L"></div><div class="right-gate pull-R"></div><div class="pulse"></div><h1>' + MATIAL_FOR_LUCK_WHEEL[4]["amount"] + '</h1>' +
        '</li>' +
        '<li class="cell corner" style="right: 13px; top: 237.5px; background-image: url(' + getItemImg(MATIAL_FOR_LUCK_WHEEL[5]["Prize"]) + ')" data-matrial-name="' + MATIAL_FOR_LUCK_WHEEL[5]["Prize"] + '">' +
            '<div class="left-gate pull-L"></div><div class="right-gate pull-R"></div><div class="pulse"></div><h1>' + MATIAL_FOR_LUCK_WHEEL[5]["amount"] + '</h1>' +
        '</li>' +
        '<li class="cell" style="right:32px; top: 312px; background-image: url(' + getItemImg(MATIAL_FOR_LUCK_WHEEL[6]["Prize"]) + ')" data-matrial-name="' + MATIAL_FOR_LUCK_WHEEL[6]["Prize"] + '">' +
            '<div class="left-gate pull-L"></div><div class="right-gate pull-R"></div><div class="pulse"></div><h1>' + MATIAL_FOR_LUCK_WHEEL[6]["amount"] + '</h1>' +
        '</li>' +
        '<li class="cell" style="left:425px; top: 375.5px; background-image: url(' + getItemImg(MATIAL_FOR_LUCK_WHEEL[7]["Prize"]) + ')" data-matrial-name="' + MATIAL_FOR_LUCK_WHEEL[7]["Prize"] + '">' +
            '<div class="left-gate pull-L"></div><div class="right-gate pull-R"></div><div class="pulse"></div><h1>' + MATIAL_FOR_LUCK_WHEEL[7]["amount"] + '</h1>' +
        '</li>' +
        '<li class="cell" style="left: 375.5px; top: 425px; background-image: url(' + getItemImg(MATIAL_FOR_LUCK_WHEEL[8]["Prize"]) + ')" data-matrial-name="' + MATIAL_FOR_LUCK_WHEEL[8]["Prize"] + '">' +
            '<div class="left-gate pull-L"></div><div class="right-gate pull-R"></div><div class="pulse"></div><h1>' + MATIAL_FOR_LUCK_WHEEL[8]["amount"] + '</h1>' +
        '</li>' +
        '<li class="cell" style="left: 313.5px; top: 457.2px; background-image: url(' + getItemImg(MATIAL_FOR_LUCK_WHEEL[9]["Prize"]) + ')" data-matrial-name="' + MATIAL_FOR_LUCK_WHEEL[9]["Prize"] + '">' +
            '<div class="left-gate pull-L"></div><div class="right-gate pull-R"></div><div class="pulse"></div><h1>' + MATIAL_FOR_LUCK_WHEEL[9]["amount"] + '</h1>' +
        '</li>' +
        '<li class="cell corner" style="left: 50%; top: 463px; margin-left: -32px; background-image: url(' + getItemImg(MATIAL_FOR_LUCK_WHEEL[10]["Prize"]) + ')" data-matrial-name="' + MATIAL_FOR_LUCK_WHEEL[10]["Prize"] + '">' +
            '<div class="left-gate pull-L"></div><div class="right-gate pull-R"></div><div class="pulse"></div><h1>' + MATIAL_FOR_LUCK_WHEEL[10]["amount"] + '</h1>' +
        '</li>' +
        '<li class="cell" style="right: 313.5px; top: 457.2px; background-image: url(' + getItemImg(MATIAL_FOR_LUCK_WHEEL[11]["Prize"]) + ')" data-matrial-name="' + MATIAL_FOR_LUCK_WHEEL[11]["Prize"] + '">' +
            '<div class="left-gate pull-L"></div><div class="right-gate pull-R"></div><div class="pulse"></div><h1>' + MATIAL_FOR_LUCK_WHEEL[11]["amount"] + '</h1>' +
        '</li>' +
        '<li class="cell" style="right: 375.5px; top: 425px; background-image: url(' + getItemImg(MATIAL_FOR_LUCK_WHEEL[12]["Prize"]) + ')" data-matrial-name="' + MATIAL_FOR_LUCK_WHEEL[12]["Prize"] + '">' +
            '<div class="left-gate pull-L"></div><div class="right-gate pull-R"></div><div class="pulse"></div><h1>' + MATIAL_FOR_LUCK_WHEEL[12]["amount"] + '</h1>' +
        '</li>' +
        '<li class="cell" style="right:425px; top: 375.5px; background-image: url(' + getItemImg(MATIAL_FOR_LUCK_WHEEL[13]["Prize"]) + ')" data-matrial-name="' + MATIAL_FOR_LUCK_WHEEL[13]["Prize"] + '">' +
            '<div class="left-gate pull-L"></div><div class="right-gate pull-R"></div><div class="pulse"></div><h1>' + MATIAL_FOR_LUCK_WHEEL[13]["amount"] + '</h1>' +
        '</li>' +
        '<li class="cell" style="left:32px; top: 312px; background-image: url(' + getItemImg(MATIAL_FOR_LUCK_WHEEL[14]["Prize"]) + ')" data-matrial-name="' + MATIAL_FOR_LUCK_WHEEL[14]["Prize"] + '">' +
            '<div class="left-gate pull-L"></div><div class="right-gate pull-R"></div><div class="pulse"></div><h1>' + MATIAL_FOR_LUCK_WHEEL[14]["amount"] + '</h1>' +
        '</li>' +
        '<li class="cell corner" style="left: 13px; top: 237.5px; background-image: url(' + getItemImg(MATIAL_FOR_LUCK_WHEEL[15]["Prize"]) + ')" data-matrial-name="' + MATIAL_FOR_LUCK_WHEEL[15]["Prize"] + '">' +
            '<div class="left-gate pull-L"></div><div class="right-gate pull-R"></div><div class="pulse"></div><h1>' + MATIAL_FOR_LUCK_WHEEL[15]["amount"] + '</h1>' +
        '</li>' +
        '<li class="cell" style="left: 31.5px; top: 175.7px; background-image: url(' + getItemImg(MATIAL_FOR_LUCK_WHEEL[16]["Prize"]) + ')" data-matrial-name="' + MATIAL_FOR_LUCK_WHEEL[16]["Prize"] + '">' +
            '<div class="left-gate pull-L"></div><div class="right-gate pull-R"></div><div class="pulse"></div><h1>' + MATIAL_FOR_LUCK_WHEEL[16]["amount"] + '</h1>' +
        '</li>' +
        '<li class="cell" style="right: 425.5px; top: 112.5px; background-image: url(' + getItemImg(MATIAL_FOR_LUCK_WHEEL[17]["Prize"]) + ')" data-matrial-name="' + MATIAL_FOR_LUCK_WHEEL[17]["Prize"] + '">' +
            '<div class="left-gate pull-L"></div><div class="right-gate pull-R"></div><div class="pulse"></div><h1>' + MATIAL_FOR_LUCK_WHEEL[17]["amount"] + '</h1>' +
        '</li>' +
        '<li class="cell" style="right: 375px; top: 62.5px; background-image: url(' + getItemImg(MATIAL_FOR_LUCK_WHEEL[18]["Prize"]) + ')" data-matrial-name="' + MATIAL_FOR_LUCK_WHEEL[18]["Prize"] + '">' +
            '<div class="left-gate pull-L"></div><div class="right-gate pull-R"></div><div class="pulse"></div><h1>' + MATIAL_FOR_LUCK_WHEEL[18]["amount"] + '</h1>' +
        '</li>' +
        '<li class="cell" style="right: 313.5px; top: 30.5px; background-image: url(' + getItemImg(MATIAL_FOR_LUCK_WHEEL[19]["Prize"]) + ')" data-matrial-name="' + MATIAL_FOR_LUCK_WHEEL[19]["Prize"] + '">' +
            '<div class="left-gate pull-L"></div><div class="right-gate pull-R"></div><div class="pulse"></div><h1>' + MATIAL_FOR_LUCK_WHEEL[19]["amount"] + '</h1>' +
        '</li>' +
    '</ul>';
};

LuckWheel.show = function() {
    if (typeof Caesar !== "undefined" && Caesar.GE && Caesar.GE.Game && Caesar.GE.Game.input) {
        Caesar.GE.Game.input.enabled = false;
    }

    var ticketCount = Matrial.getPlayerAmount("luck_play") || 0;
    var goldCount = (Caesar.DPlayer && Caesar.DPlayer.Player) ? (Caesar.DPlayer.Player.gold || 0) : 0;
    var maxSpins = ticketCount + Math.floor(goldCount / 5);
    if (maxSpins < 1) maxSpins = 1;

    var ticketImg = (Caesar.BaseData && Caesar.BaseData.Items && Caesar.BaseData.Items["luck_play"]) ? Caesar.BaseData.Items["luck_play"].image : "images/items/luck_play.png";

    // Clean up any existing overlay first to avoid duplicates
    $("#luck-wheel-over-lay").remove();

    var content = '<div id="luck-wheel-over-lay">' +
        '<div id="luck-wheel" data-gate-open="false">' +
            '<div class="holes">' +
                this.holes() +
            '</div>' +
            '<div class="control">' +
                '<button id="hide-luck-wheel" title="إغلاق"></button>' +
                '<div class="title font-2">' +
                    '<span>اضغط بدء لتشغيل دولاب الحظ</span>' +
                '</div>' +
                '<h1 id="playeLuckTitle">' +
                    '<span class="wheel-stat"><span class="wheel-stat-lbl">التذاكر:</span> <span class="wheel-stat-val ticket-val">' + ticketCount + '</span></span>' +
                    '<span class="wheel-stat-sep">&nbsp;|&nbsp;</span>' +
                    '<span class="wheel-stat"><span class="wheel-stat-lbl">الذهب:</span> <span class="wheel-stat-val gold-val">' + goldCount + '</span></span>' +
                '</h1>' +
                '<div class="image-frame">' +
                    '<img src="' + ticketImg + '"/>' +
                '</div>' +
                '<div class="input-number">' +
                    '<span>عدد الدورات:</span>' +
                    '<input class="only_num input" type="text" max="' + maxSpins + '" step="1" min="1" value="1"/>' +
                '</div>' +
                '<div class="fast-spin-wrapper">' +
                    '<label>' +
                        '<input type="checkbox" id="fast-spin-checkbox"/> الوضع السريع (فوري)' +
                    '</label>' +
                '</div>' +
                '<div id="start-wheel">' +
                    '<button class="font-2">بدء</button>' +
                '</div>' +
            '</div>' +
        '</div>' +
    '</div>';

    $("body").append(content);

    // Keep gates closed initially - icons are covered and hidden!
    $("#luck-wheel").attr("data-gate-open", "false");
    $("#luck-wheel .cell .left-gate").css("background-position-x", "0px");
    $("#luck-wheel .cell .right-gate").css("background-position-x", "0px");
    $("#luck-wheel ul li h1").hide();

    // No spoiler hover - keeps wheel contents a surprise
    $(document).off("mouseenter mouseleave", "#luck-wheel .cell");

    var winH = $(window).height();
    var finalTop = Math.max(15, Math.floor((winH - 540) / 2));
    var overshootTop = Math.max(10, finalTop - 15);

    $("#luck-wheel").css({ top: "100%" }).animate({ top: overshootTop + "px" }, 160, "linear", function() {
        $(this).animate({ top: finalTop + "px" }, 90, "linear");
    });
};

LuckWheel.hide = function() {
    LuckWheel.clearAllTimers();
    LuckWheel.isSpinning = false;
    LuckWheel.isStarting = false;
    LuckWheel.stopRequested = false;

    if (typeof Caesar !== "undefined" && Caesar.GE && Caesar.GE.Game && Caesar.GE.Game.input) {
        Caesar.GE.Game.input.enabled = true;
    }

    $("#luck-wheel").animate({ top: "100%" }, 200, "linear", function() {
        $("#luck-wheel-over-lay").remove();
    });
};

LuckWheel.openGates = function(call_back) {
    $("#luck-wheel").attr("data-gate-open", "true");
    var leftGates = $("#luck-wheel .cell .left-gate").stop(true).animate({ "background-position-x": "-32px" }, 350, "linear");
    var rightGates = $("#luck-wheel .cell .right-gate").stop(true).animate({ "background-position-x": "32px" }, 350, "linear");
    $.when(leftGates.promise(), rightGates.promise()).then(function() {
        $("#luck-wheel ul li h1").fadeIn(150);
        if (typeof call_back === "function") call_back();
    });
};

LuckWheel.closeGates = function(call_back) {
    $("#luck-wheel").attr("data-gate-open", "false");
    $("#luck-wheel ul li h1").hide();
    var leftGates = $("#luck-wheel .cell .left-gate").stop(true).animate({ "background-position-x": "0px" }, 350, "linear");
    var rightGates = $("#luck-wheel .cell .right-gate").stop(true).animate({ "background-position-x": "0px" }, 350, "linear");
    $.when(leftGates.promise(), rightGates.promise()).then(function() {
        if (typeof call_back === "function") call_back();
    });
};

$(document).on("click", "#hide-luck-wheel", function() {
    LuckWheel.hide();
});

$(document).on("click mousedown mouseup pointerdown pointerup", "#luck-wheel-over-lay, #luck-wheel", function(e) {
    e.stopPropagation();
});

$(document).on("mousedown mouseup pointerdown pointerup", "#luck-wheel-btn", function(e) {
    e.stopPropagation();
});

$("#luck-wheel-btn").off("click").on("click", function(e) {
    if (e) {
        e.preventDefault();
        e.stopPropagation();
    }
    LuckWheel.show();
});

LuckWheel.playLuck = function(amount) {
    return $.ajax({
        url: API_URL + "/api/APlayer/playLuckWheel",
        type: "POST",
        data: {
            token: Caesar.Config.AuthToken,
            server: Caesar.Config.idServer,
            amount: amount || 1
        }
    });
};

LuckWheel.showResult = function(jsonData, showSummary) {
    LuckWheel.clearAllTimers();
    var finalWinIndex = Number(jsonData.winIndex);
    var lastPrize = MATIAL_FOR_LUCK_WHEEL[finalWinIndex];
    var lastItem = lastPrize && Caesar.BaseData && Caesar.BaseData.Items
        ? Caesar.BaseData.Items[lastPrize.Prize]
        : null;
    var allPulses = $("#luck-wheel ul li .pulse");

    allPulses.css({ opacity: 0, animation: "" });
    $("#luck-wheel ul li.cell").eq(finalWinIndex).find(".pulse").css({
        "-webkit-animation": "pulse 1s infinite linear",
        animation: "pulse 1s infinite linear",
        opacity: 1
    });

    if (lastItem) {
        $("#luck-wheel .control .image-frame img").attr("src", lastItem.image);
        $("#luck-wheel .control .title").html('<span class="wheel-prize-name">' + escapeHtml(lastItem.name) + ' &times; ' + lastPrize.amount + '</span>');
    }

    if (showSummary && jsonData.wonPrizes && jsonData.wonPrizes.length > 1) {
        var prizeTotals = Object.create(null);
        jsonData.wonPrizes.forEach(function(prize) {
            if (!prize || !prize.Prize) return;
            var item = Caesar.BaseData && Caesar.BaseData.Items
                ? Caesar.BaseData.Items[prize.Prize]
                : null;
            if (!prizeTotals[prize.Prize]) {
                prizeTotals[prize.Prize] = {
                    name: item ? item.name : prize.Prize,
                    image: item ? item.image : "",
                    amount: 0
                };
            }
            prizeTotals[prize.Prize].amount += Number(prize.amount) || 0;
        });

        var summaryRows = Object.keys(prizeTotals).map(function(key) {
            var prize = prizeTotals[key];
            var image = prize.image
                ? '<img src="' + escapeHtml(prize.image) + '" alt="" style="width:24px;height:24px;vertical-align:middle;margin-left:6px;">'
                : "";
            return '<li>' + image + escapeHtml(prize.name) + ' &times; ' + prize.amount + '</li>';
        }).join("");
        var summaryMsg = "مبروك! إليك ملخص جوائز " + jsonData.wonPrizes.length +
            " دورات:<ul class=\"luck-wheel-prize-summary\" style=\"list-style:none;max-height:78px;overflow-y:auto;text-align:right;padding:4px 12px;margin:6px auto 0;\">" +
            summaryRows + "</ul>";
        alert_box.systemChatMessage("حصلت على " + jsonData.wonPrizes.length + " جوائز من دولاب الحظ");
        alert_box.confirmDialog(summaryMsg, function() {});
    } else if (showSummary && lastPrize) {
        alert_box.systemChatMessage("حصلت على " + lastPrize.amount + " &times; " +
            (lastItem ? lastItem.name : lastPrize.Prize) + " من دولاب الحظ");
    }
};

LuckWheel.spinWheel = function() {
    LuckWheel.isStarting = false;
    var spinCountInput = $("#luck-wheel .input-number input");
    var requestedSpins = Math.max(1, parseInt(spinCountInput.val(), 10) || 1);
    var skipAnimation = $("#fast-spin-checkbox").is(":checked");
    var ticketCount = Matrial.getPlayerAmount("luck_play") || 0;
    var goldCount = (Caesar.DPlayer && Caesar.DPlayer.Player) ? (Caesar.DPlayer.Player.gold || 0) : 0;
    var totalAvailable = ticketCount + Math.floor(goldCount / 5);

    if (requestedSpins > totalAvailable) {
        requestedSpins = totalAvailable;
        spinCountInput.val(requestedSpins);
    }

    LuckWheel.isSpinning = true;
    LuckWheel.stopRequested = false;
    $("#start-wheel button").text("إيقاف");
    $("#luck-wheel .control .title").html("<span>جاري تدوير دولاب الحظ...</span>");

    LuckWheel.playLuck(requestedSpins).done(function(data) {
        if (!isJson(data)) {
            alert_box.confirmDialog("حدث خطأ في الاتصال بالسيرفر", function() {});
            LuckWheel.isSpinning = false;
            LuckWheel.stopRequested = false;
            $("#start-wheel button").text("بدء").prop("disabled", false);
            LuckWheel.openGates();
            return;
        }

        var jsonData = JSON.parse(data);
        if (jsonData.state !== "ok") {
            if (jsonData.state === "error_no_matrial") {
                alert_box.confirmDialog("لا يوجد لديك عدد كافٍ من تذاكر دولاب الحظ أو الذهب (تكلفة الدورة: 1 تذكرة أو 5 ذهب).", function() {});
            } else {
                alert_box.confirmDialog("تعذر بدء دولاب الحظ: " + (jsonData.state || "خطأ غير معروف"), function() {});
            }
            LuckWheel.isSpinning = false;
            LuckWheel.stopRequested = false;
            $("#start-wheel button").text("بدء").prop("disabled", false);
            LuckWheel.openGates();
            return;
        }

        // Update prizes array and update DOM cells while gates are closed!
        if (jsonData.Prize) {
            LuckWheel.updateCells(jsonData.Prize);
        }

        // Deduct inventory items and gold
        if (jsonData.usedTickets) {
            Matrial.takeFrom("luck_play", jsonData.usedTickets);
        }
        if (jsonData.usedGold && Caesar.DPlayer && Caesar.DPlayer.Player) {
            Caesar.DPlayer.Player.gold -= jsonData.usedGold;
            $("#player_gold span").html(Caesar.DPlayer.Player.gold);
        }

        // Refresh player header counters
        var newTicketCount = Matrial.getPlayerAmount("luck_play") || 0;
        var newGoldCount = (Caesar.DPlayer && Caesar.DPlayer.Player) ? Caesar.DPlayer.Player.gold : 0;
        $("#playeLuckTitle").html(
            '<span class="wheel-stat"><span class="wheel-stat-lbl">التذاكر:</span> <span class="wheel-stat-val ticket-val">' + newTicketCount + '</span></span>' +
            '<span class="wheel-stat-sep">&nbsp;|&nbsp;</span>' +
            '<span class="wheel-stat"><span class="wheel-stat-lbl">الذهب:</span> <span class="wheel-stat-val gold-val">' + newGoldCount + '</span></span>'
        );

        // Open gates to reveal new randomized items, then spin!
        LuckWheel.openGates(function() {
            var winIndices = Array.isArray(jsonData.winIndices) && jsonData.winIndices.length
                ? jsonData.winIndices
                : [jsonData.winIndex];

            if (skipAnimation || LuckWheel.stopRequested) {
                LuckWheel.showResult(jsonData, true);
                LuckWheel.isSpinning = false;
                LuckWheel.stopRequested = false;
                $("#start-wheel button").text("بدء").prop("disabled", false);
                return;
            }

            LuckWheel.clearAllTimers();
            var allPulses = $("#luck-wheel ul li .pulse");
            var currentSpinIndex = 0;
            var startCellIndex = 19;

            function animateSpin() {
                var targetIndex = Number(winIndices[currentSpinIndex]);
                var distanceToTarget = (targetIndex - startCellIndex + 20) % 20;
                var totalSteps = 20 + distanceToTarget;
                var currentStep = 0;

                function runStep() {
                    if (LuckWheel.stopRequested) {
                        LuckWheel.showResult(jsonData, true);
                        LuckWheel.isSpinning = false;
                        LuckWheel.stopRequested = false;
                        $("#start-wheel button").text("بدء").prop("disabled", false);
                        return;
                    }

                    if (currentStep >= totalSteps) {
                        allPulses.css({ opacity: 0, animation: "" });
                        $("#luck-wheel ul li.cell").eq(targetIndex).find(".pulse").css({
                            "-webkit-animation": "pulse 1s infinite linear",
                            animation: "pulse 1s infinite linear",
                            opacity: 1
                        });

                        var won = MATIAL_FOR_LUCK_WHEEL[targetIndex];
                        var item = won && Caesar.BaseData && Caesar.BaseData.Items
                            ? Caesar.BaseData.Items[won.Prize]
                            : null;
                        if (won && item) {
                            $("#luck-wheel .control .image-frame img").attr("src", item.image);
                            $("#luck-wheel .control .title").html('<span class="wheel-prize-name">' + escapeHtml(item.name) + ' &times; ' + won.amount + '</span>');
                        }
                        var announcedPrize = jsonData.wonPrizes && jsonData.wonPrizes[currentSpinIndex]
                            ? jsonData.wonPrizes[currentSpinIndex]
                            : won;
                        var announcedItem = announcedPrize && Caesar.BaseData && Caesar.BaseData.Items
                            ? Caesar.BaseData.Items[announcedPrize.Prize]
                            : null;
                        if (announcedPrize) {
                            alert_box.systemChatMessage("حصلت على " + announcedPrize.amount + " &times; " +
                                (announcedItem ? announcedItem.name : announcedPrize.Prize) + " من دولاب الحظ");
                        }

                        currentSpinIndex++;
                        if (currentSpinIndex >= winIndices.length) {
                            LuckWheel.showResult(jsonData, winIndices.length > 1);
                            LuckWheel.isSpinning = false;
                            LuckWheel.stopRequested = false;
                            $("#start-wheel button").text("بدء").prop("disabled", false);
                            return;
                        }

                        startCellIndex = targetIndex;
                        var nextSpinTimer = setTimeout(function() {
                            if (LuckWheel.stopRequested) {
                                LuckWheel.showResult(jsonData, true);
                                LuckWheel.isSpinning = false;
                                LuckWheel.stopRequested = false;
                                $("#start-wheel button").text("بدء").prop("disabled", false);
                                return;
                            }
                            allPulses.css({ opacity: 0, animation: "" });
                            animateSpin();
                        }, 1600);
                        LuckWheel.currentTimers.push(nextSpinTimer);
                        return;
                    }

                    var cellIndex = (startCellIndex + currentStep + 1) % 20;
                    allPulses.css({ opacity: 0, animation: "" });
                    $(allPulses[cellIndex]).css({ opacity: 1 });

                    var delay = 20;
                    if (currentStep < 8) {
                        delay = 260 - currentStep * 30;
                    } else if (currentStep >= totalSteps - 8) {
                        delay = 260 - (totalSteps - currentStep - 1) * 30;
                    }

                    currentStep++;
                    var stepTimer = setTimeout(runStep, Math.max(20, delay));
                    LuckWheel.currentTimers.push(stepTimer);
                }

                runStep();
            }

            animateSpin();
        });
    }).fail(function() {
        alert_box.confirmDialog("حدث خطأ أثناء الاتصال بالسيرفر", function() {});
        LuckWheel.isSpinning = false;
        LuckWheel.stopRequested = false;
        $("#start-wheel button").text("بدء").prop("disabled", false);
        LuckWheel.openGates();
    });
};

$(document).on("click", "#start-wheel", function() {
    // If currently spinning, act as Stop button
    if (LuckWheel.isSpinning) {
        LuckWheel.stopRequested = true;
        $(this).find("button").prop("disabled", true);
        return;
    }
    if (LuckWheel.isStarting) return;

    var ticketCount = Matrial.getPlayerAmount("luck_play") || 0;
    var goldCount = (Caesar.DPlayer && Caesar.DPlayer.Player) ? (Caesar.DPlayer.Player.gold || 0) : 0;
    var totalAvailable = ticketCount + Math.floor(goldCount / 5);

    if (totalAvailable < 1) {
        alert_box.confirmDialog("لا يوجد لديك عدد كافٍ من تذاكر دولاب الحظ أو الذهب (تكلفة الدورة: 1 تذكرة أو 5 ذهب). هل تريد التوجه إلى المتجر؟", function() {
            $("#hide-luck-wheel").click();
            setTimeout(function() {
                $(".menu-list[data-show='matrial']").click();
                $("#dialg_box .left-nav li[head_title='mall-box']").click();
            }, 500);
        });
        return;
    }

    LuckWheel.isStarting = true;
    $(".pulse").css({ animation: "", opacity: 0 });
    if ($("#luck-wheel").attr("data-gate-open") === "true") {
        LuckWheel.closeGates(function() {
            if (!LuckWheel.isStarting) return;
            LuckWheel.spinWheel();
        });
    } else {
        LuckWheel.spinWheel();
    }
});


