/* 
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
Palace = {

    getRequiredExpansionPalaceLevel: function(cityLevel) {
        return [4, 8, 10][Number(cityLevel)] || 10;
    },

    isExpanable: function() {

        var requiredPalaceLevel = this.getRequiredExpansionPalaceLevel(Caesar.CurrentCity.City.lvl);

        if (Number(Caesar.City.getCity().BuildingLvl.palace) < requiredPalaceLevel) {
            return false;
        } else if (Matrial.getPlayerAmount("expan_plan") < Math.pow(2, Caesar.CurrentCity.City.lvl)) {
            return false;
        } else if (Number(Caesar.CurrentCity.City.food) < (Number(Caesar.CurrentCity.City.lvl) + 1) * 3000) {
            return false;
        } else if (Number(Caesar.CurrentCity.City.wood) < (Number(Caesar.CurrentCity.City.lvl) + 1) * 3000) {
            return false;
        } else if (Number(Caesar.CurrentCity.City.stone) < (Number(Caesar.CurrentCity.City.lvl) + 1) * 3000) {
            return false;
        } else if (Number(Caesar.CurrentCity.City.coin) < (Number(Caesar.CurrentCity.City.lvl) + 1) * 3000) {
            return false;
        } else if (Number(Caesar.CurrentCity.City.metal) < (Number(Caesar.CurrentCity.City.lvl) + 1) * 3000) {
            return false;
        } else {
            return true;
        }
    }
};

Palace.renderCityWilds = function(idCity) {

    var city = Caesar.City.getCity(idCity);
    var wilds = city.Barray || [];
    var maxWilds = Math.min(Number(city.BuildingLvl.palace) || 0, 10);
    var allList = "";

    wilds.forEach(function(wild) {
        allList += `<li data-unit-type="${wild.Type}" data-x-coord="${wild.x_coord}" data-y-coord="${wild.y_coord}">
                        <div>
                            <h1>${getUnitTitle(wild.Type)}</h1>
                        </div>
                        <div>
                            <h1>[ ${getArabicNumbers(wild.x_coord)} , ${getArabicNumbers(wild.y_coord)}]</h1>
                        </div>
                        <div>
                            <h1>${getArabicNumbers(wild.lvl)}</h1>
                        </div>
                        <div>
                            <button class="full-btn full-btn-1x ellipsis abandon">تخلى</button>
                        </div>
                    </li>`;
    });

    var content = `<div id="palace_content" class="box_content">
                        <div class="left-content">
                            <h1>قائمة البرارى</h1>
                            <p>من هنا تستطيع عرض البرارى المملوكة</p>
                            <h1>ملحوظة:</h1>
                            <p>لا يمكنك امتلاك اكثر من ${getArabicNumbers(maxWilds)} برارى</p>
                        </div>
                        <div class="right-content">
                            <div class="th">
                                <div class="td_1 ellipsis" style="width: 24%; margin-left: 2%">${Translate.Title.TH.Wilderness[UserLag.language]}</div>
                                <div class="td_2 ellipsis" style="width: 24%;">${Translate.Title.TH.Coordinate[UserLag.language]}</div>
                                <div class="td_3 ellipsis" style="width: 24%;">${Translate.Title.TH.Lvl[UserLag.language]}</div>
                                <div class="td_5 ellipsis" style="width: 24%;">${Translate.Button.General.Action[UserLag.language]}</div>
                            </div>
                            <ol id="bar_list">${allList}</ol>
                        </div>
                    </div>`;

    $(".box_content").replaceWith(content);
    $("#bar_list").niceScroll(SCROLL_BAR_PROP);
};

Palace.getBarrayEffect = function() {

    var food_bar_effect = 0;
    var wood_bar_effect = 0;
    var stone_bar_effect = 0;
    var metal_bar_effect = 0;

    var barrays = Caesar.CurrentCity.Barray || [];
    for (var index in barrays) {
        var barray = barrays[index];
        var type = Number(barray.Type);
        var level = Number(barray.lvl);
        if (!Number.isFinite(type) || !Number.isFinite(level)) continue;

        var effect = 0.03 * Math.max(1, level);
        if ((type >= 1 && type <= 10) || type === 231) {
            food_bar_effect += effect;
        } else if ((type >= 50 && type <= 59) || type === 232) {
            wood_bar_effect += effect;
        } else if ((type >= 40 && type <= 49) || type === 233) {
            stone_bar_effect += effect;
        } else if ((type >= 30 && type <= 39) || type === 234) {
            metal_bar_effect += effect;
        }
    }

    return {
        food: food_bar_effect,
        wood: wood_bar_effect,
        stone: stone_bar_effect,
        metal: metal_bar_effect
    };

};

Palace.getTotalProduction = function() {
    var city_console = Caesar.Hero.getHero(Caesar.CurrentCity.City.console);

    var console_effect = 0;
    if (city_console) {
        console_effect = (Number(city_console.Hero.point_a) + Number(city_console.Hero.point_a_plus)) / 200;
        console_effect = city_console.Medal.medal_ceasro > $.now() / 1000 ? console_effect : console_effect * 1.25;
    }

    var food_effective = Math.min(Math.floor(Caesar.City.getCity().Jop.food * Caesar.City.getCity().Jop.food_rate / 100), Caesar.CurrentCity.City.pop) * 10;
    var wood_effective = Math.min(Math.floor(Caesar.City.getCity().Jop.wood * Caesar.City.getCity().Jop.wood_rate / 100), Caesar.CurrentCity.City.pop, Caesar.CurrentCity.City.pop - food_effective) * 10;
    var stone_effective = Math.min(Math.floor(Caesar.City.getCity().Jop.stone * Caesar.City.getCity().Jop.stone_rate / 100), Caesar.CurrentCity.City.pop, Math.max(Caesar.CurrentCity.City.pop - food_effective - wood_effective, 0)) * 10;
    var metal_effective = Math.min(Math.floor(Caesar.City.getCity().Jop.metal * Caesar.City.getCity().Jop.metal_rate / 100), Caesar.CurrentCity.City.pop, Math.max(Caesar.CurrentCity.City.pop - food_effective - wood_effective - stone_effective, 0)) * 10;


    var BarrayEffect = Palace.getBarrayEffect();


    return {
        food: food_effective + food_effective * console_effect + BarrayEffect.food * food_effective + Caesar.DPlayer.PlayerEdu.farming * 0.1 * food_effective,
        wood: wood_effective + wood_effective * console_effect + BarrayEffect.wood * wood_effective + Caesar.DPlayer.PlayerEdu.wooding * 0.1 * wood_effective,
        stone: stone_effective + stone_effective * console_effect + BarrayEffect.stone * stone_effective + Caesar.DPlayer.PlayerEdu.stoning * 0.1 * stone_effective,
        metal: metal_effective + metal_effective * console_effect + BarrayEffect.metal * metal_effective + Caesar.DPlayer.PlayerEdu.mining * 0.1 * metal_effective
    };

};


Palace.productionReport = function() {

    var food_effective = Math.min(Math.floor(Caesar.City.getCity().Jop.food * Caesar.City.getCity().Jop.food_rate / 100), Caesar.CurrentCity.City.pop);
    var wood_effective = Math.min(Math.floor(Caesar.City.getCity().Jop.wood * Caesar.City.getCity().Jop.wood_rate / 100), Caesar.CurrentCity.City.pop, Caesar.CurrentCity.City.pop - food_effective);
    var stone_effective = Math.min(Math.floor(Caesar.City.getCity().Jop.stone * Caesar.City.getCity().Jop.stone_rate / 100), Caesar.CurrentCity.City.pop, Math.max(Caesar.CurrentCity.City.pop - food_effective - wood_effective, 0));
    var metal_effective = Math.min(Math.floor(Caesar.City.getCity().Jop.metal * Caesar.City.getCity().Jop.metal_rate / 100), Caesar.CurrentCity.City.pop, Math.max(Caesar.CurrentCity.City.pop - food_effective - wood_effective - stone_effective, 0));

    var console_effect = 0;
    var city_console = Caesar.Hero.getHero(Caesar.CurrentCity.City.console);
    if (city_console) {
        console_effect = (Number(city_console.Hero.point_a) + Number(city_console.Hero.point_a_plus)) / 200;
        console_effect = city_console.Medal.medal_ceasro > $.now() / 1000 ? console_effect : console_effect * 1.25;
    }



    var BarrayEffect = Palace.getBarrayEffect();

    var totalProduction = Palace.getTotalProduction();

    var left_content = `<div class="left-content full production-report"  style="background: url(images/icons/bg_patern.png);">
                            <div class="th">
                                <div class="td_1 ellipsis">${Translate.General.Iron[UserLag.language]}</div>
                                <div class="td_2 ellipsis">${Translate.General.Stone[UserLag.language]}</div>
                                <div class="td_3 ellipsis subject">${Translate.General.Lumber[UserLag.language]}</div>
                                <div class="td_5 ellipsis">${Translate.General.Crops[UserLag.language]}</div>
                                <div class="td_6 ellipsis"></div>
                                <div class="td_6 ellipsis"></div>
                            </div>
                            <div id="scroll-production-report" class="scroll">
                                <div class="tr">
                                    <div class="td_1">${Caesar.City.getCity().Jop.metal*10}</div>
                                    <div class="td_2">${Caesar.City.getCity().Jop.stone*10}</div>
                                    <div class="td_3">${Caesar.City.getCity().Jop.wood*10}</div>
                                    <div class="td_5">${Caesar.City.getCity().Jop.food*10}</div>
                                    <div class="td_6" style="width: 32%; font-size: 14px"> القدرة الانتاجية من المواد</div>
                                </div>
                                <div class="tr">
                                    <div class="td_1">${Caesar.City.getCity().Jop.metal}</div>
                                    <div class="td_2">${Caesar.City.getCity().Jop.stone}</div>
                                    <div class="td_3">${Caesar.City.getCity().Jop.wood}</div>
                                    <div class="td_5">${Caesar.City.getCity().Jop.food}</div>
                                    <div class="td_6" style="width: 32%; font-size: 14px">الوظائف المتاحة</div>
                                </div>
                                <div class="tr">
                                    <div class="td_1">${Caesar.City.getCity().Jop.metal - metal_effective}</div>
                                    <div class="td_2">${Caesar.City.getCity().Jop.stone - stone_effective}</div>
                                    <div class="td_3">${Caesar.City.getCity().Jop.wood  - wood_effective}</div>
                                    <div class="td_5">${Caesar.City.getCity().Jop.food  - food_effective}</div>
                                    <div class="td_6" style="width: 32%; font-size: 14px"> عدد المطلوب من العمال</div>
                                </div>
                                <div class="tr">
                                    <div class="td_1">${metal_effective}</div>
                                    <div class="td_2">${stone_effective}</div>
                                    <div class="td_3">${wood_effective}</div>
                                    <div class="td_5">${food_effective}</div>
                                    <div class="td_6" style="width: 32%; font-size: 14px"> عدد العاملين</div>
                                </div>
                                <div class="tr">
                                    <div class="td_1"><input id="metal-rate-input" type="text" class="only_num input" style="width: 60%; height: 69%; margin-top: 6px;" max="100" min="0" step="1" value="${Caesar.City.getCity().Jop.metal_rate}"/></div>
                                    <div class="td_2"><input id="stone-rate-input" type="text" class="only_num input" style="width: 60%; height: 69%; margin-top: 6px;" max="100" min="0" step="1" value="${Caesar.City.getCity().Jop.stone_rate}"/></div>
                                    <div class="td_3"><input id="wood-rate-input" type="text" class="only_num input" style="width: 60%; height: 69%; margin-top: 6px;" max="100" min="0" step="1" value="${Caesar.City.getCity().Jop.wood_rate}"/></div>
                                    <div class="td_5"><input id="food-rate-input" type="text" class="only_num input" style="width: 60%; height: 69%; margin-top: 6px;" max="100" min="0" step="1" value="${Caesar.City.getCity().Jop.food_rate}"/></div>
                                    <div class="td_6" style="width: 32%; font-size: 14px"> <button id="change-city-pro-rate" class="full-btn-3x">تعديل النسب</button></div>
                                </div>

                                <div class="tr green">
                                    <div class="td_1">${metal_effective*10}</div>
                                    <div class="td_2">${stone_effective*10}</div>
                                    <div class="td_3">${wood_effective*10}</div>
                                    <div class="td_5">${food_effective*10}</div>
                                    <div class="td_6" style="width: 32%; font-size: 14px">الانتاج الاساسى</div>
                                </div>

                                <div class="tr">
                                    <div class="td_1">${Math.floor(metal_effective*console_effect*10)}</div>
                                    <div class="td_2">${Math.floor(stone_effective*console_effect*10)}</div>
                                    <div class="td_3">${Math.floor(wood_effective*console_effect*10)}</div>
                                    <div class="td_5">${Math.floor(food_effective*console_effect*10)}</div>
                                    <div class="td_6" style="width: 32%; font-size: 14px"> دعم الابطال</div>
                                </div>

                                <div class="tr">
                                    <div class="td_1">${Math.floor(Caesar.DPlayer.PlayerEdu.mining*0.1*metal_effective*10)}</div>
                                    <div class="td_2">${Math.floor(Caesar.DPlayer.PlayerEdu.stoning*0.1*stone_effective*10)}</div>
                                    <div class="td_3">${Math.floor(Caesar.DPlayer.PlayerEdu.wooding*0.1*wood_effective*10)}</div>
                                    <div class="td_5">${Math.floor(Caesar.DPlayer.PlayerEdu.farming*0.1*food_effective*10)}</div>
                                    <div class="td_6" style="width: 32%; font-size: 14px"> دعم الدراسات</div>
                                </div>
                                <div class="tr">
                                    <div class="td_1">${Math.floor(metal_effective*BarrayEffect.metal*10)}</div>
                                    <div class="td_2">${Math.floor(stone_effective*BarrayEffect.stone*10)}</div>
                                    <div class="td_3">${Math.floor(wood_effective*BarrayEffect.wood*10)}</div>
                                    <div class="td_5">${Math.floor(food_effective*BarrayEffect.food*10)}</div>
                                    <div class="td_6" style="width: 32%; font-size: 14px"> دعم البرارى</div>
                                </div>
                                <div class="tr">
                                    <div class="td_1">${Math.floor(metal_effective*BarrayEffect.metal*10)}</div>
                                    <div class="td_2">${Math.floor(stone_effective*BarrayEffect.stone*10)}</div>
                                    <div class="td_3">${Math.floor(wood_effective*BarrayEffect.wood*10)}</div>
                                    <div class="td_5">${Math.floor(food_effective*BarrayEffect.food*10)}</div>
                                    <div class="td_6" style="width: 32%; font-size: 14px"> دعم البرارى</div>
                                </div>
                                <div class="tr">
                                    <div class="td_1">${Math.floor(metal_effective*10* (Caesar.DPlayer.PlayerState.metal > $.now()/1000 ? 0.25 : 0))}</div>
                                    <div class="td_2">${Math.floor(stone_effective*10* (Caesar.DPlayer.PlayerState.stone > $.now()/1000 ? 0.25 : 0))}</div>
                                    <div class="td_3">${Math.floor(wood_effective*10 * (Caesar.DPlayer.PlayerState.wood > $.now()/1000 ? 0.25 : 0))}</div>
                                    <div class="td_5">${Math.floor(food_effective*10 * (Caesar.DPlayer.PlayerState.food > $.now()/1000 ? 0.25 : 0))}</div>
                                    <div class="td_6" style="width: 32%; font-size: 14px">مواد زيادة الانتاج</div>
                                </div>
                                <div class="tr">
                                    <div class="td_1">${Caesar.CurrentCity.City.metal_out}</div>
                                    <div class="td_2">${Caesar.CurrentCity.City.stone_out}</div>
                                    <div class="td_3">${Caesar.CurrentCity.City.wood_out}</div>
                                    <div class="td_5 red">-${Caesar.CurrentCity.City.food_out}</div>
                                    <div class="td_6" style="width: 32%; font-size: 14px">الاستهلاك</div>
                                </div>
                                <div class="tr">
                                    <div class="td_1">${Caesar.CurrentCity.City.metal_in - Caesar.CurrentCity.City.metal_out}</div>
                                    <div class="td_2">${Caesar.CurrentCity.City.stone_in - Caesar.CurrentCity.City.stone_out}</div>
                                    <div class="td_3">${Caesar.CurrentCity.City.wood_in  - Caesar.CurrentCity.City.wood_out}</div>
                                    <div class="td_5">${Caesar.CurrentCity.City.food_in  - Caesar.CurrentCity.City.food_out}</div>
                                    <div class="td_6" style="width: 32%; font-size: 14px">الناتج الاجمالى</div>
                                </div>
                            </div>
                        </div>`;


    return left_content;
};

Palace.cityGarrison = function(offset, id_hero) {

    offset = Number.isFinite(Number(offset)) ? Math.max(0, Math.floor(Number(offset) / 7) * 7) : 0;

    var heroList = '';

    var Garrison = (Caesar.City.getCity().Garrison || []).filter(function(hero) {
        return hero.isAlly !== true;
    });
    offset = Math.min(offset, Math.max(0, Math.floor((Garrison.length - 1) / 7) * 7));

    for (var iii = 0 + offset; iii < 7 + offset; iii++) {

        if (Garrison[iii]) {
            var heroName = escapeHtml(Garrison[iii].HeroName || Garrison[iii].name || "");
            var lordName = escapeHtml(Garrison[iii].LordName || "");
            var canRemove = !Garrison[iii].status || Garrison[iii].status === "stationed";

            heroList += `<li class="tr ${Number(id_hero) === Number(Garrison[iii].id_hero) ?  "selected" : ""}" data-offset="${iii}" data-id-hero="${Garrison[iii].id_hero}">
                            <div class="td_1" style="width: 24%; margin-left: 2%;">
                                <div class="image">
                                    <div class="wrapper">
                                        <div class="hero-avatar" style="background-image: url(${Caesar.BaseData.HeroAvatar[Garrison[iii].avatar]})">
                                        </div>
                                    </div>
                                </div>
                                <div class="name ellipsis">
                                    (${heroName})
                                </div>
                            </div>
                            <div class="td_2" style="width: 24%;">${lordName}</div>
                            <div class="td_3" style="width: 24%;">
                                <div class="hero-lvl">
                                    ${Garrison[iii].lvl}
                                </div>
                            </div>
                            <div class="td_5" style="width: 24%;">
                                <button class="full-btn-3x remove-hero-city-garrison" data-hero-name="${heroName}" data-id-hero="${Garrison[iii].id_hero}" ${canRemove ? "" : "disabled"} style="width: 50%;float: left">ازالة البطل</button>
                                    <button class="full-btn-3x show-hero-detailed-review" data-id-hero="${Garrison[iii].id_hero}"  style="width: 45%; float: right"> عرض</button>
                            </div>
                        </li>`;

        } else {
            heroList += `<li class="tr"></li>`;
        }

    }

    var content = ` <div class="left-content ">
                        <h1>حراس المدينة</h1>
                    <p>
                            من هنا تستطيع إدارة أبطالك المتمركزين في المدينة. حاميات الحلفاء تظهر في البلازا.<br>
                        <br>
                        <br>

                    </p>
                    <h1>ملحوظة:</h1>
                    <p>
                          يظهر عمدة المدينة في قسم الإنتاج، ولا يظهر ضمن قائمة الحراس.
                    </p>
                    </div>
                    <div class="right-content">
                        <div class="th">
                            <div class="td_1 ellipsis" style="width: 24%; margin-left: 2%;">${Translate.Title.TH.Hero[UserLag.language]}</div>
                            <div class="td_2 ellipsis" style="width: 24%;">${Translate.Title.TH.Lord[UserLag.language]}</div>
                            <div class="td_3 ellipsis" style="width: 24%;">${Translate.Title.TH.Lvl[UserLag.language]}</div>
                            <div class="td_5 ellipsis" style="width: 24%;">${Translate.Button.General.Action[UserLag.language]}</div>
                        </div>
                        <ol id="city-garrison-list" class="territory-card-list" data-page-offset="${offset}">
                            ${heroList}
                        </ol>
                        <div id="city-garrison-footer" class="right-content-footer">
                            <div class="right">
                                <div class="wrapper" id="change-garrison-order">
                                    <button data-direction="up" class="order-up pull-R"></button>
                                    <button data-direction="down" class="order-down pull-L"></button>
                                </div>
                            </div>
                            <div class="middle">
                                <div class="wrapper">
                                    <button class="GO_L_1" data-direction="dec"></button>
                                    <label>${Math.floor(offset/7) + 1}/${Math.max(1, Math.ceil(Garrison.length/7))}</label>
                                    <button class="GO_R_1" data-direction="inc"></button>
                                </div>
                            </div>
                            <div class="left">
                                <button id="add-city-garrison" class="full-btn-3x">${Translate.Button.Building.AddHero[UserLag.language]}</button>
                            </div>
                        </div>
                    </div>`;

    return content;
};

Palace.cityGarrisonHeros = [];

Palace.getCityGarison = function() {

    return Caesar.City.getCityGarrison();

};




$(document).on("click", ".acce-building-from-palace", function() {

    var idTask = $(this).attr("data-id-task");

    var matrial_to_use = [
        "archit_a",
        "archit_b",
        "archit_c",
        "archit_d"
    ];

    BoxOfMatrialToUse(matrial_to_use, "building_acce", 1, idTask);

});



$(document).on("click", "#change-city-taxs", function() {

    var new_val = Number($("#city-name-val").val());

    if (typeof new_val !== "number" || new_val > 100) {

        alert_box.failMessage("لا يمكن ان تكون قيمة الضرائب اكثر من 100%");
        return;

    }

    var idCity = Caesar.CurrentCity.City.id_city;
    $.ajax({

        url: `${API_URL}/api/ACityPalace/updateTaxs`,
        data: {
            idCity: idCity,
            newTaxRate: new_val,
            token: Caesar.Config.AuthToken,
            server: Caesar.Config.idServer
        },

        type: 'POST',
        beforeSend: function(xhr) {

        },
        success: function(data, textStatus, jqXHR) {


            if (!Caesar.LBase.isJson(data))
                return Caesar.LBase.Error(data);


            var JsonObject = JSON.parse(data);

            if (JsonObject.state === "ok") {

                if (JsonObject.City && typeof JsonObject.City === "object") {
                    Caesar.City.getCity(idCity).City = JsonObject.City;
                }
                city_profile.refresh_resource_view();
                alert_box.succesMessage("تم تعديل قيمة الضرائب بنجاح");
                $("#dialg_box .left-nav ul .selected").click();

            } else {


                Caesar.LBase.Error(data);

            }

        },
        error: function(jqXHR, textStatus, errorThrown) {

        }

    });

});

$(document).on("click", "#change-city-name", function() {

    var new_name = $("#city-name-val").val();

    if (new_name.length < 1) {
        alert_box.failMessage("لا يجوز ترك اسم المدينة فارغًا");
        return;
    }

    var idCity = Caesar.CurrentCity.City.id_city;
    $.ajax({

        url: `${API_URL}/api/ACityPalace/updateName`,
        data: {
            NewName: new_name,
            idCity: Caesar.CurrentCity.City.id_city,
            token: Caesar.Config.AuthToken,
            server: Caesar.Config.idServer
        },
        type: 'POST',
        success: function(data, textStatus, jqXHR) {

            if (!Caesar.LBase.isJson(data))
                return Caesar.LBase.Error(data);


            var JsonObject = JSON.parse(data);

            if (JsonObject.state === "ok") {

                if (JsonObject.City && typeof JsonObject.City === "object") {
                    Caesar.City.getCity(idCity).City = JsonObject.City;
                }
                alert_box.succesMessage("تم تعديل اسم المدينة بنجاح");
                $("#city-data .name").html(new_name);
            }

        },
        error: function(jqXHR, textStatus, errorThrown) {

        }

    });

});



$(document).on("click", "#expan-city button", function() {

    alert_box.confirmDialog("تأكيد توسيع المدينة", function() {

        if (!Palace.isExpanable() || Caesar.CurrentCity.City.lvl > 2) {
            alert_box.failMessage("لا يمكن توسيع المدينة");
            return;
        }

        var idCity = Caesar.CurrentCity.City.id_city;
        $.ajax({

            url: `${API_URL}/api/ACityPalace/expandCity`,
            data: {
                idCity: Caesar.CurrentCity.City.id_city,
                token: Caesar.Config.AuthToken,
                server: Caesar.Config.idServer
            },
            type: 'POST',
            beforeSend: function(xhr) {

            },
            success: function(data, textStatus, jqXHR) {

                if (!Caesar.LBase.isJson(data))
                    return Caesar.LBase.Error(data);


                var JsonObject = JSON.parse(data);

                if (JsonObject.state === "ok") {

                    var expandedCity = JsonObject.City;
                    var expandedCityId = Number(expandedCity.id_city);
                    Matrial.takeFrom("expan_plan", Math.pow(2, Caesar.CurrentCity.City.lvl));
                    Caesar.City.getCity(idCity).City = expandedCity;
                    if (Number(Caesar.CurrentCity.City.id_city) === expandedCityId) {
                        Caesar.CurrentCity.City = expandedCity;
                    }
                    if (typeof Caesar.City.refreshBtnList === 'function') {
                        Caesar.City.refreshBtnList();
                    }
                    Caesar.WsLib.Base.refreshWorldCitiesForPlayers({
                        xCoord: expandedCity.x,
                        yCoord: expandedCity.y,
                        idCity: expandedCity.id_city,
                        idPlayer: expandedCity.id_player,
                        idGuild: Caesar.DPlayer.Player.id_guild,
                        CityLvl: expandedCity.lvl,
                        CityFlag: expandedCity.flag || "0",
                        CityFlagExpiresAt: Number(expandedCity.flag_expires_at) || 0,
                        CityFlagTag: String(expandedCity.flag_tag || "")
                    });
                    if (typeof ws !== "undefined" && ws && ws.readyState === 1) {
                        ws.send(JSON.stringify({
                            url: "World/refreshWorldCitiesForPlayers",
                            data: { idCity: expandedCity.id_city }
                        }));
                    }
                    $(".nav_bar .left-nav ul li").each(function() {

                        if ($(this).attr("head_title") === "expantion") {
                            $(this).trigger("click");
                        }

                    });

                    window.requestAnimationFrame(function() {
                        if (Number(Caesar.CurrentCity.City.id_city) === expandedCityId) {
                            fillCityWithBuilding();
                        }
                    });

                    alert_box.succesMessage("تم توسيع المدينة بنجاح");


                } else {

                    Caesar.LBase.Error(data);

                }

            },
            error: function(jqXHR, textStatus, errorThrown) {

            }

        });



    });

});

$(document).on("click", "#bar_list .abandon", function() {

    var list_ = $(this).parents("li");
    var x_coord = list_.attr("data-x-coord");
    var y_coord = list_.attr("data-y-coord");
    var unite_type = list_.attr("data-unit-type");
    var unit_for = null;

    if (WorldUnit.isDesert(unite_type)) {
        unit_for = "stone";
    } else if (WorldUnit.isRiver(unite_type)) {
        unit_for = "food";
    } else if (WorldUnit.isWood(unite_type)) {
        unit_for = "wood";
    } else if (WorldUnit.isMountain(unite_type)) {
        unit_for = "metal";
    }


    if (unit_for === null) {
        alert_box.failMessage("in valid barray");
        return;
    }

    alert_box.confirmDialog("تأكيد التخلي عن البرية", function() {

        var idCity = Caesar.CurrentCity.City.id_city;

        $.ajax({
            url: `${API_URL}/api/ACityPalace/barryAbandon`,
            data: {
                idCity: idCity,
                xCoord: x_coord,
                yCoord: y_coord,
                token: Caesar.Config.AuthToken,
                server: Caesar.Config.idServer
            },
            type: 'POST',
            success: function(data, textStatus, jqXHR) {

                if (isJson(data)) {

                    var json_data = typeof data === "string" ? JSON.parse(data) : data;

                } else {
                    Caesar.LBase.Error(data);
                    return;
                }

                if (!json_data || json_data.state !== "ok") {
                    alert_box.failMessage(json_data && json_data.msg ? json_data.msg : "تعذر التخلي عن البرية");
                    return;
                }

                alert_box.succesMessage("تم التخلى عن البرية بنجاح");
                if (ws && ws.readyState === 1) {
                    ws.send(JSON.stringify({
                        url: "World/refreshWorldCityColonization",
                        data: {
                            xCoord: Number(x_coord),
                            yCoord: Number(y_coord)
                        }
                    }));
                }
                Caesar.City.getCityBase(idCity);
                Caesar.City.getCityBarray(idCity).fail(function(jqXHR) {
                    console.error("Failed to refresh city wildernesses", jqXHR.status, jqXHR.statusText);
                    alert_box.failMessage("تم التخلي عن البرية، لكن تعذر تحديث القائمة");
                });

            },
            error: function(jqXHR, textStatus, errorThrown) {

            }

        });

    });


});



/*     chanege garrio  list*/
$(document).on("click", "#city-garrison-footer .middle .wrapper button", function() {

    var direction = $(this).data("direction");
    var pageOffset = Number($("#city-garrison-list").data("page-offset")) || 0;
    var garrisonCount = (Caesar.City.getCity().Garrison || []).filter(function(hero) {
        return hero.isAlly !== true;
    }).length;

    if (direction === "inc") {

        if (pageOffset + 7 >= garrisonCount)
            return;

        $("#palace_content").html(Palace.cityGarrison(pageOffset + 7));

    } else if (direction === 'dec') {

        if (pageOffset <= 0)
            return;

        $("#palace_content").html(Palace.cityGarrison(pageOffset - 7));

    }

});
Caesar.Building.Palace.HeroGarrisonList = function() {
    var heroList = "";
    var counter = 0;

    var idCity = Number(Caesar.CurrentCity.City.id_city);

    for (var jjj in Caesar.DPlayer.Heros) {

        var HeroIn = Caesar.DPlayer.Heros[jjj];
        var alreadyInGarr = false;
        if (Number(Caesar.DPlayer.Heros[jjj].Hero.id_city) !== idCity)
            continue;
        for (var iii in Caesar.CurrentCity.Garrison) {
            if (Caesar.CurrentCity.Garrison[iii].id_hero === HeroIn.Hero.id_hero)
                alreadyInGarr = true;
        }
        if (alreadyInGarr)
            continue;

        if (Hero.readyForBattel(Caesar.DPlayer.Heros[jjj])) {
            counter++;
            heroList += `<li class="tr">
                            <div class="td_1" style="width: 25%">
                                <div class="wrapper">
                                    <div class="image" style="background-image: url(${Caesar.BaseData.HeroAvatar[Caesar.DPlayer.Heros[jjj].Hero.avatar]})">

                                    </div>
                                </div>
                            </div>
                            <div class="td_2" style="width: 30%">
                                <div class="name" style="width: 100%">(${Caesar.DPlayer.Heros[jjj].Hero.name})</div>
                            </div>
                            <div class="td_3" style="width: 20%">
                                <div class="lvl"> ${Caesar.DPlayer.Heros[jjj].Hero.lvl}</div>
                            </div>
                            <div class="td_4" style="width: 25%">
                                <button class="full-btn-3x add-city-hero-garrison" data-id-hero="${Caesar.DPlayer.Heros[jjj].Hero.id_hero}">اضافة</button>
                            </div>
                        </li>`;

        }

    }

    var loopEnd = Math.max(0, 10 - counter);

    for (var iii = 0; iii < loopEnd; iii++) {

        heroList += "<li class='tr'></li>"

    }
    return heroList;


};


