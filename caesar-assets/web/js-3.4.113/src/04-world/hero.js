function showHero(hero, recruit) {
    $(".hero-profile-overlay").remove();

    var recruit_btn = "";
    if (!isNaN(recruit)) {

        recruit_btn = ` <div class="li buttons" style="margin-top: 5px; width: 95%">
                                <div class="li-d bg-btn-red" style="margin: auto; height: 100%;">
                                    <div class="image pull-L">
                                        <img src="images/btns/tagned.png">
                                    </div>
                                    <div class="title pull-R" id="recurit-new-hero"  data-id-hero-theater="${hero.id_in_theater}">
                                        تجنيد
                                    </div>
                                </div>

                            </div>`;

    }

    var over_lay = `<div id="over_lay" class="hero-profile-overlay">
                        <div id="select_from">
                            <div class="head_bar">
                                <img src="images/style/head_bar.png" class="banner">
                                <div class="title">ملف الملك</div>
                                <img class="close close_use_menu" src="images/btns/close_b.png">
                            </div>
                            <p style="clear: both"></p>
                            <div id="rank-review" class="player-review">
                                <div class="upper">
                                    <div class="left pull-L">
                                        <div class="player-avatar">
                                            <div class="hero_lvl-box ${Number(hero.ultra_p) > 0 ? "POT-HERO" : ""}" style="position: absolute;margin-left: 43px;margin-top: 4px;">${hero.lvl}</div>
                                            <img src="${Caesar.BaseData.HeroAvatar[hero.image]}" id="A-A-P-image">
                                            
                                        </div>
                                        <div class="hero_ultra_p ${Number(hero.ultra_p) > 0 ? "POT-HERO" : ""}">
                                            <h1>نقاط الإمكانية (${ hero.ultra_p })</h1>
                                        </div>
                                    </div>
                                    <div class="right pull-R">
                                        <div class="th ellipsis">${Translate.Title.TH.SwayPoints[UserLag.language]}</div>
                                        <div class="trow bg-btn-blu ${Number(hero.ultra_p) > 0 ? "POT-HERO" : ""}" id="A-A-P-guild">${getArabicNumbers(Number(hero.point_a))}</div>
                                        <div class="th ellipsis">${Translate.Title.TH.BraveryPoints[UserLag.language]}</div>
                                        <div class="trow bg-btn-blu ${Number(hero.ultra_p) > 0 ? "POT-HERO" : ""}" id="A-A-P-promotion">${getArabicNumbers(Number(hero.point_b))}</div>
                                        <div class="th ellipsis">${Translate.Title.TH.ParryPoints[UserLag.language]}</div>
                                        <div class="trow bg-btn-blu ${Number(hero.ultra_p) > 0 ? "POT-HERO" : ""}" id="A-A-P-rank">${getArabicNumbers(Number(hero.point_c))}</div>
                                    </div>
                                    <p style="clear: both"></p>
                                    <h1 class="player-name ${Number(hero.ultra_p) > 0 ? "POT-HERO" : ""}" id="A-A-P-name">${hero.name}</h1>
                                </div>
                                <div class="down">
                                    <div class="th ellipsis">${Translate.Title.TH.Info[UserLag.language]}</div>
                                    <div class="table">

                                        <div class="th ellipsis">
                                            <div class="td_1 ellipsis">${Translate.Title.TH.SignUpRequire[UserLag.language]}</div>
                                            <div class="td_2 ellipsis">
                                                ${Translate.Title.TH.NeadedAmount[UserLag.language]}
                                            </div>
                                            <div class="td_3">${Translate.Title.TH.YouHave[UserLag.language]}</div>
                                        </div>
                                        <div class="tr">
                                            <div class="td_1 ellipsis">
                                                ${Translate.Title.TH.SestersYouHave[UserLag.language]}
                                            </div>
                                            <div class="td_2 ellipsis ${Number(hero.ultra_p) > 0 ? "POT-HERO" : ""}">
                                                ${Math.ceil(getArabicNumbers(hero.lvl*100))}
                                            </div>
                                            <div class="td_3 ellipsis">
                                                ${Math.floor(Caesar.CurrentCity.City.coin)}
                                            </div>
                                        </div>
                                        <div class="tr">
                                            <div class="td_1">
                                               ${Translate.Title.TH.LuxuryItem[UserLag.language]}
                                            </div>
                                            <div class="td_2">
                                                0     
                                            </div>
                                            <div class="td_3">
                                                0
                                            </div>
                                        </div>

                                    </div>
                                   
                                    ${recruit_btn}
                                    <span style="clear: both"></span>
                                </div>
                            </div>
                        </div>
                    </div>`;
    $("body").append(over_lay);

    $("#recurit-new-hero").click(function() {
        Hero.addHeroFromTheatr(Number(hero.id_in_theater), Number(hero.lvl));
    });
}


