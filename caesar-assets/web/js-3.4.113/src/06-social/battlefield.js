const BattelFieldNavBar = [{
    "txt": "أرض المعركة",
    "title": "battelField"
}];

var BattelField = {};
BattelField.SIDE_ATTACK = 1;
BattelField.SIDE_DEFENCE = 0;

BattelField.battelList = [];

BattelField.battelField = function(battel, currentBattels) {

    var list = BattelField.getBattelHeaders(BattelField.battelList, battel.id_battel, false);

    var selectedBattel;

    if (!currentBattels) {

        BattelField
            .getBattelForWorldUnit(battel.x_coord, battel.y_coord)
            .done(function(data) {

                if (!isJson(data)) {
                    Caesar.LBase.Error(data);
                    return;
                }


                BattelField.addToWatchList(battel.x_coord, battel.y_coord);

                list = "";

                list = BattelField.getBattelHeaders(BattelField.battelList, 0, false);

                selectedBattel = BattelField.battelList.length > 0 ? BattelField.battelList[0] : undefined;

                BattelField.battelModel(selectedBattel, list);

            });

    } else if ($.isArray(currentBattels)) {

        selectedBattel = currentBattels.find(function(currentBattel) {
            return Number(currentBattel.id_battel) === Number(battel.id_battel);
        });
        if (!selectedBattel && currentBattels.length > 0) {
            selectedBattel = currentBattels[0];
        }

        list = "";
        list += this.getBattelHeaders(currentBattels, battel.id_battel, true);

    }





    if (battel.totalBox) {

        var box = menu_bar.dialogBox(Translate.Title.MenuList.Report[UserLag.language], battel.navBar, `<div class="box_content"></div>`, 0, "centered-left-nav");

        dialogBoxShow(box, function() {

            $("#dialg_box").attr("data-box-for", "battelField");
            $("#dialg_box").attr("data-x-coord", battel.x_coord);
            $("#dialg_box").attr("data-y-coord", battel.y_coord);
            BattelField.battelModel(selectedBattel, list);

        });
    }

    this.battelModel(selectedBattel, list);


};

function refreshBattleReportListScroll() {
    var reportsList = $("#reports_list");
    var element = reportsList[0];

    if (!element) return;

    var currentScroll = reportsList.getNiceScroll(0);
    if (currentScroll) currentScroll.remove();

    var hasBattels = typeof reportsList.find === "function"
        ? reportsList.find(".has_battel").length > 0
        : true;

    if (hasBattels && element.scrollHeight > element.clientHeight) {
        reportsList.niceScroll(SCROLL_BAR_PROP);
    }
}

BattelField.battelModel = function(battel, list) {


    var leftTime = ""; // الوقت المتبقى
    var startTime = ""; //
    var defenceTitle = "";
    var attackTitle = "";
    var idBattel = "";
    var x_coord = "";
    var y_coord = "";
    var defenceNum = "";
    var attackNum = "";
    var hasBattel = false;

    if (typeof battel === "object") {

        var timeEnd = Number(battel.time_end || battel.time_arrive);
        var d = new Date(battel.time_start * 1000);
        if (Number.isFinite(timeEnd) && timeEnd > 0) {
            leftTime = `<span class="time_counter battle-panel-arrival-counter" time-end="${timeEnd}">${changeTimeFormat(timeEnd - (Date.now() / 1000))}</span>`;
        }
        startTime = `<span>${(d.getHours() > 12 ? d.getHours() - 12 : d.getHours())+':'+d.getMinutes()+' '+(d.getHours() >= 12 ? "PM" : "AM")}</span>`; //
        x_coord = battel.x_coord;
        y_coord = battel.y_coord;
        idBattel = battel.id_battel;
        attackTitle = battel.CityName;
        var targetUnit = WorldUnit.getWorldUnit(x_coord, y_coord);
        var targetUnitType = Number(targetUnit && targetUnit.ut);
        var targetUnitData = Caesar.World.UnitTypeData[targetUnitType];
        var targetUnitLevel = Number(targetUnit && targetUnit.l);
        if (targetUnitData && targetUnitData.lvlChange) {
            defenceTitle = targetUnitData.Title;
        } else if (targetUnitType >= 1 && targetUnitType <= 59
            && Number.isSafeInteger(targetUnitLevel) && targetUnitLevel > 0) {
            defenceTitle = `${targetUnitData.Title} مستوى ${targetUnitLevel}`;
        } else {
            defenceTitle = WorldUtil.tooltipHeader(x_coord, y_coord);
        }
        attackNum = Number(battel.attackNum) || 0;
        defenceNum = Number(battel.defenceNum) || 0;
        hasBattel = true;
    }


    var battelList = `<div class="box_content for_report">
                        <div class="left-content " id="reports_list">
                            <div class="th ellipsis">${Translate.Title.TH.Subject[UserLag.language]}</div>
                            <div id="AllBattelLists">
                                ${list}
                            </div>
                        </div>
                        <div class="right-content ">
                            <div class="rest-time">
                                <h6> الوقت المتبقى: </h6>
                                <span>
                                    ${leftTime}
                                </span>
                            </div>
                            <div class="report_state">
                                <div class="defense-side">
                                    <div class="banner-red">
                                        ${defenceTitle}
                                    </div>
                                    <div class="image">
                                        <div class="wrapper">
                                            <div class="bg-image" style="background-image:url(images/style/defense.png) ; "></div>
                                        </div>

                                        <div class="joined-num">${defenceNum}</div>
                                    </div>
                                    <button class="full-btn btn-green-2x" id="JOIN_DEFENCE_SIDE" 
                                        data-id-battel="${idBattel}" 
                                        data-x_coord="${x_coord}" data-y_coord="${y_coord}" 
                                        data-title="" ${!hasBattel ? 'disabled="disabled"' : ""}>
                                       ${Translate.Button.General.JoinDefence[UserLag.language]}
                                    </button>
                                </div>
                                <div class="attack-side">
                                    <div class="banner-red">
                                        ${attackTitle}
                                    </div>
                                    <div class="image">
                                        <div class="wrapper">
                                            <div class="bg-image" style="background-image:url(images/style/attack.png); "></div>
                                        </div>
                                        <div class="joined-num">${attackNum}</div>
                                    </div>
                                    <button class="full-btn btn-red-2x" id="JOIN_ATTACK_SIDE" data-id-battel="${idBattel}" 
                                        data-x_coord="${x_coord}" data-y_coord="${y_coord}" 
                                        data-title="" ${!hasBattel ? 'disabled="disabled"' : ""}>
                                        ${Translate.Button.General.JoinAttack[UserLag.language]}
                                    </button>
                                </div>
                            </div>
                            <div class="down_report">
                                <div class="reload">
                                    <button class="full-btn  btn-yellow-2x ellipsis">
                                        ${Translate.Button.MenuList.Intelligence[UserLag.language]}
                                    </button>
                                    <button class="full-btn  btn-yellow-2x ellipsis" id="REFRESH_BATTEL_DATA" data-id-battel="">
                                        ${Translate.Button.MenuList.RefreshHero[UserLag.language]} 
                                    </button>
                                </div>
                                <div class="time_start">
                                    وقت البدء: ${startTime}

                                </div>
                            </div>
                        </div>
                    </div>`;
    $(".box_content").replaceWith(battelList);

    if ($("#reports_list .selected").length < 1) {
        $("#reports_list .has_battel:first").addClass("selected");
    }

    refreshBattleReportListScroll();
};



