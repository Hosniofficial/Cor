function formatHarvestResourcesText(harvested) {
    if (!harvested || typeof harvested !== "object") return "";
    var labels = {
        food: "الغذاء",
        wood: "الخشب",
        stone: "الصخر",
        metal: "الحديد",
        coin: "السسترس"
    };
    var parts = [];
    for (var key in labels) {
        if (!Object.prototype.hasOwnProperty.call(labels, key)) continue;
        var val = Number(harvested[key]) || 0;
        if (val > 0) {
            parts.push(`${getArabicNumbers(val)} ${labels[key]}`);
        }
    }
    return parts.join("، ");
}

function buildHarvestSuccessMessage(JsonObject) {
    var prizeList = Array.isArray(JsonObject && JsonObject.PrizeList) ? JsonObject.PrizeList : [];
    var prizeText = prizeList.length ? Matrial.prizeToString(prizeList) : "";
    var resText = formatHarvestResourcesText(JsonObject && JsonObject.harvested);
    if (prizeText && resText) {
        return `تم جمع الغنيمة: ${prizeText} | الموارد: ${resText}`;
    }
    if (prizeText) {
        return `تم جمع الغنيمة: ${prizeText}`;
    }
    if (resText) {
        return `تم جمع غنيمة الموارد: ${resText}`;
    }
    return "تم جمع غنيمة المملكة بنجاح";
}

