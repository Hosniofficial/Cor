function loading(percent) {

    $("#load-percent").html(Math.floor(percent) + "%");
    $("#load-bar div").css({
        width: percent + "%"
    });

}













Caesar.World.navigateTo = function(x, y) {
    $("#x_coord-input input").val(x);
    $("#y_coord-input input").val(y);
    $("#nav-btn button").trigger("click");


};




Caesar.World.getRectView = function() {
    var camView = Caesar.GE.WorldScene.cameras.main.worldView;
    return new Phaser.Geom.Rectangle(camView.x - 600, camView.y - 300, camView.width + 1200, camView.height + 600);
};


/*____________________________________________________________________________*/
/*__________________________NAVIGET IN WORLD MAP______________________________*/







$(document).on("mousemove", "#smallMap .overMap", function(evt) {

    var x = Math.floor(evt.pageX - $(this).offset().left);
    var y = Math.floor(evt.pageY - $(this).offset().top);

    CURRENT_CURSOR_COORDS.css({
        left: x + 25,
        top: y + 25
    });
    CURRENT_CURSOR_COORDS.html(`[${x} , ${y}]`);


});
$(document).on("mouseout", "#smallMap .overMap", function() {
    CURRENT_CURSOR_COORDS.html("");

});

$(document).on("click", "#smallMap .overMap", function(evt) {

    var offset = $(this).offset();
    var x = Math.floor(evt.pageX - offset.left);
    var y = Math.floor(evt.pageY - offset.top);
    if (x < 0) x = 0; if (x > 499) x = 499;
    if (y < 0) y = 0; if (y > 499) y = 499;

    if ($("#WorldCity").attr("data-view") === "city") {
        $("#WorldCity").trigger("click");
    }

    $("#x_coord-input input").val(x);
    $("#y_coord-input input").val(y);

    $("#nav-btn button, #nav-btn .full-btn").trigger("click");

    $("#smallMap").remove();

});







/*+___________________________________________________________________________*/
/*___________________________________CHAT BOX_________________________________*/

var army_icon = {
    "0": "",
    "1": '<img src="images/tech/soldier_1.jpg"/>',
    "2": '<img src="images/tech/soldier_2.jpg"/>',
    "3": '<img src="images/tech/soldier_3.jpg"/>',
    "4": '<img src="images/tech/soldier_4.jpg"/>',
    "5": '<img src="images/tech/soldier_5.jpg"/>',
    "6": '<img src="images/tech/soldier_6.jpg"/>',
    "10": '<img src="images/tech/defense01.jpg"/>',
    "11": '<img src="images/tech/defense02.jpg"/>',
    "12": '<img src="images/tech/defense03.jpg"/>'
};


const BATTEL_TYPES_CONST = {
    ATTACK: 0,
    DOMINATE: 1,
    JOIN_ATTACK: 2,
    JOIN_DEFENCE: 3,
    SPY: 4,
    SUPPLY: 5,
    GARRISON: 6,
    resourceSupply: 7,
    enterCity: 8

};

speeds = [
    100, //البطل  فاضى
    300, //مشاة
    900, //فرسان
    600, //مدرعين
    250, //رماة
    150, //مقاليع
    100 //منجنيق
];

const BATTEL_JOIN_ATTACK = 2;
const BATTEL_JOIN_DEFENCE = 3;


Caesar.World.WorldMapIcon.Clicked = function(xCoord, yCoord, BattelTask) {

    var Unit = WorldUnit.getWorldUnit(xCoord, yCoord);

    if (Number(BattelTask) === Caesar.BaseData.BattelTasks.BATTEL_TASK_SUPPLY) {

        buildingClick("market");
        $(".nav_bar .left-nav li[head_title=transport_resources]").click();
        $("#transport-distin input[data-coord=x]").val(xCoord);
        $("#transport-distin input[data-coord=y]").val(yCoord);
        $(".close_RB img").trigger("click");

        return;
    }

    if (Number(BattelTask) === Caesar.BaseData.BattelTasks.BATTEL_TASK_SPY) {

        SPY.sendSpy(xCoord, yCoord);

        return;

    } else if (Number(BattelTask) === Caesar.BaseData.BattelTasks.BATTEL_TASK_ENTER_CITY) {

        $("#WorldCity").trigger("click");
        $(".close_RB img").trigger("click");

        return;

    }

    // get hero id 
    var hero_object;

    for (var iii in Caesar.DPlayer.Heros) {
        if (Caesar.DPlayer.Heros[iii].Hero.id_city != Caesar.CurrentCity.City.id_city)
            continue;
        if (Caesar.DPlayer.Heros[iii].Hero.in_city != Caesar.Hero.HeroState.HERO_IN_CITY)
            continue;
        if (Caesar.Hero.isConsole(Caesar.DPlayer.Heros[iii].Hero.id_hero))
            continue;
        Caesar.CurrentHero = Caesar.DPlayer.Heros[iii];
        break;
    }

    if (typeof Caesar.CurrentHero !== "object" || !Caesar.CurrentHero.Hero) {

        if (!cityHasType(BUILDING_TYPS.THEATER)) {
            alert_box.confirmMessage("لا يوجد ابطال او مسارح لتجنيد ابطال داخل المدينة");
            return;
        }

        buildingClick(cityHasType(BUILDING_TYPS.THEATER), true);
        return;

    }

    var battel = {
        x_coord: xCoord,
        y_coord: yCoord,
        ar_title: WorldUtil.tooltipHeader(xCoord, yCoord),
        task: BattelTask,
        task_title: "غزو",
        time: 60,
        type: Unit.ut,
        lvl: Unit.l
    };

    var content = army.dialogBoxContent_forCamp(Caesar.CurrentHero, battel);
    var dialog_box = army.dialogBox("الابطال", NavBar.Hero, content);


    dialogBoxShow(dialog_box, function() {
        army.getCurrentArmy(Caesar.CurrentHero);
        getHeroEquip(Caesar.CurrentHero.Hero.id_hero);
        $("#city-hero-list").niceScroll(SCROLL_BAR_PROP);
    });

    /*     HEILIGHT   THE CAMP TAB */
    $(".left-nav ul li").each(function() {
        if ($(this).attr("head_title") === "camp") {
            $(this).addClass("selected");
        }
    });

    // close  samll box
    $(".close_RB img").trigger("click");

};