$(document).on("click", "#add-city-garrison", function() {


    var heroList = Caesar.Building.Palace.HeroGarrisonList();



    var overLay = ` <div id="over_lay" class="select_over_lay">
                        <div id="select_from">
                            <div class="head_bar">
                                <img src="images/style/head_bar.png" class="banner">
                                <div class="title">قائمة الابطال</div>
                                <img class="close close_select_menu" src="images/btns/close_b.png">
                            </div>
                            <p style="clear: both"></p>
                            <div id="hero-select-list">
                                <ol>
                                    ${heroList}
                                </ol>
                            </div>
                        </div>
                    </div>`;


    $("body").append(overLay);
    $("#hero-select-list ol").niceScroll(SCROLL_BAR_PROP);

});


/*   add hero to city Garrison   */
$(document).on("click", "#hero-select-list .add-city-hero-garrison", function(e) {

    e.stopPropagation();
    var id_hero = $(this).data("id-hero");

    if (!id_hero)
        return;

    var self = $(this);

    for (var iii in Caesar.City.getCity().Garrison) {
        if (Number(id_hero) === Caesar.City.getCity().Garrison[iii].id_hero) {

            alert_box.failMessage("لا يمكنك إضافة هذا البطل لأنه موجود في حراسة المدينة بالفعل.");
            self.parents(".tr").remove();
            $("#hero-select-list ol").append("<li class='tr'></li>");
            return;

        }

    }

    var idCity = Caesar.CurrentCity.City.id_city;

    alert_box.confirmDialog(" تأكيد اضافة البطل الى حراسة المدينة", function() {


        $.ajax({
            url: `${API_URL}/api/ACityPalace/addCityGarrison`,
            data: {
                idHero: id_hero,
                idCity: idCity,
                token: Caesar.Config.AuthToken,
                server: Caesar.Config.idServer
            },
            type: 'POST',
            beforeSend: function(xhr) {
                self.attr("disabled", "disabled");

                waitCursor();
            },
            success: function(data, textStatus, jqXHR) {
                unwaitCursor();

                if (!Caesar.LBase.isJson(data))
                    return Caesar.LBase.Error(data);

                var JsonObject = JSON.parse(data);


                if (JsonObject.state === "ok") {

                    self.parents(".tr").remove();
                    $("#hero-select-list ol").append("<li class='tr'></li>");
                    alert_box.succesMessage("تم اضافة البطل بنجاح");
                    Caesar.City.getCity(idCity).Garrison = JsonObject.Garrison;
                    $("#palace_content").html(Palace.cityGarrison($("#city-garrison-list").data("page-offset")));
                    $("#hero-select-list ol").html(Caesar.Building.Palace.HeroGarrisonList());

                } else {

                    self.removeAttr("disabled");
                    alert_box.failMessage(" لا يمكن اضافة البطل");

                }

            },
            error: function(jqXHR, textStatus, errorThrown) {

            }
        });


    });

});





