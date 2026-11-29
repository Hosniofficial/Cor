var CURRENT_CURSOR_COORDS;
var GENERAL_TIMER;

var unitLvlPrize = [
    "هنا يمكنك بناء مدينة جديدة إذا كنت تمتلك المرتبة المطلوبة",
    "",
    "هنا يمكنك الهجوم والحصول على صبغ",
    "هنا يمكنك الهجوم والحصول على بهارات",
    "هنا يمكنك الهجوم والحصول على نبيذ",
    "هنا يمكنك الهجوم والحصول على صوف",
    "هنا يمكنك الهجوم والحصول على حرير",
    "هنا يمكنك الهجوم والحصول على فرو",
    "هنا يمكنك الهجوم والحصول على بخور",
    "هنا يمكنك الهجوم والحصول على عاج",
    "هنا يمكنك الهجوم والحصول على جواهر"
];

var allUniteType = {
    lake: {
        ar_title: "بحيرة",
        prod: "غذاء"
    },
    mountain: {
        ar_title: "جبال",
        prod: "حديد"
    },
    desert: {
        ar_title: "صحراء",
        prod: "صخور"
    },
    wood: {
        ar_title: "غابات",
        prod: "أخشاب"
    },
    city: {
        ar_title: "مدينة",
        prod: ""
    },
    empty: {
        ar_title: "مكان خالى",
        prod: ""
    }


};





var LIVE_RESET_INTERVALS = {};
var TimeRest = {
    nextReset: function(defaultInterval, configKey, anchorHour, resetSecond) {
        var date = new Date();
        var configured = typeof LIVE_RESET_INTERVALS !== "undefined"
            ? Number(LIVE_RESET_INTERVALS[configKey])
            : 0;
        var interval = Number.isInteger(configured) && configured >= 1 && configured <= 48
            ? configured
            : defaultInterval;
        var next = new Date(Date.UTC(
            date.getUTCFullYear(),
            date.getUTCMonth(),
            date.getUTCDate(),
            anchorHour,
            0,
            resetSecond
        ));
        while (next.getTime() <= date.getTime()) {
            next.setUTCHours(next.getUTCHours() + interval);
        }
        return next;
    },
    restEvery4: function() {
        return this.nextReset(4, "squad", 0, 2);
    },
    restEvery6: function() {
        return this.nextReset(6, "gang", 2, 2);
    },
    restEvery12: function() {
        return this.nextReset(12, "camp", 8, 0);
    }
};




function getUnitObj(type) {

    if (WorldUnit.isEmpty(type)) {
        return allUniteType.empty;
    } else if (WorldUnit.isRiver(type)) {
        return allUniteType.lake;
    } else if (WorldUnit.isMountain(type)) {
        return allUniteType.mountain;
    } else if (WorldUnit.isDesert(type)) {
        return allUniteType.desert;
    } else if (WorldUnit.isWood(type)) {
        return allUniteType.wood;
    }

}



var WorldUtil = {

    tooltipHeader: function(xCoord, yCoord) {
        var Unit = WorldUnit.getWorldUnit(xCoord, yCoord);
        if (Caesar.World.UnitTypeData[Unit.ut].lvlChange)
            return `${Caesar.World.UnitTypeData[Unit.ut].Title} مستوى ${Caesar.World.UnitTypeData[Unit.ut].maxLvl > 0 ? (Caesar.World.UnitTypeData[Unit.ut].maxLvl <= Unit.l ? "---" : Unit.l) : Unit.l}`
        else
            return `${Caesar.World.UnitTypeData[Unit.ut].Title}`;

    },
    getDesc: function(type, x_coord, y_coord) {

        if (WorldUnit.isBarrary(type)) {

            return unitLvlPrize[WorldUnit.getWorldUnit(x_coord, y_coord).l] === "" ? "" : unitLvlPrize[WorldUnit.getWorldUnit(x_coord, y_coord).l];

        } else if (WorldUnit.isCity(type)) { // جبال صحراء و غابات

            WorldUtil.descForCity(x_coord, y_coord).done(function(data) {

                var tooltip = ` 
                                <div class="map-tooltip city-unit-tooltip">
                                    <div class="tt-header">
                                        <div class="coords">
                                            [ ${getArabicNumbers(y_coord)} ,  ${getArabicNumbers(x_coord)}]    <span class="distance">${getDistance(x_coord, y_coord)} ميل</span>
                                        </div>

                                    </div>
                                    <div class="tt-desc">
                                        <div class="tt-title friend">
                                            ${data.name}
                                        </div>
                                        <table>
                                            <tr>
                                                <td>الملك</td>
                                                <td class="friend">${data.p_name}</td>
                                            </tr>
                                            <tr>
                                                <td>الاتحاد</td>
                                                <td class="friend">${escapeHtml(data.guild)}</td>
                                            </tr>
                                            <tr>
                                                <td>البرستيج</td>
                                                <td>${getArabicNumbers(data.prestige)}</td>
                                            </tr>
                                        </table>
                                    </div>
                                </div>`;
            });



        } else if (WorldUnit.isMonawrat(type)) { // مناورات

            return "يمكنك الحصول على هدايا قيّمة من مجلس الشيوخ مثل تسريع التدريب والخبز والقلائد الحمراء.";

        } else if (WorldUnit.isCamp(type)) { // معسكرات

            return "تُكتسب من هذه المعسكرات الشعارات لتبديلها بالمواد في صندوق الموارد، كما تمنح فرصًا للحصول على المعدات.";

        } else if (WorldUnit.isEmpty(type)) {

            return "يمكنك بناء مدينة جديدة هنا.";

        } else if (WorldUnit.isAsianSquads(type)) {
            return "يمكنك الحصول على مواد بناء وترقية، ومواد رفاهية، وهدايا قيّمة من هذه الفرق المتمردة.";
        } else if (WorldUnit.isGangStar(type)) {
            return "يمكنك الحصول على حزم جيوش، ومواد رفاهية، وهدايا قيّمة من هذه العصابات المتمردة.";
        } else if (WorldUnit.isCarthagianArmies(type)) {
            return "يمكنك الحصول على حزم جيوش، ومواد رفاهية، وهدايا قيّمة من قوات قرطاجة المتمردة.";
        } else if (WorldUnit.isArmyCapital(type)) {
            return "يمكنك الحصول على حزم جيوش، وموارد، وخامات وغيرها من عاصمة الجيوش لقوتها الجبارة.";
        } else if (WorldUnit.isArena(type)) {
            return "لتحكم العالم عليك إثبات جدارتك أولًا؛ تحدَّ الملوك وحقق الفوز.";
        } else if (WorldUnit.isQueenCity(type)) {
            return "تحدّي الملكات بين الأحلاف لإثبات الحلف الأجدر بالسيطرة ونيل الغنائم.";
        } else if (WorldUnit.isRepelCastle(type)) {
            return "تحدّي القلاع بين الأحلاف لإثبات الحلف الأجدر بالسيطرة ونيل الغنائم.";
        } else if (WorldUnit.isStatueWalf(type)) {
            return "نافس الذئاب في وكرهم وستحصل على جوائز قيّمة.";
        } else if (WorldUnit.isStatueWar(type)) {
            return "تمثال الحرب رمز للصمود في العصور القديمة؛ إذا تمكنت من هزيمته فستحصل على جوائز قيّمة.";
        }


    },
    descForCity: function(x_coord, y_coord) {

        return $.ajax({
            url: "api/city.php",
            data: {
                get_data_by_coords: true,
                x_coord: x_coord,
                y_coord: y_coord,
                id_player: ID_PLAYER,
                token: TOKEN
            },
            type: 'GET',
            dataType: 'JSON'

        });

    },

    showMapTooltip: function(xCoord, yCoord) {
        return;
        var unit = WorldUnit.getWorldUnit(Caesar.World.Map.realCoord(xCoord), Caesar.World.Map.realCoord(yCoord));
        /* var desc = WorldUtil.getDesc(unit.ut, x_coord, y_coord);*/
        if (unit.ut == WUT_BUSY_UNIT)
            return;
        else if (WorldUnit.isEmpty(unit.ut))
            Caesar.World.WorldMapIcon.showWorldUnitIcons(xCoord, yCoord);
        else
            Caesar.World.WorldMapIcon.showWorldUnitIcons(xCoord, yCoord);

    }



};