var Hero = {


    addHeroFromTheatr: function(id_hero_in_theater, lvl) {

        if (isNaN(id_hero_in_theater)) {
            alert_box.confirmMessage("هذا البطل لا يحمل رقم مميز");
            return;
        } else {

            if (Number(Caesar.CurrentCity.City.coin) < lvl * 100) {
                alert_box.confirmMessage("لا يوجد سسترس كافٍ لتجنيد البطل");
                return;
            }

            var idCity = Caesar.CurrentCity.City.id_city;
            $.ajax({

                url: `${API_URL}/api/ACityHero/addFromTheater`,
                data: {
                    idHero: id_hero_in_theater,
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

                    var jsonObject = JSON.parse(data);

                    if (jsonObject.state === "ok") {

                        Caesar.City.getCity(idCity).City = jsonObject.City;
                        Caesar.City.getCity(idCity).TheaterHeros = jsonObject.TheaterHeros;
                        Caesar.City.getCityHero(idCity);
                        Caesar.City.getCityHeroArmy(idCity);
                        Caesar.City.getCityHeroMedal(idCity);

                        buildingClick(cityHasType(BUILDING_TYPS.THEATER), true);
                        $(".close_use_menu").click();
                        alert_box.succesMessage("تم اضافة البطل بنجاح");

                        city_profile.refresh_resource_view();
                        city_profile.refresh_army_view();

                    } else if (jsonObject.state === "error_0") {
                        alert_box.failMessage("البطل غير موجود بالمسرح");
                    } else if (jsonObject.state === "error_1") {
                        alert_box.confirmMessage(`لا يمكنك امتلاك اكثر من ${jsonObject.MaxCount} بطل فى المدينة`)
                    } else {
                        alert_box.confirmMessage(data);
                    }


                },
                error: function(jqXHR, textStatus, errorThrown) {

                }

            });

        }



    },
    getPowerRequired(x, y) {

        var Unit = WorldUnit.getWorldUnit(x, y);
        if (Unit)
            return Caesar.World.UnitTypeData[Unit.ut].reqFitness;
        return 10;
    },
    heroAttackProc: function() {
        Caesar.CurrentHero.Hero.in_city = 0;
        Caesar.CurrentHero.Hero.attack = 1;
    },
    // get hero equip
    getHeroEquip: function(id_hero) {


        $.ajax({
            url: "api/city.php",
            data: {
                get_hero_equip: true,
                id_hero: id_hero,
                id_player: ID_PLAYER,
                token: TOKEN
            },
            type: 'GET',
            success: function(data, textStatus, jqXHR) {

                if (isJson(data)) {
                    Caesar.Hero.getHero(id_hero).Equip = JSON.parse(data);
                } else {
                    Caesar.LBase.Error(data);
                    return;
                }

                var equip_review = Hero.equipBreview();
                $("#after-ajax-equip-view").html(equip_review);
            },
            error: function(jqXHR, textStatus, errorThrown) {
                console.error(errorThrown);
            }
        });
    },
    /*            is hero empty*/
    isEmptyArmy: function() {

        for (var cell in Caesar.CurrentHero.Army) {
            if (parseInt(Caesar.CurrentHero.Army[cell]) !== 0 && cell !== "id_hero" && cell !== "id_player") {

                return false;
            }

        }

        return true;

    },
    getEquipEffectsForHero: function(hero) {
        var lPower = {};
        lPower.sword = getEquipData(hero.Equip.sword);
        lPower.helmet = getEquipData(hero.Equip.helmet);
        lPower.shield = getEquipData(hero.Equip.shield);
        lPower.armor = getEquipData(hero.Equip.armor);
        lPower.boot = getEquipData(hero.Equip.boot);
        lPower.belt = getEquipData(hero.Equip.belt);
        lPower.necklace = getEquipData(hero.Equip.necklace);
        lPower.pendant = getEquipData(hero.Equip.pendant);
        lPower.ring = getEquipData(hero.Equip.ring);
        lPower.steed = getEquipData(hero.Equip.steed);
        return {
            "vit": Object.values(lPower).reduce((a, b) => a + b.vit || 0, 0),
            "attack": Object.values(lPower).reduce((a, b) => a + b.attack || 0, 0) + Number(hero.Hero.point_b),
            "defence": Object.values(lPower).reduce((a, b) => a + b.defence || 0, 0) + Number(hero.Hero.point_c),
            "damage": Object.values(lPower).reduce((a, b) => a + b.damage || 0, 0),
            "break": Object.values(lPower).reduce((a, b) => a + b.break || 0, 0),
            "anti_break": Object.values(lPower).reduce((a, b) => a + b.anti_break || 0, 0),
            "strike": Object.values(lPower).reduce((a, b) => a + b.strike || 0, 0),
            "immunity": Object.values(lPower).reduce((a, b) => a + b.immunity || 0, 0)
        };
    },
    foodConsumption: function(hero) {
        var total = Number(Caesar.BaseData.Army[ARMY_CONVERT["sol-" + hero.Army.f_1_type].city || 0].eating * hero.Army.f_1_num) +
            Number(Caesar.BaseData.Army[ARMY_CONVERT["sol-" + hero.Army.f_2_type].city || 0].eating * hero.Army.f_2_num) +
            Number(Caesar.BaseData.Army[ARMY_CONVERT["sol-" + hero.Army.f_3_type].city || 0].eating * hero.Army.f_3_num) +
            Number(Caesar.BaseData.Army[ARMY_CONVERT["sol-" + hero.Army.b_1_type].city || 0].eating * hero.Army.b_1_num) +
            Number(Caesar.BaseData.Army[ARMY_CONVERT["sol-" + hero.Army.b_2_type].city || 0].eating * hero.Army.b_2_num) +
            Number(Caesar.BaseData.Army[ARMY_CONVERT["sol-" + hero.Army.b_3_type].city || 0].eating * hero.Army.b_3_num);

        return total;
    },
    refreshSecondHeroArmy() {
        return $.ajax({
            url: "api/city.php",
            data: {
                idHero: Caesar.NextHero.Hero.id_hero,
                server: Caesar.Config.idServer,
                token: Caesar.Config.AuthToken
            },
            type: 'GET',
            success: function(data, textStatus, jqXHR) {
                Caesar.NextHero.Army = JSON.parse(data);
            }
        });
    },
    refreshCurrentHeroArmy() {
        return $.ajax({
            url: "api/city.php",
            data: {
                idHero: Caesar.CurrentHero.Hero.id_hero,
                server: Caesar.Config.idServer,
                token: Caesar.Config.AuthToken
            },
            type: 'GET',
            success: function(data, textStatus, jqXHR) {
                Caesar.CurrentHero.Army = JSON.parse(data);
            }
        });
    },
    armyReview: function() {
        return ` <ul class="army-review">
                    <li>
                        <div class="wrapper">
                            <div class="army-unit" style="background-image:url(${Caesar.BaseData.Army[Caesar.BaseData.HeroToCity[Caesar.CurrentHero.Army.f_1_type]].image}) ">
                                <div class="amount ${Fixed.getArmyAmountColor(Caesar.CurrentHero.Army.f_1_num)}">${getArabicNumbers(Caesar.CurrentHero.Army.f_1_num)}</div>
                            </div>
                        </div>
                    </li>
                    <li>
                        <div class="wrapper">
                            <div class="army-unit" style="background-image:url(${Caesar.BaseData.Army[Caesar.BaseData.HeroToCity[Caesar.CurrentHero.Army.f_2_type]].image}) ">
                                <div class="amount ${Fixed.getArmyAmountColor(Caesar.CurrentHero.Army.f_2_num)}">${getArabicNumbers(Caesar.CurrentHero.Army.f_2_num)}</div>
                            </div>
                        </div>
                    </li>
                    <li>
                        <div class="wrapper">
                            <div class="army-unit" style="background-image:url(${Caesar.BaseData.Army[Caesar.BaseData.HeroToCity[Caesar.CurrentHero.Army.f_3_type]].image}) ">
                                <div class="amount ${Fixed.getArmyAmountColor(Caesar.CurrentHero.Army.f_3_num)}">${getArabicNumbers(Caesar.CurrentHero.Army.f_3_num)}</div>
                            </div>
                        </div>
                    </li>
                    <li>
                        <div class="wrapper">
                            <div class="army-unit" style="background-image:url(${Caesar.BaseData.Army[Caesar.BaseData.HeroToCity[Caesar.CurrentHero.Army.b_1_type]].image}) ">
                                <div class="amount ${Fixed.getArmyAmountColor(Caesar.CurrentHero.Army.b_1_num)}">${getArabicNumbers(Caesar.CurrentHero.Army.b_1_num)}</div>
                            </div>
                        </div>
                    </li>
                    <li>
                        <div class="wrapper">
                            <div class="army-unit" style="background-image:url(${Caesar.BaseData.Army[Caesar.BaseData.HeroToCity[Caesar.CurrentHero.Army.b_2_type]].image}) ">
                                <div class="amount ${Fixed.getArmyAmountColor(Caesar.CurrentHero.Army.b_2_num)}">${getArabicNumbers(Caesar.CurrentHero.Army.b_2_num)}</div>
                            </div>
                        </div>
                    </li>
                    <li>
                        <div class="wrapper">
                            <div class="army-unit" style="background-image:url(${Caesar.BaseData.Army[Caesar.BaseData.HeroToCity[Caesar.CurrentHero.Army.b_3_type]].image}) ">
                                <div class="amount ${Fixed.getArmyAmountColor(Caesar.CurrentHero.Army.b_3_num)}">${getArabicNumbers(Caesar.CurrentHero.Army.b_3_num)}</div>
                            </div>
                        </div>
                    </li>   
                </ul>`;
    },
    equipBreview: function() {

        var sword = getEquipData(Caesar.CurrentHero.Equip.sword);
        var helmet = getEquipData(Caesar.CurrentHero.Equip.helmet);
        var boot = getEquipData(Caesar.CurrentHero.Equip.boot);
        var armor = getEquipData(Caesar.CurrentHero.Equip.armor);
        var shield = getEquipData(Caesar.CurrentHero.Equip.shield);

        var belt = getEquipData(Caesar.CurrentHero.Equip.belt);
        var necklace = getEquipData(Caesar.CurrentHero.Equip.necklace);
        var pendant = getEquipData(Caesar.CurrentHero.Equip.pendant);
        var ring = getEquipData(Caesar.CurrentHero.Equip.ring);
        var steed = getEquipData(Caesar.CurrentHero.Equip.steed);

        return `<ul>
                    <li>
                        <div class="wrapper">
                            <div class="img" style="background-image: url(${helmet.image})">

                            </div>
                        </div>
                    </li>
                    <li>
                        <div class="wrapper">
                            <div class="img" style="background-image: url(${necklace.image})">

                            </div>
                        </div>
                    </li>
                    <li>
                        <div class="wrapper">
                            <div class="img" style="background-image: url(${armor.image})">

                            </div>
                        </div>
                    </li>
                    
                    <li>
                        <div class="wrapper">
                            <div class="img" style="background-image: url(${boot.image})">

                            </div>
                        </div>
                    </li>
                    
                    <li>
                        <div class="wrapper">
                            <div class="img" style="background-image: url(${sword.image})">

                            </div>
                        </div>
                    </li>
                    
                    <li>
                        <div class="wrapper">
                            <div class="img" style="background-image: url(${shield.image})">

                            </div>
                        </div>
                    </li>
                    <li>
                        <div class="wrapper">
                            <div class="img" style="background-image: url(${pendant.image})">

                            </div>
                        </div>
                    </li>
                    <li>
                        <div class="wrapper">
                            <div class="img" style="background-image: url(${belt.image})">

                            </div>
                        </div>
                    </li>
                    <li>
                        <div class="wrapper">
                            <div class="img" style="background-image: url(${ring.image})">

                            </div>
                        </div>
                    </li>
                    <li>
                        <div class="wrapper">
                            <div class="img" style="background-image: url(${steed.image})">

                            </div>
                        </div>
                    </li>
                </ul>`;
    }

};