/*   remove hero from garrison  */
$(document).on("click", ".remove-hero-city-garrison", function(e) {

    e.stopPropagation();

    var id_hero = $(this).data("id-hero");
    var h_name = $(this).data("hero-name");
    var self = $(this);
    var idCity = Caesar.CurrentCity.City.id_city;
    var isResidencePanel = $(".building_residence_army").length > 0;
    var confirmation = isResidencePanel
        ? `تأكيد طرد وإعادة البطل ${escapeHtml(h_name)} إلى مدينته الأصلية`
        : `تأكيد سحب البطل ${escapeHtml(h_name)} من حراسة المدينة (${escapeHtml(Caesar.CurrentCity.City.name)})`;
    alert_box.confirmDialog(confirmation, function() {

        $.ajax({
            url: `${API_URL}/api/ACityPalace/removeHeroFromGarrison`,
            data: {
                idHero: id_hero,
                idCity: idCity,
                token: Caesar.Config.AuthToken,
                server: Caesar.Config.idServer
            },
            beforeSend: function(xhr) {
                self.attr("disabled", "disabled");
                waitCursor();
            },
            type: 'POST',
            success: function(data, textStatus, jqXHR) {
                unwaitCursor();

                if (!Caesar.LBase.isJson(data)) {
                    self.removeAttr("disabled");
                    return Caesar.LBase.Error(data);
                }

                var JsonObject = JSON.parse(data);


                if (JsonObject.state === "ok") {

                    alert_box.succesMessage(isResidencePanel
                        ? "تم إرسال البطل في مسيرة العودة"
                        : "تم سحب البطل بنجاح");
                    Caesar.City.getCity(idCity).Garrison = JsonObject.Garrison;
                    var playerHero = Caesar.Hero.getHero(id_hero);
                    if (playerHero)
                        playerHero.Hero = JsonObject.Hero;

                    var residencePanel = $(".building_residence_army");
                    if (residencePanel.length) {
                        var place = residencePanel.data("building-place");
                        var offset = Number($("#plaza-residence-army-list .tr:first-child").data("offset")) || 0;
                        residencePanel.replaceWith(Building.dialogBoxContent_forResidenceArmy(place, offset));
                    } else {
                        $("#palace_content").html(Palace.cityGarrison($("#city-garrison-list").data("page-offset")));
                    }
                } else if (JsonObject.state === "error_garrison_busy") {
                    self.removeAttr("disabled");
                    alert_box.failMessage("لا يمكن سحب البطل أثناء وصوله أو مشاركته في معركة");
                } else {
                    self.removeAttr("disabled");
                    alert_box.failMessage("تعذر سحب البطل من حراسة المدينة");
                }
            },
            error: function(jqXHR, textStatus, errorThrown) {
                unwaitCursor();
                self.removeAttr("disabled");
                alert_box.failMessage("تعذر الاتصال بالخادم لإعادة البطل");
            }
        });

    });


});

