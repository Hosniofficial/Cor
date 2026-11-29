var campDB = {



    showDialogBox: function(x_coord, y_coord) {

        var unit = WorldUnit.getWorldUnit(x_coord, y_coord);
        var typeData = unit && unit.ut !== undefined && Caesar.World.UnitTypeData
            ? Caesar.World.UnitTypeData[unit.ut]
            : null;
        if (!unit || unit.l === undefined || unit.l === null || !typeData || typeof typeData.Title !== "string") {
            alert_box.failMessage("بيانات الوحدة غير متاحة حاليا، أعد المحاولة");
            return;
        }

        var lvl = unit.l;
        var type = unit.ut;
        var now_date = new Date();



        var box = ` <div id="dialg_box" class="world" style="top: -500px;">
                        <div class="head_bar">
                            <img src="images/style/head_bar.png">
                            <div class="title">${Caesar.World.UnitTypeData[type].Title}</div>
                        </div>
                        <div class="nav_bar">
                            <div class="right-nav">
                                <div class="nav_icon">
                                    <img class="close_dialog" src="images/btns/close_b.png">
                                </div>
                            </div>   
                        </div>
                        <div class="box_content camps">
                            ${this.left_content(x_coord , y_coord)}
                            <div class="right-content  camps">
                                ${this.overview(x_coord , y_coord)}
                                <div class="th ellipsis">
                                    استخبارات المدينة
                                </div>
                                <div id="lvlChangableUnit">
                                    ${this.armyContainer(x_coord, y_coord)}
                                </div>
                            </div>
                            <div id="camp-panal-equip-row" class="footer camp-equip flex"></div>
                        </div>
                    </div>`;

        if ($("#dialg_box").length > 0) {
            $("#dialg_box").remove();
        }
        $("body").append(box);
        $("#dialg_box").animate({
            top: "150px"
        }, 200);
        campDB.equipRow([]);
    },

    armyContainer: function(x_coord, y_coord, armyData) {

        var unit = WorldUnit.getWorldUnit(x_coord, y_coord);
        if (!unit || unit.l === undefined || unit.l === null || unit.ut === undefined || unit.ut === null
            || !Caesar.World.UnitTypeData || !Caesar.World.UnitTypeData[unit.ut]) {
            return `<div class="camp-data">بيانات الوحدة غير متاحة حاليا</div>`;
        }

        var lvl = unit.l;
        var type = unit.ut;
        var uTypeData = (Caesar.World.UnitTypeData && Caesar.World.UnitTypeData[type]) ? Caesar.World.UnitTypeData[type] : {};
        if (uTypeData.lvlChange && !unit._lvlRefreshed && !armyData) {
            return `<div class="camp-data">
                        <div style="display: flex; align-items: center; justify-content: center; min-height: 160px; flex-direction: column; color: #5e341b; font-size: 13.5px; font-weight: bold;">
                            <img src="images/style/wait.png" style="width: 24px; height: 24px; margin-bottom: 8px;"/>
                            <span>جارِ تحميل مستوى المعسكر وبيانات الجيوش...</span>
                        </div>
                    </div>`;
        }
        if (armyData) {
            unit._lvlRefreshed = true;
        }

        var armyAmount = function(armyType) {
            if (armyData && armyData[armyType] !== undefined) {
                return Number(armyData[armyType]) || 0;
            }
            return campDB.getArmyAmountForUnit(type, lvl, armyType);
        };


        if (WorldUnit.isArmyCapital(type) ||
            WorldUnit.isArenaChallange(type) ||
            WorldUnit.isArenaDeath(type) ||
            WorldUnit.isQueenCity(type)
        ) {
            WorldUnit.WorldUnitRank(x_coord, y_coord);
            return `<div class="unit-with-rank" data-world-x="${x_coord}" data-world-y="${y_coord}">
                        <div class="army-col">
                            <ul>
                                <li>
                                    <div class="image" style="background-image: url(images/tech/soldier_3.jpg)"></div>
                                </li>
                            </ul>
                        </div>
                        <div class="rank-list">
                          
                            <div class="inner_nav">
                                <div class="td_1 font-2" style="width:20%">التصنيف</div>
                                <div class="td_1 font-2" style="width: 30%">الملك</div>
                                <div class="td_1 font-2" style="width: 30%">${Translate.Button.Chat.League[UserLag.language]}</div>
                                <div class="td_1 font-2" style="width: 20%">المدة</div>
                            </div>
                            <div class="tr">
                                <div class="td_1" style="width: 20%">
                                    <div class="rank-image" style="background-image: url(images/number/1st.png)"></div>
                                </div>
                                <div class="td_1" style="width: 30%"></div>
                                <div class="td_1" style="width: 30%"></div>
                                <div class="td_1 rtl font-2"  style="width: 20%"></div>
                            </div>
                            <div class="tr">
                                <div class="td_1" style="width: 20%">
                                    <div class="rank-image" style="background-image: url(images/number/2nd.png)"></div>
                                </div>
                                <div class="td_1" style="width: 30%"></div>
                                <div class="td_1" style="width: 30%"></div>
                                <div class="td_1 rtl font-2"  style="width: 20%"></div>
                            </div>
                            <div class="tr">
                                <div class="td_1"  style="width: 20%">
                                    <div class="rank-image" style="background-image: url(images/number/3rd.png)"></div>
                                </div>
                                <div class="td_1" style="width: 30%"></div>
                                <div class="td_1" style="width: 30%"></div>
                                <div class="td_1 rtl font-2"  style="width: 20%"></div>
                            </div>
                            <div class="tr">
                                <div class="td_1" style="width: 20%">
                                    <div class="rank-image" style="background-image: url(images/number/4th.png)"></div>
                                </div>
                                <div class="td_1" style="width: 30%"></div>
                                <div class="td_1" style="width: 30%"></div>
                                <div class="td_1 rtl font-2"  style="width: 20%"></div>
                            </div>
                            <div class="tr">
                                <div class="td_1" style="width: 20%">
                                    <div class="rank-image" style="background-image: url(images/number/5th.png)"></div>
                                </div>
                                <div class="td_1" style="width: 30%"></div>
                                <div class="td_1" style="width: 30%"></div>
                                <div class="td_1 rtl font-2"  style="width: 20%"></div>
                            </div>
                        </div>
                    </div>`;
        } else if (WorldUnit.isRepelCastle(type)) {
            WorldUnit.WorldUnitRank(x_coord, y_coord);
            campDB.getQueAttackList(x_coord, y_coord);
            return `<div class="unit-with-rank" data-world-x="${x_coord}" data-world-y="${y_coord}">
                        <div class="rank-list">
                            <div class="inner_nav">
                                <div class="td_1 font-2" style="width: 40%">${Translate.Button.Chat.League[UserLag.language]}</div>
                                <div class="td_1 font-2" style="width: 30%">وقت البدء</div>
                                <div class="td_1 font-2" style="width: 30%">وقت الانتهاء</div>
                            </div>
                            <div class="tr">
                                <div class="td_1" style="width: 40%"></div>
                                <div class="td_1" style="width: 30%"></div>
                                <div class="td_1 rtl font-2"  style="width: 20%"></div>
                                <div class="td_1 rtl font-2"  style="width: 20%"></div>
                            </div>
                            <div class="tr">
                                <div class="td_1" style="width: 20%">
                                </div>
                                <div class="td_1" style="width: 40%"></div>
                                <div class="td_1 rtl font-2"  style="width: 30%"></div>
                            </div>
                            <div class="tr">
                                <div class="td_1"  style="width: 30%">
                                </div>
                                <div class="td_1" style="width: 40%"></div>
                                <div class="td_1 rtl font-2"  style="width: 30%"></div>
                            </div>
                            <div class="tr">
                                <div class="td_1" style="width: 30%">
                                </div>
                                <div class="td_1" style="width: 40%"></div>
                                <div class="td_1 rtl font-2"  style="width: 30%"></div>
                            </div>
                            <div class="tr">
                                <div class="td_1" style="width: 30%">
                                </div>
                                <div class="td_1" style="width: 40%"></div>
                                <div class="td_1 rtl font-2"  style="width: 30%"></div>
                            </div>
                        </div>
                    </div>`;
        } else if (WorldUnit.isArenaGuild(type)) {
            WorldUnit.WorldUnitRank(x_coord, y_coord);
            return `<div class="unit-with-rank" data-world-x="${x_coord}" data-world-y="${y_coord}">
                        <div class="army-col">
                            <ul>
                                <li>
                                    <div class="image" style="background-image: url(images/tech/soldier_3.jpg)"></div>
                                </li>
                            </ul>
                        </div>
                        <div class="rank-list">
                          
                            <div class="inner_nav">
                                <div class="td_1 font-2" style="width: 30%">التصنيف</div>
                                <div class="td_1 font-2" style="width: 40%">${Translate.Button.Chat.League[UserLag.language]}</div>
                                <div class="td_1 font-2" style="width: 30%">المدة</div>
                            </div>
                            <div class="tr">
                                <div class="td_1" style="width: 30%">
                                    <div class="rank-image" style="background-image: url(images/number/1st.png)"></div>
                                </div>
                                <div class="td_1" style="width: 40%"></div>
                                <div class="td_1 rtl font-2"  style="width: 30%"></div>
                            </div>
                            <div class="tr">
                                <div class="td_1" style="width: 30%">
                                    <div class="rank-image" style="background-image: url(images/number/2nd.png)"></div>
                                </div>
                                <div class="td_1" style="width: 40%"></div>
                                <div class="td_1 rtl font-2"  style="width: 30%"></div>
                            </div>
                            <div class="tr">
                                <div class="td_1"  style="width: 30%">
                                    <div class="rank-image" style="background-image: url(images/number/3rd.png)"></div>
                                </div>
                                <div class="td_1" style="width: 40%"></div>
                                <div class="td_1 rtl font-2"  style="width: 30%"></div>
                            </div>
                            <div class="tr">
                                <div class="td_1" style="width: 30%">
                                    <div class="rank-image" style="background-image: url(images/number/4th.png)"></div>
                                </div>
                                <div class="td_1" style="width: 40%"></div>
                                <div class="td_1 rtl font-2"  style="width: 30%"></div>
                            </div>
                            <div class="tr">
                                <div class="td_1" style="width: 30%">
                                    <div class="rank-image" style="background-image: url(images/number/5th.png)"></div>
                                </div>
                                <div class="td_1" style="width: 40%"></div>
                                <div class="td_1 rtl font-2"  style="width: 30%"></div>
                            </div>
                        </div>
                    </div>`;
        }

        var renewTime = null;
        var unitKey = unit.t !== undefined && Caesar.World.UnitData && Caesar.World.UnitData[unit.t]
            ? unit.t
            : unit.ut;
        var unitData = Caesar.World.UnitData && Caesar.World.UnitData[unitKey];
        if (unitData && typeof unitData.timeNextRest === "function") {
            var nextRest = unitData.timeNextRest();
            if (nextRest && typeof nextRest.getTime === "function" && Number.isFinite(nextRest.getTime())) {
                renewTime = nextRest.getTime();
            }
        }

        var uTypeData = (Caesar.World.UnitTypeData && Caesar.World.UnitTypeData[type]) ? Caesar.World.UnitTypeData[type] : {};
        var maxLvl = uTypeData.maxLvl !== undefined ? Number(uTypeData.maxLvl) : 10;
        var heroLvlVal = uTypeData.heroLvl ? uTypeData.heroLvl : getArabicNumbers(5 + (Number(lvl) * 5));
        var heroNumVal = uTypeData.heroNum ? uTypeData.heroNum : getArabicNumbers(Number(lvl) % 10 === 0 ? 3 : 1);
        var techLvlVal = uTypeData.techLvl ? uTypeData.techLvl : getArabicNumbers(Math.floor(Number(lvl) / 10) * 2 + 2);

        return `<div class="camp-data">
                    <div class="left pull-L blue-ribbon">
                        <table id="camp-army-table">
                            <tr>
                                <td>
                                    <img src="images/tech/soldier_1.jpg"/>
                                    <h1 class="army_count stroke ellipsis ${Fixed.getArmyAmountColor(armyAmount("army_a"))}">
                                        ${Number(lvl) <= maxLvl ? armyAmount("army_a") : "0"}
                                    </h1>
                                </td>
                                <td>
                                    <img src="images/tech/soldier_2.jpg"/>
                                    <h1 class="army_count stroke ellipsis ${Fixed.getArmyAmountColor(armyAmount("army_b"))}">
                                        ${Number(lvl) <= maxLvl ? armyAmount("army_b") : "0"}
                                    </h1>
                                </td>
                                <td>
                                    <img src="images/tech/soldier_3.jpg"/>
                                    <h1 class="army_count stroke ellipsis ${Fixed.getArmyAmountColor(armyAmount("army_c"))}">
                                        ${Number(lvl) <= maxLvl ? armyAmount("army_c") : "0"}
                                    </h1>
                                </td>
                            </tr>
                            <tr>
                                <td>
                                    <img src="images/tech/soldier_4.jpg"/>
                                    <h1 class="army_count stroke ellipsis ${Fixed.getArmyAmountColor(armyAmount("army_d"))}">
                                        ${Number(lvl) <= maxLvl ? armyAmount("army_d") : "0"}
                                    </h1>
                                </td>
                                <td>
                                    <img src="images/tech/soldier_5.jpg"/>
                                    <h1 class="army_count stroke ellipsis ${Fixed.getArmyAmountColor(armyAmount("army_e"))}">
                                        ${Number(lvl) <= maxLvl ? armyAmount("army_e") : "0"}
                                    </h1>
                                </td>
                                <td>
                                    <img src="images/tech/soldier_6.jpg"/>
                                    <h1 class="army_count stroke ellipsis ${Fixed.getArmyAmountColor(armyAmount("army_f"))}">
                                        ${Number(lvl) <= maxLvl ? armyAmount("army_f") : "0"}
                                    </h1>
                                </td>
                            </tr>
                        </table>
                    </div>
                    <div class="right pull-R">
                        <div class="refresh_time">
                            <div class="pull-R" >
                                <h1>وقت إعادة التعيين</h1>
                                <h2 class="${renewTime === null ? "rtl" : "time_counter rtl attack_time_reset"}" ${renewTime === null ? "" : `time-end="${renewTime / 1000}"`}>${renewTime === null ? "غير متاح" : ""}</h2>
                            </div>
                            <div class="pull-L">
                                <h1>المستوى</h1>
                                <h3><span>${Math.min(Number(lvl), maxLvl)}/</span>${maxLvl}</h3>
                            </div>
                        </div>
                        <table border="1">
                            <tr>
                                <td>${heroLvlVal}</td>
                                <td>مستوى البطل</td>
                            </tr>
                            <tr>
                                <td>${heroNumVal}</td>
                                <td>عدد الابطال</td>
                            </tr>
                            <tr>
                                <td>${techLvlVal}</td>
                                <td>مستوى الدراسة</td>
                            </tr>
                        </table>
                    </div>
                </div>`;

    },

    overview: function(x_coord, y_coord) {
        var unit = WorldUnit.getWorldUnit(x_coord, y_coord);
        var type = unit.ut;
        var list = `<ul>`;

        list += WorldUnit.prize.prizeAllLvlsList(x_coord, y_coord);

        list += `</ul>`;

        var ov = `<div class="overview" >
                        <div class="th ellipsis">
                            نظرة عامة
                        </div>
                        <div  class="wrapper" style=" height: 80%">
                            <p id="camp-over-view-desc"  style=" outline: currentcolor none medium;" tabindex="4">
                                ${Caesar.World.UnitTypeData[type].Desc}
                           </p>
                            <div class="image pull-R" id="camp-prize">
                             ${list}
                            </div>
                        </div>
                    </div>`;
        return ov;
    },
    left_content: function(x_coord, y_coord) {

        var unit = WorldUnit.getWorldUnit(x_coord, y_coord);
        var type = unit.ut;
        var lvl = unit.l;
        var title = Caesar.World.UnitTypeData[type].Title;

        var left_content = `<div class="left-content ">
                                <table border="1" class="camp_review">
                                    <tr>
                                        <td rowspan="4" class="camp_snap_shot" style="background: url(images/background/frame.png) 100% 80%">
                                            <img src="images/world/snap-shot/${Caesar.World.UnitTypeData[type].WSnapShoot}"/>
                                        </td>
                                    </tr>
                                    <tr>
                                        <td id="reviewUnitBoxName" colspan="2">
                                            ${title}
                                        </td>
                                    </tr>
                                    <tr>
                                        <td colspan="2">
                                            <div class="coord-txt">[${getArabicNumbers(x_coord)},${getArabicNumbers(y_coord)}]</div>
                                            <div class="copy-coord-icon">
                                                <button class="copy-coord" data-x-coord="${x_coord}" data-y-coord="${y_coord}" title="نسخ الإحداثيات"></button>
                                                <button class="add-fav-coord-btn" data-x-coord="${x_coord}" data-y-coord="${y_coord}" data-title="${title}" title="إضافة إلى المفضلة"></button>
                                            </div>
                                        </td>
                                    </tr>
                                    <tr>
                                        <td>${Translate.Text.Province[UserLag.language]}</td>
                                        <td>${Caesar.World.Province.getTitle(x_coord , y_coord)}</td>
                                    </tr>
                                    <tr>

                                        <td>
                                            <div class="${Number(Caesar.World.UnitTypeData[type].reqProm) > Number(Caesar.DPlayer.Player.porm) ? "not-enough" : "enough"}">
                                                ${Caesar.BaseData.Promotion[Caesar.World.UnitTypeData[type].reqProm].Title}
                                            </div>
                                        </td>
                                        <td colspan="2">
                                            تصنيف النبيل المطلوب
                                        </td>
                                    </tr>
                                    <tr>

                                        <td>
                                            ${(Caesar.World.UnitTypeData[type].reqFitness)} 
                                        </td>
                                        <td colspan="2">
                                              اللياقة البدنية
                                        </td>
                                    </tr>
                                </table>
                                ${this.attackBtns(x_coord, y_coord)}
                                <div class="battel_req">
                                    <ul>
                                        ${this.get_req(type)}
                                    </ul>
                                </div>
                            </div>`;
        return left_content;
    },

    attackBtns: function(xCoord, yCoord) {

        var Unit = WorldUnit.getWorldUnit(xCoord, yCoord);
        if (WorldUnit.isQueenCity(Unit.ut) || WorldUnit.isRepelCastle(Unit.ut))
            return `<div class="guild-dominance-status" data-x-coord="${xCoord}" data-y-coord="${yCoord}" style="min-height:18px;text-align:center;font-size:12px;">جار تحميل بيانات السيطرة...</div>
                    <div class="attakBtns four-btn-camp">
                        <div class="container">
                            <div class="attck_start pull-L" id="attack_camp">
                                <button id="START_ATTACK" data-x-coord="${xCoord}" data-y-coord="${yCoord}" class="full-btn full-btn-3x enter" disabled="disabled"> انشاء</button>
                            </div>
                            <div class="attack_join pull-R">
                                <button id="JOIN_ATTACK"  data-x-coord="${xCoord}" data-y-coord="${yCoord}" class="full-btn full-btn-3x" disabled="disabled"> انضمام</button>
                            </div>
                            <div class="request-order pull-L">
                                <button id="REQUEST_ORDER" data-x-coord="${xCoord}" data-y-coord="${yCoord}" class="full-btn full-btn-3x"> طلب</button>
                            </div>
                            <div class="plunde-prize pull-R">
                                <button id="PLUNDE_PRIZE" data-x-coord="${xCoord}" data-y-coord="${yCoord}" class="full-btn full-btn-3x" style="display:none" disabled="disabled"> غنيمة</button>
                            </div>
                        </div>
                    </div>`;


        return `<div class="attakBtns">
                    <div class="container">
                        <div class="attck_start pull-L" id="attack_camp">
                            <button id="START_ATTACK" data-x-coord="${xCoord}" data-y-coord="${yCoord}" class="full-btn full-btn-3x enter" disabled="disabled"> انشاء</button>
                        </div>
                        <div class="attack_join pull-R">
                            <button id="JOIN_ATTACK" data-x-coord="${xCoord}" data-y-coord="${yCoord}" class="full-btn full-btn-3x"> انضمام</button>
                        </div>
                    </div>
                </div>`;

    },

    get_req: function(type) {
        var camp_obj = Caesar.World.UnitTypeData[type];

        var total_req = "";
        var total_join_req = "";
        var total = "";
        var getItemName = function(itemId) {
            var item = Caesar.BaseData.Items[itemId];
            return item && item.name ? item.name : itemId;
        };

        camp_obj.MakeReq.forEach(function(el) { // هنجيب المتطلبات بتاعة  الهجوم ونحطها  فى ليست
            if (el !== "") {
                total_req += `<span class="${Matrial.getPlayerAmount(el.Item) < el.amount ? "not-enough" : "enough"} "> ${el.amount} من  ${getItemName(el.Item)}</span>`;
            }
        });
        if (total_req !== "") {
            total += `<li>
                        يستهلك ${total_req} لإنشاء معركة
                    </li>`;
        }
        camp_obj.JoinReq.forEach(function(el) { // هنجيب المتطلبات بتاعة  الانضمام ونحطها  فى ليست
            if (el !== "") {
                total_join_req += `<span  class="${Matrial.getPlayerAmount(el.Item) < 1 ? "not-enough" : "enough"} "> ${el.amount} من  ${getItemName(el.Item)}</span>`;
            }
        });
        if (total_join_req !== "") {
            total += `<li>
                        يستهلك ${total_join_req} للانضمام إلى المعركة
                    </li>`;
        }
        return total;
    },
    'getArmyAmountForUnit' (unitType, Lvl, ArmyType) {
        var map = { 'army_a': '1', 'army_b': '2', 'army_c': '3', 'army_d': '4', 'army_e': '5', 'army_f': '6' };
        var aKey = map[ArmyType] || ArmyType;
        if (!Caesar['World']['UnitArmy'] || !Caesar['World']['UnitArmy'][unitType]) return 0;
        if (!Caesar['World']['UnitArmy'][unitType][Lvl]) return 0;
        if (Caesar['World']['UnitArmy'][unitType][Lvl][ArmyType] !== undefined) return Caesar['World']['UnitArmy'][unitType][Lvl][ArmyType];
        if (Caesar['World']['UnitArmy'][unitType][Lvl][aKey] !== undefined) return Caesar['World']['UnitArmy'][unitType][Lvl][aKey];
        return 0;
    },
    'getDominaterName' (xCoord, yCoord) {
        var Unit = WorldUnit['getWorldUnit'](xCoord, yCoord);
        $.ajax({
            'url': API_URL + '/api/AWorldUnit/getWorldUnitDominator',
            'type': 'GET',
            'data': {
                'xCoord': xCoord,
                'yCoord': yCoord,
                'unitType': Unit.ut,
                server: Caesar.Config.idServer,
                token: Caesar.Config.AuthToken
            },
            success: function(data, textStatus, jqXHR) {
                if (!Caesar['LBase']['isJson'](data))
                    return Caesar['LBase']['Error'](data);
                var JsonData = JSON['parse'](data);
                if (JsonData['Name'] != '')
                    $('#reviewUnitBoxName').html(JsonData['Name']);
            },
            'error': function(jqXHR, textStatus, errorThrown) {}
        });
    }
};


