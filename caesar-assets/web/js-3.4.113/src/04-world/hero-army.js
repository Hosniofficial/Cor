Caesar.HeroArmy = {};



Caesar.HeroArmy.dragArmy = function(e, el) {

    var ev = e.originalEvent;
    var dragPlace = $(el);
    var Amount = 0;
    var armyPlace = dragPlace.attr("data-army-place");
    ev.dataTransfer.setData("text", ev.target.id);
    if (dragPlace.attr("data-drag-place") == "hero") {
        var idHero = dragPlace.attr("data-id-hero");
        if (!Caesar.Hero.getHero(idHero))
            return ev.preventDefault();
        Amount = Caesar.Hero.getHero(idHero).Army[`${armyPlace}_num`];
    } else if (dragPlace.attr("data-drag-place") == "city") {
        Amount = Caesar.CurrentCity.City[armyPlace];
    } else {
        alert_box.failMessage("تعذر تحديد مكان القوات");
    }

    if (Amount <= 0)
        return ev.preventDefault();


    var hold_type = dragPlace.attr("army-type") || "";
    var solNum = Number(hold_type.replace("sol-", "")) || 0;
    var frontSlots = ["f_1", "f_2", "f_3"];
    var backSlots = ["b_1", "b_2", "b_3"];
    var frontAllowed = [1, 2, 3];
    var backAllowed = [3, 4, 5, 6];

    $(".sol").each(function() {
        var place = $(this).attr("data-army-place");
        var dropPlace = $(this).attr("data-drop-place");
        var isSlotAllowed = true;
        if (dropPlace === "hero") {
            if (frontSlots.indexOf(place) !== -1 && frontAllowed.indexOf(solNum) === -1) {
                isSlotAllowed = false;
            }
            if (backSlots.indexOf(place) !== -1 && backAllowed.indexOf(solNum) === -1) {
                isSlotAllowed = false;
            }
        }
        var sameTypeOrEmpty = $(this).attr("army-type") === hold_type || $(this).attr("army-type") === "sol-0";
        if (sameTypeOrEmpty && isSlotAllowed) {
            $(this).children(".permit-layer").hide();
            $(this).attr("canDropOver", "false");
        } else {
            $(this).children(".permit-layer").show();
            $(this).attr("canDropOver", "true");
        }
    });


};

Caesar.HeroArmy.dragArmyEnd = function(e, el) {

    $(".sol").each(function() {
        $(this).children(".permit-layer").hide();
        $(this).attr("canDropOver", "true");
    });


};




Caesar.HeroArmy.dropArmy = function(e, el_to) {

    var ev = e.originalEvent;
    ev.preventDefault();

    var DropPlace = $(el_to);
    var DragPlaceId = ev.dataTransfer.getData("text", ev.target.id);
    var DragPlace = $(`#${DragPlaceId}`);
    // attribute
    var DragFrom = DragPlace.attr("data-drag-place");
    var DropTo = $(el_to).attr("data-drop-place");
    var DragArmyFrom = DragPlace.attr("data-army-place");
    var DropArmyTo = $(el_to).attr("data-army-place");
    var solCap = 0;



    var solCap = soldier_cap[DragPlace.attr("army-type").split("-")[1]];
    var available_place = 0;

    if (solCap <= 0) {
        alert_box.failMessage("خطأ في نوع الجيش");
        $("#dialg_box .left-nav .selected").click();
        return;
    }

    if (DropTo == "hero") {
        Caesar.HeroArmy.dropArmyToHero(DragPlace, DropPlace);

    } else if (DropTo == "city") {

        Caesar.HeroArmy.dropArmyToCity(DragPlace, DropPlace);

    } else {
        alert_box.failMessage("تعذر نقل القوات إلى هذا المكان");
    }

};