$(document).on("click", "#footer_bar li", function() {

    var xCoord = parseInt($("#unit_review").attr("x_coord"));
    var yCoord = parseInt($("#unit_review").attr("y_coord"));
    var BattelTask = $(this).attr("data-type");

    Caesar.World.WorldMapIcon.Clicked(xCoord, yCoord, BattelTask);



});



function getUnitTitle(type) {
    if (Caesar.World.UnitTypeData[type])
        return Caesar.World.UnitTypeData[type].Title;
    return "---";
}


//                              START BATTEL BUTTON
$(document).on("click", "#start_battel", function() {

    if (battel_data.x_coord === null || battel_data.y_coord == null) {

        $("body").append(alert_box.confirmMessage("برجاء اختيار واجهة الهجوم"));
        return;

    }

    var isConquest = Number(battel_data.task) === Caesar.BaseData.BattelTasks.BATTEL_TASK_DOMINATE;
    if (!isConquest && Number(Caesar.CurrentHero.Hero.power) < Hero.getPowerRequired(battel_data.x_coord, battel_data.y_coord)) {
        alert_box.confirmMessage("لا توجد لياقة بدنية كافية للبطل");
        return;
    }

    if (!heroAvailableForTask(Caesar.CurrentHero.Hero.id_hero))
        return alert_box.confirmMessage("لا يمكنك ارسال البطل الى المعركة وهو فى مهمة ");



    $(this).attr("disabled", "disabled");
    var coords = `[${getArabicNumbers(battel_data.x_coord)},${getArabicNumbers(battel_data.y_coord)}]`;
    var task = `تأكيد ${BATTAL_TASKS[battel_data.task].ar_title} ${battel_data.ar_title}`;
    alert_box.confirmDialog(`${task}</br> ${coords}`, function() {

        battelStart();
        $(this).removeAttr("disabled");
    });

});

function isMyBarr(xCoord, yCoord) {
    for (var cityIndex in Caesar.DPlayer.City) {
        var city = Caesar.DPlayer.City[cityIndex];
        for (var buildingIndex in city.Barray) {
            var building = city.Barray[buildingIndex];
            if (building.x_coord == xCoord && building.y_coord == yCoord)
                return true;
        }
    }
    return false;
}