Hero.readyForBattel = function(hero) {

    if (!hero) {
        hero = Caesar.CurrentHero;
    }

    if (Number(hero.Hero.in_city) !== 1)
        return false;

    if (Number(hero.Hero.console) !== 0)
        return false;

    if (Hero.empty(hero.Hero.Army))
        return false;


    return true;

};

Hero.empty = function(hero_army) {
    if (!hero_army) {
        hero_army = Caesar.CurrentHero.Army;
    }

    for (var cell in hero_army) {

        if (parseInt(hero_army[cell]) !== 0 && cell !== "id_hero" && cell !== "id_player") {

            return false;
        }

    }

    return true;

};

Hero.inBattel = function(hero) {
    if (!hero) {
        hero = Caesar.CurrentHero;
    }

    for (var battel in Caesar.Battel.Battels) {

        if (Number(hero.Hero.id_hero) === Number(Caesar.Battel.Battels[battel].id_hero)) {
            return true;
        }

    }

    return false;
};


Hero.traitPointAOk = function(hero) {
    return (parseInt(hero.Hero.point_a) + parseInt(hero.Hero.add_p_a) < Number(hero.Hero.point_b) + parseInt(hero.Hero.add_p_b) + Number(hero.Hero.point_c) + parseInt(hero.Hero.add_p_c));
};
Hero.traitPointBOk = function(hero) {
    return (parseInt(hero.Hero.point_b) + parseInt(hero.Hero.add_p_b) < Number(hero.Hero.point_a) + parseInt(hero.Hero.add_p_a) + Number(hero.Hero.point_c) + parseInt(hero.Hero.add_p_c));
};
Hero.traitPointCOk = function(hero) {
    return (parseInt(hero.Hero.point_c) + parseInt(hero.Hero.add_p_c) < Number(hero.Hero.point_a) + parseInt(hero.Hero.add_p_a) + Number(hero.Hero.point_b) + parseInt(hero.Hero.add_p_b));
};

Hero.traitPointOk = function(hero) {

    var totalAdded = parseInt(hero.Hero.point_a) + parseInt(hero.Hero.add_p_a) + Number(hero.Hero.point_b) + parseInt(hero.Hero.add_p_b) + Number(hero.Hero.point_c) + parseInt(hero.Hero.add_p_c);

    if (totalAdded < 100)
        return true;
    if (parseInt(hero.Hero.point_a) + parseInt(hero.Hero.add_p_a) >= Number(hero.Hero.point_b) + Number(hero.Hero.point_c))
        return false;
    if (parseInt(hero.Hero.point_b) + parseInt(hero.Hero.add_p_b) >= Number(hero.Hero.point_a) + Number(hero.Hero.point_c))
        return false;
    if (parseInt(hero.Hero.point_c) + parseInt(hero.Hero.add_p_c) >= Number(hero.Hero.point_a) + Number(hero.Hero.point_b))
        return false;

    return true;

};


Hero.calWorldUnitArmy = function(heroList) {
    var a = {

        "0": 0,
        "1": 0,
        "2": 0,
        "3": 0,
        "4": 0,
        "5": 0,
        "6": 0
    };


    if (!$.isArray(heroList))
        return a;

    for (var ii in heroList) {
        a[heroList[ii].f_1_type] += Number(heroList[ii].f_1_num);
        a[heroList[ii].f_2_type] += Number(heroList[ii].f_2_num);
        a[heroList[ii].f_3_type] += Number(heroList[ii].f_3_num);
        a[heroList[ii].b_1_type] += Number(heroList[ii].b_1_num);
        a[heroList[ii].b_2_type] += Number(heroList[ii].b_2_num);
        a[heroList[ii].b_3_type] += Number(heroList[ii].b_3_num);

    }



    return a;
};

$(document).on("click", "#change-hero-name", function() {

    var nameInput = $("<input type='text' id='hero-input-name' maxlength='50' style='width: 77%;'/>");
    nameInput.val(Caesar.CurrentHero.Hero.name);
    $(this).parent().next().empty().append(nameInput);
    $(this).attr("src", "images/btns/done-btn.png");
    $(this).attr("id", "confirm-change-hero-name");

});

$(document).on("click", "#confirm-change-hero-name", function() {

    var hero_name = String($("#hero-input-name").val() || "").trim();

    if (hero_name.length < 3 || hero_name.length > 50) {

        alert_box.failMessage("يجب أن يتراوح اسم البطل بين 3 و50 حرفًا");
        return;
    }

    var heroId = Caesar.CurrentHero.Hero.id_hero;
    alert_box.confirmDialog("تأكيد تغيير اسم البطل", function() {

        $.ajax({

            url: `${API_URL}/api/AHero/changeName`,
            data: {
                name: hero_name,
                idHero: heroId,
                token: Caesar.Config.AuthToken,
                server: Caesar.Config.idServer
            },
            type: 'POST',
            dataType: 'json',
            success: function(data) {
                var messages = {
                    error_auth: "لا تملك صلاحية تغيير اسم هذا البطل",
                    error_name: "اسم البطل غير صالح",
                    error_same_name: "هذا هو اسم البطل الحالي"
                };
                if (!data || data.state !== "ok" || typeof data.name !== "string") {
                    alert_box.failMessage(messages[data && data.state] || "تعذر تغيير اسم البطل، حاول مرة أخرى");
                    return;
                }

                var hero = Caesar.Hero.getHero(heroId);
                if (!hero || !hero.Hero) {
                    alert_box.failMessage("تعذر تحديث بيانات البطل، أعد فتح القائمة");
                    return;
                }
                hero.Hero.name = data.name;
                alert_box.succesMessage("تم تغيير اسم البطل بنجاح");
                if (Number(Caesar.CurrentHero.Hero.id_hero) === Number(heroId)) {
                    Caesar.CurrentHero = hero;
                    $(".middle-content").replaceWith(army.middle_content(Caesar.CurrentHero));
                }
                $("#city-hero-list").html(army.hero_list());

            },
            error: function(jqXHR) {
                var response = jqXHR.responseJSON;
                var messages = {
                    error_auth: "لا تملك صلاحية تغيير اسم هذا البطل",
                    error_name: "اسم البطل غير صالح"
                };
                alert_box.failMessage(
                    messages[response && response.state] || "تعذر الاتصال بالخادم لتغيير اسم البطل"
                );
            }

        });

    });

});