function uniteMapClick(x_coord, y_coord) {
    var unit = WorldUnit.getWorldUnit(x_coord, y_coord);
    var type = unit.ut;

    if (WorldUnit.isEmpty(type))
        Caesar.World.Map.OnEmptyUnitClick(unit);
    else if (WorldUnit.isBarrary(type))
        Caesar.World.Map.onBarrayClicked(unit);
    else if (WorldUnit['isSeaCity'](type)) {
        Caesar.World.Map.OnSeaCityClicked(unit);
    } else if (WorldUnit.isCity(type))
        Caesar.World.Map.OnCityClicked(unit);
    else
        Caesar.World.Map.OnOtherUnitClicked(unit);


    if (WorldUnit['isDominatable'](type))
        campDB.getDominaterName(x_coord, y_coord);
}




function canBuildNewCity(x_coord, y_coord) {
    var city_counts = Object.keys(Caesar.DPlayer.City).length;
    var requiredResources = 10000;
    if (city_counts >= 10) {
        return false;
    } else if (!WorldUnit.isEmpty(WorldUnit.getWorldUnit(x_coord, y_coord).ut)) {
        return false;
    } else if (Number(Caesar.CurrentCity.City.food) < requiredResources) {
        return false;
    } else if (Number(Caesar.CurrentCity.City.wood) < requiredResources) {
        return false;
    } else if (Number(Caesar.CurrentCity.City.stone) < requiredResources) {
        return false;
    } else if (Number(Caesar.CurrentCity.City.metal) < requiredResources) {
        return false;
    } else if (Number(Caesar.CurrentCity.City.coin) < requiredResources) {
        return false;
    } else if (Number(Caesar.DPlayer.Player.porm) < city_counts) {
        return false;
    }

    return true;

}


function getDistance(x, y) {
    var difX = Math.abs(Caesar.CurrentCity.City.x - x);
    var difY = Math.abs(Caesar.CurrentCity.City.y - y);
    if (difX > 249)
        difX -= 500;
    if (difY > 249)
        difY -= 500;
    return (Math.floor(Math.sqrt(Math.pow((difX), 2) + Math.pow((difY), 2))) * 6000);
}