$(document).on("click", ".plaza-residence-army-page", function(e) {
    e.stopPropagation();
    if ($(this).prop("disabled"))
        return;

    var place = $(this).data("building-place");
    var offset = Number($(this).data("offset")) || 0;
    $(".building_residence_army").replaceWith(Building.dialogBoxContent_forResidenceArmy(place, offset));
});

$(document).on("click", ".plaza-residence-army-review", function(e) {
    e.stopPropagation();
    var heroId = Number($(this).data("id-hero"));
    var garrison = Caesar.City.getCity().Garrison || [];
    var hero = garrison.find(function(entry) {
        return Number(entry.id_hero) === heroId;
    });
    if (!hero || !hero.Army) {
        alert_box.failMessage("تعذر تحميل تفاصيل قوات البطل");
        return;
    }

    var armySlots = ["f_1", "f_2", "f_3", "b_1", "b_2", "b_3"];
    var armyRows = armySlots.map(function(slot) {
        var amount = Number(hero.Army[slot + "_num"]) || 0;
        var type = Number(hero.Army[slot + "_type"]) || 0;
        var formation = slot.charAt(0) === "f" ? "الأمامي" : "الخلفي";
        return amount > 0
            ? `<li>الفيلق ${formation} ${slot.slice(2)}: النوع ${type} — ${getArabicNumbers(amount)} جندي</li>`
            : "";
    }).filter(Boolean).join("");
    if (!armyRows)
        armyRows = "<li>لا توجد قوات مرافقة للبطل</li>";
    alert_box.alert3X2(
        "تفاصيل قوات " + escapeHtml(hero.HeroName || hero.name || ""),
        `<ul>${armyRows}</ul>`
    );
});