$(document).on("click", ".add-eagle-to-hero", function() {

    var matrial = ["ceaser_eagle"];
    BoxOfMatrialToUse(matrial, "add_medal");

});

$(document).on("mouseenter", "#city-profile .page_content ul .hero_profile", function() {

    var id_hero = $(this).attr('id_hero');
    var hero = getHeroById(id_hero);
    var image_state = "images/icons/hero/h_s_incity.png";
    var state_title = 'فى المدينة';
    var hero_effect = Hero.getEquipEffectsForHero(hero);


    if (Number(hero.Hero.id_hero) === Caesar.CurrentCity.City.console) {
        image_state = "images/icons/hero/h_s_console.png";
        state_title = 'قنصل المدينة';
    }

    if (Number(hero.Hero.in_city) == Caesar.Hero.HeroState.HERO_IN_BATTEL) {
        image_state = "images/icons/hero/h_s_attack_2.png";
        state_title = 'خارج المدينة';
    }

    if (Number(hero.Hero.in_city) == Caesar.Hero.HeroState.HERO_IN_GARISON) {
        image_state = "images/icons/hero/h_s_support.png";
        state_title = 'خارج المدينة';
    }


    var tooltip = `<div class="tooltip tooltip-hero">
                        <div class="top">
                            <div class="name-lvl-point">
                                <label class="name">${hero.Hero.name}</label>
                                <label class="points"><span class="domain-point">${hero.Hero.point_a}</span>/<span class="attack-point">${hero.Hero.point_b}</span>/<span class="def-point">${hero.Hero.point_c}</span></label>

                                <label class="lvl hero_lvl-box">${hero.Hero.lvl}</label>
                            </div>
                            <div class="state rtl">
                                <img src="${image_state}"/> <label> ${state_title}</label>
                            </div>
                            <div class="hero-cap rtl">
                                <label>الجنود /سعة البطل:</label>&nbsp;&nbsp;&nbsp;<label>${getHeroCap(hero.Army)}/${getHeroMaxCap(hero)}</label>
                            </div>
                            <div class="crop-intake rtl">
                                <label>استهلاك  الغذاء:</label>&nbsp;&nbsp;&nbsp;<label>${Hero.foodConsumption(hero)}</label>
                            </div>
                            <ul>
                                <li>
                                    <div class="wrapper">
                                        <label><img src="images/icons/army/vitilty.png"/></label>
                                        <label>${hero_effect.vit}</label>
                                    </div>
                                </li>
                                <li>
                                    <div class="wrapper">
                                        <label><img src="images/icons/army/attack.png"/></label>
                                        <label>${hero_effect.attack}</label>
                                    </div>
                                </li>
                                <li>
                                    <div class="wrapper">
                                        <label><img src="images/icons/army/defence.png"/></label>
                                        <label>${hero_effect.defence}</label>
                                    </div>
                                </li>
                                <li>
                                    <div class="wrapper">
                                        <label><img src="images/icons/army/damage.png"/></label>
                                        <label>${hero_effect.damage}</label>
                                    </div>
                                </li>
                            </ul>
                            <ul class="hero-advanced-powers">
                                <li>
                                    <div class="wrapper">
                                        <label class="army-power-label" title="اجتياح">اجتياح</label>
                                        <label>${hero_effect.break}</label>
                                    </div>
                                </li>
                                <li>
                                    <div class="wrapper">
                                        <label class="army-power-label" title="تصدي">تصدي</label>
                                        <label>${hero_effect.anti_break}</label>
                                    </div>
                                </li>
                                <li>
                                    <div class="wrapper">
                                        <label class="army-power-label" title="تدمير">تدمير</label>
                                        <label>${hero_effect.strike}</label>
                                    </div>
                                </li>
                                <li>
                                    <div class="wrapper">
                                        <label class="army-power-label" title="حصانة">حصانة</label>
                                        <label>${hero_effect.immunity}</label>
                                    </div>
                                </li>
                            </ul>
                        </div>
                        <div class="bottom">
                            <ol class="army-row">
                                <li>
                                    <div class="wrapper">
                                        <img src="${Caesar.BaseData.Army[Caesar.BaseData.HeroToCity[hero.Army.f_1_type]].image}"/><div class="amount stroke ${Fixed.getArmyAmountColor(hero.Army.f_1_num)}">${hero.Army.f_1_num}</div>
                                    </div>
                                </li>
                                <li>
                                    <div class="wrapper">
                                        <img src="${Caesar.BaseData.Army[Caesar.BaseData.HeroToCity[hero.Army.f_2_type]].image}"/><div class="amount stroke ${Fixed.getArmyAmountColor(hero.Army.f_2_num)}">${hero.Army.f_2_num}</div>
                                    </div>
                                </li>
                                <li>
                                    <div class="wrapper">
                                        <img src="${Caesar.BaseData.Army[Caesar.BaseData.HeroToCity[hero.Army.f_3_type]].image}"/><div class="amount stroke ${Fixed.getArmyAmountColor(hero.Army.f_3_num)}">${hero.Army.f_3_num}</div>
                                    </div>
                                </li>
                                <li>
                                    <div class="wrapper">
                                        <img src="${Caesar.BaseData.Army[Caesar.BaseData.HeroToCity[hero.Army.b_1_type]].image}"/><div class="amount stroke ${Fixed.getArmyAmountColor(hero.Army.b_1_num)}">${hero.Army.b_1_num}</div>
                                    </div>
                                </li>
                                <li>
                                    <div class="wrapper">
                                        <img src="${Caesar.BaseData.Army[Caesar.BaseData.HeroToCity[hero.Army.b_2_type]].image}"/><div class="amount stroke ${Fixed.getArmyAmountColor(hero.Army.b_2_num)}">${hero.Army.b_2_num}</div>
                                    </div>
                                </li>
                                <li>
                                    <div class="wrapper">
                                        <img src="${Caesar.BaseData.Army[Caesar.BaseData.HeroToCity[hero.Army.b_3_type]].image}"/><div class="amount stroke ${Fixed.getArmyAmountColor(hero.Army.b_3_num)}">${hero.Army.b_3_num}</div>
                                    </div>
                                </li>

                            </ol>
                            <ol class="equip-row">
                                <li>
                                    <div class="wrapper">
                                        <img src="${getEquipData(hero.Equip.helmet).image}">
                                    </div>
                                </li>
                                <li>
                                    <div class="wrapper">
                                        <img src="images/tech/no_army.png">
                                    </div>
                                </li>
                                <li>
                                    <div class="wrapper">
                                        <img src="${getEquipData(hero.Equip.armor).image}">
                                    </div>
                                </li>
                                <li>
                                    <div class="wrapper">
                                        <img src="${getEquipData(hero.Equip.boot).image}">
                                    </div>
                                </li>
                                <li>
                                    <div class="wrapper">
                                        <img src="${getEquipData(hero.Equip.sword).image}">
                                    </div>
                                </li>
                                <li>
                                    <div class="wrapper">
                                        <img src="${getEquipData(hero.Equip.shield).image}">
                                    </div>
                                </li>
                                <li>
                                    <div class="wrapper">
                                        <img src="images/tech/no_army.png">
                                    </div>
                                </li>
                                <li>
                                    <div class="wrapper">
                                        <img src="images/tech/no_army.png">
                                    </div>
                                </li>
                                <li>
                                    <div class="wrapper">
                                        <img src="images/tech/no_army.png">
                                    </div>
                                </li>
                                <li>
                                    <div class="wrapper">
                                        <img src="images/tech/no_army.png">
                                    </div>
                                </li>
                            </ol>
                        </div>
                    </div>
                        `;

    $("#city-profile-tooltipe").html(tooltip);

});