var reviewBox = {

    getSmallBox: function(x_coord, y_coord, type, title, desc, lvl, state, snap_shoot) {


        var box = `<div id="unit_review" class="bg-general" x_coord = "${x_coord}" y_coord="${y_coord}" type="${type}" lvl="${lvl}">
                        <div class="header">
                            <div class="title banner-red">
                                 ${title}
                            </div>
                            <div class="close_RB">
                                <img src="images/btns/close_b.png"/>
                            </div>
                        </div>
                        <div class="content">
                            <div class="left_cont">
                                <div class="unite_image">
                                    <div style="background-image:url(${snap_shoot})"></div>
                                </div>
                                <button class="battel-field" ${Number(state) === 0 ? " disabled" : ""} data-title="${title}">
                                    ارض المعركة
                                </button>
                            </div>
                             <div class="right_cont">
                                <div class="dist">
                                    <div class="coord-info">
                                        <div class="coords" title="الإحداثيات">[${y_coord} , ${x_coord}]</div>
                                        <div class="mile" title="المسافة">${getDistance(x_coord, y_coord)} ميل</div>
                                    </div>
                                    <div class="copy-coord-icon">
                                        <button class="copy-coord" data-x-coord="${x_coord}" data-y-coord="${y_coord}" title="نسخ الإحداثيات"></button>
                                        <button class="add-fav-coord-btn" data-x-coord="${x_coord}" data-y-coord="${y_coord}" data-title="${title}" title="إضافة إلى المفضلة"></button>
                                    </div>
                                </div>
                                <div class="desc">
                                    <div class="province">${Translate.Text.Province[UserLag.language]}: ${Caesar.World.Province.getTitle(x_coord, y_coord)}</div>
                                   ${desc}
                                </div>
                                <div class="under-desc">
                                </div>
                                <div class="prize-list">
                                    <ul></ul>
                                </div>
                            </div>
                        </div>
                        <div class="footer">
                            ${this.footer(x_coord, y_coord)}
                        </div>
                    </div>`;
        return box;
    },

    descForBarray: function(type, lvl) {
        return ` <p>
                    زيادة إنتاج ${getUnitObj(type).prod} بمقدار ${getArabicNumbers(3 * lvl)}% في مدينتك
               </p>`;
    },
    descForCity: function(JsonData) {



        var desc = `<div class="name bg-btn-blu">
                        <h1>
                            ${JsonData.PlayerName}
                        </h1>
                        <div class="msg_icon">
                            ${Number(JsonData.id_player) === Number(Caesar.DPlayer.Player.id_player) ? "" :
                `<img src="images/tech/message_icon.png" 
                                        id="mail-player-from-world" data-id-player="${JsonData.id_player}"
                                        data-player-name="${JsonData.PlayerName}"/>`}
                        </div>
                    </div>
                    <table class="player-table-data">
                        <tr>
                            <td>${getArabicNumbers(JsonData.prestige)}</td>
                            <td>البرستيج</td>
                        </tr>
                        <tr>
                            <td>${escapeHtml(JsonData.GuildName)}</td>
                            <td>الاتحاد</td>
                        </tr>
                        <tr>
                            <td>طبيعي</td>
                            <td>الحالة </td>
                        </tr>
                    </table>`;
        return desc;
    },
    footer: function(xCoord, yCoord) {

        var recource_supply = "";
        const Unit = WorldUnit.getWorldUnit(xCoord, yCoord);
        for (var ii in Caesar.DPlayer.City) {

            var CCity = Caesar.DPlayer.City[ii];

            if (Number(CCity.City.x) != Number(xCoord))
                continue;
            if (Number(CCity.City.y) != Number(yCoord))
                continue;
            return ` <ul id="footer_bar">
                        <li data-type="${Caesar.BaseData.BattelTasks.BATTEL_TASK_ENTER_CITY}">
                            <img src="images/icons/war-icon/enter-city.png" /> 
                        </li>
                        <li data-type="${Caesar.BaseData.BattelTasks.BATTEL_TASK_HERO_TRANS}">
                            <img src="images/icons/war-icon/supply.png"/> 
                        </li>
                        <li data-type="${Caesar.BaseData.BattelTasks.BATTEL_TASK_SUPPLY}">
                            <img src="images/icons/war-icon/resource-supply.png"/> 
                        </li>
                    </ul>`;

        }

        if (WorldUnit.isCity(Unit.ut)) {

            recource_supply = ` <li data-type="${Caesar.BaseData.BattelTasks.BATTEL_TASK_SUPPLY}">
                                        <img src="images/icons/war-icon/resource-supply.png"/> 
                                    </li>`;

        }

        if (Number(Unit.idGuild) === Number(Caesar.DPlayer.Player.id_guild) && !isNaN(Caesar.DPlayer.Player.id_guild)) {

            return `<ul id="footer_bar">
                        <li data-type="${Caesar.BaseData.BattelTasks.BATTEL_TASK_SUPPORT}">
                            <img src="images/icons/war-icon/supply.png"/> 
                        </li>
                        ${recource_supply}
                    </ul>`;

        }


        return `<ul id="footer_bar">
                    <li data-type="${Caesar.BaseData.BattelTasks.BATTEL_TASK_CONQUER}">
                        <img src="images/icons/war-icon/attack.png" /> 
                    </li>
                    <li data-type="${Caesar.BaseData.BattelTasks.BATTEL_TASK_DOMINATE}">
                        <img src="images/icons/war-icon/dominate.png"/> 
                    </li>   
                    <li data-type="${Caesar.BaseData.BattelTasks.BATTEL_TASK_SPY}">
                        <img src="images/icons/war-icon/spy.png"/> 
                    </li>
                    <li data-type="${Caesar.BaseData.BattelTasks.BATTEL_TASK_SUPPORT}">
                        <img src="images/icons/war-icon/supply.png"/> 
                    </li>
                    ${recource_supply}
                </ul>`;
    },

    battelField: function(x_coord, y_coord, title, unit_type) {

        var dialoge_box = `<div id="dialg_box_two" type="battel_field" style="top: 125px;" x_coord="${x_coord}" y_coord="${y_coord} data-unit-type="${unit_type}">
                                <div class="head_bar">
                                    <img src="images/style/head_bar.png">
                                    <div class="title">ارض المعركة</div>
                                </div>
                                <div class="nav_bar">
                                    <div class="right-nav">
                                        <div class="nav_icon">

                                            <img class="close_BF_dialog_box" src="images/btns/close_b.png">
                                        </div>
                                     </div>
                                        <div class="left-nav">
                                             <ul>
                                                <li head_title="battle">ارض المعركة</li>
                                            </ul>
                                        </div>
                                </div>
                                <div class="box_content for_report">

                                    <div class="left-content " id="reports_list_BF">
                                        <div class="th ellipsis">
                                            ${Translate.Title.TH.Subject[UserLag.language]}
                                        </div>
                                    </div>

                                    <div class="right-content ">
                                        <div class="rest-time">
                                            <h6> الوقت المتبقى: </h6>
                                            <span id="AJAX-REMAIN-TIME">
                                            </span>
                                        </div>
                                        <div class="report_state">
                                            <div class="defense-side">
                                                <div class="banner-red">
                                                    ${title}
                                                </div>
                                                <div class="image">

                                                    <img src="images/style/defense.png" class="big-img">
                                                    <div class="joined-num" id="AJAX-DEF-NUM"></div>
                                                </div>
                                                <div class="full-btn" id="JOIN_DEFENCE_SIDE">

                                                </div>
                                            </div>
                                            <div class="attack-side">
                                                <div class="banner-red" id="AFTER_AJAX_ATTACKER">

                                                </div>
                                                <div class="image">
                                                    <img src="images/style/attack.png" class="big-img">
                                                    <div class="joined-num" id="AJAX-ATK-NUM"></div>
                                                </div>
                                                <div class="full-btn" id="JOIN_ATTACK_SIDE">

                                                </div>
                                            </div>
                                        </div>
                                        <div class="down_report">
                                            <div class="reload">
                                                <div class="full-btn ">
                                                    الاستخبارات
                                                </div>
                                                <div class="full-btn deactive">
                                                    تحديث المعركة 
                                                </div>
                                            </div>
                                            <div class="time_start">
                                                وقت البدء: 
                                                <span>٤٣&nbsp;ث&nbsp;٣٨&nbsp;د&nbsp;٥&nbsp;س&nbsp; </span>
                                            </div>
                                        </div>
                                    </div>
                                </div>                
                            </div>`;


        $("body").append(dialoge_box);


    },

    refreshBattaelField: function() {

        var x_coord = parseInt($("#dialg_box_two").attr("x_coord"));
        var y_coord = parseInt($("#dialg_box_two").attr("y_coord"));
        var id_battel = $("#reports_list_BF .selected").attr("id_battel");

        if (!isNaN(x_coord) || !isNaN(y_coord)) {

            $.ajax({

                url: "api/battel.php",
                data: {
                    GET_BATTEL_FIELD_DATA: true,
                    x_coord: x_coord,
                    y_coord: y_coord,
                    id_player: ID_PLAYER,
                    token: TOKEN
                },
                type: 'GET',
                cache: false,
                beforeSend: function(xhr) {

                },
                success: function(data, textStatus, jqXHR) {

                    /*[{"id_battel":"1","x_city":"151","y_city":"32","city_name":"MuStapha","player_name":"mustpaha_1"}]*/
                    var json_data = typeof data === "string" ? JSON.parse(data) : data;

                    var all_reportHeader = "";
                    for (var iii = 0; iii < 14; iii++) {

                        if (json_data[iii]) {

                            all_reportHeader += `<div class="tr has_battel_BF ${json_data[iii].id_battel === id_battel || (id_battel === undefined && iii === 0) ? "selected" : ""}"  id_battel="${json_data[iii].id_battel}"  >
                                                    قام الملك ${json_data[iii].player_name} بانشاء  معركة    من المدينة  ${json_data[iii].city_name}
                                                </div>`;

                        }


                    }

                    $("#reports_list_BF").html(`<div class="th ellipsis">${Translate.Title.TH.Subject[UserLag.language]}</div>` + all_reportHeader);
                    reviewBox.refreshBattelDetail();

                },
                error: function(jqXHR, textStatus, errorThrown) {

                }


            });

        }

    },

    refreshBattelDetail: function() {

        var id_battel = false;

        $("#reports_list .tr , #reports_list_BF .tr").each(function() {

            if ($(this).hasClass("selected")) {

                id_battel = parseInt($(this).attr("id_battel"));

            }

        });

        if (!id_battel) {

            id_battel = parseInt($("#reports_list .tr:first").attr("id_battel")) ||
                parseInt($("#reports_list_BF .tr:first").attr("id_battel")) ||
                false;
        }

        if (!id_battel) {
            return;
        }

        $.ajax({

            url: "api/battel.php",
            data: {
                GET_BATTEL_FIELD_DETAIL: true,
                id_battel: id_battel,
                id_player: ID_PLAYER,
                token: TOKEN
            },
            type: 'GET',
            cache: false,
            beforeSend: function(xhr) {

            },
            success: function(data, textStatus, jqXHR) {

                /* {"time_start":"1539888070","time_end":"1549995750","attack_num":1,"defence_num":0}*/
                var json_data = typeof data === "string" ? JSON.parse(data) : data;

                $("#AJAX-DEF-NUM").html(getArabicNumbers(json_data.defence_num));
                $("#AJAX-ATK-NUM").html(getArabicNumbers(json_data.attack_num));


            },
            error: function(jqXHR, textStatus, errorThrown) {

            }


        });

    },
    firstClikBattelData: function(id_battel, x_coord, y_coord) {

        if (id_battel === false) {

            $.ajax({

                url: "api/battel.php",
                data: {

                    GET_BATTEL_FIXED_DATA: true,
                    x_coord: x_coord,
                    y_coord: y_coord,
                    id_player: ID_PLAYER,
                    token: TOKEN
                },
                type: 'GET',
                beforeSend: function(xhr) {

                },
                success: function(data, textStatus, jqXHR) {

                    /*{"time_end":"1549995750","time_start":"1539888070","name":"MuStapha"}*/
                    var json_data = typeof data === "string" ? JSON.parse(data) : data;

                    $("#AFTER_AJAX_ATTACKER").html(json_data.name);
                    $("#AJAX-REMAIN-TIME").addClass("time_counter");
                    $("#AJAX-REMAIN-TIME").attr("time-end", json_data.time_end);
                    $("#JOIN_ATTACK_SIDE").html("انضمام للهجوم");
                    $("#JOIN_DEFENCE_SIDE").html("انضمام للدفاع");
                    $("#JOIN_ATTACK_SIDE").attr("data-id-battel", json_data.id_battel);
                    $("#JOIN_DEFENCE_SIDE").attr("data-id-battel", json_data.id_battel);

                    $("#JOIN_ATTACK_SIDE").attr("data-x_coord", x_coord);
                    $("#JOIN_ATTACK_SIDE").attr("data-y_coord", y_coord);
                    $("#JOIN_DEFENCE_SIDE").attr("data-x_coord", x_coord);
                    $("#JOIN_DEFENCE_SIDE").attr("data-y_coord", y_coord);

                    $("#JOIN_ATTACK_SIDE").attr("data-title", $.trim($(".attack-side .banner-red").html()));
                    $("#JOIN_DEFENCE_SIDE").attr("data-title", $.trim($(".defense-side .banner-red").html()));



                },
                error: function(jqXHR, textStatus, errorThrown) {

                }

            });

        } else {

            $.ajax({

                url: "api/battel.php",
                data: {

                    GET_BATTEL_FIXED_DATA: true,
                    id_battel: id_battel,
                    id_player: ID_PLAYER,
                    token: TOKEN
                },
                type: 'GET',
                beforeSend: function(xhr) {

                },
                success: function(data, textStatus, jqXHR) {

                    if (!isJson(data)) {
                        Caesar.LBase.Error(data);
                        return;
                    }
                    var json_data = typeof data === "string" ? JSON.parse(data) : data;

                    $("#AFTER_AJAX_ATTACKER").html(json_data.name);
                    $("#AJAX-REMAIN-TIME").addClass("time_counter");
                    $("#AJAX-REMAIN-TIME").attr("time-end", json_data.time_end);
                    $("#JOIN_ATTACK_SIDE").html("انضمام للهجوم");
                    $("#JOIN_DEFENCE_SIDE").html("انضمام للدفاع");
                    $("#JOIN_ATTACK_SIDE").attr("data-id-battel", json_data.id_battel);
                    $("#JOIN_DEFENCE_SIDE").attr("data-id-battel", json_data.id_battel);

                },
                error: function(jqXHR, textStatus, errorThrown) {

                }

            });

        }


    }
};