function battelStart() {

    if (Number(Caesar.CurrentHero.Hero.in_city) !== Caesar.Hero.HeroState.HERO_IN_CITY) {
        $('.close-alert').click();
        alert_box.failMessage('لا يمكنك إرسال بطل إلى بعثة وهو خارج المدينة');
        return;
    }
    if (Number(Caesar.CurrentHero.Hero.id_hero) === Number(Caesar['CurrentCity']['City']['console'])) {
        $('.close-alert').click();
        alert_box['failMessage']('لا يمكنك ارسال بطل الى بعثة و هو قنصل');
        return;
    }
    var targetWorldUnit = WorldUnit['getWorldUnit'](battel_data['x_coord'], battel_data['y_coord']);
    if (!Caesar['World']['UnitData']['isPromLvlOk'](targetWorldUnit['ut'])) {
        alert_box['failMessage']('لا يمكنك الهجوم؛ تحقق من استيفاء الشروط');
        return;
    }
    var travelingHeroCount = 0,
        currentHeroCityId = Number(Caesar['CurrentHero']['Hero']['id_city']);
    for (var heroIndex in Caesar['DPlayer']['Heros']) {
        if (Number(Caesar['DPlayer']['Heros'][heroIndex]['Hero']['id_city']) !== currentHeroCityId)
            continue;
        Number(Caesar['DPlayer']['Heros'][heroIndex]['Hero']['in_city']) !== Caesar['Hero']['HeroState']['HERO_IN_CITY'] && travelingHeroCount++;
    }
    var hospitalId = cityHasType(BUILDING_TYPS['HOSPITAL']);
    if (!hospitalId) {
        $('.close-alert')['click'](), alert_box['failMessage']('لا يمكنك ارسال بعثات خارج المدينة حيث لا يوجد بلازا داخل المدينة');
        return;
    }
    var hospitalHeroLimit = Math['min'](Number(Caesar['City']['getCity']()['BuildingLvl'][hospitalId]), 20);
    if (travelingHeroCount >= hospitalHeroLimit) {
        $('.close-alert')['click'](), alert_box['failMessage']('وصل عدد الابطال بالخارج الى الحد الاقصى لا يمكنك ارسال قوات اخرى</br> (يمكنك الانتظار حتى عودة الابطال من الخارج)');
        return;
    }
    if (!Battel['isAttackable'](Caesar['CurrentHero']['Hero']['id_hero'], targetWorldUnit['ut'])) {
        alert_box['failMessage']('لا يمكنك الهجوم بالبطل الحالى! ');
        return;
    }
    if (Number(battel_data['task']) === Caesar['BaseData']['BattelTasks']['BATTEL_TASK_SUPPORT']) {
        Battel['millertySupply'](battel_data['x_coord'], battel_data['y_coord']);
        Caesar['CurrentHero']['Hero']['in_city'] = 0;
        city_profile['refresh_hero_view']();
        return;
    }
    if (isMyBarr(targetWorldUnit['x'], targetWorldUnit['y'])) {
        alert_box['failMessage']('لا يمكنك الهجوم على البرارى الخاصة بك');
        return;
    }
    if (Number(battel_data['task']) === Caesar['BaseData']['BattelTasks']['BATTEL_TASK_JOIN_ATT'] || Number(battel_data['task']) === Caesar['BaseData']['BattelTasks']['BATTEL_TASK_JOIN_DEF']) {
        if (!Battel['checkJoinReq'](battel_data['x_coord'], battel_data['y_coord'])) {
            alert_box['failMessage']('لا يوجد لديك مواد كافية للانضمام');
            return;
        }
        var joiningHeroId = Caesar.CurrentHero.Hero.id_hero;
        $.ajax({
            'url': `https://${WS_HOST}:${WS_PORT}/api/ABattel/joinBattel`,
            'data': {
                'idBattel': battel_data['id_battel'],
                'idHero': joiningHeroId,
                'side': battel_data['side'],
                'token': Caesar.Config.AuthToken,
                'server': Caesar.Config.idServer
            },
            'type': 'POST',
            'success': function(data, textStatus, jqXHR) {
                if (!isJson(data))
                    return Caesar.LBase.Error(data);

                var response = JSON.parse(data);
                if (response.state === 'ok') {
                    $('.close_dialog')['trigger']('click');
                    var joinedHero = Caesar.Hero.getHero(joiningHeroId);
                    joinedHero.Hero.in_city = 0;
                    if (Number.isFinite(Number(response.hero_power))) {
                        joinedHero.Hero.power = Number(response.hero_power);
                        joinedHero.Hero.power_ls = Number(response.hero_power_ls);
                    }
                    $('.close-alert')['trigger']('click');
                    battel_data['type'] = response['unit_type'];
                    battel_data['lvl'] = response['unit_lvl'];
                    Hero['heroAttackProc']();
                    PLAYER_NOTIF['hero_in_battel'] = Number(PLAYER_NOTIF['hero_in_battel']) + 1, city_profile['refresh_hero_view']();
                    var updatedBattle = response['Battel'];
                    if (ws.readyState === 1) {
                        ws.send(JSON.stringify({
                            url: 'Battel/joined',
                            data: { idBattel: Number(battel_data['id_battel']) }
                        }));
                    }

                    var found = false;
                    for (var battleIndex in Caesar['Battel']['Battels']) {
                        if (Number(Caesar['Battel']['Battels'][battleIndex]['id_battel']) === Number(battel_data['id_battel'])) {
                            found = true;
                            Caesar['Battel']['Battels'][battleIndex] = updatedBattle;
                        };
                    }

                    if (!found) {
                        PLAYER_NOTIF['battel_number'] = Number(PLAYER_NOTIF['battel_number']) + 1;
                        if (!Caesar['Battel']['Battels']) {
                            Caesar['Battel']['Battels'] = [];
                        }
                        Caesar['Battel']['Battels']['push'](updatedBattle);
                        Fixed['refreshPlayerNotif']();
                        Battel.afterJoin(battel_data['x_coord'], battel_data['y_coord']);
                    }
                } else if (response['state'] === 'error_1') {
                    alert_box['confirmMessage']('البطل ليس فى المدينة');
                } else if (response['state'] === 'error_2') {
                    alert_box['confirmMessage']('انتهت المعركة لا يمكنك الانضمام');
                } else if (response['state'] === 'error_3') {
                    alert_box['confirmMessage']('لا يمكنك الانضمام للدفاع </br> (وصل عدد المنضمين الى الحد الاقصى)');
                } else if (response['state'] === 'error_5') {
                    alert_box['confirmMessage']('لا يمكنك الدفاع ضد هذا الحلف');
                } else if (response.state == "error_6") {
                    alert_box['confirmMessage'](`متطلبات الإنضمام غير مكتملة`);
                } else if (response.state == "error_7") {
                    alert_box['confirmMessage'](`البطل ليس لديه لياقة بدنية كافية`);
                } else if (response.state == "error_9") {
                    alert_box['confirmMessage'](`وصل عدد الأبطال بالخارج للحد الأقصى`);
                } else if (response.state == "error_8_1") {
                    alert_box['confirmMessage'](`لا يمكنك الإنضمام`);
                } else if (response.state == "error_8_2") {
                    alert_box['confirmMessage'](`لا يمكنك الإنضمام`);
                }
            },
            'error': function(jqXHR, textStatus, errorThrown) {}
        });
    } else {
        if (Number(battel_data['task']) === Caesar['BaseData']['BattelTasks']['BATTEL_TASK_SUPPORT'])
            Caesar.Battel.supportByHero();
        else
            Number(battel_data['task']) === Caesar['BaseData']['BattelTasks']['BATTEL_TASK_HERO_TRANS'] ? Caesar['Battel']['TransHero']() : ws['send'](JSON['stringify']({
                'url': 'Battel/start',
                'data': {
                    'xCoord': battel_data['x_coord'],
                    'yCoord': battel_data['y_coord'],
                    'idHero': Caesar['CurrentHero']['Hero']['id_hero'],
                    'attackTask': battel_data['task']
                }
            }));
    }
}