function showRepeatPlunderModal(xCoord, yCoord, chargeInfo, onConfirm) {
    $("#reap-charge-modal").remove();
    var reqItem = chargeInfo.requiredItem || null;
    var reqItemKey = reqItem ? String(reqItem.Item || "") : "";
    var reqItemAmount = reqItem ? Math.max(1, Number(reqItem.amount) || 1) : 1;
    var reqItemOwned = reqItem ? Math.max(0, Number(reqItem.owned) || 0) : 0;
    var reqItemName = reqItemKey ? escapeHtml(Matrial.getMatrialName(reqItemKey)) : "";
    var reqItemImg = reqItemKey ? escapeHtml(Matrial.image(reqItemKey)) : "";
    var coinCost = Math.max(0, Number(chargeInfo.coin) || 0);
    var playerGold = Math.max(0, Number(chargeInfo.playerGold) || 0);
    var dailyChargeCount = Math.max(0, Number(chargeInfo.dailyChargeReapCount) || 0);
    var dailyExtraLimit = Math.max(1, Number(chargeInfo.dailyExtraLimit) || 5);
    var previewItems = Array.isArray(chargeInfo.previewItems) ? chargeInfo.previewItems : [];

    var previewHtml = previewItems.map(function(row) {
        var k = String(row.Item || "");
        if (!k) return "";
        var minAmt = Number(row.amount_min) || 1;
        var maxAmt = Number(row.amount_max) || minAmt;
        var amtLabel = minAmt === maxAmt
            ? getArabicNumbers(minAmt)
            : `${getArabicNumbers(minAmt)}-${getArabicNumbers(maxAmt)}`;
        return `<li title="${escapeHtml(Matrial.getMatrialName(k))}" style="display:inline-flex;flex-direction:column;align-items:center;margin:4px;width:54px;">
                    <div style="width:40px;height:40px;background-image:url(${escapeHtml(Matrial.image(k))});background-size:cover;border:1px solid #a98344;border-radius:3px;"></div>
                    <span class="l-number" style="font-size:11px;margin-top:2px;">(${amtLabel})X</span>
                </li>`;
    }).join("");

    var itemButtonHtml = reqItemKey
        ? `<button type="button" id="confirmRepeatPlunderItem" class="full-btn full-btn-3x" ${reqItemOwned < reqItemAmount ? 'disabled="disabled"' : ''} style="margin:4px 6px;min-width:165px;">
                ${reqItemImg ? `<img src="${reqItemImg}" style="width:16px;height:16px;vertical-align:middle;margin-left:4px;">` : ""}
                استخدام ${reqItemName} (×${getArabicNumbers(reqItemAmount)} | لديك: ${getArabicNumbers(reqItemOwned)})
           </button>`
        : "";

    var modalHtml = `<div id="reap-charge-modal" class="over_lay" style="z-index:9999;display:flex;align-items:center;justify-content:center;position:fixed;inset:0;background:rgba(0,0,0,0.65);">
                        <div class="bg-general" style="width:470px;max-width:94vw;padding:14px;border-radius:6px;position:relative;">
                            <div id="alert_head" style="position:relative;margin-bottom:10px;">
                                <div id="alert-title">تكرار الغنيمة الإضافية</div>
                                <img src="images/btns/close_b.png" id="closeRepeatPlunderModal" class="img-sml" style="cursor:pointer;position:absolute;left:6px;top:6px;">
                            </div>
                            <div style="padding:8px 12px;text-align:center;line-height:1.65;color:#f5ebd6;">
                                <p>تم استهلاك الغنيمة المجانية اليوم. يمكنك تنفيذ غنيمة إضافية بمضاعفة مكافآت المواد (المحاولة ${getArabicNumbers(dailyChargeCount + 1)} من ${getArabicNumbers(dailyExtraLimit)}).</p>
                                <p style="font-size:12px;color:#ffd27d;margin-top:4px;">رصيد الذهب الحالي: ${getArabicNumbers(playerGold)} | تكلفة المحاولة: ${getArabicNumbers(coinCost)} ذهب</p>
                                ${previewHtml ? `<div style="margin-top:8px;"><div style="font-size:12px;margin-bottom:4px;">الجوائز المحتملة:</div><ul style="list-style:none;padding:0;margin:0;display:flex;flex-wrap:wrap;justify-content:center;">${previewHtml}</ul></div>` : ""}
                                <div style="margin-top:14px;display:flex;flex-wrap:wrap;justify-content:center;gap:6px;">
                                    <button type="button" id="confirmRepeatPlunderGold" class="full-btn full-btn-3x enter" ${playerGold < coinCost ? 'disabled="disabled"' : ''} style="margin:4px 6px;min-width:155px;">
                                        دفع ${getArabicNumbers(coinCost)} ذهب
                                    </button>
                                    ${itemButtonHtml}
                                    <button type="button" id="cancelRepeatPlunderModal" class="full-btn full-btn-3x" style="margin:4px 6px;">إلغاء</button>
                                </div>
                            </div>
                        </div>
                    </div>`;

    $("body").append(modalHtml);

    var closeModal = function(cancelled) {
        $("#reap-charge-modal").remove();
        if (cancelled) {
            $(`#PLUNDE_PRIZE[data-x-coord="${xCoord}"][data-y-coord="${yCoord}"]`).prop("disabled", false);
        }
    };

    $("#closeRepeatPlunderModal, #cancelRepeatPlunderModal").on("click", function() {
        closeModal(true);
    });
    $("#confirmRepeatPlunderGold").on("click", function() {
        closeModal(false);
        onConfirm("gold");
    });
    $("#confirmRepeatPlunderItem").on("click", function() {
        closeModal(false);
        onConfirm("item");
    });
}