$(document).on("click", ".close_RB img", function() {
    $("#unit_review").remove();
});




Caesar.World.SpecialUnits = [[1,380,102,1],[11,400,101,1],[16,380,102,1],[20,30,70,11],[20,170,70,11],[20,310,70,11],[20,357,233,8],[20,470,70,11],[24,429,101,1],[28,486,101,1],[32,495,101,1],[36,77,231,5],[40,412,103,1],[44,465,98,1],[44,472,101,1],[45,287,226,0],[47,486,102,1],[50,433,101,1],[53,147,232,6],[57,410,102,1],[58,452,101,1],[59,456,99,1],[60,100,70,11],[60,230,70,11],[60,390,70,11],[62,452,100,1],[64,470,102,1],[66,470,101,1],[67,395,103,1],[72,327,100,1],[73,483,102,1],[74,33,98,1],[74,326,98,1],[75,325,99,1],[77,33,99,1],[78,300,76,11],[79,490,101,1],[80,280,154,1],[80,460,104,1],[80,469,103,1],[81,425,102,1],[83,418,103,1],[85,428,103,1],[85,461,103,1],[86,429,102,1],[88,444,79,12],[88,448,104,11],[90,39,100,1],[90,476,104,1],[94,463,104,1],[95,418,103,1],[99,392,103,1],[100,30,70,11],[100,170,70,11],[100,310,70,11],[100,470,70,11],[103,447,105,1],[104,469,102,1],[104,483,104,1],[106,19,71,11],[109,440,102,1],[115,27,225,0],[120,450,103,1],[122,154,98,1],[128,139,224,7],[132,448,103,1],[133,410,101,1],[135,157,100,1],[136,158,99,1],[136,160,74,11],[136,450,101,1],[140,100,70,11],[140,170,151,1],[140,230,70,12],[140,390,70,11],[146,396,234,7],[150,433,101,1],[159,408,101,1],[180,30,70,11],[180,170,70,11],[180,310,70,11],[180,470,70,11],[187,493,101,1],[220,100,70,11],[220,230,70,12],[220,390,70,11],[220,463,101,1],[233,246,220,0],[235,125,150,1],[246,111,72,11],[249,247,177,1],[249,249,175,1],[249,251,176,1],[255,266,153,1],[257,129,223,10],[259,136,100,1],[260,30,70,11],[260,170,70,11],[260,310,70,11],[260,458,100,1],[260,470,70,11],[261,137,99,1],[262,459,99,1],[264,458,98,1],[266,245,77,22],[280,80,186,0],[280,90,185,0],[280,100,184,8],[281,299,98,1],[282,297,99,1],[286,296,100,1],[300,80,182,0],[300,90,181,0],[300,100,180,11],[300,230,70,11],[300,390,70,11],[316,450,80,29],[320,410,200,1],[320,420,203,1],[330,410,201,17],[330,420,204,1],[336,356,235,0],[340,30,70,11],[340,170,70,11],[340,310,70,11],[340,410,202,1],[340,420,205,1],[340,470,70,11],[352,237,100,1],[353,233,98,1],[354,233,99,1],[360,196,221,9],[363,76,99,1],[367,87,98,1],[371,79,100,1],[376,36,227,0],[380,100,70,11],[380,230,70,11],[380,390,70,11],[392,213,75,11],[400,230,152,1],[400,340,155,1],[406,317,222,0],[407,66,73,11],[412,37,84,1],[417,39,84,1],[420,30,70,11],[420,170,70,11],[420,310,70,21],[420,470,70,11],[427,33,88,1],[427,337,78,11],[431,30,88,1],[432,52,83,1],[434,56,83,1],[442,47,87,1],[445,48,87,1],[446,28,92,1],[450,69,82,1],[453,37,91,1],[456,58,86,1],[457,36,91,1],[458,20,96,1],[458,62,86,1],[460,100,70,11],[460,230,70,11],[460,390,70,11],[463,86,81,1],[464,26,95,1],[464,93,81,1],[465,49,90,1],[467,47,90,1],[467,370,99,1],[470,76,85,1],[472,379,98,1],[473,72,85,1],[474,378,100,1],[475,35,94,1],[475,57,89,2],[478,21,97,1],[479,60,89,1],[480,42,93,1],[490,30,70,11],[490,170,70,11],[490,310,70,11],[490,470,70,11],[493,287,236,10]];