$(document).on("mouseleave", "#city-profile .page_content ul .hero_profile", function() {
    $("#city-profile-tooltipe").html("");
});

function renderEquipmentTooltip(element, unitEquipData, unitPower) {
    var equipFeature = Caesar.Equip.EquipFeature[unitPower.sp_attr] || Caesar.Equip.EquipFeature[0];
    var toolip = `<div class="tooltip tooltip-equip">
                    <div class="top">
                        <div class="title">
                            ${unitEquipData.name}
                        </div>
                        <div class="points">
                            <ul>
                                <li>
                                    <div class="wrapper">
                                        <label>( <img src="images/icons/army/vitilty.png"> ) حيوية</label>&nbsp;&nbsp;&nbsp;&nbsp; <label>+${unitPower.vitality}</label>
                                    </div>
                                </li>
                                <li>
                                    <div class="wrapper">
                                        <label>( <img src="images/icons/army/attack.png"> ) هجوم</label>&nbsp;&nbsp;&nbsp;&nbsp; <label>+${unitPower.attack}</label>
                                    </div>
                                </li>
                                <li>
                                    <div class="wrapper">
                                        <label>( <img src="images/icons/army/defence.png"> ) دفاع</label>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; <label>+${unitPower.defence}</label>
                                    </div>
                                </li>
                                <li>
                                    <div class="wrapper">
                                        <label>( <img src="images/icons/army/damage.png"> ) انجراح</label>&nbsp;&nbsp; <label>+${unitPower.damage}</label>
                                    </div>
                                </li>
                                <li>
                                    <div class="wrapper">
                                        <label>اجتياح</label>&nbsp;&nbsp; <label>+${unitPower.break}</label>
                                    </div>
                                </li>
                                <li>
                                    <div class="wrapper">
                                        <label>تصدى</label>&nbsp;&nbsp; <label>+${unitPower.anti_break}</label>
                                    </div>
                                </li>
                                <li>
                                    <div class="wrapper">
                                        <label>تدمير</label>&nbsp;&nbsp;&nbsp; <label>+${unitPower.strike}</label>
                                    </div>
                                </li>
                                <li>
                                    <div class="wrapper">
                                        <label>حصانة</label>&nbsp;&nbsp; <label>+${unitPower.immunity}</label>
                                    </div>
                                </li>
                                <li>
                                    <div class="wrapper" style="font-size: 16px; font-weight: bold">
                                        <label>(خواص) </label>&nbsp;&nbsp; <label>${equipFeature.Title}</label>
                                    </div>
                                </li>
                            </ul>
                        </div>


                    </div>
                    <div class="bottom">
                        <div class="desc">
                            ${unitEquipData.desc}
                        </div>
                        <div class="long-desc">
                            ${unitEquipData.long_desc}
                        </div>
                        <div class="requir">
                            البطل مستوى ${1}
                        </div>
                    </div>
                </div>`;
    $(element).next(".tooltip-equip").remove();
    $(element).after(toolip);
}

$(document).on("mouseenter", ".equip-unit", function() {
    var element = this;
    var equipPart = $(element).attr("data-equi-part");
    var equipType = $(element).attr("data-equi-type");
    var equipLevel = Number($(element).attr("data-equi-lvl")) || 1;
    if (!equipType || equipType === "none")
        return;
    var unitEquipData = Equipment.getEquipData(equipType, equipPart, equipLevel);
    var power = Caesar.Equip.PowerCache[`${equipType}_${equipPart}_${equipLevel}`];

    var showTooltip = function(unitPower) {
        if ($(element).is(":hover")) {
            renderEquipmentTooltip(element, unitEquipData, unitPower);
        }
    };

    if (power) {
        showTooltip(power);
        return;
    }

    Caesar.Equip.getEquipmentPower(equipType, equipPart, equipLevel)
        .done(showTooltip)
        .fail(function(request, _status, error) {
            var responseState = request.responseJSON && request.responseJSON.state;
            console.error(
                'Unable to load equipment power for ' + equipType + '_' + equipPart + '_' + equipLevel + ':',
                request.status,
                responseState || error
            );
        });
});

$(document).on("mouseleave", ".equip-unit", function() {
    $(this).next(".tooltip-equip").remove();
});


$(document).on("click", "#order-hero button", function() {

    var id_hero = Number(Caesar.CurrentHero.Hero.id_hero);
    var index = 0;
    var cityHeroCount = 0;
    Caesar.Hero.orderHeors();

    for (var iii in Caesar.DPlayer.Heros) {
        if (Number(Caesar.DPlayer.Heros[iii].Hero.id_city) !== Number(Caesar.CurrentCity.City.id_city))
            continue;
        if (Number(Caesar.DPlayer.Heros[iii].Hero.id_hero) === id_hero) {
            index = cityHeroCount;
        }
        cityHeroCount++;
    }
    var self_ = $(this);
    var direction = $(this).attr("data-order");
    if (direction === "up" && Number(index) === 0) return;
    if (direction === "down" && Number(index) === cityHeroCount - 1) return;

    var idCity = Caesar.CurrentCity.City.id_city;
    $.ajax({
        url: `${API_URL}/api/AHero/reOrderHero`,
        data: {
            idHero: id_hero,
            idCity: idCity,
            MoveDir: direction,
            token: Caesar.Config.AuthToken,
            server: Caesar.Config.idServer
        },
        type: 'POST',
        beforeSend: function(xhr) {
            self_.attr("disabled", "disabled");
            waitCursor();
        },
        success: function(data, textStatus, jqXHR) {
            self_.removeAttr("disabled");
            unwaitCursor();

            if (!Caesar.LBase.isJson(data))
                return Caesar.LBase.Error(data);

            var jsonData = JSON.parse(data);


            if (jsonData.state === "ok") {

                for (var ii in jsonData.HeroList) {
                    if (!Caesar.Hero.getHero(jsonData.HeroList[ii].id_hero))
                        continue;
                    if (!Caesar.Hero.getHero(jsonData.HeroList[ii].id_hero).Hero)
                        continue;
                    Caesar.Hero.getHero(jsonData.HeroList[ii].id_hero).Hero.ord = jsonData.HeroList[ii].ord;
                }

            }
            Caesar.Hero.orderHeors();
            city_profile.refresh_hero_view();
            $("#city-hero-list").html(army.hero_list());
            $("#city-hero-list").niceScroll(SCROLL_BAR_PROP);

        },
        error: function(jqXHR, textStatus, errorThrown) {

        }
    });



});