Caesar.HeroArmy.dropArmyToHero = function(DragPlace, DropPlace) {

    var max = 0;
    var maxAmount = 0;
    var idHero = DropPlace.attr("data-id-hero");
    var DropHero = Caesar.Hero.getHero(idHero);
    var availablePlace = getAvailPlaces(idHero);
    var dragSolType = Number(((DragPlace.attr("army-type") || "").split("-")[1])) || 0;
    var solCap = soldier_cap[dragSolType];
    var sameHeroTransfer = DragPlace.attr("data-drag-place") == "hero"
        && Number(DragPlace.attr("data-id-hero")) === Number(idHero);

    var dropArmyPlace = DropPlace.attr("data-army-place");
    var frontSlots = ["f_1", "f_2", "f_3"];
    var backSlots = ["b_1", "b_2", "b_3"];
    var frontAllowed = [1, 2, 3];
    var backAllowed = [3, 4, 5, 6];

    if (frontSlots.indexOf(dropArmyPlace) !== -1 && frontAllowed.indexOf(dragSolType) === -1) {
        alert_box.failMessage("الصفوف الأمامية للبطل مخصصة للمشاة والفرسان والمدرعين فقط");
        return false;
    }
    if (backSlots.indexOf(dropArmyPlace) !== -1 && backAllowed.indexOf(dragSolType) === -1) {
        alert_box.failMessage("الصفوف الخلفية للبطل مخصصة للرماة والمقاليع والمنجنيق والمدرعين فقط");
        return false;
    }

    if (!heroAvailableForTask(idHero)) {
        alert_box.confirmMessage("لا يمكن نقل القوات </br> البطل فى مهمة");
        return false;
    }

    if (DragPlace.attr("data-drag-place") == "hero") {
        maxAmount = Caesar.Hero.getHero(DragPlace.attr("data-id-hero")).Army[`${DragPlace.attr("data-army-place")}_num`];
    } else if (DragPlace.attr("data-drag-place") == "city") {
        maxAmount = Caesar.CurrentCity.City[`${DragPlace.attr("data-army-place")}`];
    } else {
        alert_box.failMessage("تعذر تحديد مصدر نقل القوات");
    }

    max = sameHeroTransfer
        ? maxAmount
        : Math.min(maxAmount, Math.floor(availablePlace / solCap));


    if (!sameHeroTransfer && Math.floor(availablePlace / solCap) < 1) {
        alert_box.failMessage("لا توجد أماكن خالية للقوات");
        return false;
    } else if (maxAmount < 1) {
        alert_box.failMessage("لا توجد قوات لنقلها");
        return false;
    }

    Caesar.HeroArmy.StartDialogBox(DragPlace, DropPlace, max);
};


Caesar.HeroArmy.dropArmyToCity = function(DragPlace, DropPlace) {

    var maxAmount = 0;

    if (DragPlace.attr("data-drag-place") == "hero") {
        maxAmount = Caesar.Hero.getHero(DragPlace.attr("data-id-hero")).Army[`${DragPlace.attr("data-army-place")}_num`];
    } else if (DragPlace.attr("data-drag-place") == "city") {
        maxAmount = Caesar.CurrentCity.City[`${DragPlace.attr("data-army-place")}`];
    } else {
        alert_box.failMessage("تعذر تحديد مصدر نقل القوات");
    }
    Caesar.HeroArmy.StartDialogBox(DragPlace, DropPlace, maxAmount);

};