campDB.equipRow = function(equip) {

    var returnEquiImage = function(part) {
        var ii;
        for (ii in equip) {
            if (equip[ii].part === part) {
                return Equipment.getImage(equip[ii].equip, equip[ii].part, equip[ii].lvl);
            }
        }
        return "images/tech/no_army.png";
    };

    $("#camp-panal-equip-row").html(
        `
        <ul>
            <li equi_type="helmet"> 
                    <div class="image-wrapper">
                        <div class="equip" style="background-image: url(${returnEquiImage("helmet")})"></div>
                        <div class="icon" style="background-image: url(images/icons/hero/eq-list-helmet.png)"></div>
                    </div>
                </li>
                <li equi_type="necklace"> 
                    <div class="image-wrapper">
                        <div class="equip" style="background-image: url(${returnEquiImage("necklace")})"></div>
                        <div class="icon" style="background-image: url(images/icons/hero/lock.png)"></div>
                    </div>
                </li>
                <li equi_type="armor"> 
                    <div class="image-wrapper">
                        <div class="equip" style="background-image: url(${returnEquiImage("armor")})"></div>
                        <div class="icon" style="background-image: url(images/icons/hero/eq-list-armor.png)"></div>
                    </div>
                </li>
                <li equi_type="boot"> 
                    <div class="image-wrapper">
                        <div class="equip" style="background-image: url(${returnEquiImage("boot")})"></div>
                        <div class="icon" style="background-image: url(images/icons/hero/eq-list-boot.png)"></div>
                    </div>
                </li>
                <li equi_type="sword"> 
                    <div class="image-wrapper">
                        <div class="equip" style="background-image: url(${returnEquiImage("sword")})"></div>
                        <div class="icon" style="background-image: url(images/icons/hero/eq-list-sword.png)"></div>
                    </div>
                </li>
                <li equi_type="shield"> 
                    <div class="image-wrapper">
                        <div class="equip" style="background-image: url(${returnEquiImage("shield")})"></div>
                        <div class="icon" style="background-image: url(images/icons/hero/eq-list-shield.png)"></div>
                    </div>
                </li>
                <li equi_type="horse"> 
                    <div class="image-wrapper">
                        <div class="equip" style="background-image: url(${returnEquiImage("steed")})"></div>
                        <div class="icon" style="background-image: url(images/icons/hero/lock.png)"></div>
                    </div>
                </li>

                <li equi_type="ring"> 
                    <div class="image-wrapper">
                        <div class="equip" style="background-image: url(${returnEquiImage("ring")})"></div>
                        <div class="icon" style="background-image: url(images/icons/hero/lock.png)"></div>
                    </div>
                </li>
                <li equi_type="belt"> 
                    <div class="image-wrapper">
                        <div class="equip" style="background-image: url(${returnEquiImage("belt")})"></div>
                        <div class="icon" style="background-image: url(images/icons/hero/lock.png)"></div>
                    </div>
                </li>
                <li equi_type="niche"> 
                    <div class="image-wrapper">
                        <div class="equip" style="background-image: url(${returnEquiImage("pendant")})"></div>
                        <div class="icon" style="background-image: url(images/icons/hero/lock.png)"></div>
                    </div>
                </li>
            </ul>`);
};