function getReportTitle(type, lvl, x_coord, y_coord) {

    var Unit = (typeof WorldUnit !== "undefined" && WorldUnit.getWorldUnit) ? WorldUnit.getWorldUnit(x_coord, y_coord) : null;
    var utTitle = "هدف بري";
    if (Unit && Unit.ut !== undefined && typeof Caesar !== "undefined" && Caesar.World && Caesar.World.UnitTypeData && Caesar.World.UnitTypeData[Unit.ut]) {
        utTitle = Caesar.World.UnitTypeData[Unit.ut].Title;
    } else if (typeof Caesar !== "undefined" && Caesar.World && Caesar.World.UnitTypeData && Caesar.World.UnitTypeData[type]) {
        utTitle = Caesar.World.UnitTypeData[type].Title;
    }
    var isSpecial = (Unit && Unit.ut !== undefined && typeof WorldUnit !== "undefined" && (WorldUnit.isArmyCapital(Unit.ut) || WorldUnit.isArena(Unit.ut)));
    if (isSpecial) {
        return `تقرير المعركة على ${utTitle} [${getArabicNumbers(y_coord)} ,${getArabicNumbers(x_coord)}] `;
    } else {
        return `تقرير المعركة على ${utTitle} [${getArabicNumbers(y_coord)} ,${getArabicNumbers(x_coord)}] مستوى ${lvl}`;
    }

}

function getSpyReportTitle(type, lvl, x_coord, y_coord) {
    var Unit = (typeof WorldUnit !== "undefined" && WorldUnit.getWorldUnit) ? WorldUnit.getWorldUnit(x_coord, y_coord) : null;
    var utTitle = "هدف بري";
    if (Unit && Unit.ut !== undefined && typeof Caesar !== "undefined" && Caesar.World && Caesar.World.UnitTypeData && Caesar.World.UnitTypeData[Unit.ut]) {
        utTitle = Caesar.World.UnitTypeData[Unit.ut].Title;
    } else if (typeof Caesar !== "undefined" && Caesar.World && Caesar.World.UnitTypeData && Caesar.World.UnitTypeData[type]) {
        utTitle = Caesar.World.UnitTypeData[type].Title;
    }
    return `تقرير التجسس على ${utTitle} [${(y_coord)} ,${(x_coord)}] مستوى ${(lvl)}`;
}

$(document).on("click", ".battel-con", function() {
    $("#confirm_battel").trigger("click");
});



var Back_heros = new Array();

function playerBattels() {

    return $.ajax({

        url: `${API_URL}/api/ABattelRunning/getBattels`,
        data: {
            token: Caesar.Config.AuthToken,
            server: Caesar.Config.idServer
        },
        type: 'GET',
        success: function(data, textStatus, jqXHR) {


            Caesar.Battel.Battels = JSON.parse(data);

            if ($("#dialg_box").attr("type") === "reports" && Array.isArray(Caesar.Battel.Battels)) { // if opened menu is for reports

                if (Caesar.Battel.Battels.length > 0 && $("#reports_list .selected").length > 0) { // if there selected  battel

                    var headerList = BattelField.getBattelHeaders(Caesar.Battel.Battels, $("#reports_list .selected").attr("id_battel"), true);
                    if ($("#reports_list #AllBattelLists").length > 0) {
                        $("#reports_list #AllBattelLists").html(headerList);
                    } else {
                        $("#reports_list").html(`<div class="th ellipsis">${Translate.Title.TH.Subject[UserLag.language]}</div><div id="AllBattelLists">${headerList}</div>`);
                    }
                    refreshBattleReportListScroll();
                    BattelField.battelField({
                        navBar: NavBar.Report,
                        totalBox: false,
                        id_battel: $("#reports_list .selected").attr("id_battel")
                    }, Caesar.Battel.Battels);
                    //$(".box_content").replaceWith(Reports.dialogBoxcontent_reports($("#reports_list .selected").attr("id_battel")));


                } else if ($("#reports_list").length > 0) {

                    var headerList = BattelField.getBattelHeaders(Caesar.Battel.Battels, 0, true);
                    if ($("#reports_list #AllBattelLists").length > 0) {
                        $("#reports_list #AllBattelLists").html(headerList);
                    } else {
                        $("#reports_list").html(`<div class="th ellipsis">${Translate.Title.TH.Subject[UserLag.language]}</div><div id="AllBattelLists">${headerList}</div>`);
                    }
                    refreshBattleReportListScroll();

                }

            }

        },
        error: function(jqXHR, textStatus, errorThrown) {

        }

    });

}

$(document).on("PlayerReady", "html", function() {
    playerBattels();
});