/* select from current city garrison */
$(document).on("click", "#city-garrison-list .tr", function(e) {
    e.stopPropagation();
    if ($(this).data("id-hero") !== undefined) {

        $("#city-garrison-list .selected").removeClass("selected");
        $(this).addClass("selected");

    }

});




/*    change cityGarison- order*/
$(document).on("click", "#change-garrison-order button", function() {

    var id_hero = Number($("#city-garrison-list .selected").data("id-hero"));
    var offset = Number($("#city-garrison-list").data("page-offset")) || 0;
    var direction = $(this).data("direction");
    if (!id_hero || !["up", "down"].includes(direction))
        return;

    $.ajax({
        url: `${API_URL}/api/ACityPalace/reordCityGarrison`,
        data: {
            idHero: id_hero,
            idCity: Caesar.CurrentCity.City.id_city,
            Direction: direction,
            token: Caesar.Config.AuthToken,
            server: Caesar.Config.idServer
        },
        type: 'POST',
        beforeSend: function(xhr) {
            waitCursor();
            $("#city-garrison-footer button").attr("disabled", "disabled");
        },
        success: function(data, textStatus, jqXHR) {
            unwaitCursor();
            $("#city-garrison-footer button").removeAttr("disabled");


            if (!Caesar.LBase.isJson(data))
            {
                Caesar.LBase.Error(data);
                Palace.getCityGarison().done(function() {
                    $("#palace_content").html(Palace.cityGarrison(offset, id_hero));
                });
                return;
            }

            var JsonObject = typeof data === "string" ? JSON.parse(data) : data;

            if (JsonObject.state === "ok") {

                Palace.getCityGarison().done(function() {
                    $("#palace_content").html(Palace.cityGarrison(offset, id_hero));
                    $("#city-garrison-footer button").removeAttr("disabled");
                });
            } else {
                alert_box.failMessage("تعذر حفظ ترتيب الحراس");
                Palace.getCityGarison().done(function() {
                    $("#palace_content").html(Palace.cityGarrison(offset, id_hero));
                });
            }
        },
        error: function(jqXHR, textStatus, errorThrown) {
            unwaitCursor();
            $("#city-garrison-footer button").removeAttr("disabled");
            console.error("Failed to save city garrison order", jqXHR.status, textStatus, errorThrown);
            alert_box.failMessage("تعذر حفظ ترتيب الحراس");
            Palace.getCityGarison().done(function() {
                $("#palace_content").html(Palace.cityGarrison(offset, id_hero));
            });
        }

    });

});
SPY = {

    onCity: function(x_coord, y_coord, id_player) {



    },
    sendSpy: function(x_coord, y_coord) {

        var idCity = Caesar.CurrentCity.City.id_city;
        if (isNaN(Caesar.CurrentCity.City.spies)) {
            alert_box.failMessage("لا يوجد عدد كافى من الجواسيس");
            return;
        }
        var msg = `تأكيد إرسال جواسيس إلى <br/> [${x_coord} , ${y_coord}]`;
        var container = `<div class="spy-wrapper">
                                <div class="pull-L">
                                    <img src="images/items/item027.jpg" class="image">
                                </div>
                                <div class="pull-R">
                                    <div class="right pull-R">
                                        <input type="text" id="number-to-use" class="input only_num" step="${Caesar.CurrentCity.City.spies}" max="${Caesar.CurrentCity.City.spies}" min="0">
                                    </div>
                                    <div class="left pull-L">
                                        <div>استعمال</div>
                                        <div class="possess">
                                            تمتلك  ${Caesar.CurrentCity.City.spies}
                                        </div>
                                    </div>
                                </div>
                            </div>`;
        alert_box.confirmWithInput(msg, container, function() {

            var number_to_use = $("#number-to-use").val();
            if (!number_to_use || Number(number_to_use) <= 0) {
                alert_box.failMessage("عدد الجواسيس غير كافى للقيام بعملية التجسس");
                return;
            } else if (Number(number_to_use) > Number(Caesar.CurrentCity.City.spies) || isNaN(Caesar.CurrentCity.City.spies)) {
                alert_box.failMessage("لا يوجد عدد كافى من الجواسيس");
                return;
            } else {
                $.ajax({
                    url: `${API_URL}/api/ASpy/start`,
                    data: {
                        xCoord: x_coord,
                        yCoord: y_coord,
                        spyNum: number_to_use,
                        idCity: idCity,
                        token: Caesar.Config.AuthToken,
                        server: Caesar.Config.idServer
                    },
                    type: 'POST',
                    beforeSend: function(xhr) {

                    },
                    success: function(data, textStatus, jqXHR) {

                        if (!Caesar.LBase.isJson(data))
                            return Caesar.LBase.Error(data);
                        var JsonObject = JSON.parse(data);

                        if (JsonObject.state === "ok") {

                            if (JsonObject.City && typeof JsonObject.City === "object") {
                                Caesar.City.getCity(idCity).City = JsonObject.City;
                            } else if (Caesar.City.getCity(idCity) && Caesar.City.getCity(idCity).City) {
                                Caesar.City.getCity(idCity).City.spies = Math.max(0, Number(Caesar.City.getCity(idCity).City.spies || 0) - Number(number_to_use));
                            }
                            PLAYER_NOTIF.spy_task = Number(PLAYER_NOTIF.spy_task) + 1;
                            Fixed.refreshPlayerNotif();
                            city_profile.refresh_army_view();
                            alert_box.succesMessage("تم ارسال الجواسيس بنجاح");
                            $(".close_RB img").trigger("click");
                        }



                    },
                    error: function(jqXHR, textStatus, errorThrown) {

                    }
                });
            }

        });
    }



};
$("#WorldCity").click(function() {

    afterChangeView();

    if ($(this).attr("data-view") === "world") {

        Caesar.GE.switchSceneView("World", "City");

        if (Animation.currentUnitArrow && typeof Animation.currentUnitArrow.hide === "function") {
            Animation.currentUnitArrow.hide();
        }

        $(this).attr("data-view", "city");
        $(this).html(Translate.Button.Chat.World[UserLag.language]);
        $("#hide-show").hide();
        //Crafty.audio.stop("bird_sound");
        $("#smallMap-icon").hide();
        $(".nav-to-city").hide();

    } else if ($(this).attr("data-view") === "city" || $(this).data("view") === "city") {
        var curCity = Caesar.CurrentCity && Caesar.CurrentCity.City ? Caesar.CurrentCity.City : null;
        if (curCity) {
            $("#x_coord-input input").val(curCity.x);
            $("#y_coord-input input").val(curCity.y);
        }

        var enterWorldScene = function() {
            Caesar.GE.switchSceneView("City", "World");
        };

        if (!Caesar.World.Map.CityFound) {
            Caesar.World.Map.getWorldCity().done(enterWorldScene);
        } else {
            enterWorldScene();
        }

        $(this).attr("data-view", "world");
        $(this).html("المدينة");
        $("#hide-show").show();

        $("#smallMap-icon").show();
        $(".nav-to-city").show();
    }

});