Caesar.HeroArmy.StartDialogBox = function(DragPlace, DropPlace, MaxNum) {



    var army_content = ` <div id="alert_box" class="alert_for_hero_trade">
                                <div class="row-1"> 
                                    <label class="remin">
                                        0
                                    </label>
                                    <input type="range" min="1" max="${MaxNum}" id="range_input" value="1"/>
                                    <label class="avail">
                                        ${MaxNum}
                                    </label>
                                </div>
                                <div class="row-2">
                                    <input type="text" max="${MaxNum}" min="1" step="${(MaxNum - 1)}" id="input-army-move"  class="amount-input only_num input numeric" value="${(MaxNum > 0 ? 1 : 0)}"/>
                                    <div class="number-arrow-wrapper">
                                        <label class="number-arrow up"></label>
                                        <label class="number-arrow down"></label>
                                    </div>
                                    <label class="max-avail"> / ${MaxNum}</label>
                                    
                                </div>
                                <div  class="row-3">
                                    <div class="confim-btn">
                                        <button id="confirmTransArmy" 
                                                data-drag-place="${DragPlace.attr("data-drag-place")}" data-drag-army-place="${DragPlace.attr("data-army-place")}" data-drag-id-hero="${DragPlace.attr("data-id-hero")}"
                                                data-drop-place="${DropPlace.attr("data-drop-place")}" data-drop-army-place="${DropPlace.attr("data-army-place")}" data-drop-id-hero="${DropPlace.attr("data-id-hero")}"
                                                data-max-num="${MaxNum}" class="full-btn full-btn-3x trans-con enter ellipsis">${Translate.Button.General.Confirm[UserLag.language]}</button>
                                    </div>
                                </div>
                            </div>`;

    $("body").append(alert_box.alert("نقل القوات", army_content));
};

Caesar.HeroArmy.TransArmyFromHeroToHero = function() {

    var idHeroFrom = $("#confirmTransArmy").attr("data-drag-id-hero");
    var idHeroTo = $("#confirmTransArmy").attr("data-drop-id-hero");
    var ArmyPlaceFrom = $("#confirmTransArmy").attr("data-drag-army-place");
    var ArmyPlaceTo = $("#confirmTransArmy").attr("data-drop-army-place");

    var amount = Math.floor($("#input-army-move").val());
    $("#confirmTransArmy").attr("disabled", "disabled");
    $.ajax({
        url: `https://${WS_HOST}:${WS_PORT}/api/AHeroArmy/transArmyFromHeroToHero`,
        data: {
            amount: amount,
            idCity: Caesar.CurrentCity.City.id_city,
            idHeroFrom: idHeroFrom,
            idHeroTo: idHeroTo,
            ArmyPlaceFrom: ArmyPlaceFrom,
            ArmyPlaceTo: ArmyPlaceTo,
            token: Caesar.Config.AuthToken,
            idPlayer: Caesar.DPlayer.Player.id_player
        },
        type: 'GET',
        beforeSend: function(xhr) {

        },
        success: function(data, textStatus, jqXHR) {

            $("#over_lay_alert").remove();
            if (isJson(data)) {
                var json_data = typeof data === "string" ? JSON.parse(data) : data;
            } else {
                Caesar.LBase.Error(data);
                return;
            }

            if (json_data.state == "SysBusy")
                return alert_box.confirmMessage("النظام مشغول الان حاول فى وقت لاحق");
            if (json_data.state === "ok") {

                Caesar.Hero.getHero(idHeroFrom).Army = json_data.HeroArmyFrom;
                Caesar.Hero.getHero(idHeroTo).Army = json_data.HeroArmyTo;

                army.refreshArmy_leftTrade();
                army.refreshArmy_rightTrade();


            } else if (json_data.state === "error_0") {
                alert_box.failMessage("لا تمتلك هذا البطل");
            } else if (json_data.state === "error_3") {
                alert_box.failMessage("لا توجد قوات كافية");
            } else if (json_data.state === "error_4") {
                alert_box.failMessage("سعة البطل غير كافية");
            } else if (json_data.state === "error_5") {
                alert_box.failMessage("الأبطال ليسوا في المدينة");
            } else if (json_data.state === "error_6") {
                alert_box.failMessage("الأبطال ليسوا في مدينة واحدة");
            } else {
                Caesar.LBase.Error(data);
            }


        },
        error: function(jqXHR, textStatus, errorThrown) {
            console.error(errorThrown);
        }

    });

};