Caesar.World.OpenSmallMap = function() {
    $("#smallMap").remove();

    // 1. Player Cities
    var cityHtml = "";
    var currentCityId = (Caesar.CurrentCity && Caesar.CurrentCity.City) ? Caesar.CurrentCity.City.id_city : null;
    var cityCount = 0;
    if (Caesar.DPlayer && Caesar.DPlayer.City) {
        for (var idCity in Caesar.DPlayer.City) {
            var c = Caesar.DPlayer.City[idCity];
            if (!c || !c.City) continue;
            cityCount++;
            var isCurrent = (currentCityId == idCity);
            cityHtml += '<lable class="city-dot filter-city ' + (isCurrent ? 'current-player-city' : 'other-player-city') + '" ' +
                'type="18" data-cat="city" data-name="' + (c.City.name || 'مدينتي') + '" ' +
                'data-x="' + c.City.x + '" data-y="' + c.City.y + '" ' +
                'style="background-image: url(images/world/map-icon/myCity.png); left: ' + c.City.x + 'px; top: ' + c.City.y + 'px"></lable>';
        }
    }

    // 2. Special Units (Camps, Squads/Brigades, Gangs, Carthage Rebels, Capitals, Arenas)
    var unitsHtml = "";
    var counts = { camp: 0, squad: 0, gang: 0, carthage: 0, capital: 0, arena: 0 };
    var specialList = Caesar.World.SpecialUnits || [];
    for (var i = 0; i < specialList.length; i++) {
        var u = specialList[i];
        var x = u[0], y = u[1], ut = u[2], staticLvl = u[3];
        var cat = "other";
        var icon = "";
        var cls = "";

        // Resolve dynamic live level first:
        var liveUnit = (typeof WorldUnit !== "undefined" && WorldUnit.getWorldUnit)
            ? WorldUnit.getWorldUnit(x, y)
            : (Caesar.worldAllUnits ? Caesar.worldAllUnits[x * 500 + y] : null);
        var liveLvl = liveUnit && Number(liveUnit.ut) > 0 ? Number(liveUnit.l) : NaN;
        var lvl = Number.isFinite(liveLvl) && liveLvl > 0 ? liveLvl : staticLvl;

        if (ut >= 70 && ut <= 80) {
            // Camps (British, German, French, etc.) & Maneuvers
            cat = "camp";
            icon = "images/world/npcCastle.png";
            cls = "dot-camp filter-camp";
            counts.camp++;
        } else if (ut >= 81 && ut <= 97) {
            // Authentic COR Brigades & Squads
            cat = "squad";
            if (ut >= 81 && ut <= 84) {
                icon = "images/world/map-icon/dr.png"; // Front squad/band/squadron/division
            } else if (ut >= 85 && ut <= 88) {
                icon = "images/world/map-icon/p33.png"; // Armed light
            } else if (ut >= 89 && ut <= 92) {
                icon = "images/world/map-icon/occupy.png"; // Armed heavy
            } else if (ut >= 93 && ut <= 96) {
                icon = "images/world/map-icon/matchNpc.png"; // Guard
            } else {
                icon = "images/world/map-icon/npcBlue.png"; // Brave Sanders (97)
            }
            cls = "dot-squad filter-squad";
            counts.squad++;
        } else if (ut >= 98 && ut <= 100) {
            // Gangs, Muggers, Thieves
            cat = "gang";
            icon = "images/world/ratterCastle.png";
            cls = "dot-gang filter-gang";
            counts.gang++;
        } else if (ut >= 101 && ut <= 104) {
            // Carthage Gangs, Teams, Rebels, Forces
            cat = "carthage";
            icon = "images/world/map-icon/ratterCastle1.png";
            cls = "dot-carthage filter-carthage";
            counts.carthage++;
        } else if ((ut >= 150 && ut <= 155) || ut === 105) {
            // Army Capitals & Carthage Capital
            cat = "capital";
            icon = "images/world/map-icon/army-capital.png";
            cls = "dot-capital filter-capital";
            counts.capital++;
        } else {
            cat = "arena";
            icon = "images/world/map-icon/arena.png";
            cls = "dot-arena filter-arena";
            counts.arena++;
        }

        var title = (Caesar.World.UnitTypeData && Caesar.World.UnitTypeData[ut]) ? Caesar.World.UnitTypeData[ut].Title : ("وحدة " + ut);
        unitsHtml += '<lable class="' + cls + '" data-cat="' + cat + '" data-ut="' + ut + '" data-lvl="' + lvl + '" data-name="' + title + '" ' +
            'data-x="' + x + '" data-y="' + y + '" style="background-image: url(' + icon + '); left: ' + x + 'px; top: ' + y + 'px"></lable>';
    }

    // 3. Legend Panel
    var legendHtml = '<div id="smallMap_legend">' +
        '<div class="legend-title">دليل الخريطة</div>' +
        '<div class="legend-item" data-filter="filter-city" title="إظهار / إخفاء مدن اللاعب">' +
            '<div class="legend-item-left">' +
                '<span class="legend-icon" style="background-image: url(images/world/map-icon/myCity.png);"></span>' +
                '<span>مدنك</span>' +
            '</div>' +
            '<span class="legend-count">(' + cityCount + ')</span>' +
        '</div>' +
        '<div class="legend-item" data-filter="filter-capital" title="إظهار / إخفاء عواصم الجيوش">' +
            '<div class="legend-item-left">' +
                '<span class="legend-icon" style="background-image: url(images/world/map-icon/army-capital.png);"></span>' +
                '<span>عواصم الجيوش</span>' +
            '</div>' +
            '<span class="legend-count">(' + counts.capital + ')</span>' +
        '</div>' +
        '<div class="legend-item" data-filter="filter-camp" title="إظهار / إخفاء معسكرات ومناورات التدريب">' +
            '<div class="legend-item-left">' +
                '<span class="legend-icon" style="background-image: url(images/world/npcCastle.png);"></span>' +
                '<span>معسكرات ومناورات</span>' +
            '</div>' +
            '<span class="legend-count">(' + counts.camp + ')</span>' +
        '</div>' +
        '<div class="legend-item" data-filter="filter-squad" title="إظهار / إخفاء الفرق والكتائب النظامية">' +
            '<div class="legend-item-left">' +
                '<span class="legend-icon" style="background-image: url(images/world/map-icon/matchNpc.png);"></span>' +
                '<span>الكتائب والفرق</span>' +
            '</div>' +
            '<span class="legend-count">(' + counts.squad + ')</span>' +
        '</div>' +
        '<div class="legend-item" data-filter="filter-gang" title="إظهار / إخفاء العصابات واللصوص">' +
            '<div class="legend-item-left">' +
                '<span class="legend-icon" style="background-image: url(images/world/ratterCastle.png);"></span>' +
                '<span>عصابات ولصوص</span>' +
            '</div>' +
            '<span class="legend-count">(' + counts.gang + ')</span>' +
        '</div>' +
        '<div class="legend-item" data-filter="filter-carthage" title="إظهار / إخفاء متمردي قرطاجة">' +
            '<div class="legend-item-left">' +
                '<span class="legend-icon" style="background-image: url(images/world/map-icon/ratterCastle1.png);"></span>' +
                '<span>متمردو قرطاجة</span>' +
            '</div>' +
            '<span class="legend-count">(' + counts.carthage + ')</span>' +
        '</div>' +
        '<div class="legend-item" data-filter="filter-arena" title="إظهار / إخفاء الحلبات والقلاع">' +
            '<div class="legend-item-left">' +
                '<span class="legend-icon" style="background-image: url(images/world/map-icon/arena.png);"></span>' +
                '<span>حلبات وقلاع خاصة</span>' +
            '</div>' +
            '<span class="legend-count">(' + counts.arena + ')</span>' +
        '</div>' +
        '<div class="legend-tip">' +
            'اضغط على أي نقطة بالخريطة للانتقال إليها مباشرة، أو انقر على البنود أعلاه لإظهارها/إخفائها.' +
        '</div>' +
    '</div>';

    var mapHtml = '<div id="smallMap">' +
        '<img src="images/world/smallMap.jpg"/>' +
        '<div id="smallMap_close">' +
            '<img src="images/btns/close_b.png" title="إغلاق الخريطة"/>' +
        '</div>' +
        '<div class="overMap">' +
            '<div id="CURRENT_CURSOR_COORDS"></div>' +
            unitsHtml +
            cityHtml +
        '</div>' +
        legendHtml +
    '</div>';

    $("body").append(mapHtml);
    CURRENT_CURSOR_COORDS = $("#CURRENT_CURSOR_COORDS");
};

