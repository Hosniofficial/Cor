var city_profile = {


    resource_veiw: function() {

        if (!Caesar.CurrentCity.City)
            return;
        if (!Caesar.City.getCity().Jop)
            return;
        var taxs = 100 - Number(Caesar.CurrentCity.City["taxs"]);
        var pop = Caesar.CurrentCity.City.pop;
        var avail_pop = Math.max(0,
            (pop - Caesar.City.getCity().Jop.food -
                Caesar.City.getCity().Jop.wood -
                Caesar.City.getCity().Jop.stone -
                Caesar.City.getCity().Jop.metal));

        var coin = Number(Caesar.CurrentCity.City.coin) || 0;
        var food = Number(Caesar.CurrentCity.City.food) || 0;
        var wood = Number(Caesar.CurrentCity.City.wood) || 0;
        var stone = Number(Caesar.CurrentCity.City.stone) || 0;
        var metal = Number(Caesar.CurrentCity.City.metal) || 0;
        var coin_total = (Number(Caesar.CurrentCity.City.coin_in) || 0) - (Number(Caesar.CurrentCity.City.coin_out) || 0);
        var food_total = (Number(Caesar.CurrentCity.City.food_in) || 0) - (Number(Caesar.CurrentCity.City.food_out) || 0);
        var wood_total = (Number(Caesar.CurrentCity.City.wood_in) || 0) - (Number(Caesar.CurrentCity.City.wood_out) || 0);
        var stone_total = (Number(Caesar.CurrentCity.City.stone_in) || 0) - (Number(Caesar.CurrentCity.City.stone_out) || 0);
        var metal_total = (Number(Caesar.CurrentCity.City.metal_in) || 0) - (Number(Caesar.CurrentCity.City.metal_out) || 0);


        var output = `<table>
                            <tr>
                                <td>
                                    <div class="left" id="city-taxs-in-cp" title="الضرائب">
                                        <lable class="img" style="background-image: url(images/icons/taxs_collect.png);"></lable>
                                        <span class="count"> ${getArabicNumbers(Caesar.CurrentCity.City["taxs"])}% </span>
                                    </div>
                                    <div class="middle_td">
                                        <lable class="img" style="margin-left: 20px; background-image: url(images/icons/loyal.png) ; height:22px"></lable>
                                        <span class="count"> ${getArabicNumbers(Caesar.CurrentCity.City.loy)}/${Caesar.CurrentCity.City.dis_loy}</span>
                                    </div>
                                    <div class="right">
                                        <lable class="pluse" src="images/icons/plus.png" id="increase-city-loy"></lable>
                                    </div>
                                </td>
                                <td>
                                    <div class="left" title="تعداد السكان">
                                        <lable class="img" style="background-image: url(images/icons/army/pop.png);"></lable>
                                        <span class="count">${getArabicNumbers(parseInt(pop))}</span>
                                    </div>
                                    <div class="right">
                                        <span class="wrapper-rate rate"> ${getArabicNumbers(parseInt(avail_pop))}</span>
                                         <lable  class="pluse" src="images/icons/plus.png" id="increase-city-pop"></lable>
                                    </div>
                                </td>
                            </tr>
                            <tr>
                                <td class="resource" data-count="coin_cap" title="سعة القصر للعملات" data-cap="${Caesar.CurrentCity.City.coin_cap}" data-resource="coin">
                                    <div class="left">
                                         <lable class="img" style="background-image: url(images/icons/resource/coin.png);"></lable>
                                         <span class="count-wrapper ${coin >= Caesar.CurrentCity.City.coin_cap ? "over-rate" : "count"}"> ${Math.floor(coin)} </span>
                                    </div>
                                    <div class="right">
                                        <span class="wrapper-rate ${coin_total > 0 ? "rate":"rate-neg"}" data-rate="${Math.floor(coin_total)}">
                                            ${Math.floor(coin_total)}
                                        </span>
                                        <lable  class="pluse"  src="images/icons/plus.png" id="increase-city-coin"></lable>
                                    </div>
                                </td>
                                <td>
                                    <div class="buy_button">
                                        <div class="full-btn">
                                            شراء موارد
                                        </div>
                                    </div>
                                </td>
                            </tr>
                            <tr>
                                <td class="resource" data-count="food_cap" data-resource="food" data-cap="${Caesar.CurrentCity.City["food_cap"]}">
                                    <div class="left">
                                        <lable class="img" style="background-image: url(images/icons/resource/food.png);"></lable>
                                        <span class="count-wrapper ${food >= Caesar.CurrentCity.City.food_cap ? "over-rate" : "count"}" title="المحاصيل">
                                            ${Math.floor(food)}
                                        </span>
                                    </div>
                                    <div class="right">
                                        <span class="wrapper-rate ${food_total > 0 ? "rate":"rate-neg"}" data-rate="${food_total}"> 
                                            ${Math.floor(food_total)}
                                        </span>
                                        <lable class="pluse" src="images/icons/plus.png" id="increase-city-food"></lable>
                                    </div>
                                </td>
                                <td class="resource" data-count="stone_cap" data-resource="stone" data-cap="${Caesar.CurrentCity.City["stone_cap"]}">
                                    <div class="left">
                                        <lable class="img" style="background-image: url(images/icons/resource/stone.png);"></lable>
                                        <span class="count-wrapper ${stone >= Caesar.CurrentCity.City.stone_cap ? "over-rate" : "count"}" title="احجار"> 
                                            ${Math.floor(stone)} 
                                        </span>
                                    </div>
                                    <div class="right">
                                        <span class="wrapper-rate ${stone_total > 0 ? "rate":"rate-neg"}" data-rate="${stone_total}">
                                            ${Math.floor(stone_total)}
                                        </span>
                                        <lable class="pluse"   id="increase-city-stone"></lable>
                                    </div>
                                </td>
                            </tr>
                            <tr>
                                <td class="resource" data-count="wood_cap" data-resource="wood" data-cap=" ${Caesar.CurrentCity.City["wood_cap"]}">
                                    <div class="left">
                                        <lable class="img" style="background-image: url(images/icons/resource/wood.png);"></lable>
                                        <span class="count-wrapper ${wood >= Caesar.CurrentCity.City.wood_cap ? "over-rate" : "count"}" title="اخشاب">
                                            ${Math.floor(wood)}
                                        </span>
                                    </div>
                                    <div class="right">
                                        <span class="wrapper-rate ${wood_total > 0 ? "rate":"rate-neg"}" data-rate="${wood_total}">
                                            ${Math.floor(wood_total)}
                                        </span>
                                        <lable class="pluse" src="images/icons/plus.png" id="increase-city-wood"></lable>
                                    </div>
                                </td>
                                <td class="resource" data-count="metal_cap" data-resource="metal" data-cap="${Caesar.CurrentCity.City["metal_cap"]}">
                                    <div class="left">
                                        <lable class="img" style="background-image: url(images/icons/resource/metal.png);"></lable>
                                        <span class="count-wrapper ${metal >= Caesar.CurrentCity.City.metal_cap ? "over-rate" : "count"}" title="معادن">
                                            ${Math.floor(metal)} 
                                        </span>
                                    </div>
                                    <div class="right">
                                        <span class="wrapper-rate ${metal_total > 0 ? "rate":"rate-neg"}"  data-rate="${metal_total}">
                                            ${Math.floor(metal_total)}
                                        </span>
                                        <lable class="pluse" src="images/icons/plus.png" id="increase-city-metal"></lable>
                                    </div>
                                </td>
                            </tr>
                    </table>`;
        $(".page_content").attr("data-view", "resource");
        return output;
    },
    heroList: function() {

        var output = "";
        var idCity = Number(Caesar.CurrentCity.City.id_city);
        for (var idHero in Caesar.DPlayer.Heros) {
            if (!Caesar.DPlayer.Heros[idHero] || !Caesar.DPlayer.Heros[idHero].Hero)
                continue;
            if (Number(Caesar.DPlayer.Heros[idHero].Hero.id_city) !== idCity)
                continue;

            var state = '<img src="images/icons/hero/h_s_incity.png" >';
            if (parseInt(Caesar.DPlayer.Heros[idHero].Hero.id_hero) === Caesar.CurrentCity.City.console) {

                state = '<img src="images/icons/hero/h_s_console.png">';
            } else if (parseInt(Caesar.DPlayer.Heros[idHero].Hero.in_city) === Caesar.Hero.HeroState.HERO_IN_BATTEL) {

                state = '<img src="images/icons/hero/h_s_attack_2.png" >';

            } else if (parseInt(Caesar.DPlayer.Heros[idHero].Hero.in_city) === Caesar.Hero.HeroState.HERO_IN_GARISON) {

                state = '<img src="images/icons/hero/h_s_support.png">';

            }

            output += `<li class="hero_profile" id_hero = "${Caesar.DPlayer.Heros[idHero].Hero.id_hero}" style="background-image: url(${Caesar.BaseData.HeroAvatar[Caesar.DPlayer.Heros[idHero].Hero.avatar]})">

                            <div class="hero_state">
                                ${state}
                            </div>
                            <div class="hero_lvl">
                                <div class="hero_lvl-box" style="float: left ;   font-size: 12px ;  color: white">
                                    ${Caesar.DPlayer.Heros[idHero].Hero.lvl}
                                </div>
                                <img src="images/icons/hero/hero_army.png" style="float: right ;" class="modify-hero-army">
                            </div>
                        </li>`;

        }

        return output;

    },
    hero_veiw: function() {
        var output = '<ul>';
        output += this.heroList();
        output += '</ul>';
        $(".page_content").attr("data-view", "hero");
        return output;
    },
    army_veiw: function() {
        var output = `<div class="army">
                        <div class="left_army">
                            <div class="army_type" data-army="army_a">
                                <div class="army_img">
                                    <div class="wrapper">
                                        <lable class="img" style="background-image: url(images/tech/soldier01.jpg);"></lable>
                                    </div>
                                </div>
                                <div  class="army_count">
                                    <h6 class="stroke ${Caesar.CurrentCity.City.army_a >= 1e5 ? "army-over-100k" : (Caesar.CurrentCity.City.army_a >= 1e4 ? "army-over-10k" : (Caesar.CurrentCity.City.army_a >= 1e3 ? "army-over-1k"  : "" ) ) }">
                                        ${getArabicNumbers(Caesar.CurrentCity.City.army_a)}
                                    </h6>
                                </div>
                            </div>
                            <div class="army_type" data-army="army_b">
                               <div class="army_img">
                                    <div class="wrapper">
                                        <lable class="img" style="background-image: url(images/tech/soldier02.jpg);"></lable>
                                    </div>
                                </div>
                                <div  class="army_count">
                                    <h6 class="stroke ${Caesar.CurrentCity.City.army_b >= 1e5 ? "army-over-100k" : (Caesar.CurrentCity.City.army_b >= 1e4 ? "army-over-10k" : (Caesar.CurrentCity.City.army_b >= 1e3 ? "army-over-1k"  : "" ) ) }">
                                        ${getArabicNumbers(Caesar.CurrentCity.City.army_b)}
                                    </h6>
                                </div>
                            </div>
                            <div class="army_type" data-army="army_c">
                                <div class="army_img">
                                    <div class="wrapper">
                                        <lable class="img" style="background-image: url(images/tech/soldier03.jpg);"></lable>
                                    </div>
                                </div>
                                <div  class="army_count">
                                    <h6 class="stroke ${Caesar.CurrentCity.City.army_c >= 1e5 ? "army-over-100k" : (Caesar.CurrentCity.City.army_c >= 1e4 ? "army-over-10k"  : (Caesar.CurrentCity.City.army_c >= 1e3 ? "army-over-1k"  : "" ) )}">
                                        ${getArabicNumbers(Caesar.CurrentCity.City.army_c)}
                                    </h6>
                                </div>
                            </div>
                            <div class="army_type" data-army="army_d">
                                <div class="army_img">
                                    <div class="wrapper">
                                        <lable class="img" style="background-image: url(images/tech/soldier04.jpg);"></lable>
                                    </div>
                                </div>
                                <div  class="army_count">
                                    <h6 class="stroke ${Caesar.CurrentCity.City.army_d >= 1e5 ? "army-over-100k" : (Caesar.CurrentCity.City.army_d >= 1e4 ? "army-over-10k"  : (Caesar.CurrentCity.City.army_d >= 1e3 ? "army-over-1k"  : "" ) )}">
                                        ${getArabicNumbers(Caesar.CurrentCity.City.army_d)}
                                    </h6>
                                </div>
                            </div>
                            <div class="army_type" data-army="army_e">
                                <div class="army_img">
                                    <div class="wrapper">
                                        <lable class="img" style="background-image: url(images/tech/soldier05.jpg);"></lable>
                                    </div>
                                </div>
                                <div  class="army_count">
                                    <h6 class="stroke ${Caesar.CurrentCity.City.army_e >= 1e5 ? "army-over-100k" : (Caesar.CurrentCity.City.army_e >= 1e4 ? "army-over-10k"  : (Caesar.CurrentCity.City.army_e >= 1e3 ? "army-over-1k"  : "" ) )}">
                                        ${getArabicNumbers(Caesar.CurrentCity.City.army_e)}
                                    </h6>
                               </div>
                            </div>
                            <div class="army_type" data-army="army_f">
                                <div class="army_img">
                                    <div class="wrapper">
                                        <lable class="img" style="background-image: url(images/tech/soldier06.jpg);"></lable>
                                    </div>
                                </div>
                                <div  class="army_count">
                                    <h6 class="stroke ${Caesar.CurrentCity.City.army_f >= 1e5 ? "army-over-100k" : (Caesar.CurrentCity.City.army_f >= 1e4 ? "army-over-10k"  : (Caesar.CurrentCity.City.army_f >= 1e3 ? "army-over-1k"  : "" ) )}">
                                        ${getArabicNumbers(Caesar.CurrentCity.City.army_f)}
                                    </h6>
                                </div>
                            </div>
                            <div class="army_type" data-army="wall_a">
                                <div class="army_img">
                                    <div class="wrapper">
                                        <lable class="img" style="background-image: url(images/tech/defense01.jpg);"></lable>
                                    </div>
                                </div>
                                <div  class="army_count">
                                    <h6 class="stroke ${Caesar.CurrentCity.City.wall_a >= 1e5 ? "army-over-100k" : (Caesar.CurrentCity.City.wall_a >= 1e4 ? "army-over-10k"  : (Caesar.CurrentCity.City.wall_a >= 1e3 ? "army-over-1k"  : "" ) )}">
                                        ${getArabicNumbers(Caesar.CurrentCity.City.wall_a)}
                                    </h6>
                                </div>
                            </div>
           
                            <div class="army_type" data-army="wall_b">
                                <div class="army_img">
                                    <div class="wrapper">
                                        <lable class="img" style="background-image: url(images/tech/defense02.jpg);"></lable>
                                    </div>
                                </div>
                                <div  class="army_count">
                                    <h6 class="stroke ${Caesar.CurrentCity.City.wall_b >= 1e5 ? "army-over-100k" : (Caesar.CurrentCity.City.wall_b >= 1e4 ? "army-over-10k"  : (Caesar.CurrentCity.City.wall_b >= 1e3 ? "army-over-1k"  : "" ) )}">
                                        ${getArabicNumbers(Caesar.CurrentCity.City.wall_b)}
                                    </h6>
                                </div>
                            </div>
                            <div class="army_type" data-army="wall_c">
                                <div class="army_img">
                                    <div class="wrapper">
                                        <lable class="img" style="background-image: url(images/tech/defense03.jpg);"></lable>
                                    </div>
                                </div>
                                <div  class="army_count">
                                    <h6 class="stroke ${Caesar.CurrentCity.City.wall_c >= 1e5 ? "army-over-100k" : (Caesar.CurrentCity.City.wall_c >= 1e4 ? "army-over-10k"  : (Caesar.CurrentCity.City.wall_c >= 1e3 ? "army-over-1k"  : "" ) )}">
                                        ${getArabicNumbers(Caesar.CurrentCity.City.wall_c)}
                                    </h6>
                                </div>
                            </div>
                        </div>
                        <div class="right_army" >
                            <div class="army_type" data-army="spies">
                                <div class="army_img">
                                    <div class="wrapper">
                                        <lable class="img" style="background-image: url(images/items/item027.jpg);"></lable>
                                    </div>
                                </div>
                                <div  class="army_count">
                                    <h6 class="stroke ${Caesar.CurrentCity.City.spies >= 1e5 ? "army-over-100k" : (Caesar.CurrentCity.City.spies >= 1e4 ? "army-over-10k"  : (Caesar.CurrentCity.City.spies >= 1e3 ? "army-over-1k"  : "" ) )}">
                                        ${getArabicNumbers(Caesar.CurrentCity.City.spies)}
                                    </h6>
                                </div>
                            </div>
                        </div>
                    </div>`;
        $(".page_content").attr("data-view", "army");
        return output;
    },
    wild_veiw: function() {

        var all_list = "";
        for (var iii in Caesar.City.getCity().Barray) {
            var field = Caesar.City.getCity().Barray[iii];
            var fieldType = Caesar.World.UnitTypeData[field.Type] || {};
            var tileName = String(fieldType.tileName || "");
            var wildlandImage = "";

            if (/^w_\d+$/.test(tileName)) {
                wildlandImage = "images/world/wildlands/field-wildlands-01.jpg";
            } else if (/^m_\d+$/.test(tileName)) {
                wildlandImage = "images/world/wildlands/field-wildlands-02.jpg";
            } else if (/^d_\d+$/.test(tileName)) {
                wildlandImage = "images/world/wildlands/field-wildlands-03.jpg";
            } else if (/^river_\d+$/.test(tileName)) {
                wildlandImage = "images/world/wildlands/field-wildlands-04.jpg";
            }
            var image = wildlandImage || (fieldType.WSnapShoot
                ? "images/world/snap-shot/" + fieldType.WSnapShoot
                : "images/world/wildlands/field-wildlands-05.jpg");

            all_list += `<div class="wild_type">
                            <div class="wild_img" style="background-image: url(${image})">
                            </div>
                        </div>`;




        }
        var output = `<div class="wild">
                        <div class="city_wild">
                            ${all_list}
                        </div>
                </div>`;
        $(".page_content").attr("data-view", "wild");
        $(".page_content").html(output);
        return output;
    },
    refresh_resource_view: function() {

        var page = $(".page_content");
        if (page.attr("data-view") === "resource") {

            page.html(this.resource_veiw());

        }

    },
    refresh_wild_view: function() {

        var page = $(".page_content");
        if (page.attr("data-view") === "wild") {

            page.html(this.wild_veiw());

        }

    },
    refresh_hero_view: function() {

        city_profile.refresh_army_view();
        var page = $(".page_content");
        if (page.attr("data-view") === "hero") {

            $(".page_content ul").html(this.heroList());

            var heroListEl = $(".page_content ul");
            if (heroListEl.length && typeof heroListEl.getNiceScroll === "function" && heroListEl.getNiceScroll(0)) {
                var heroNs = heroListEl.getNiceScroll(0);
                if (typeof requestAnimationFrame === "function") {
                    requestAnimationFrame(function() { heroNs.resize(); });
                } else {
                    heroNs.resize();
                }
            }


        }

    },
    refresh_city_resources: function() {


        if (!Caesar.CurrentCity.City)
            return;
        if (!Caesar.CurrentCity.City.id_city)
            return;

        return $.ajax({

            url: "api/city.php",
            data: {

                GET_CITY_RESOURCES: true,
                id_city: Caesar.CurrentCity.City.id_city,
                id_player: ID_PLAYER,
                token: TOKEN

            },
            type: 'GET',
            beforeSend: function(xhr) {

            },
            success: function(data, textStatus, jqXHR) {

                if (!isJson(data)) {

                    return;

                }

                var json_data = typeof data === "string" ? JSON.parse(data) : data;

                if (json_data) {

                    Caesar.CurrentCity.City.coin = json_data.coin;
                    Caesar.CurrentCity.City.wood = json_data.wood;
                    Caesar.CurrentCity.City.food = json_data.food;
                    Caesar.CurrentCity.City.stone = json_data.stone;
                    Caesar.CurrentCity.City.metal = json_data.metal;
                    Caesar.CurrentCity.City.pop = json_data.pop;
                    if (json_data.wall_cap !== undefined) Caesar.CurrentCity.City.wall_cap = Number(json_data.wall_cap) || 0;
                    if (json_data.wall_a !== undefined) Caesar.CurrentCity.City.wall_a = Number(json_data.wall_a) || 0;
                    if (json_data.wall_b !== undefined) Caesar.CurrentCity.City.wall_b = Number(json_data.wall_b) || 0;
                    if (json_data.wall_c !== undefined) Caesar.CurrentCity.City.wall_c = Number(json_data.wall_c) || 0;

                    city_profile.refresh_resource_view();
                    Caesar.CurrentCity.City.LS = Math.ceil(Date.now() / 1000);

                }

            },
            error: function(jqXHR, textStatus, errorThrown) {

            }

        });

    },

    startIncreasePop: function() {





    },
    updateCityPop: function(time_out) {

    },
    refresh_city_storage: function() {

        return $.ajax({

            url: "api/city.php",
            data: {

                GET_CITY_STORAGE: true,
                id_city: Caesar.CurrentCity.City.id_city,
                id_player: ID_PLAYER,
                token: TOKEN

            },
            type: 'GET',
            beforeSend: function(xhr) {

            },
            success: function(data, textStatus, jqXHR) {

                if (isJson(data)) {

                    Caesar.CurrentCity.Storage = JSON.parse(data);

                    Caesar.CurrentCity.City.food_cap = Number(Caesar.CurrentCity.Storage.food_cap);
                    Caesar.CurrentCity.City.wood_cap = Number(Caesar.CurrentCity.Storage.wood_cap);
                    Caesar.CurrentCity.City.stone_cap = Number(Caesar.CurrentCity.Storage.stone_cap);
                    Caesar.CurrentCity.City.metal_cap = Number(Caesar.CurrentCity.Storage.metal_cap);

                    city_profile.refresh_resource_view();
                } else {
                    if (JsonObject.state === "error_prize_limit") {
                        alert_box.failMessage("الكمية المتاحة للشراء من هذا العنصر هي " + getArabicNumbers(Number(JsonObject.remaining) || 0));
                        return;
                    }
                    if (JsonObject.state === "not_enough_gold") {
                        alert_box.failMessage("ليس لديك قطع ذهب كافية");
                        return;
                    }
                    Caesar.LBase.Error(data);
                }

            },
            error: function(jqXHR, textStatus, errorThrown) {

            }

        });

    },
    refresh_army_view: function() {
        if ($("#city-profile .page_content").attr("data-view") !== "army") {
            return;
        }
        var cityId = Number(Caesar.CurrentCity.City.id_city);
        var cityHeroArmy = {
            army_a: 0,
            army_b: 0,
            army_c: 0,
            army_d: 0,
            army_e: 0,
            army_f: 0
        };
        var armyTypeNames = ["", "army_a", "army_b", "army_c", "army_d", "army_e", "army_f"];
        var armySlots = ["f_1", "f_2", "f_3", "b_1", "b_2", "b_3"];
        var heroes = Caesar.DPlayer && Caesar.DPlayer.Heros ? Caesar.DPlayer.Heros : [];
        for (var heroIndex in heroes) {
            var hero = heroes[heroIndex];
            if (!hero || !hero.Hero || !hero.Army ||
                Number(hero.Hero.id_city) !== cityId ||
                Number(hero.Hero.in_city) !== Caesar.Hero.HeroState.HERO_IN_CITY)
                continue;

            for (var slotIndex in armySlots) {
                var slot = armySlots[slotIndex];
                var armyType = Number(hero.Army[slot + "_type"]);
                var armyAmount = Number(hero.Army[slot + "_num"]);
                if (armyType > 0 && armyType < armyTypeNames.length &&
                    isFinite(armyAmount) && armyAmount > 0) {
                    cityHeroArmy[armyTypeNames[armyType]] += armyAmount;
                }
            }
        }
        $("#city-profile .army .army_type").each(function() {
            var armyType = $(this).data("army");
            var cityAmount = Number(Caesar.CurrentCity.City[armyType]) || 0;
            var heroAmount = cityHeroArmy[armyType] || 0;
            $(this).children(".army_count").children("h6").html(getArabicNumbers(cityAmount + heroAmount));
        });
    },
    afterBattelFinish: function() {

        var min_time = 9999 * 9999 * 9999;
        var activeBattles = Array.isArray(Caesar.Battel && Caesar.Battel.Battels)
            ? Caesar.Battel.Battels
            : [];
        for (var iii in activeBattles) {
            if (min_time > Number(activeBattles[iii].time_end)) {
                min_time = Number(activeBattles[iii].time_end);
            }
        }

        if (min_time - Date.now() / 1000 < 30 && activeBattles.length >= 1) {
            return;
        }

        var currentCity = Caesar.CurrentCity && Caesar.CurrentCity.City;
        var idCity = Number(currentCity && currentCity.id_city);
        if (!idCity) {
            console.error("[Battle] Cannot refresh resources because the current city is unavailable");
            return;
        }

        $.ajax({

            url: "api/city.php",
            data: {
                AFTER_BATTEL_FINISH_REFRESH: true,
                id_player: ID_PLAYER,
                id_city: idCity,
                token: TOKEN
            },
            type: 'GET',
            beforeSend: function(xhr) {

            },
            success: function(data, textStatus, jqXHR) {
                if (isJson(data)) {

                    var json_data = typeof data === "string" ? JSON.parse(data) : data;
                    var refreshedCity = json_data.city && typeof json_data.city === "object"
                        ? json_data.city
                        : json_data;
                    if (!refreshedCity || typeof refreshedCity !== "object"
                        || refreshedCity.state === "error_no_city") {
                        console.error("[Battle] City resource refresh returned no city data");
                        return;
                    }
                    if (!Caesar.CurrentCity.City) {
                        Caesar.CurrentCity.City = {};
                    }
                    ["food", "wood", "stone", "metal", "coin"].forEach(function(res) {
                        if (refreshedCity[res] !== undefined && Number.isFinite(Number(refreshedCity[res]))) {
                            Caesar.CurrentCity.City[res] = Number(refreshedCity[res]);
                        }
                    });
                    ["food_in", "wood_in", "stone_in", "metal_in", "coin_in", "food_out", "coin_out"].forEach(function(rate) {
                        if (refreshedCity[rate] !== undefined && Number.isFinite(Number(refreshedCity[rate]))) {
                            Caesar.CurrentCity.City[rate] = Number(refreshedCity[rate]);
                        }
                    });
                    if (refreshedCity.wall_cap !== undefined)
                        Caesar.CurrentCity.City.wall_cap = refreshedCity.wall_cap;
                    if (refreshedCity.wall_a !== undefined)
                        Caesar.CurrentCity.City.wall_a = refreshedCity.wall_a;
                    if (refreshedCity.wall_b !== undefined)
                        Caesar.CurrentCity.City.wall_b = refreshedCity.wall_b;
                    if (refreshedCity.wall_c !== undefined)
                        Caesar.CurrentCity.City.wall_c = refreshedCity.wall_c;
                    city_profile.refresh_resource_view();

                } else {
                    Caesar.LBase.Error(data);
                }
            },
            error: function(jqXHR, textStatus, errorThrown) {

            }
        });
    },
    getAllCitiesData: function() {

        $.ajax({
            url: "api/player.php",
            data: {
                get_city: true,
                id_player: ID_PLAYER,
                token: TOKEN
            },
            type: 'POST',
            beforeSend: function(xhr) {

            },
            success: function(data, textStatus, jqXHR) {

                if (isJson(data)) {

                    PLAYER_ALL_CITIES = JSON.parse(data);

                } else {
                    Caesar.LBase.Error(data);
                }

                for (var iii in PLAYER_ALL_CITIES) {
                    if (Number(PLAYER_ALL_CITIES[iii].id_city) === Number(Caesar.CurrentCity.City.id_city)) {
                        Caesar.CurrentCity.City = PLAYER_ALL_CITIES[iii];
                    }
                }

                city_profile.refresh_resource_view();

            },
            error: function(jqXHR, textStatus, errorThrown) {
                console.error(errorThrown);
            }
        });

    }
};