Caesar.Battel.supportByHero = function(idHero) {
    if (!idHero)
        idHero = Caesar.CurrentHero.Hero.id_hero;

    return $.ajax({
        url: `${API_URL}/api/AWorldUnit/supportByHero`,
        type: 'POST',
        data: {

            xTo: battel_data.x_coord,
            yTo: battel_data.y_coord,
            idHero: idHero,
            token: Caesar.Config.AuthToken,
            server: Caesar.Config.idServer
        },
        success: function(data, textStatus, jqXHR) {
            if (!Caesar.LBase.isJson(data))
                return Caesar.LBase.Error(data);

            var JsonObject = JSON.parse(data);

            if (JsonObject.state === "ok") {

                alert_box.succesMessage("تم ارسال البطل الى البعثة");
                PLAYER_NOTIF.hero_in_battel = Number(PLAYER_NOTIF.hero_in_battel) + 1;
                Fixed.refreshPlayerNotif();
                Caesar.Hero.getHero(idHero).Hero.in_city = Caesar.Hero.HeroState.HERO_IN_BATTEL;
                city_profile.refresh_hero_view();
                $(".nav_icon .close_dialog").click();

            } else if (JsonObject.state === "error_0") {
                alert_box.failMessage("لا تمتلك هذا البطل");
            } else if (JsonObject.state === "error_1") {
                alert_box.failMessage("لا توجد هذة الوحدة");
            } else if (JsonObject.state === "error_2") {
                alert_box.failMessage("البطل ليس فى المدينة");
            } else if (JsonObject.state === "error_3") {
                alert_box.failMessage("لا يمكنك ارسال البطل");
            } else if (JsonObject.state === "error_9") {
                alert_box.failMessage("اكتملت سعة البلازا للأبطال الموجودين خارج المدينة");
            }


        }
    });

};

Caesar.Battel.TransHero = function(idHero) {

    if (!idHero)
        idHero = Caesar.CurrentHero.Hero.id_hero;

    return $.ajax({
        url: `${API_URL}/api/AWorldUnit/transHero`,
        type: 'POST',
        data: {

            xTo: battel_data.x_coord,
            yTo: battel_data.y_coord,
            idHero: idHero,
            token: Caesar.Config.AuthToken,
            server: Caesar.Config.idServer
        },
        success: function(data, textStatus, jqXHR) {

            if (!Caesar.LBase.isJson(data))
                return Caesar.LBase.Error(data);

            var JsonObject = JSON.parse(data);

            if (JsonObject.state === "ok") {
                Caesar.Hero.getHero(idHero).in_city = Caesar.Hero.HeroState.HERO_IN_BATTEL;
                alert_box.succesMessage("تم ارسال البطل الى البعثة");
                PLAYER_NOTIF.hero_in_battel = Number(PLAYER_NOTIF.hero_in_battel) + 1;
                Fixed.refreshPlayerNotif();
                city_profile.refresh_hero_view();
                $(".nav_icon .close_dialog").click();

            } else if (JsonObject.state === "error_0") {
                alert_box.failMessage("لا تمتلك هذا البطل");
            } else if (JsonObject.state === "error_1") {
                alert_box.failMessage("لا توجد هذة الوحدة");
            } else if (JsonObject.state === "error_2") {
                alert_box.failMessage("البطل ليس فى المدينة");
            } else if (JsonObject.state === "error_3") {
                alert_box.failMessage("لا يمكنك ارسال البطل");
            }
        }
    });
};




$(document).on("click", "#REFRESH_BATTEL_DATA", function() {

    var idBattel = parseInt($(this).attr("data-id-battel"));

    if (!idBattel) {

        alert_box.confirmMessage("برجاء اختيار المعركة");

    } else {

        $.ajax({

            url: `https://${WS_HOST}:${WS_PORT}/api/ABattelRuning/refreshBattelData`,
            data: {
                token: Caesar.Config.AuthToken,
                idBattel: idBattel
            },
            type: 'GET',
            beforeSend: function(xhr) {
            },
            success: function(data, textStatus, jqXHR) {
                if (!Caesar.LBase.isJson(data))
                    return Caesar.LBase.Error(data);
                var JsonObject = JSON.parse(data);



                $(".attack-side .joined-num").html(JsonObject.attackNum || 0);
                $(".defense-side .joined-num").html(JsonObject.defenceNum || 0); // refresh defence num
                if (Number(JsonObject.battle_pending) === 1) {
                    $(".right-content .rest-time span").html("المعركة جارية");
                    $("#JOIN_DEFENCE_SIDE, #JOIN_ATTACK_SIDE").prop("disabled", true);
                }

            },
            error: function(jqXHR, textStatus, errorThrown) {



            }

        });


    }

});

Battel = {

    millertySupply: function(x_coord, y_coord) {


        $.ajax({
            url: `${API_URL}/api/AWorldUnit/supportByHero`,
            data: {
                xTo: x_coord,
                yTo: y_coord,
                idHero: Caesar.CurrentHero.Hero.id_hero,
                token: TOKEN,
                server: Caesar.Config.idServer
            },
            type: 'POST',
            beforeSend: function(xhr) {
            },
            success: function(data, textStatus, jqXHR) {
                if (isJson(data)) {

                } else {
                    Caesar.LBase.Error(data);
                }
                $(".close_dialog").click();
                PLAYER_NOTIF.hero_in_battel = Number(PLAYER_NOTIF.hero_in_battel) + 1;
                Fixed.refreshPlayerNotif();

            },
            error: function(jqXHR, textStatus, errorThrown) {

            }
        });

    },

    afterFininsh: function(Battel) {
        if (!Battel || !Battel.Battel) {
            console.error("[WebSocket] Invalid battle reward payload", Battel);
            return;
        }
        Battel.Player = Battel.Player || {};
        Battel.ItemPrize = Array.isArray(Battel.ItemPrize) ? Battel.ItemPrize : [];

        var hero_dialog = $("#dialg_box[type='hero'] .hero-profile");




        if (hero_dialog.length > 0) {
            hero_dialog.replaceWith(army.middle_content(Caesar.CurrentHero));
        }

        for (var iii in Battel.ItemPrize) {

            Matrial.givePlayer(Battel.ItemPrize[iii].Item, Battel.ItemPrize[iii].amount);

        }
        if (Caesar.DPlayer && Caesar.DPlayer.Player) {
            Caesar.DPlayer.Player.honor = (Number(Caesar.DPlayer.Player.honor) || 0) + (Number(Battel.Player.Honor) || 0);
            Player_profile.refresh_view();
        }


        if (Number(Battel.Battel.task) === Caesar.BaseData.BattelTasks.BATTEL_TASK_DOMINATE) {
            Caesar.City.getCityBarray();
        }

        if (Number(Battel['Battel']['task']) === Caesar['BaseData']['BattelTasks']['BATTEL_TASK_CHALLANGE']) {
            if (Battel['Battel']['id_player'] == Caesar['DPlayer']['Player']['id_player']) {
                alert_box['systemChatMessage']('النتيجة ' + (Battel['sideWin'] == Caesar['BaseData']['BattelSides']['SideAttack'] ? 'فوز' : 'خسارة'));
                Caesar['ArenaChallange']['Arena']['Arena']['lastAttackTime'] = Math['floor'](Date['now']() / 1000);
            }
            Caesar['ArenaChallange']['getFightList']()['done'](function() {
                Caesar['ArenaChallange']['ArenaField']();
            });
        }


    }
};