/*   Equipment in hero  dialoge box*/
$(document).on("click", "#eq-part-select button", function() {

    $("#eq-part-select .selected").removeClass("selected");
    $(this).parent("li").addClass("selected");
    var equi_part = $(this).attr("data-equi-part");

    $("#equip-list-heroDia").html(army.getEquipList(0, equi_part));

});



$(document).on("click", "#navigate-btn .go-one-page-eq-left", function() {
    var offset = Number($("#navigate-btn").attr("data-offset")) || 0;
    var equi_part = $("#eq-part-select .selected button").attr("data-equi-part");

    if (offset < 24) return;
    $("#equip-list-heroDia").html(army.getEquipList(offset - 24, equi_part));
});


$(document).on("click", "#navigate-btn .go-one-page-eq-right", function() {
    var offset = Number($("#navigate-btn").attr("data-offset")) || 0;
    var equi_part = $("#eq-part-select .selected button").attr("data-equi-part");
    var page = $("#navigate-btn .lable").text().split("/");

    if (Number(page[0]) >= Number(page[1])) return;
    $("#equip-list-heroDia").html(army.getEquipList(offset + 24, equi_part));
});





function closeHeroEquipmentActionMenu() {
    $("#hero-equipment-action-menu").remove();
}

function openHeroEquipmentActionMenu(equipmentButton, action) {
    closeHeroEquipmentActionMenu();

    var idEquip = Number($(equipmentButton).attr("id_equip"));
    if (!idEquip || !isFinite(idEquip)) return;

    var $menu = $("<div>", {
        id: "hero-equipment-action-menu",
        class: "hero-equipment-action-menu",
        role: "menu"
    });
    var actionLabel = action === "put" ? "تجهيز / استخدام" : "إزالة";
    $("<button>", {
        type: "button",
        class: "hero-equipment-action",
        text: actionLabel
    }).attr({
        "data-action": action,
        "data-equip-id": idEquip
    }).appendTo($menu);
    $("body").append($menu);

    var bounds = equipmentButton.getBoundingClientRect();
    var menuWidth = $menu.outerWidth();
    var menuHeight = $menu.outerHeight();
    var left = Math.max(8, Math.min(bounds.left, window.innerWidth - menuWidth - 8));
    var top = bounds.bottom + 4;
    if (top + menuHeight > window.innerHeight - 8) {
        top = Math.max(8, bounds.top - menuHeight - 4);
    }
    $menu.css({ left: left + "px", top: top + "px" });
}

$(document).on("click", ".putable-equi, .on_equip", function(event) {
    event.preventDefault();
    event.stopPropagation();

    var action = $(this).hasClass("putable-equi") ? "put" : "remove";
    var $menu = $("#hero-equipment-action-menu");
    if (Number($menu.find("button").attr("data-equip-id")) === Number($(this).attr("id_equip"))
        && $menu.find("button").attr("data-action") === action) {
        closeHeroEquipmentActionMenu();
        return;
    }
    openHeroEquipmentActionMenu(this, action);
});

$(document).on("click", "#hero-equipment-action-menu button", function(event) {
    event.preventDefault();
    event.stopPropagation();

    var action = $(this).attr("data-action");
    var idEquip = Number($(this).attr("data-equip-id"));
    closeHeroEquipmentActionMenu();
    if (action === "put") {
        $(document).trigger("hero-equip:put", [idEquip]);
    } else if (action === "remove") {
        $(document).trigger("hero-equip:remove", [idEquip]);
    }
});

$(document).on("click", function(event) {
    if ($(event.target).closest("#hero-equipment-action-menu, .putable-equi, .on_equip").length === 0) {
        closeHeroEquipmentActionMenu();
    }
});

/// put equipment on hero
$(document).on("hero-equip:put", function(event, id_equip) {

    var id_hero = Caesar.CurrentHero.Hero.id_hero;

    if ($('.putable-equi[id_equip="' + id_equip + '"]').attr("disabled") === "disabled") return;

    $(".putable-equi").attr("disabled", "disabled");



    if (!heroAvailableForTask(id_hero)) {
        alert_box.confirmMessage("لا يمكن نقل المعدات </br> البطل فى مهمة");
        return false;

    }





    $.ajax({
        url: `https://${WS_HOST}:${WS_PORT}/api/AHeroEquip/putEquipOnHero`,
        data: {
            idEquip: id_equip,
            idHero: id_hero,
            token: Caesar.Config.AuthToken,
            server: Caesar.Config.idServer
        },
        type: 'POST',
        beforeSend: function(xhr) {
            waitCursor();
        },
        success: function(data, textStatus, jqXHR) {

            unwaitCursor();
            $(".putable-equi").removeAttr("disabled", "disabled");

            if (!Caesar.LBase.isJson(data))
                return Caesar.LBase.Error(data);

            var json_data = JSON.parse(data);



            if (json_data.state === "error_0") {

                alert_box.confirmMessage("لا تمتلك هذه المعدة");
                Caesar.Equip.getPlayerEquip();

            } else if (json_data.state === "error_1") {

                alert_box.confirmMessage("لا تمتلك هذا البطل");
                Caesar.City.getCityHero();

            } else if (json_data.state === "error_2") {

                alert_box.confirmMessage("لا يمكن لقطعة المعدة الواحدة ان تكون لاكثر من بطل");
                Caesar.Equip.getPlayerEquip();

            } else if (json_data.state === "error_3") {
                alert_box.confirmMessage("البطل ليس فى المدينة");
            } else if (json_data.state == "ok") {


                for (var iii in json_data.PlayerEquip) {
                    Caesar.Equip.getEquipUnit(json_data.PlayerEquip[iii].id_equip).id_hero = json_data.PlayerEquip[iii].id_hero;
                    Caesar.Equip.getEquipUnit(json_data.PlayerEquip[iii].id_equip).on_hero = json_data.PlayerEquip[iii].on_hero;
                }

                Caesar.Equip.distributeEquip();
                army.HeroEquip();

                var offset = Number($("#navigate-btn").attr("data-offset")) || 0;
                var equi_part = $("#eq-part-select .selected button").attr("data-equi-part");
                $("#equip-list-heroDia").html(army.getEquipList(offset, equi_part));

            } else {
                Caesar.LBase.Error(data);
            }



        },
        error: function(jqXHR, textStatus, errorThrown) {

        }
    });

});