Caesar.HeroArmy.TransArmyFromHeroToCity = function() {

    var amount = Math.floor($("#input-army-move").val());
    var ArmyPlace = $("#confirmTransArmy").attr("data-drag-army-place");
    var idHero = $("#confirmTransArmy").attr("data-drag-id-hero");
    $(document).off("click", ".trans-con");
    $("#confirmTransArmy").attr("disabled", "disabled");
    var idCity = Caesar.CurrentCity.City.id_city;

    $.ajax({
        url: `https://${WS_HOST}:${WS_PORT}/api/AHeroArmy/transArmyFromHeroToCity`,
        data: {
            amount: amount,
            idHero: idHero,
            idCity: Caesar.CurrentCity.City.id_city,
            ArmyPlace: ArmyPlace,
            token: Caesar.Config.AuthToken,
            server: Caesar.Config.idServer,
            idPlayer: Caesar.DPlayer.Player.id_player

        },
        type: 'GET',
        beforeSend: function(xhr) {

        },
        success: function(data, textStatus, jqXHR) {
            $("#over_lay_alert").remove();
            $("#confirmTransArmy").removeAttr("disabled");

            if (isJson(data)) {
                var json_data = typeof data === "string" ? JSON.parse(data) : data;
            } else {
                Caesar.LBase.Error(data);
                return;
            }

            if (json_data.state == "SysBusy")
                return alert_box.confirmMessage("النظام مشغول الان حاول فى وقت لاحق");


            if (json_data.state === "ok") {

                Caesar.City.getCity(idCity).City = json_data.City;
                Caesar.Hero.getHero(idHero).Army = json_data.HeroArmy;
                army.refreshArmy_leftTrade();
                army.refreshArmy_rightTrade();
                $("#down-trade-army").html(army.downTradeArmy());

            } else if (json_data.state === "error_0") {
                alert_box.failMessage("لا تمتلك هذا البطل");
            } else if (json_data.state === "error_1") {
                alert_box.failMessage("البطل لا يمتلك هذه الخانة");
            } else if (json_data.state === "error_2") {
                alert_box.failMessage("نوع القوات غير صحيح");
            } else if (json_data.state === "error_3") {
                alert_box.failMessage("القيمة اقل من صفر");
            } else if (json_data.state === "error_4") {
                alert_box.failMessage("لا توجد قوات كافية بالبطل");
            } else if (json_data.state === "error_5") {
                alert_box.failMessage("البطل ليس بالمدينة");
            } else {

                Caesar.LBase.Error(data);

            }

            city_profile.refresh_army_view();
        },
        error: function(jqXHR, textStatus, errorThrown) {
            console.error(errorThrown);
        }
    });
};