$(document).on("click", "#city-taxs-in-cp", function() {

    buildingClick(cityHasType(BUILDING_TYPS.PALACE));
    $("#dialg_box .nav_bar .left-nav li[head_title=taxs]").click();
    //Crafty.audio.play("click_sound");

});


// show  the hero  profile

$(document).on("click", ".hero_profile", function() {
    // get hero id 
    var id_hero = Number($(this).attr("id_hero"));
    // get hero object from city  heros array
    var hero_object;

    Caesar.CurrentHero = Caesar.Hero.getHero(id_hero);
    var content = army.dialogBoxContent_forCamp(Caesar.CurrentHero);
    var dialog_box = army.dialogBox(Translate.Title.Box.Hero[UserLag.language], NavBar.Hero, content);

    dialogBoxShow(dialog_box, function() {
        army.getCurrentArmy(Caesar.CurrentHero);
        $(".scrollable").niceScroll(SCROLL_BAR_PROP);
        $("#dialg_box").attr("type", "hero");
        $("#dialg_box .nav_bar .left-nav ul li[head_title=camp]").click();
    });
});


$(document).on("click", "#city-profile .hero_profile .modify-hero-army", function(e) {

    e.stopPropagation();
    // get hero id 
    var id_hero = $(this).parents(".hero_profile").attr("id_hero");

    // get hero object from city  heros array
    Caesar.CurrentHero = Caesar.Hero.getHero(id_hero);

    for (var iii in Caesar.DPlayer.Heros) {
        if (Number(Caesar.CurrentHero.Hero.id_hero) !== Number(Caesar.DPlayer.Heros[iii].id_hero)) {
            Caesar.NextHero = Caesar.DPlayer.Heros[iii];
            break;
        }

    }
    var content = army.dialogBoxContent_forHeroTrade(Caesar.CurrentHero);
    var dialog_box = army.dialogBox(Translate.Title.Box.Hero[UserLag.language], NavBar.Hero, content);

    dialogBoxShow(dialog_box, function() {


        $(".scrollable").niceScroll(SCROLL_BAR_PROP);
        $("#dialg_box").attr("type", "hero");
        $("#dialg_box .nav_bar .left-nav ul li[head_title=trade]").click();

    });


});