Caesar.Hero.getEquipOffHero = function(idEquip) {
    return $.ajax({
        url: `https://${WS_HOST}:${WS_PORT}/api/AHeroEquip/putEquipOffHero`,
        'data': {
            'idEquip': idEquip,
            token: Caesar.Config.AuthToken,
            server: Caesar.Config.idServer
        },
        'type': 'POST',
        beforeSend: function(xhr) {
            waitCursor();
        },
        success: function(responseText, textStatus, jqXHR) {
            unwaitCursor();
            if (!Caesar.LBase.isJson(responseText))
                return Caesar.LBase.Error(responseText);

            var response = JSON.parse(responseText);
            if (response.state === 'error_0') {
                alert_box.confirmMessage('لا تمتلك هذه المعدة');
                Caesar.Equip.getPlayerEquip();
            } else if (response.state === 'error_1') {
                alert_box.confirmMessage('لا تمتلك هذا البطل');
                Caesar.City.getCityHero();
            } else if (response.state === 'error_2') {
                alert_box.confirmMessage('لا يمكن لقطعة المعدة الواحدة ان تكون لاكثر من بطل');
                Caesar.Equip.getPlayerEquip();
            } else if (response.state === 'error_3') {
                alert_box.confirmMessage('البطل ليس فى المدينة');
            } else if (response.state === 'ok') {
                for (var playerEquipIndex in response.PlayerEquip) {
                    Caesar.Equip.getEquipUnit(response.PlayerEquip[playerEquipIndex].id_equip).id_hero = response.PlayerEquip[playerEquipIndex].id_hero;
                    Caesar.Equip.getEquipUnit(response.PlayerEquip[playerEquipIndex].id_equip).on_hero = response.PlayerEquip[playerEquipIndex].on_hero;
                }
                Caesar.Equip.distributeEquip();
            }
        },
        'error': function(jqXHR, textStatus, errorThrown) {}
    });
}

$(document).on("hero-equip:remove", function(event, id_equip) {



    var id_hero = Caesar.CurrentHero.Hero.id_hero;

    if (!heroAvailableForTask(id_hero)) {
        $("body").append(alert_box.confirmMessage("لا يمكن نقل القوات </br> البطل فى مهمة"));
        return false;

    }
    if ($('.on_equip[id_equip="' + id_equip + '"]').attr("disabled") === "disabled") return;
    $(".on_equip").attr("disabled", "disabled");
    Caesar.Hero.getEquipOffHero(id_equip).done(function(data) {

        unwaitCursor();
        $('.on_equip')['removeAttr']('disabled', 'disabled');
        var JsonData = JSON.parse(data);
        if (JsonData.state == "ok") {
            for (var iii in JsonData['PlayerEquip']) {
                Caesar['Equip']['getEquipUnit'](JsonData['PlayerEquip'][iii]['id_equip'])['id_hero'] = JsonData['PlayerEquip'][iii]['id_hero'];
                Caesar['Equip']['getEquipUnit'](JsonData['PlayerEquip'][iii]['id_equip'])['on_hero'] = JsonData['PlayerEquip'][iii]['on_hero'];
            }
            Caesar.Equip.distributeEquip();
            army.HeroEquip();

            var offset = Number($('#navigate-btn')['attr']('data-offset')) || 0;
            var part = $('#eq-part-select .selected button')['attr']('data-equi-part');
            $('#equip-list-heroDia')['html'](army['getEquipList'](offset, part));
        }
    });
});



/*                                      طرد البطل                                     */
$(document).on("click", ".FIRE_HERO", function() {

    var self = $(this);
    var CHero = Caesar.CurrentHero;
    for (var ii in Caesar.DPlayer.Equip)
        if (Number(Caesar.DPlayer.Equip.id_hero) === Number(CHero.Hero.id_hero))
            return alert_box.confirmMessage(" لا يمكنك طرد بطل يحمل معدات </br> قم  بازالة المعدات و حاول مرة اخرى");




    if (getHeroCap(CHero.Army) > 0)
        return alert_box.confirmMessage(" لا يمكنك طرد بطل يحمل قوات ");

    if (Number(CHero.Hero.in_city) !== 1)
        return alert_box.confirmMessage("لا يمكنك طرد البطل وهو فى مهمة");

    if (Number(Caesar.CurrentCity.City.console) === Number(CHero.Hero.id_hero))
        return alert_box.confirmMessage("لا يمكنك طرد  قنصل المدينة");


    alert_box.confirmDialog(`تأكيد طرد البطل  ${CHero.Hero.name}</br>  اذا كان البطل يحمل قوات سيتم حذفها مع البطل ولا يمكنك استرجاع البطل مرة اخرى`, function() {

        $.ajax({
            url: `${API_URL}/api/AHero/fireHero`,
            data: {
                idHero: CHero.Hero.id_hero,
                token: Caesar.Config.AuthToken,
                server: Caesar.Config.idServer
            },
            type: 'POST',
            beforeSend: function(xhr) {
                waitCursor();
                self.attr("disabled", "disabled");
            },
            success: function(data, textStatus, jqXHR) {
                unwaitCursor();
                self.removeAttr("disabled");
                $(".close_dialog").click();
                Caesar.City.getCityHero(CHero.Hero.id_city);
                alert_box.succesMessage("تم طرد البطل بنجاح");
            },
            error: function(jqXHR, textStatus, errorThrown) {

            }
        });

    });




});


$(document).on("click", ".show-hero-detailed-review", function(e) {
    e.stopPropagation();

    var id_hero = Number($(this).data('id-hero'));
    var hero = null;
    var self = $(this);

    for (var iii in Caesar.DPlayer.Heros)
        if (Number(Caesar.DPlayer.Heros[iii].Hero.id_hero) === Number(id_hero))
            return alert_box.heroReviewDetail(hero);



    $.ajax({
        url: "api/hero.php",
        data: {
            HERO_REVIEW_DETAIL: true,
            id_hero: id_hero
        },
        type: 'GET',
        beforeSend: function(xhr) {
            waitCursor();
            self.attr("disabled", "disabled");
        },
        success: function(data, textStatus, jqXHR) {
            unwaitCursor();
            self.removeAttr("disabled");
            if (isJson(data)) {
                var jsonData = JSON.parse(data);
            } else {
                Caesar.LBase.Error(data);
                return;
            }

            alert_box.heroReviewDetail(jsonData);


        },
        error: function(jqXHR, textStatus, errorThrown) {

        }
    })

});