Battel.checkJoinReq = function(x_coord, y_coord) {

    var unit = WorldUnit.getWorldUnit(x_coord, y_coord);


    for (var iii in Caesar.World.UnitTypeData[unit.ut].JoinReq) {

        if (Matrial.getPlayerAmount(Caesar.World.UnitTypeData[unit.ut].JoinReq[iii].Item) < Caesar.World.UnitTypeData[unit.ut].JoinReq[iii].amount) {
            return false;
        }

    }



    return true;

};



Battel.afterJoin = function(x_coord, y_coord) {

    var unit = WorldUnit.getWorldUnit(x_coord, y_coord);



    for (var iii in Caesar.World.UnitTypeData[unit.ut].JoinReq) {

        Matrial.takeFrom(Caesar.World.UnitTypeData[unit.ut].JoinReq[iii].Item, Caesar.World.UnitTypeData[unit.ut].JoinReq[iii].amount);

    }
    return true;

};

Battel.isAttackable = function(idHero, type) {


    if (WorldUnit.isArmyCapital(type)) {
        return Battel.heroArmiesAre(idHero, Caesar.World.UnitTypeData[type].ArmyReq);
    }


    return true;
};

Battel.heroArmiesAre = function(idHero, armyType) {

    var hero = getHeroById(idHero);

    armyType = Number(armyType);

    if (Number(hero.Army.f_1_type) > 0 && Number(hero.Army.f_1_type) !== armyType)
        return false;
    if (Number(hero.Army.f_2_type) > 0 && Number(hero.Army.f_2_type) !== armyType)
        return false;
    if (Number(hero.Army.f_3_type) > 0 && Number(hero.Army.f_3_type) !== armyType)
        return false;

    if (Number(hero.Army.b_1_type) > 0 && Number(hero.Army.b_1_type) !== armyType)
        return false;
    if (Number(hero.Army.b_2_type) > 0 && Number(hero.Army.b_2_type) !== armyType)
        return false;
    if (Number(hero.Army.b_3_type) > 0 && Number(hero.Army.b_3_type) !== armyType)
        return false;


    return true;
};
var guild_Detail;

function showInVitedMembers() {

    $.ajax({

        url: `${API_URL}/api/AGuild/getGuildInvReq`,
        data: {
            token: Caesar.Config.AuthToken,
            server: Caesar.Config.idServer

        },
        type: 'GET',
        success: function(data, textStatus, jqXHR) {

            if (!Caesar.LBase.isJson(data))
                return Caesar.LBase.Error(data);


            var json_data = JSON.parse(data);
            Caesar.Guild.Requests = json_data.GuildReq;
            Caesar.Guild.Invetaions = json_data.GuildInv;
            var total_inv_list = "";
            var total_req_list = "";

            for (var index in Caesar.Guild.Invetaions) {

                var Inv = Caesar.Guild.Invetaions[index];
                total_inv_list += ` <li data-id-player="${Inv.id_player}" data-player-name="${Inv.name}"> 
                                    <div class="pull-L">
                                        <img src="${Caesar.BaseData.HeroAvatar[Inv.avatar]}">
                                    </div>
                                    <h1 class="pull-L">${Inv.name}</h1>
                                    <div class="select-button">
                                        <button class="show-player-profile full-btn full-btn-1x ellipsis pull-R" data-id-player="${Inv.id_player}">${Translate.Button.MenuList.View[UserLag.language]}</button>
                                        <button class="full-btn full-btn-1x pull-L cansel-inv-action ellipsis" ${parseInt(Caesar.DPlayer.GuildData.rank) < 4 ? "disabled" : ""}>${Translate.Button.General.Cancel[UserLag.language]}</button>
                                        
                                    </div>
                                </li>`;

            }
            $("#AFTER-AJAX-invited-mem").html(total_inv_list);
            $("#AFTER-AJAX-invited-mem").niceScroll(SCROLL_BAR_PROP);




            for (var index in Caesar.Guild.Requests) {

                var Req = Caesar.Guild.Requests[index];
                total_req_list += ` <li data-id-player="${Req.id_player}" data-player-name="${Req.name}"> 
                                    <div class="pull-L">
                                        <img src="${Caesar.BaseData.HeroAvatar[Req.avatar]}">
                                    </div>
                                    <h1 class="pull-L">${Req.name}</h1>
                                    <div class="select-button">
                                        <button class="show-player-profile full-btn  full-btn-1x  full-btn-1x pull-R" data-id-player="${Req.id_player}">${Translate.Button.MenuList.View[UserLag.language]}</button>
                
                                        
                                        <button class="full-btn full-btn-1x pull-L select-req-action ellipsis" ${parseInt(Caesar.DPlayer.GuildData.rank) < Guild.RANK_DATA.MENSTER ? "disabled" : ""}>اختيار</button>
                                        
                                        <div class="drop-down-li">
                                            ${parseInt(Caesar.DPlayer.GuildData.rank) >= Guild.RANK_DATA.MENSTER ? `<div class="accept-guild-req">قبول</div>` : ""}
                                            ${parseInt(Caesar.DPlayer.GuildData.rank) >= Guild.RANK_DATA.DEPUTY ? ` <div class="cansel-guild-req">الغاء</div>` : ""}
                                        </div>
                                    </div>
                                </li>`;

            }

            $("#AFTER-AJAX-join-req-mem").html(total_req_list);
            $("#AFTER-AJAX-join-req-mem").niceScroll(SCROLL_BAR_PROP);



        },
        error: function(jqXHR, textStatus, errorThrown) {

        }

    });

}