function executeDominanceHarvest(xCoord, yCoord, payMethod, button) {
    var payload = {
        xCoord: xCoord,
        yCoord: yCoord,
        token: Caesar.Config.AuthToken,
        server: Caesar.Config.idServer
    };
    if (payMethod) {
        payload.payMethod = payMethod;
    }

    $.ajax({
        url: `${API_URL}/api/Guild/harvestDominance`,
        data: payload,
        type: 'POST',
        success: function(data) {
            var JsonObject;
            if (typeof data === "string") {
                if (!Caesar.LBase.isJson(data)) {
                    Caesar.LBase.Error(data);
                    button.prop("disabled", false);
                    return;
                }
                JsonObject = JSON.parse(data);
            } else {
                JsonObject = data;
            }

            if (JsonObject.state === "ok") {
                var prizeList = Array.isArray(JsonObject.PrizeList) ? JsonObject.PrizeList : [];
                for (var i = 0; i < prizeList.length; i++) {
                    Matrial.givePlayer(prizeList[i].Item, prizeList[i].amount);
                }
                if (JsonObject.consumedItem && JsonObject.consumedItem.Item) {
                    Matrial.takeFrom(JsonObject.consumedItem.Item, JsonObject.consumedItem.amount || 1);
                }
                if (JsonObject.goldRemaining !== undefined && Caesar.DPlayer && Caesar.DPlayer.Player) {
                    Caesar.DPlayer.Player.gold = Number(JsonObject.goldRemaining);
                    Player_profile.refresh_view();
                }
                Player_profile.refreshMatrialBox();
                alert_box.succesMessage(buildHarvestSuccessMessage(JsonObject));
                city_profile.refresh_city_resources();
                WorldUnit.WorldUnitRank(xCoord, yCoord);
            } else if (JsonObject.state === "not_your_guild") {
                alert_box.confirmMessage("لست عضو فى الحلف المسيطر");
                WorldUnit.WorldUnitRank(xCoord, yCoord);
            } else if (JsonObject.state === "not_enough_gold") {
                alert_box.confirmMessage(`لا يوجد لديك ذهب كافٍ (المطلوب: ${getArabicNumbers(Number(JsonObject.requiredGold) || 0)} ذهب)`);
                button.prop("disabled", false);
            } else if (JsonObject.state === "not_enough_items") {
                var missingName = Matrial.getMatrialName(JsonObject.requiredItem);
                alert_box.confirmMessage(`لا يوجد لديك عدد كافٍ من (${missingName})`);
                button.prop("disabled", false);
            } else if (JsonObject.state === "daily_reap_limit") {
                alert_box.confirmMessage("لقد وصلت للحد الأقصى للغنيمة اليومية");
                WorldUnit.WorldUnitRank(xCoord, yCoord);
            } else if (JsonObject.state === "harvest_cooldown") {
                alert_box.confirmMessage("لم يحن موعد الغنيمة المجانية بعد");
                WorldUnit.WorldUnitRank(xCoord, yCoord);
            } else if (JsonObject.state === "not_dominated") {
                alert_box.confirmMessage("لا يوجد حلف مسيطر على هذه المملكة");
                button.hide();
            } else if (JsonObject.state === "no_city") {
                alert_box.confirmMessage("لا توجد لديك مدينة لاستلام الغنيمة");
                button.prop("disabled", false);
            } else if (JsonObject.state === "not_logged_in") {
                alert_box.failMessage("انتهت جلسة الدخول، أعد تسجيل الدخول");
                button.prop("disabled", false);
            } else {
                alert_box.failMessage("تعذر جمع غنيمة المملكة");
                button.prop("disabled", false);
            }
        },
        error: function(data, textStatus) {
            console.error(textStatus);
            alert_box.failMessage("تعذر الاتصال بالخادم لجمع الغنيمة");
            button.prop("disabled", false);
        }
    });
}