// navigate through city profile
$("#city-profile .upper_nave_bar ul li").click(function() {
    var show = $(this).attr("show");

    if ($(".page_content ul").getNiceScroll(0)) {

        $(".page_content ul").getNiceScroll(0).remove();
    }

    switch (show) {
        case "default":
            var page_content = city_profile.resource_veiw();
            $(".page_content").html(page_content);
            break;
        case "hero":
            var page_content = city_profile.hero_veiw();
            $(".page_content").html(page_content);
            $(".page_content ul").niceScroll(SCROLL_BAR_PROP);

            break;
        case "army":
            var page_content = city_profile.army_veiw();
            $(".page_content").html(page_content);
            break;

        case 'wild':

            var page_content = city_profile.wild_veiw();
            $(".page_content").html(page_content);
            break;

    }
    //Crafty.audio.play("click_sound");
});
$(document).on("click", "#mili-inner-nav .nav-title", function() {



    var selected_type = $("#dialg_box .mili_building .middle-content .selected_sol");
    if (selected_type.length < 1) {

        alert_box.confirmMessage("عليك اختيار نوع الجنود اولا ");
        return;

    }




    var army_type = selected_type.attr("army_type");
    var inner_nav_selection = $(this).attr("data-inner-nav");
    var army_obj = Caesar.BaseData.Army[army_type];



    if (inner_nav_selection === "army-train") {
        var content = `<div id="mili-inner-nav" class="inner_nav">
                                <div class="nav-title" data-inner-nav="army-dismiss">${Translate.Button.Hero.Dismiss[UserLag.language]}</div>
                                <div class="nav-title" data-inner-nav="army-data">
                                    بيانات
                               </div>
                                <div class="nav-title selected" data-inner-nav="army-train">
                                    تدريب القوات
                               </div>
                            </div>`;

        $("#dialg_box .mili_building .right-content").html(content + Building.militrayProduction.right());
        $(".sol-food").html(
            army_obj.food === 0 ? "---" : getArabicNumbers(army_obj.food)
        );
        $(".sol-stone").html(
            army_obj.stone === 0 ? "---" : getArabicNumbers(army_obj.stone)
        );
        $(".sol-wood").html(
            army_obj.wood === 0 ? "---" : getArabicNumbers(army_obj.wood)
        );
        $(".sol-metal").html(
            army_obj.metal === 0 ? "---" : getArabicNumbers(army_obj.metal)
        );
        $(".sol-coin").html(
            army_obj.coin === 0 ? "---" : getArabicNumbers(army_obj.coin)
        );
        $(".sol-people").html(
            army_obj.people === 0 ? "---" : getArabicNumbers(army_obj.people)
        );

        $("#max_num_army span").html(getArabicNumbers(findMaxNumForArmyBuild(army_type)));
        $(".sol-2-build-amount").attr("max", findMaxNumForArmyBuild(army_type));
        $(".sol-2-build-amount").attr("step", findMaxNumForArmyBuild(army_type));

    } else if (inner_nav_selection === "army-dismiss") {

        var content = ` <div id="mili-inner-nav" class="inner_nav">
                                <div class="nav-title selected" data-inner-nav="army-dismiss">${Translate.Button.Hero.Dismiss[UserLag.language]}</div>
                                <div class="nav-title" data-inner-nav="army-data">
                                    بيانات
                                </div>
                                <div class="nav-title" data-inner-nav="army-train">
                                    تدريب القوات
                                </div>
                            </div>       
                            <div class="army-dismis">
                                <p>يمكنك طرد  القوات والاستفادة من الموارد </p>
                                <div>
                                    <button id="dismis-army" class="full-btn full-btn-2x">${Translate.Button.Hero.Dismiss[UserLag.language]}</button>
                                </div>
                            </div>`;
        $("#dialg_box .mili_building .right-content").html(content);
    }

});