Caesar.HeroArmy.TransArmyFromCityToHero = function() {

    var amount = Math.floor($("#input-army-move").val());
    var idHero = $("#confirmTransArmy").attr("data-drop-id-hero");
    var ArmyHeroPlace = $("#confirmTransArmy").attr("data-drop-army-place");
    var ArmyCityPlace = $("#confirmTransArmy").attr("data-drag-army-place");
    $("#confirmTransArmy").attr("disabled", "disabled");

    $.ajax({
        url: `https://${WS_HOST}:${WS_PORT}/api/AHeroArmy/transArmyFromCityToHero`,
        data: {
            idHero: idHero,
            amount: amount,
            idCity: Caesar.CurrentCity.City.id_city,
            ArmyPlace: ArmyHeroPlace,
            ArmyType: ArmyCityPlace,
            server: Caesar.Config.idServer,
            token: Caesar.Config.AuthToken,
            idPlayer: Caesar.DPlayer.Player.id_player

        },
        type: 'GET',
        beforeSend: function(xhr) {},
        success: function(data, textStatus, jqXHR) {

            $("#confirmTransArmy").removeAttr("disabled");
            $("#over_lay_alert").remove();
            if (isJson(data)) {
                var json_data = typeof data === "string" ? JSON.parse(data) : data;
            } else {
                Caesar.LBase.Error(data);
                return;
            }

            if (json_data.state == "SysBusy")
                return alert_box.confirmMessage("النظام مشغول الان حاول فى وقت لاحق");
            if (json_data.state === "ok") {

                Caesar.CurrentCity.City = json_data.City;
                Caesar.Hero.getHero(idHero).Army = json_data.HeroArmy;


                army.refreshArmy_rightTrade();
                army.refreshArmy_leftTrade();

                city_profile.refresh_army_view();

                $("#down-trade-army").html(army.downTradeArmy());

            } else if (json_data.state === "error_3") {
                alert_box.failMessage("لا يمكن نقل هذه الكمية");
            } else if (json_data.state === "error_4") {
                alert_box.failMessage("سعة البطل لا تكفى");
            } else if (json_data.state === "error_5") {
                alert_box.failMessage("البطل ليس فى المدينة");
            } else if (json_data.state === "error_6") {
                alert_box.failMessage("لا يوجد جيش يكفى فى المدينة");

                Caesar.City.getCityBase().done(function(data) {
                    $("#down-trade-army").html(army.downTradeArmy());
                });

            } else {

                Caesar.LBase.Error(data);

            }

        },
        error: function(jqXHR, textStatus, errorThrown) {
            console.error(errorThrown);
        }
    });
};

$(document).on("click", "#confirmTransArmy", function() {

    var amount = Math.floor($("#input-army-move").val()) || 0; // amount in  input
    var maxAmount = $(this).attr("data-max-num");
    var DragPlace = $(this).attr("data-drag-place");
    var DropPlace = $(this).attr("data-drop-place");
    $("#confirmTransArmy").attr("disabled", "disabled");
    $("#confirmTransArmy").prop("disabled", true);
    if (amount < 1) {
        $("#over_lay_alert").remove();
        alert_box.failMessage("عدد القوات غير كافى");
        return;
    }


    if (DragPlace == "hero") {

        if (DropPlace == "hero") {
            Caesar.HeroArmy.TransArmyFromHeroToHero();
        } else if (DropPlace == "city") {
            Caesar.HeroArmy.TransArmyFromHeroToCity();
        } else {
            alert_box.failMessage("تعذر تحديد مكان نقل القوات");

        }



    } else if (DragPlace == "city") {

        if (DropPlace == "hero") {
            Caesar.HeroArmy.TransArmyFromCityToHero();
        } else {
            alert_box.failMessage("تعذر تحديد مكان نقل القوات");
        }


    } else {
        alert_box.failMessage("تعذر تنفيذ نقل القوات");
    }

});