$(document).on("click", "#PLUNDE_PRIZE", function() {

    var xCoord = Number($(this).attr("data-x-coord"));
    var yCoord = Number($(this).attr("data-y-coord"));
    var button = $(this);
    button.prop("disabled", true);

    $.ajax({
        url: `${API_URL}/api/AWorldUnit/checkReapCharge`,
        data: {
            xCoord: xCoord,
            yCoord: yCoord,
            token: Caesar.Config.AuthToken,
            server: Caesar.Config.idServer
        },
        type: 'POST',
        success: function(data) {
            var chargeInfo;
            if (typeof data === "string") {
                if (!Caesar.LBase.isJson(data)) {
                    Caesar.LBase.Error(data);
                    button.prop("disabled", false);
                    return;
                }
                chargeInfo = JSON.parse(data);
            } else {
                chargeInfo = data;
            }

            if (chargeInfo.state === "not_your_guild") {
                alert_box.confirmMessage("لست عضو فى الحلف المسيطر");
                WorldUnit.WorldUnitRank(xCoord, yCoord);
                return;
            }
            if (chargeInfo.state === "not_dominated") {
                alert_box.confirmMessage("لا يوجد حلف مسيطر على هذه المملكة");
                button.hide();
                return;
            }
            if (chargeInfo.state === "not_logged_in") {
                alert_box.failMessage("انتهت جلسة الدخول، أعد تسجيل الدخول");
                button.prop("disabled", false);
                return;
            }
            if (chargeInfo.reachDailyReapLimit) {
                alert_box.confirmMessage("لقد وصلت للحد الأقصى للغنيمة اليومية");
                WorldUnit.WorldUnitRank(xCoord, yCoord);
                return;
            }
            if (chargeInfo.reapNeedPay) {
                showRepeatPlunderModal(xCoord, yCoord, chargeInfo, function(payMethod) {
                    executeDominanceHarvest(xCoord, yCoord, payMethod, button);
                });
                return;
            }

            executeDominanceHarvest(xCoord, yCoord, "", button);
        },
        error: function(data, textStatus) {
            console.error(textStatus);
            executeDominanceHarvest(xCoord, yCoord, "", button);
        }
    });

});




$(document).on("click", "#JOIN_ATTACK_SIDE , #JOIN_DEFENCE_SIDE", function() {

    if ($(this).attr("id") === "JOIN_DEFENCE_SIDE") {

        battel_data = {
            x_coord: parseInt($(this).attr("data-x_coord")),
            y_coord: parseInt($(this).attr("data-y_coord")),
            ar_title: $(this).attr("data-title"),
            task: BATTEL_JOIN_DEFENCE,
            time: 0,
            task_title: "انضمام للدفاع مع",
            type: null,
            side: 0,
            id_battel: parseInt($(this).attr("data-id-battel")),
            city_name: "name"
        };

    } else {

        battel_data = {
            x_coord: parseInt($(this).attr("data-x_coord")),
            y_coord: parseInt($(this).attr("data-y_coord")),
            ar_title: $(this).attr("data-title"),
            task: BATTEL_JOIN_ATTACK,
            time: 0,
            task_title: "انضمام للهجوم مع",
            type: null,
            side: 1,
            id_battel: parseInt($(this).attr("data-id-battel")),
            city_name: "name"
        };


    }


    // get hero id 
    var hero_object;

    for (var iii in Caesar.DPlayer.Heros) {
        if (parseInt(Caesar.DPlayer.Heros[iii].Hero.in_city) !== Caesar.Hero.HeroState.HERO_IN_CITY)
            continue;
        if (parseInt(Caesar.DPlayer.Heros[iii].Hero.console) !== 0)
            continue;
        if (Caesar.DPlayer.Heros[iii].Hero.id_city == Caesar.CurrentCity.idCity) {
            Caesar.CurrentHero = Caesar.DPlayer.Heros[iii];
            break;
        }
    }

    $(".close_dialog").click();
    $("#dialg_box").remove();

    var content = army.dialogBoxContent_forCamp(Caesar.CurrentHero, battel_data);
    var dialog_box = army.dialogBox(Translate.Title.Box.Hero[UserLag.language], NavBar.Hero, content);

    dialogBoxShow(dialog_box, function() {

        army.getCurrentArmy(Caesar.CurrentHero);
        $(".left-nav ul li").each(function() {
            if ($(this).attr("head_title") === "camp") {
                $(this).addClass("selected");
            }
        });
        $("#dialg_box").attr("type", "hero");
        $("#city-hero-list").niceScroll(SCROLL_BAR_PROP);

    });





});