campDB.armyRow = function(heroList) {

    var armyObj = Hero.calWorldUnitArmy(heroList);
    var tb = "<tr>";
    for (var iii = 1; iii <= 3; iii++) {
        tb += `<td>
                    <img src="images/tech/soldier_${iii}.jpg"/>
                    <h1 class="army_count stroke ellipsis ${Fixed.getArmyAmountColor(armyObj[iii])}">
                        ${armyObj[iii]}
                    </h1>
                </td>`;
    }
    tb += "</tr><tr>";
    for (var iii = 4; iii <= 6; iii++) {
        tb += `<td>
                    <img src="images/tech/soldier_${iii}.jpg"/>
                    <h1 class="army_count stroke ellipsis ${Fixed.getArmyAmountColor(armyObj[iii])}">
                        ${armyObj[iii]}
                    </h1>
                </td>`;
    }
    tb += "</tr>";
    $("#camp-army-table").html(`<tr> ${tb} </tr>`);
};

campDB.getQueAttackList = function(xCoord, yCoord) {
    var Unit = WorldUnit.getWorldUnit(xCoord, yCoord);

    if (!WorldUnit.isRepelCastle(Unit.ut))
        return;
    return $.ajax({

        url: `${API_URL}/api/AWorld/getGuildAttackQue`,
        type: 'GET',
        data: {
            token: Caesar.Config.AuthToken,
            server: Caesar.Config.idServer,
            xCoord: xCoord,
            yCoord: yCoord
        },
        success: function(data, textStatus, jqXHR) {
            if (!Caesar.LBase.isJson(data))
                return Caesar.LBase.Error(data);

            var JsonObject = JSON.parse(data);

            Caesar.CurrentWorldUnit.AttackQueList = JsonObject;
            campDB.refreshQueAttackList(xCoord, yCoord);
        }

    });
};