$(document).on("click", "#swap_army", function() {



    var right_hero_id = $(".right-content").children(".army_container").attr("id_hero");
    var left_hero_id = $(".middle-content").children(".army_container").attr("id_hero");
    var id_city = Caesar.CurrentCity.City.id_city;
    var temp_ol = $("#hero-right-ol").html();
    var temp_o_l = $("#hero-left-ol").html();


    var first_cap = getHeroCap(Caesar.CurrentHero.Army);
    var sec_cap = getHeroCap(Caesar.NextHero.Army);
    var first_max = getHeroMaxCap(Caesar.CurrentHero);
    var sec_max = getHeroMaxCap(Caesar.NextHero);

    if (first_cap === 0 && sec_cap === 0) {
        return;
    }

    if (!heroAvailableForTask(right_hero_id) || !heroAvailableForTask(left_hero_id)) {
        $("body").append(alert_box.confirmMessage("لا يمكن نقل القوات </br> البطل فى مهمة"));
        return false;
    }

    if (first_cap > sec_max || sec_cap > first_max) {

        $("body").append(alert_box.confirmMessage("لا يمكن نقل القوات"));
        return;
    }

    $.ajax({
        url: `https://${WS_HOST}:${WS_PORT}/api/AHeroArmy/swapHeroArmy`,
        data: {
            idHeroRight: right_hero_id,
            idHeroLeft: left_hero_id,
            token: Caesar.Config.AuthToken,
            server: Caesar.Config.idServer
        },
        type: 'GET',
        beforeSend: function(xhr) {
            $("#swap_army").attr("disabled", "disabled");
            waitCursor();
        },
        success: function(data, textStatus, jqXHR) {
            unwaitCursor();

            if (!Caesar.LBase.isJson(data))
                return Caesar.LBase.Error(data);

            var JsonObject = JSON.parse(data);

            if (JsonObject.state === 'ok') {

                Caesar.NextHero.Army = JsonObject.HeroArmyRight;
                Caesar.CurrentHero.Army = JsonObject.HeroArmyLeft;
                $("#swap_army").removeAttr("disabled");
                $("#hero-left-ol").html(temp_ol);
                $("#hero-right-ol").html(temp_o_l);
                $(".hero-1  ol li:nth-child(2) .header-2:nth-child(2)").html(sec_cap + "/" + first_max);
                $(".hero-2  ol li:nth-child(2) .header-2:nth-child(2)").html(first_cap + "/" + sec_max);
            } else if (JsonObject.state === "error_1")
                alert_box.failMessage("البطل لايستوعب العدد الحالى");
            else if (JsonObject.state === "error_2")
                alert_box.failMessage("البطل ليس فى المدينة");
            else if (JsonObject.state == "SysBusy")
                alert_box.confirmMessage("النظام مشغول الان حاول فى وقت لاحق");


        },
        error: function(jqXHR, textStatus, errorThrown) {

        }
    });
});



$(document).on("click", "#left-down , #right-down", function() {

    // get id_hero
    var id_hero = $(this).attr("id_hero");

    if (!heroAvailableForTask(id_hero)) {
        $("body").append(alert_box.confirmMessage("لا يمكن نقل القوات </br> البطل فى مهمة"));
        return false;

    }

    if ($(this).attr("id") === "left-down") {
        if (getHeroCapById(Caesar.CurrentHero.Hero.id_hero) <= 0) {
            return;
        }
    } else {
        if (getHeroCapById(Caesar.NextHero.Hero.id_hero) <= 0) {
            return;
        }
    }

    var id_city = Caesar.CurrentCity.City.id_city;
    var this_ = $(this);

    $.ajax({
        url: `https://${WS_HOST}:${WS_PORT}/api/AHeroArmy/clearHeroArmy`,
        data: {
            idHero: id_hero,
            token: Caesar.Config.AuthToken,
            server: Caesar.Config.idServer
        },
        type: 'GET',
        beforeSend: function(xhr) {
            waitCursor();
            $("#left-down , #right-down").attr("disabled", "disabled");
        },
        success: function(data, textStatus, jqXHR) {
            unwaitCursor();
            $("#left-down , #right-down").removeAttr("disabled");
            if (isJson(data)) {
                var json_data = typeof data === "string" ? JSON.parse(data) : data;
            } else {
                Caesar.LBase.Error(data);
                return;
            }

            if (json_data.state === "ok") {
                Caesar.City.getCity(id_city).City = json_data.City;

                Caesar.Hero.getHero(id_hero).Army = json_data.HeroArmy;

            } else if (json_data.state === "error_1") {
                alert_box.failMessage("البطل ليس فى المدينة");
            } else if (JsonObject.state == "SysBusy")
                alert_box.confirmMessage("النظام مشغول الان حاول فى وقت لاحق");


            city_profile.refresh_army_view();
            army.refreshArmy_leftTrade();
            army.refreshArmy_rightTrade();
            $("#down-trade-army").html(army.downTradeArmy());
        },
        error: function(jqXHR, textStatus, errorThrown) {
            console.error(jqXHR);
        }
    });

});