$(document).on("click", "#smallMap-icon, #smallMap-icon img", function(e) {
    e.preventDefault();
    e.stopPropagation();
    Caesar.World.OpenSmallMap();
});

$(document).on("click", "#smallMap_legend .legend-item", function(e) {
    e.stopPropagation();
    var filter = $(this).attr("data-filter");
    var target = $(".overMap ." + filter);
    if ($(this).hasClass("filter-disabled")) {
        $(this).removeClass("filter-disabled");
        target.show();
        $(this).css("opacity", "1");
    } else {
        $(this).addClass("filter-disabled");
        target.hide();
        $(this).css("opacity", "0.35");
    }
});

$(document).on("mouseenter", ".overMap lable, .overMap .map-dot", function(e) {
    e.stopPropagation();
    var x = Number($(this).attr("data-x"));
    var y = Number($(this).attr("data-y"));
    var ut = parseInt($(this).attr("data-ut") || $(this).attr("type") || 0);
    var liveUnit = (typeof WorldUnit !== "undefined" && WorldUnit.getWorldUnit)
        ? WorldUnit.getWorldUnit(x, y)
        : (Caesar.worldAllUnits ? Caesar.worldAllUnits[x * 500 + y] : null);
    var liveLvl = liveUnit && Number(liveUnit.ut) > 0 ? Number(liveUnit.l) : NaN;
    var staticLvl = Number($(this).attr("data-lvl"));
    var lvl = Number.isFinite(liveLvl) && liveLvl > 0
        ? liveLvl
        : (Number.isFinite(staticLvl) ? staticLvl : "");
    var title = $(this).attr("data-name") || "";
    if (!title && Caesar.World.UnitTypeData && Caesar.World.UnitTypeData[ut]) {
        title = Caesar.World.UnitTypeData[ut].Title;
    }
    var lvlStr = (lvl && lvl > 0 && ut !== 18) ? " (مستوى " + getArabicNumbers(lvl) + ")" : "";
    var tooltip = '<div class="map-tooltip" style="left:' + Math.min(380, x + 15) + 'px; top: ' + Math.min(430, y + 15) + 'px; pointer-events: none; z-index: 9999;">' +
        '<div class="tt-header">' +
            '<div class="coords">[ ' + getArabicNumbers(x) + ' , ' + getArabicNumbers(y) + ' ]</div>' +
        '</div>' +
        '<div class="tt-title">' + (title || "نقطة على الخريطة") + lvlStr + '</div>' +
        '<div class="tt-desc" style="color: #ffd700; font-size: 11px;">انقر للانتقال مباشرة</div>' +
    '</div>';
    $(".map-tooltip").remove();
    $(".overMap").append(tooltip);
});

$(document).on("mouseleave", ".overMap lable, .overMap .map-dot", function() {
    $(".map-tooltip").remove();
});

$(document).on("click", "#smallMap_close img", function() {
    $("#smallMap").remove();
});


$(document).on("mouseleave", "#cr-stage canvas", function() {
    Crafty("UnitToolTip").each(function() {
        this.destroy()
    });
});





/*
 * عشان اهجم على المعسكرات والمناورات
 */
$(document).on("click", "#START_ATTACK", function() {

    var x_coord = parseInt($(this).attr("data-x-coord"));
    var y_coord = parseInt($(this).attr("data-y-coord"));
    var Unit = WorldUnit.getWorldUnit(x_coord, y_coord);
    if (!Unit) return;
    var type = Unit.ut;
    var lvl = Unit.l;

    if (!Caesar.World.UnitData.isAttackable(type)) {
        var camp = Caesar.World.UnitTypeData[type];
        if (camp) {
            if (Number(Caesar.DPlayer.Player.porm) < Number(camp.reqProm)) {
                var promTitle = (Caesar.BaseData.Promotion && Caesar.BaseData.Promotion[camp.reqProm]) ? Caesar.BaseData.Promotion[camp.reqProm].Title : camp.reqProm;
                alert_box.failMessage("رتبتك غير كافية للهجوم على هذا الهدف (الرتبة المطلوبة: " + promTitle + ")");
                return;
            }
            for (var mat in camp.MakeReq) {
                var itemKey = camp.MakeReq[mat].Item;
                var itemReq = camp.MakeReq[mat].amount;
                if (Matrial.getPlayerAmount(itemKey) < itemReq) {
                    var itemName = (Caesar.BaseData.Items && Caesar.BaseData.Items[itemKey]) ? Caesar.BaseData.Items[itemKey].name : itemKey;
                    alert_box.failMessage("لا تمتلك تصريح الهجوم المطلوب: " + itemName);
                    return;
                }
            }
        }
        alert_box.failMessage("متطلبات الهجوم على هذا الهدف غير مكتملة");
        return;
    }

    var battel = {
        x_coord: x_coord,
        y_coord: y_coord,
        ar_title: (Caesar.World.UnitTypeData[type] ? Caesar.World.UnitTypeData[type].Title : "هدف"),
        task: BATTEL_TYPES_CONST.ATTACK,
        task_title: "هجوم",
        time: calAttakTime(),
        type: type
    };

    var foundHero = false;
    for (var iii in Caesar.DPlayer.Heros) {
        if (Caesar.DPlayer.Heros[iii].Hero.id_city != Caesar.CurrentCity.City.id_city)
            continue;
        if (Caesar.DPlayer.Heros[iii].Hero.in_city == 1 && Caesar.DPlayer.Heros[iii].Hero.console == 0) {
            Caesar.CurrentHero = Caesar.DPlayer.Heros[iii];
            army.getCurrentArmy(Caesar.CurrentHero);
            foundHero = true;
            break;
        }
    }

    if (!foundHero || !Caesar.CurrentHero || !Caesar.CurrentHero.Hero) {
        alert_box.failMessage("لا يوجد بطل متاح في هذه المدينة (تأكد من وجود بطل غير معين كقنصل وداخل المدينة)!");
        return;
    }

    $("#dialg_box").remove();

    var content = army.dialogBoxContent_forCamp(Caesar.CurrentHero, battel);
    var dialog_box = army.dialogBox(Translate.Title.Box.Hero[UserLag.language], NavBar.Hero, content);
    if ($("#dialg_box").length > 0) {
        $("#dialg_box").animate({
            top: "-800px"
        }, 200, "linear", function() {
            $(this).remove();
            $("body").append(dialog_box);
            $("#dialg_box").attr("type", "hero");
            $("#dialg_box").animate({
                top: "150px"
            }, 200);
            $("#city-hero-list").niceScroll(SCROLL_BAR_PROP);
        });
    } else {
        $("body").append(dialog_box);

        $("#dialg_box").attr("type", "hero");
        $("#dialg_box").animate({
            top: "150px"
        }, 200);
        $("#city-hero-list").niceScroll(SCROLL_BAR_PROP);
    }

    $(".left-nav ul li").each(function() {
        if ($(this).attr("head_title") === "camp") {
            $(this).addClass("selected");
        }
    });


});