$(document).on("click", ".select-req-action , .guild-mem-action-for_admins", function() {

    $(".drop-down-li").hide(function() {
        $(this).removeClass("active");
    });

    if (!$(this).next(".drop-down-li").hasClass("active")) {

        $(this).next(".drop-down-li").slideDown(function() {
            $(this).addClass("active");
        });

    } else {

        $(this).next(".drop-down-li").hide(function() {
            $(this).removeClass("active");
        });


    }

});



/*
 *   accept guild reqest buy guild admin 
 */
$(document).on("click", ".accept-guild-req", function() {

    var id_player = $(this).parents("li").attr("data-id-player");
    var self_ = $(this).parents("li");

    $.ajax({

        url: `https://${WS_HOST}:${WS_PORT}/api/AGuildInvReq/acceptGuildReq`,
        data: {
            idPlayerToAccept: id_player,
            token: Caesar.Config.AuthToken,
            server: Caesar.Config.idServer

        },
        type: 'POST',
        beforeSend: function(xhr) {},
        success: function(data, textStatus, jqXHR) {

            if (!Caesar.LBase.isJson(data))
                return Caesar.LBase.Error(data);
            var JsonObject = JSON.parse(data);

            if (JsonObject.state === "ok") {

                alert_box.succesMessage("تم اضافة الملك بنجاح");
                self_.remove();

                Guild.getGuildData().done(function() {
                    $("#dialg_box .left-nav li[head_title='g_relation']").click();
                });

            } else if (JsonObject.state == "error_0") {
                alert_box.failMessage("اللاعب منضم فى حلف بالفعل");
            } else if (JsonObject.state == "error_1") {
                alert_box.failMessage("لست منضم فى أى حلف");
            } else if (JsonObject.state == "error_2") {
                alert_box.failMessage("رتبتك فى الحلف لا تسمح");
            } else if (JsonObject.state == "error_3") {
                alert_box.failMessage("طلب الانضمام ليس لهذا الحلف");
            }

        },
        error: function(jqXHR, textStatus, errorThrown) {

        }

    });
});
/*
 *   cansel guild reqest buy guild member 
 */
$(document).on("click", ".cansel-guild-req", function() {

    var id_player = $(this).parents("li").attr("data-id-player");
    var self_ = $(this).parents("li");

    $.ajax({

        url: `https://${WS_HOST}:${WS_PORT}/api/AGuildInvReq/rejectGuildJoinReq`,
        data: {
            idPlayerToAccept: id_player,
            token: Caesar.Config.AuthToken,
            server: Caesar.Config.idServer

        },
        type: 'POST',
        success: function(data, textStatus, jqXHR) {

            if (!Caesar.LBase.isJson(data))
                return Caesar.LBase.Error(data);
            var JsonObject = JSON.parse(data);

            if (JsonObject.state === "ok") {

                alert_box.succesMessage("تم الغاء الطلب بنجاح");
                self_.remove();
                Guild.getGuildData().done(function() {
                    $("#dialg_box .left-nav li[head_title='g_relation']").click();
                });


            } else if (JsonObject.state == "error_0") {
                alert_box.failMessage("اللاعب منضم فى حلف بالفعل");
            } else if (JsonObject.state == "error_1") {
                alert_box.failMessage("لست منضم فى أى حلف");
            } else if (JsonObject.state == "error_2") {
                alert_box.failMessage("رتبتك فى الحلف لا تسمح");
            } else if (JsonObject.state == "error_3") {
                alert_box.failMessage("طلب الانضمام ليس لهذا الحلف");
            }

        },
        error: function(jqXHR, textStatus, errorThrown) {

        }

    });
});


/*
 *   cansel guild inv buy guild admin 
 */
$(document).on("click", ".cansel-inv-action", function() {

    var id_player = $(this).parents("li").attr("data-id-player");
    var self_ = $(this).parents("li");

    $.ajax({

        url: `https://${WS_HOST}:${WS_PORT}/api/AGuildInvReq/cancelGuildInv`,
        data: {
            idPlayerToInvite: id_player,
            token: Caesar.Config.AuthToken,
            server: Caesar.Config.idServer

        },
        type: 'POST',
        success: function(data, textStatus, jqXHR) {

            if (!Caesar.LBase.isJson(data))
                return Caesar.LBase.Error(data);

            var jsonObject = JSON.parse(data);

            if (jsonObject.state === "ok") {

                alert_box.succesMessage("تم الغاء الطلب بنجاح");
                self_.remove();
                showInVitedMembers();

            } else if (jsonObject.state == "error_0")
                alert_box.failMessage("لست عضو فى أى حلف");
            else if (jsonObject.state == "error_1")
                alert_box.failMessage("رتبتك فى الحلف لا تسمح");

        },
        error: function(jqXHR, textStatus, errorThrown) {

        }

    });
});