Caesar['Hero']['showHeroDetail'] = function(heroData) {
    if (!heroData) heroData = Caesar['CurrentHero'];
    var swordEquipment = getEquipData(heroData['Equip']['sword']),
        helmetEquipment = getEquipData(heroData['Equip']['helmet']),
        bootEquipment = getEquipData(heroData['Equip']['boot']),
        armorEquipment = getEquipData(heroData['Equip']['armor']),
        shieldEquipment = getEquipData(heroData['Equip']['shield']),
        beltEquipment = getEquipData(heroData['Equip']['belt']),
        necklaceEquipment = getEquipData(heroData['Equip']['necklace']),
        pendantEquipment = getEquipData(heroData['Equip']['pendant']),
        ringEquipment = getEquipData(heroData['Equip']['ring']),
        steedEquipment = getEquipData(heroData['Equip']['steed']),
        heroOverviewHtml = '<div id=\"hero-over-view\">\x0a                        <div class=\"right\">\x0a                            <div class=\"equip-review\">\x0a                                <ul>\x0a                                    <li>\x0a                                        <div class=\"wrapper\">\x0a                                            <div class=\"img\" style=\"background-image: url(' + helmetEquipment['image'] + ')\"></div>\x0a                                        </div>\x0a                                    </li>\x0a                                    <li>\x0a                                        <div class=\"wrapper\">\x0a                                            <div class=\"img\" style=\"background-image: url(' + necklaceEquipment['image'] + ')\"></div>\x0a                                        </div>\x0a                                    </li>\x0a                                    <li>\x0a                                        <div class=\"wrapper\">\x0a                                            <div class=\"img\" style=\"background-image: url(' + armorEquipment['image'] + ')\"></div>\x0a                                        </div>\x0a                                    </li>\x0a                                    <li>\x0a                                        <div class=\"wrapper\">\x0a                                            <div class=\"img\" style=\"background-image: url(' + bootEquipment['image'] + ')\"></div>\x0a                                        </div>\x0a                                    </li>\x0a                                    <li>\x0a                                        <div class=\"wrapper\">\x0a                                            <div class=\"img\" style=\"background-image: url(' + swordEquipment['image'] + ')\"></div>\x0a                                        </div>\x0a                                    </li>\x0a                                    <li>\x0a                                        <div class=\"wrapper\">\x0a                                            <div class=\"img\" style=\"background-image: url(' + shieldEquipment['image'] + ')\"></div>\x0a                                        </div>\x0a                                    </li>\x0a                                    <li>\x0a                                        <div class=\"wrapper\">\x0a                                            <div class=\"img\" style=\"background-image: url(' + pendantEquipment['image'] + ')\"></div>\x0a                                        </div>\x0a                                    </li>\x0a                                    <li>\x0a                                        <div class=\"wrapper\">\x0a                                            <div class=\"img\" style=\"background-image: url(' + beltEquipment['image'] + ')\"></div>\x0a                                        </div>\x0a                                    </li>\x0a                                    <li style=\"margin-left: 25%;\">\x0a                                        <div class=\"wrapper\">\x0a                                            <div class=\"img\" style=\"background-image: url(' + ringEquipment['image'] + ')\"></div>\x0a                                        </div>\x0a                                    </li>\x0a                                    <li>\x0a                                        <div class=\"wrapper\">\x0a                                            <div class=\"img\" style=\"background-image: url(' + steedEquipment['image'] + ')\"></div>\x0a                                        </div>\x0a                                    </li>\x0a                                </ul>\x0a                                    \x0a                            </div>\x0a                            <div class=\"row row-3\">\x0a                                <div class=\"pull-L col-1\">الجنود- الفيلق</div>                       \x0a                                <div class=\"pull-L col-2\">\x0a                                    <div class=\"over-text\">' + (getHeroCap(heroData['Army']) + '/' + getHeroMaxCap(heroData)) + '</div>\x0a                                    <div class=\"colored-bar filak\" style=\"width: ' + getHeroCap(heroData['Army']) * 100 / getHeroMaxCap(heroData) + '%\"></div>\x0a                                </div>\x0a                                <div class=\"pull-L col-3\">\x0a                                </div>\x0a                            </div>\x0a                            <div class=\"dicor\"></div>\x0a                            \x0a                            <div class=\"army-review\">\x0a                                \x0a                                <ul>\x0a                                    <li>\x0a                                        <div class=\"wrapper\">\x0a                                            <div class=\"img\" style=\"background-image: url(images/tech/' + army_typs[heroData['Army']['f_1_type']] + ')\">\x0a                                                <div class=\"amount ' + Fixed['getArmyAmountColor'](heroData['Army']['f_1_num']) + '\"> ' + heroData['Army']['f_1_num'] + '</div>\x0a                                            </div>\x0a                                        </div>\x0a                                    </li>\x0a                                    <li>\x0a                                        <div class=\"wrapper\">\x0a                                            <div class=\"img\" style=\"background-image: url(images/tech/' + army_typs[heroData['Army']['f_2_type']] + ')\">\x0a                                                <div class=\"amount ' + Fixed['getArmyAmountColor'](heroData['Army']['f_2_num']) + '\"> ' + heroData['Army']['f_2_num'] + '</div>\x0a                                            </div>\x0a                                        </div>\x0a                                    </li>\x0a                                    <li>\x0a                                        <div class=\"wrapper\">\x0a                                            <div class=\"img\" style=\"background-image: url(images/tech/' + army_typs[heroData['Army']['f_3_type']] + ')\">\x0a                                                <div class=\"amount ' + Fixed['getArmyAmountColor'](heroData['Army']['f_3_num']) + '\"> ' + heroData['Army']['f_3_num'] + '</div>\x0a                                            </div>\x0a                                        </div>\x0a                                    </li>\x0a                                    <li>\x0a                                        <div class=\"wrapper\">\x0a                                            <div class=\"img\" style=\"background-image: url(images/tech/' + army_typs[heroData['Army']['b_1_type']] + ')\">\x0a                                                <div class=\"amount ' + Fixed['getArmyAmountColor'](heroData['Army']['b_1_num']) + '\"> ' + heroData['Army']['b_1_num'] + '</div>\x0a                                            </div>\x0a                                        </div>\x0a                                    </li>\x0a                                    <li>\x0a                                        <div class=\"wrapper\">\x0a                                            <div class=\"img\" style=\"background-image: url(images/tech/' + army_typs[heroData['Army']['b_2_type']] + ')\">\x0a                                                <div class=\"amount ' + Fixed['getArmyAmountColor'](heroData['Army']['b_2_num']) + '\"> ' + heroData['Army']['b_2_num'] + '</div>\x0a                                            </div>\x0a                                        </div>\x0a                                    </li>\x0a                                    <li>\x0a                                        <div class=\"wrapper\">\x0a                                            <div class=\"img\" style=\"background-image: url(images/tech/' + army_typs[heroData['Army']['b_3_type']] + ')\">\x0a                                                <div class=\"amount ' + Fixed['getArmyAmountColor'](heroData['Army']['b_3_num']) + '\"> ' + heroData['Army']['b_3_num'] + '</div>\x0a                                            </div>\x0a                                        </div>\x0a                                    </li>\x0a                                </ul>\x0a                            </div>\x0a                        </div>\x0a                        <div class=\"middel\">\x0a                            \x0a                        </div>\x0a                        <div class=\"left\">\x0a                            <div class=\"hero-data\">\x0a                                <div class=\"name\">\x0a                                    <div class=\"wrapper\">\x0a                                        ' + heroData['Hero']['name'] + '\x0a                                    </div>\x0a                                </div>\x0a                                <div class=\"image\">\x0a                                    <div class=\"wrapper\">\x0a                                        <div class=\"avatar-hero\" style=\"background-image: url(' + Caesar['BaseData']['HeroAvatar'][heroData['Hero']['avatar']] + ')\">\x0a                                            <div class=\"lvl\">' + heroData['Hero']['lvl'] + '</div>\x0a                                        </div>\x0a                                    </div>\x0a                                </div>\x0a                            </div>\x0a                            <div class=\"hero-points\">\x0a                                <table border=\"1\">\x0a                                    <tr>\x0a                                        <td>قوة السيطرة</td>\x0a                                        <td> <span style=\" color: #008c10;\"> ' + heroData['Hero']['point_a'] + ' + ' + heroData['Hero']['point_a_plus'] + '</span></td>\x0a                                    </tr>\x0a                                    <tr>\x0a                                        <td>الشجاعة</td>\x0a                                        <td> <span style=\"color: #b43d02;\"> ' + heroData['Hero']['point_b'] + ' + ' + heroData['Hero']['point_b_plus'] + '</span></td>\x0a                                    </tr>\x0a                                    <tr>\x0a                                        <td>الدفاع</td>\x0a                                        <td> <span style=\"color: #0065ac;\"> ' + heroData['Hero']['point_c'] + ' + ' + heroData['Hero']['point_c_plus'] + '</span></td>\x0a                                    </tr>\x0a                                </table>\x0a                            </div>\x0a                        </div>\x0a                    </div>';
    heroOverviewHtml = heroOverviewHtml.replace(/الجنود- الفيلق/g, "الفيلق");
    alert_box['alert3X2'](Translate['Title']['Alert']['ShowHero'][UserLag['language']], heroOverviewHtml);
};