BattelField.getBattelHeaders = function(battels, selectedBattelId, myBattels) {

    if (!Array.isArray(battels) || battels.length === 0) {
        return "";
    }

    var list = "";

    for (var iii = 0; iii < battels.length; iii++) {

        if (battels[iii]) {
            list += `
                        <div class="tr has_battel ${Number(selectedBattelId) === Number(battels[iii].id_battel) ? "selected" : ""}" 
                            data-id-battel="${battels[iii].id_battel}" data-my-battel="${myBattels}" >
                                        ${Number(battels[iii].battle_pending) === 1 ? "معركة جارية" : `قام الملك ${battels[iii].PlayerName} بانشاء معركة`} على ( ${getArabicNumbers(battels[iii].y_coord)} , ${getArabicNumbers(battels[iii].x_coord)}) من المدينة ${battels[iii].CityName}
                                    </div>`;
        }

    }

    return list;

};



BattelField.getBattelForWorldUnit = function(x_coord, y_coord) {

    return $.ajax({

        url: `${API_URL}/api/ABattelRunning/getUnitBattel`,
        data: {
            xCoord: x_coord,
            yCoord: y_coord,
            token: Caesar.Config.AuthToken,
            server: Caesar.Config.idServer
        },
        type: 'GET',
        beforeSend: function(xhr) {

        },
        success: function(data, textStatus, jqXHR) {

            if (!Caesar.LBase.isJson(data))
                return Caesar.LBase.Error(data);

            var jsonData = JSON.parse(data);

            BattelField.battelList = jsonData;


        },
        error: function(jqXHR, textStatus, errorThrown) {

        }

    });

};



$(document).on("click", "#AllBattelLists .has_battel", function() {


    var idBattel = Number($(this).attr("data-id-battel"));
    var myBattel = isJson($(this).attr("data-my-battel")) ? JSON.parse($(this).attr("data-my-battel")) : false;

    var battelList = [];

    if (myBattel)
        battelList = Caesar.Battel.Battels;
    else
        battelList = BattelField.battelList;

    var selectedBattel;



    for (var iii in battelList) {

        if (Number(battelList[iii].id_battel) === idBattel) {
            selectedBattel = battelList[iii];
        }

    }

    var list = BattelField.getBattelHeaders(battelList, selectedBattel.id_battel, myBattel);
    BattelField.battelModel(selectedBattel, list);

});



BattelField.addToWatchList = function(x_coord, y_coord) {
    return;
    ws.send(
        JSON.stringify({
            url: "WS_BattelWatchList/addPlayer",
            data: {
                id_player: ID_PLAYER,
                x_coord: x_coord,
                y_coord: y_coord,
                token: TOKEN
            }

        })
    );

};

BattelField.removeFromWatchList = function(x_coord, y_coord) {
};

BattelField.getBattel = function(id_battel) {



    for (var iii in Caesar.Battel.Battels) {
        if (Number(Caesar.Battel.Battels[iii].id_battel) === Number(id_battel)) {

            return Caesar.Battel.Battels[iii];

        }
    }

    for (var iii in this.battelList) {
        if (Number(this.battelList[iii].id_battel) === Number(id_battel)) {

            return this.battelList[iii];

        }
    }
    return null;
};