$(document).on("click", ".battel-field", function() {

    var title = $(this).attr("data-title");
    var x_coord = parseInt($("#unit_review").attr("x_coord"));
    var y_coord = parseInt($("#unit_review").attr("y_coord"));
    var unite_type = parseInt($("#unit_review").attr("type"));

    $("#unit_review").remove();

    BattelField.battelField({
        x_coord: x_coord,
        y_coord: y_coord,
        unite_type: unite_type,
        navBar: BattelFieldNavBar,
        totalBox: true
    });
});

$(document).on("click", ".close_BF_dialog_box", function() {

    $("#dialg_box_two").remove();
    clearInterval(GENERAL_TIMER);

});



/*   msg fromsmall  box    */
$(document).on("click", "#mail-player-from-world", function() {

    //<img src="images/tech/message_icon.png"  id="mail-player-from-world" data-id-player="${WorldCurrentUnit.__id_player}" data-player-name="${WorldCurrentUnit.__player_name}"/>

    var player_name = $(this).attr("data-player-name");
    var player_id = $(this).attr(" data-id-player");

    $(".close_RB img").trigger("click");
    var dialog_box = menu_bar.dialogBox(Translate.Title.MenuList.Mail[UserLag.language], msg_nav_bar, message.dialogBoxcontent_msgWrite({
        name: player_name,
        id: player_id
    }), 0, "centered-left-nav");
    dialogBoxShow(dialog_box);

});



function addRemainBarryData(xCoord, yCoord) {
    $.ajax({
        url: `${API_URL}/api/AWorld/getBarrayConolizer`,
        data: {
            xCoord: xCoord,
            yCoord: yCoord,
            token: Caesar.Config.AuthToken,
            server: Caesar.Config.idServer
        },
        type: 'GET',
        beforeSend: function(xhr) {
            $("#unit_review .prize-list ul").html(WorldUnit.prize.prizeList(xCoord, yCoord));
        },
        success: function(data, textStatus, jqXHR) {

            if (!Caesar.LBase.isJson(data))
                return Caesar.LBase.Error(data);

            const JsonObject = JSON.parse(data);
            if (JsonObject.length == 0)
                return;

            var under_desc = `  <ul>
                                    <li> 
                                        <label>المدينة :</label>
                                        <span>${escapeHtml(JsonObject[0].CityName)}</span>
                                    </li>
                                    <li> 
                                        <label>الاحداثيات :</label>
                                        <span>${JsonObject[0].x} , ${JsonObject[0].y}</span>
                                    </li>
                                    <li> 
                                        <label>الملك :</label>
                                        <span>${escapeHtml(JsonObject[0].PlayerName)}</span>
                                    </li>
                                    <li> 
                                        <label>${Translate.Button.Chat.League[UserLag.language]} : </label>
                                        <span>${escapeHtml(JsonObject[0].GuildName)}</span>
                                    </li>
                                </ul>`;
            $("#unit_review .under-desc").html(under_desc);
            $("#unit_review .prize-list ul").html("");
        },
        error: function(jqXHR, textStatus, errorThrown) {

        }
    });



}
WorldUnit.prize = {};

WorldUnit.prize.prizes = {};


WorldUnit.prize.PrizFor = {
    'Win': 'Win',
    'Lose': 'Lose',
    'Sp': 'Sp',
    'Plunder': 'Plunder'
};

WorldUnit.prize.PrizeList = {
    'Win': [],
    'Lose': [],
    'Sp': [],
    'Plunder': []
};
WorldUnit.prize._loadedTypes = {};
WorldUnit.prize._loadingTypes = {};

WorldUnit.prize.fetchUnitPrizes = function(unitType, callback) {
    unitType = Number(unitType);
    if (!Number.isSafeInteger(unitType)) {
        console.error('Cannot load prize data for an invalid world unit type:', unitType);
        return;
    }
    if (WorldUnit.prize._loadedTypes[unitType]) {
        if (typeof callback === 'function') callback();
        return;
    }
    if (WorldUnit.prize._loadingTypes[unitType]) return;
    WorldUnit.prize._loadingTypes[unitType] = true;
    var token = (Caesar.Config && Caesar.Config.AuthToken) ? Caesar.Config.AuthToken : '';
    var server = (Caesar.Config && Caesar.Config.idServer) ? Caesar.Config.idServer : 1;
    $.ajax({
        url: `${API_URL}/api/AWorld/getUnitViewPrizes`,
        data: {
            unitType: unitType,
            token: token,
            server: server
        },
        type: 'GET',
        dataType: 'json',
        success: function(res) {
            delete WorldUnit.prize._loadingTypes[unitType];
            if (!res || res.state !== 'ok' || (!Array.isArray(res.prizes) && !res.buckets)) {
                console.error('Failed to load world unit prizes:', res);
                return;
            }
            WorldUnit.prize._loadedTypes[unitType] = true;
            var bucketNames = ['Win', 'Sp', 'Plunder'];
            WorldUnit.prize.PrizeList.Lose = [];
            if (res.buckets && typeof res.buckets === 'object') {
                for (var b = 0; b < bucketNames.length; b++) {
                    var bName = bucketNames[b];
                    if (!Array.isArray(WorldUnit.prize.PrizeList[bName])) {
                        WorldUnit.prize.PrizeList[bName] = [];
                    }
                    WorldUnit.prize.PrizeList[bName] = WorldUnit.prize.PrizeList[bName].filter(function(entry) {
                        return Number(entry && entry.unitType) !== unitType;
                    });
                    var rows = Array.isArray(res.buckets[bName]) ? res.buckets[bName] : [];
                    for (var i = 0; i < rows.length; i++) {
                        WorldUnit.prize.PrizeList[bName].push(rows[i]);
                    }
                }
            } else if (Array.isArray(res.prizes)) {
                if (!WorldUnit.prize.PrizeList.Win) WorldUnit.prize.PrizeList.Win = [];
                WorldUnit.prize.PrizeList.Win = WorldUnit.prize.PrizeList.Win.filter(function(entry) {
                    return Number(entry && entry.unitType) !== unitType;
                });
                for (var i = 0; i < res.prizes.length; i++) {
                    WorldUnit.prize.PrizeList.Win.push(res.prizes[i]);
                }
            }
            if (typeof callback === 'function') callback();
        },
        error: function(xhr, textStatus, errorThrown) {
            delete WorldUnit.prize._loadingTypes[unitType];
            console.error('Failed to request world unit prizes:', textStatus, errorThrown);
        }
    });
};