/*
 * 
 * if  the user have now guild he can show all list of guilds
 * this button to show   the all list 
 * 
 */
$(document).on("click", "#show_avail_guild", function() {


    var content = menu_bar.dialogBoxcontent_Ranks(true);
    var dialog_box = menu_bar.dialogBox(Translate.Title.MenuList.Ranking[UserLag.language], NavBar.Ranking, content, 0, "centered-left-nav left-nav-up");
    if ($("#dialg_box").length > 0) {
        $("#dialg_box").animate({
            top: "-800px"
        }, 200, "linear", function() {
            $(this).remove();
            $("body").append(dialog_box);
            menu_bar.getContentForRanks(Caesar.Rank.RankFor.Guild, 0);
            $("#dialg_box").attr("type", "messages");
            $("#dialg_box").animate({
                top: "125"
            }, 200);

        });
    } else {
        $("body").append(dialog_box);
        menu_bar.getContentForRanks(Caesar.Rank.RankFor.Guild, 0);
        $("#dialg_box").attr("type", "messages");
        $("#dialg_box").animate({
            top: "125"
        }, 200);

    }

    $("#select_from").remove();
});



/*
 * 
 * @type type
 *   when  one result is clicked in  ranks
 *   
 *   
 */
$(document).on("click", ".show-guild-prev", function() {

    var id_guild = Number($(this).attr("data-id-guild"));
    if (!Number.isSafeInteger(id_guild) || id_guild <= 0) return;


    $.ajax({

        url: "api/guild.php",
        data: {

            GET_GUILD_DETAIL: true,
            id_guild: id_guild,
            id_player: ID_PLAYER,
            token: TOKEN

        },

        beforeSend: function(xhr) {

        },
        success: function(data, textStatus, jqXHR) {

            if (isJson(data)) {
                var json_data = typeof data === "string" ? JSON.parse(data) : data;
            } else {
                Caesar.LBase.Error(data);
                return;
            }

            var over_layer = `  <div id="over_lay">
                                    <div id="select_from">
                                        <div class="head_bar">
                                            <img src="images/style/head_bar.png" class="banner">
                                            <div class="title">${Translate.Button.Chat.League[UserLag.language]}</div>
                                            <img class="close close_use_menu" src="images/btns/close_b.png">
                                        </div>
                                        <p style="clear: both"></p>
                                        <div id="rank-review">
                                            <div class="upper" style="height: 185px;">
                                                <div class="table flex">
                                                    <div class="left">
                                                        <img src="images/style/bottom-${json_data.slog_btm}.png" style="position: absolute">
                                                        <img src="images/style/central-${json_data.slog_cnt}.png" style="position: absolute">
                                                        <img src="images/style/top-${json_data.slog_top}.png" style="position: absolute">
                                                    </div>
                                                    <div class="right">
                                                        <div class="t-r">
                                                            <label>${json_data.p_name}</label>
                                                            <label>: المدير</label>
                                                        </div>
                                                        <div class="t-r">
                                                            <label>${getArabicNumbers(json_data.rank_g)}</label>
                                                            <label>: تصنيف</label>
                                                        </div>
                                                        <div class="t-r">
                                                            <label>${getArabicNumbers(json_data.mem_num)}</label>
                                                            <label>: الاعضاء</label>
                                                        </div>
                                                        <div class="t-r">
                                                            <label>${getArabicNumbers(json_data.lvl)}</label>
                                                            <label>: مستوى</label>
                                                        </div>
                                                        <div class="t-r">
                                                            <label>${getArabicNumbers(json_data.prestige)}</label>
                                                            <label>: برستيج</label>
                                                        </div>
                                                        <div class="t-r">
                                                            <label>${getArabicNumbers(json_data.honor)}</label>
                                                            <label>: شرف</label>
                                                        </div>
                                                    </div>
                                                </div>
                                                <table>
                                                    <tbody>

                                                        <tr>
                                                            <td colspan="3" style="text-align: center; line-height: 34px;">
                                                                <h1 style="background-image: url(&quot;images/background/profile_name.png&quot;);
                                                                    background-size: 75% 100%;
                                                                    background-repeat: no-repeat;
                                                                    background-position: center;"> ${escapeHtml(json_data.name)}</h1>
                                                            </td>
                                                        </tr>
                                                    </tbody>
                                                </table>
                                            </div>
                                            <div class="down">
                                                <div class="th ellipsis">${Translate.Title.TH.Intro[UserLag.language]}</div>
                                                <p>
                                                    ${json_data.word || "لا توجد مقدمة"}
                                                </p>
                                                ${!Caesar.DPlayer.GuildData || !Caesar.DPlayer.GuildData.id_guild ? `<div id="send-guild-req" >
                                                                                    <button class="full-btn full-btn-2x" data-id-guild="${json_data.id_guild}">ارسال دعوة انضمام</button>
                                                                                </div>` : ""}
                                            </div>
                                        </div>
                                    </div>
                                </div>`;

            $("body").append(over_layer);
        },
        error: function(jqXHR, textStatus, errorThrown) {

        }


    });

});