campDB.refreshQueAttackList = function(xCoord, yCoord) {
    var Unit = WorldUnit.getWorldUnit(xCoord, yCoord);
    var rankContainer = $(`.unit-with-rank[data-world-x="${xCoord}"][data-world-y="${yCoord}"]`);
    if (!rankContainer.length)
        return;

    var icon = ["1st", "2nd", "3rd", "4th", "5th"];

    var list = "";
    var name = "";
    var guild = "";
    var timeEnd = "";
    var timeStart = "";
    var innerList = "";
    for (var iii = 0; iii < 5; iii++) {
        var ListItem = Caesar.CurrentWorldUnit.AttackQueList[iii];
        if (ListItem) {


            name = escapeHtml(ListItem.PlayerName || ListItem.GuildName);
            guild = ListItem.GuildName === "NULL" ? "---" : escapeHtml(ListItem.GuildName);
            timeEnd = `${dateTimeFormatShort(new Date(ListItem.time_end*1000))}`;
            timeStart = `${dateTimeFormatShort(new Date(ListItem.time_start*1000))}`;

        } else {

            name = "";
            guild = "";
            timeEnd = '';
            timeStart = "";

        }

        if (WorldUnit.isRepelCastle(Unit.ut)) {

            innerList = `   <div class="td_1" style="width: 30%">${name}</div>
                                    <div class="td_1" style="width: 35%">${timeStart}</div>
                                    <div class="td_1" style="width: 35%">${timeEnd}</div>`;
        }

        list += `<div class="tr">
                            ${innerList}
                        </div>`;

    }

    var content = ` <div class="unit-with-rank" data-world-x="${xCoord}" data-world-y="${yCoord}">
                        
                                <div class="rank-list">
                                        ${
                                            WorldUnit.isRepelCastle(Unit.ut) ? 
                                            `<div class="inner_nav">
                                                <div class="td_1 font-2" style="width: 40%">${Translate.Button.Chat.League[UserLag.language]}</div>
                                                <div class="td_1 font-2" style="width: 30%">وقت البدء</div>
                                                <div class="td_1 font-2" style="width: 30%">وقت الانتهاء</div>
                                            ` 
                                        : 
                                                
                                            `<div class="td_1 font-2" style="width:20%">التصنيف</div>
                                            <div class="td_1 font-2" style="width: 30%">الملك</div>
                                            <div class="td_1 font-2" style="width: 30%">${Translate.Button.Chat.League[UserLag.language]}</div>
                                            <div class="td_1 font-2" style="width: 20%">المدة</div>`
            
                                        }
                                    </div>
                                    ${list}
                                </div>
                            </div>`;


    rankContainer.replaceWith(content);
};