// to heighlight   the wanted  army type 
$(document).on("click", ".sol-2-build", function() {

    $(".build_army").removeAttr("disabled");
    $(".sol-2-build-amount").removeAttr("disabled");

    var army_type = $(this).attr("army_type");
    var army_obj = Caesar.BaseData.Army[army_type];
    var building_place = $(".box_header").attr("place");
    $(".sol-2-build").each(function() {
        if ($(this).hasClass("selected_sol")) {
            $(this).removeClass("selected_sol");
        }
    });

    var condetion = `<li class="${army_obj.condetion.place_lvl > Caesar.City.getCity().BuildingLvl[building_place]? "not-enough" :"enough"}"> ${BuildingConstData[army_obj.condetion.place].title} مستوى  ${army_obj.condetion.place_lvl} </li>
                    <li class="${army_obj.condetion.lvl > Caesar.DPlayer.PlayerEdu[army_obj.condetion.study]? "not-enough" :"enough"}"> ${Caesar.BaseData.Edu[army_obj.condetion.study].ar_title} مستوى ${army_obj.condetion.lvl}</li>`;

    if (army_obj.condetion.place_lvl > Caesar.City.getCity().BuildingLvl[building_place] ||
        army_obj.condetion.lvl > Caesar.DPlayer.PlayerEdu[army_obj.condetion.study]) {
        $(".build_army").attr("disabled", "disabled");
        $(".sol-2-build-amount").attr("disabled", "disabled");
    }

    $("#army-condtions").html(condetion);

    $(this).addClass("selected_sol");

    $(".sol-food").html(
        army_obj.food === 0 ? "---" : getArabicNumbers(army_obj.food)
    );
    $(".sol-stone").html(
        army_obj.stone === 0 ? "---" : getArabicNumbers(army_obj.stone)
    );
    $(".sol-wood").html(
        army_obj.wood === 0 ? "---" : getArabicNumbers(army_obj.wood)
    );
    $(".sol-metal").html(
        army_obj.metal === 0 ? "---" : getArabicNumbers(army_obj.metal)
    );
    $(".sol-coin").html(
        army_obj.coin === 0 ? "---" : getArabicNumbers(army_obj.coin)
    );
    $(".sol-people").html(
        army_obj.people === 0 ? "---" : getArabicNumbers(army_obj.people)
    );

    $("#max_num_army span").html(getArabicNumbers(findMaxNumForArmyBuild(army_type)));
    $(".sol-2-build-amount").attr("max", findMaxNumForArmyBuild(army_type));
    $(".sol-2-build-amount").attr("step", findMaxNumForArmyBuild(army_type));

});