WorldUnit.prize.fetchAllPrizes = function(callback) {
    if (typeof callback === 'function') callback();
};

WorldUnit['prize']['getUnitPrize'] = function(t, l, u = 'Win') {
    t = Number(t);
    l = Number(l);
    var y = [];
    var typeRows = [];
    var list = (WorldUnit.prize.PrizeList && WorldUnit.prize.PrizeList[u]) ? WorldUnit.prize.PrizeList[u] : [];
    for (var i = 0; i < list.length; i++) {
        var e = list[i];
        if (Number(e.unitType) === t) {
            typeRows.push(e);
            if (Number(e.lvl) === l) {
                y.push(e);
            }
        }
    }
    var isScaledSpecial = (t >= 150 && t <= 155)
        || (t >= 180 && t <= 182)
        || (t >= 184 && t <= 186)
        || (t >= 220 && t <= 222);
    if (y.length === 0 && isScaledSpecial && typeRows.length > 0) {
        var clampedLvl = Math.max(1, Number.isFinite(l) ? l : 1);
        var fallbackLvl = Number(typeRows[0].lvl) || 1;
        for (var j = 0; j < typeRows.length; j++) {
            var rLvl = Number(typeRows[j].lvl) || 1;
            if (rLvl <= clampedLvl && rLvl >= fallbackLvl) {
                fallbackLvl = rLvl;
            }
        }
        for (var k = 0; k < typeRows.length; k++) {
            if ((Number(typeRows[k].lvl) || 1) === fallbackLvl) {
                y.push(typeRows[k]);
            }
        }
    }
    return y;
};

WorldUnit['prize']['getUnitAllLvlsPrize'] = function(t, l = 'Win') {
    t = Number(t);
    var u = [];
    var list = (WorldUnit.prize.PrizeList && WorldUnit.prize.PrizeList[l]) ? WorldUnit.prize.PrizeList[l] : [];
    for (var i = 0; i < list.length; i++) {
        var y = list[i];
        if (Number(y.unitType) === t) {
            u.push(y);
        }
    }
    return u;
};

WorldUnit.prize.prizeList = function(x_coord, y_coord) {
    var u = WorldUnit.getWorldUnit(x_coord, y_coord);
    if (!u) return '';
    var y = Number(u.l), e = Number(u.ut);
    var prizes = WorldUnit.prize.getUnitPrize(e, y);
    if (prizes.length === 0 && !WorldUnit.prize._loadedTypes[e]) {
        WorldUnit.prize.fetchUnitPrizes(e, function() {
            var updated = WorldUnit.prize.prizeList(x_coord, y_coord);
            if (updated) {
                $('#unit_review .prize-list ul').html(updated);
            }
        });
    }
    var html = '';
    var isWilderness = (e >= 1 && e <= 10) || (e >= 30 && e <= 59);
    for (var i = 0; i < prizes.length; i++) {
        var t = prizes[i];
        if (isWilderness && typeof t.prize === 'string' && t.prize.indexOf('coin_') === 0) {
            continue;
        }
        var amt = t.amount_min === t.amount_max ? `${t.amount_min}` : `${t.amount_min}-${t.amount_max}`;
        html += `<li>
            <div class="golden-border">
                <div class="unit-image" style="background-image: url(${Matrial.image(t.prize)})">
                    <div class="amount stroke l-number">(${amt})X</div>
                </div>
            </div>
        </li>`;
    }
    return html;
};

WorldUnit['prize']['prizeAllLvlsList'] = function(xCoord, yCoord, prizeFor = 'Win') {
    var y = WorldUnit.getWorldUnit(xCoord, yCoord);
    if (!y) return '';
    var e = Number(y.l), x = Number(y.ut);
    var prizes = WorldUnit.prize.getUnitAllLvlsPrize(x, prizeFor);
    if (prizes.length === 0 && !WorldUnit.prize._loadedTypes[x]) {
        WorldUnit.prize.fetchUnitPrizes(x, function() {
            var updated = WorldUnit.prize.prizeAllLvlsList(xCoord, yCoord, prizeFor);
            if (updated) {
                $('#camp-prize ul').html(updated);
            }
        });
    }
    var currentLvlPrizes = WorldUnit.prize.getUnitPrize(x, e, prizeFor);
    var currentPrizeMap = {};
    for (var k = 0; k < currentLvlPrizes.length; k++) {
        currentPrizeMap[currentLvlPrizes[k].prize] = currentLvlPrizes[k];
    }
    var seen = [];
    var html = '';
    for (var i = 0; i < prizes.length; i++) {
        var item = prizes[i];
        if (seen.indexOf(item.prize) !== -1) continue;
        seen.push(item.prize);
        if (seen.length > 16) break;
        var currentItem = currentPrizeMap[item.prize];
        var isCurrent = Boolean(currentItem);
        var displayItem = isCurrent ? currentItem : item;
        var amt = displayItem.amount_min === displayItem.amount_max ? `${displayItem.amount_min}` : `${displayItem.amount_min}-${displayItem.amount_max}`;
        html += `<li>
            <div class="golden-border">
                <div class="unit-image ${isCurrent ? '' : 'gray-filter'}" style="background-image: url(${Matrial.image(item.prize)})">
                    <div class="amount stroke l-number">(${amt})X</div>
                </div>
            </div>
        </li>`;
    }
    return html;
};


Caesar.World.Map.posX = function(xCoord, yCoord) {
    return xCoord * 64 - yCoord * 64;
};

Caesar.World.Map.posY = function(xCoord, yCoord) {
    return xCoord * 32 + yCoord * 32;
};


Caesar.World.Map.xCoord = function(x, y) {
    return Math.round((2 * y + x) / 128);
};
Caesar.World.Map.yCoord = function(x, y) {
    return Math.round((2 * y - x) / 128);
};

Caesar.World.Map.widthInTile = function() {
    return Math.ceil(Caesar.MAX_SCREEN_WIDTH / 128);
};
Caesar.World.Map.heightInTile = function() {
    return Math.ceil(Caesar.MAX_SCREEN_HEIGHT / 64);
};



Caesar.World.Map.realCoord = function(coord) {
    return (500 * 500 + Number(coord)) % 500;
};

Caesar.World.Map.posZ = function(xCoord, yCoord) {

    var z_offset_x = (xCoord) < 0 ? -500 : (xCoord) > 499 ? 500 : 1;
    var z_offset_y = (yCoord) < 0 ? -500 : (yCoord) > 499 ? 500 : 1;

    return 500 * 500 * 500 + Math.max(this.realCoord(xCoord) + this.realCoord(yCoord)) + z_offset_y + z_offset_x;

};