$(document).on("click", "#player-city-list ul li", function() {

    afterChangeView();

    var index = Number($(this).attr("data-index"));
    var id_city = Number($(this).attr("data-id-city"));

    $("#player-city-list ul .selected").removeClass("selected");
    $(this).addClass("selected");

    var view = $("#WorldCity").attr("data-view");

    Caesar.City.getCityHero(id_city);
    Caesar.City.getCityBarray(id_city);
    Caesar.City.getCityHeroArmy(id_city);
    Caesar.City.getCityHeroEquip(id_city);
    Caesar.City.getCityHeroMedal(id_city);
    Caesar.City.getCityGarrison(id_city);
    Caesar.TimedTask.getCityBuildingTasks(id_city);
    Caesar.TimedTask.getCityJopTasks(id_city);
    Caesar.TimedTask.getCityStudyTasks(id_city);

    Caesar.CurrentCity = Caesar.City.getCity(id_city);
    city_profile.refresh_resource_view();
    city_profile.refresh_hero_view();
    city_profile.refresh_army_view();
    Caesar.TimedTask.refreshListView();
    Caesar.City.refreshBtnList();
    Caesar.GE.CityDirty = true;

    Caesar.City.getCityBuilding().done(function(data) {

        if (!Caesar.GE.isSceneSleeping(Caesar.GE.CityScene)) {
            fillCityWithBuilding();
        } else {
            Caesar.GE.CityDirty = true;
        }

        Caesar.City.getCityBase();


    });



    $("#city-data .name").html(Caesar.CurrentCity.City.name);
    $("#city-data .coords").html(`[ ${Caesar.CurrentCity.City.y} , ${Caesar.CurrentCity.City.x} ]`);




    if (view === "world") {

        $("#x_coord-input input").val(Caesar.CurrentCity.City.x);
        $("#y_coord-input input").val(Caesar.CurrentCity.City.y);
        $("#nav-btn button").click();

    }

});



$(document).on("click", ".nav-to-city", function() {

    var xCoord = $(this).attr("data-x-coord");
    var yCoord = $(this).attr("data-y-coord");

    $("#x_coord-input input").val(xCoord);
    $("#y_coord-input input").val(yCoord);
    $("#nav-btn button").click();

});


$(document).on("click", ".copy-coord", function() {
    var coord = `[${$(this).attr("data-x-coord")},${$(this).attr("data-y-coord")}]`;
    var inputVal = $("#input-chat input").val();
    $("#input-chat input").val(inputVal + " " + coord);
    $("#input-chat input").focus();
});