$(document).on("change, keyup", "#number-to-dismiss", function() {

    var selected_type = $("#dialg_box .mili_building .middle-content .selected_sol").attr("army_type");
    var val_ = $("#number-to-dismiss").val();

    $('#dismiss-army-box .tr').each(function() {

        var res = $(this).attr("data-resouce");
        $(this).children(".td_2").html(val_ * Caesar.BaseData.Army[selected_type].dismess[res]);
    });

});

Caesar.Army.armyDismes = function() {

    var selected_type = $("#dialg_box .mili_building .middle-content .selected_sol").attr("army_type");
    var amount = $("#number-to-dismiss").val();
    if (Number(amount) < 1) {
        alert_box.confirmMessage("لا يمكنك طرد هذة الكمية من المدينة");
        return;
    }

    var idCity = Caesar.CurrentCity.City.id_city;

    alert_box.confirmDialog(`تأكيد طرد ${amount} ${Caesar.BaseData.Army[selected_type].ar_title}  `, function() {



        $.ajax({

            url: `${API_URL}/api/ACity/fireArmy`,
            data: {
                armyType: selected_type,
                amount: amount,
                idCity: Caesar.CurrentCity.City.id_city,
                server: Caesar.Config.idServer,
                token: Caesar.Config.AuthToken
            },
            type: 'POST',
            success: function(data, textStatus, jqXHR) {

                if (!Caesar.LBase.isJson(data))
                    Caesar.LBase.Error(data)

                var jsonObj = JSON.parse(data);

                $(".close-alert").click();

                if (jsonObj.state === "ok") {

                    Caesar.City.getCity(idCity).City = jsonObj.City;

                    city_profile.refresh_resource_view();
                    city_profile.refresh_army_view();
                    $("#dialg_box .mili_building .middle-content .selected_sol .amount").html(Caesar.CurrentCity.City[selected_type]);
                } else {
                    alert_box.failMessage(jsonObj.msg || "تعذر طرد القوات المحددة.");
                }


            },
            error: function(jqXHR, textStatus, errorThrown) {
                alert_box.failMessage("تعذر طرد القوات، حاول مرة أخرى.");
            }

        });

    });

};



//<button id="dismis-army"  onclick="" class="full-btn full-btn-2x">${Translate.Button.Hero.Dismiss[UserLag.language]}</button>
$(document).on("click", "#dismis-army", function() {
    alert_box.dismisArmy();
});
var PLAYER_ALL_HEROS;
$(document).ready(function() {
    var initMsgAreaScroll = function() {
        var msgArea = $("#msg-area");
        if (msgArea.length && typeof msgArea.niceScroll === "function") {
            msgArea.niceScroll({
                autohidemode: false,
                cursorwidth: "10px",
                background: "url(images/bars/scroll_rail.png) center",
                railalign: "left",
                cursorborderradius: "0px",
                cursorborder: "none"
            });
        }
    };
    if (typeof setTimeout === "function") {
        setTimeout(initMsgAreaScroll, 150);
    } else {
        initMsgAreaScroll();
    }
});
// get city from data base



