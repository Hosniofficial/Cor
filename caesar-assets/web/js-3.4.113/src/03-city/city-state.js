var city_building;


Caesar.City.getCity = function(idCity) {

    if (!idCity)
        return Caesar.CurrentCity;

    for (var id in Caesar.DPlayer.City)
        if (Number(id) === Number(idCity))
            return Caesar.DPlayer.City[id];

    return Caesar.CurrentCity;
};


Caesar.City.getCityBase = function(idCity) {


    if (!idCity)
        idCity = Caesar.CurrentCity.City.id_city;


    return $.ajax({
        url: `${API_URL}/api/ACity/refreshCityBase`,
        type: 'GET',
        data: {
            server: Caesar.Config.idServer,
            token: Caesar.Config.AuthToken,
            idCity: idCity
        },
        cache: false,
        success: function(data, textStatus, jqXHR) {

            if (!Caesar.LBase.isJson(data))
                Caesar.LBase.Error(data);

            var City = JSON.parse(data);


            Caesar.City.getCity(idCity).City = JSON.parse(data);
            city_profile.refresh_resource_view();
            city_profile.refresh_army_view();
            city_profile.refresh_hero_view();
            city_profile.refresh_wild_view();
            Caesar.City.refreshBtnList();

        }
    });

};

Caesar.City.getCityBuilding = function(idCity) {


    if (!idCity)
        idCity = Caesar.CurrentCity.City.id_city;

    return $.ajax({
        url: `${API_URL}/api/ACityBuilding/getCityBuilding`,
        type: 'GET',
        data: {
            server: Caesar.Config.idServer,
            token: Caesar.Config.AuthToken,
            idCity: idCity
        },
        success: function(data, textStatus, jqXHR) {

            if (!Caesar.LBase.isJson(data))
                return Caesar.LBase.Error(data);

            var City = JSON.parse(data);

            Caesar.City.getCity(idCity).BuildingLvl = City.lvl;
            Caesar.City.getCity(idCity).BuildingType = City.type;


        }
    });

};


Caesar.City.getCityJop = function(idCity) {


    if (!idCity)
        idCity = Caesar.CurrentCity.City.id_city;
    return $.ajax({
        url: `${API_URL}/api/ACityJop/getCityJop`,
        type: 'GET',
        data: {
            server: Caesar.Config.idServer,
            token: Caesar.Config.AuthToken,
            idCity: idCity
        },
        success: function(data, textStatus, jqXHR) {

            if (!Caesar.LBase.isJson(data))
                return Caesar.LBase.Error(data);


            Caesar.City.getCity(idCity).Jop = JSON.parse(data);


        }
    });

};

Caesar.City.getCityWounded = function(idCity) {


    if (!idCity)
        idCity = Caesar.CurrentCity.City.id_city;
    return $.ajax({
        url: `${API_URL}/api/ACityWounded/getCityWounded`,
        type: 'POST',
        data: {
            server: Caesar.Config.idServer,
            token: Caesar.Config.AuthToken,
            idCity: idCity
        },
        success: function(data, textStatus, jqXHR) {

            if (!Caesar.LBase.isJson(data))
                Caesar.LBase.Error(data);

            Caesar.City.getCity(idCity).Wounded = JSON.parse(data);


        }
    });

};

Caesar.City.getCityStorage = function(idCity) {


    if (!idCity)
        idCity = Caesar.CurrentCity.City.id_city;
    return $.ajax({
        url: `${API_URL}/api/ACityStorage/getCityStorage`,
        type: 'GET',
        data: {
            server: Caesar.Config.idServer,
            token: Caesar.Config.AuthToken,
            idCity: idCity
        },
        success: function(data, textStatus, jqXHR) {

            if (!Caesar.LBase.isJson(data))
                Caesar.LBase.Error(data);

            Caesar.City.getCity(idCity).Storage = JSON.parse(data);


        }
    });

};


Caesar.City.getCityBarray = function(idCity) {

    if (!idCity)
        idCity = Caesar.CurrentCity.City.id_city;

    return $.ajax({
        url: `${API_URL}/api/ACityBarrary/getCityBarray`,
        type: 'GET',
        data: {
            server: Caesar.Config.idServer,
            token: Caesar.Config.AuthToken,
            idCity: idCity
        },
        success: function(data, textStatus, jqXHR) {

            if (!Caesar.LBase.isJson(data))
                return Caesar.LBase.Error(data);

            Caesar.City.getCity(idCity).Barray = typeof data === "string" ? JSON.parse(data) : data;
            city_profile.refresh_wild_view();
            if (Number(Caesar.CurrentCity.City.id_city) === Number(idCity)
                && $("#dialg_box.for_building .left-nav .selected").attr("head_title") === "city_wilds"
                && typeof Palace.renderCityWilds === "function") {
                Palace.renderCityWilds(idCity);
            }

        }
    });

};


Caesar.City.getCityGarrison = function(idCity) {

    if (!idCity)
        idCity = Caesar.CurrentCity.City.id_city;


    return $.ajax({
        url: `${API_URL}/api/ACityPalace/getCityGarrison`,
        type: 'GET',
        data: {
            server: Caesar.Config.idServer,
            token: Caesar.Config.AuthToken,
            idCity: idCity,
            xCoord: Caesar.City.getCity(idCity).City.x,
            yCoord: Caesar.City.getCity(idCity).City.y
        },
        success: function(data, textStatus, jqXHR) {

            if (!Caesar.LBase.isJson(data))
                return Caesar.LBase.Error(data);

            Caesar.City.getCity(idCity).Garrison = JSON.parse(data);

        }
    });

};

Caesar.City.getCityHeroTheater = function(idCity) {
    if (!idCity)
        idCity = Caesar.CurrentCity.idCity;


    return $.ajax({
        url: `${API_URL}/api/ACityHero/refreshHeroTheater`,
        type: 'POST',
        data: {
            server: Caesar.Config.idServer,
            token: Caesar.Config.AuthToken,
            idCity: idCity
        },
        success: function(data, textStatus, jqXHR) {

            if (!Caesar.LBase.isJson(data))
                Caesar.LBase.Error(data);

            Caesar.City.getCity(idCity).HeroTheater = JSON.parse(data);

        }
    });
};

Caesar.City.getCityHero = function(idCity) {


    if (!idCity)
        idCity = Caesar.CurrentCity.City.id_city;
    return $.ajax({
        url: `${API_URL}/api/ACityHero/getCityHero`,
        type: 'GET',
        data: {
            server: Caesar.Config.idServer,
            token: Caesar.Config.AuthToken,
            idCity: idCity
        },
        success: function(data, textStatus, jqXHR) {

            if (!Caesar.LBase.isJson(data))
                Caesar.LBase.Error(data);

            var HeroList = JSON.parse(data);

            for (var iii in HeroList) {

                if (!Caesar.Hero.getHero(HeroList[iii].id_hero))
                    Caesar.DPlayer.Heros.push({
                        idHero: HeroList[iii].id_hero
                    });

                var Hero = Caesar.Hero.getHero(HeroList[iii].id_hero);

                Hero.Hero = HeroList[iii];
                Hero.idHero = HeroList[iii].id_hero;


            }

            Caesar.Hero.orderHeors();
            if (!Caesar.CurrentHero.Hero && Caesar.DPlayer.Heros[0])
                Caesar.CurrentHero = Caesar.Hero.getHero(Caesar.DPlayer.Heros[0].idHero);

            Caesar.City.getCityHeroEquip(idCity);
            city_profile.refresh_hero_view();
        }
    });

};

Caesar.City.getCityHeroArmy = function(idCity) {


    if (!idCity)
        idCity = Caesar.CurrentCity.City.id_city;
    return $.ajax({
        url: `${API_URL}/api/ACityHero/getCityHeroArmy`,
        type: 'GET',
        data: {
            server: Caesar.Config.idServer,
            token: Caesar.Config.AuthToken,
            idCity: idCity
        },
        success: function(data, textStatus, jqXHR) {

            if (!Caesar.LBase.isJson(data))
                Caesar.LBase.Error(data);

            var HeroList = JSON.parse(data);

            for (var iii in HeroList) {

                if (!Caesar.Hero.getHero(HeroList[iii].id_hero))
                    Caesar.DPlayer.Heros.push({
                        idHero: HeroList[iii].id_hero
                    });


                var Hero = Caesar.Hero.getHero(HeroList[iii].id_hero);
                Hero.Army = HeroList[iii];
                Hero.idHero = HeroList[iii].id_hero;

            }

            city_profile.refresh_army_view();

        }
    });

};

Caesar.City.getCityHeroMedal = function(idCity) {


    if (!idCity)
        idCity = Caesar.CurrentCity.City.id_city;
    return $.ajax({
        url: `${API_URL}/api/ACityHero/getCityHeroMedal`,
        type: 'GET',
        data: {
            server: Caesar.Config.idServer,
            token: Caesar.Config.AuthToken,
            idCity: idCity
        },
        success: function(data, textStatus, jqXHR) {

            if (!Caesar.LBase.isJson(data))
                Caesar.LBase.Error(data);

            var HeroList = JSON.parse(data);

            for (var iii in HeroList) {

                if (!Caesar.Hero.getHero(HeroList[iii].id_hero))
                    Caesar.DPlayer.Heros.push({
                        idHero: HeroList[iii].id_hero
                    });


                var Hero = Caesar.Hero.getHero(HeroList[iii].id_hero);
                Hero.Medal = HeroList[iii];
                Hero.idHero = HeroList[iii].id_hero;
            }


        }
    });

};


Caesar.City.getCityHeroEquip = function(idCity) {

    Caesar.Equip.distributeEquip();

};


Caesar.City.getCityByCoord = function(xCoord, yCoord) {

    for (var iii in Caesar.DPlayer.City) {

        if (Number(Caesar.DPlayer.City[iii].City.x) !== Number(xCoord))
            continue;
        if (Number(Caesar.DPlayer.City[iii].City.y) !== Number(yCoord))
            continue;

        return Caesar.DPlayer.City[iii];
    }

    return Caesar.CurrentCity;
};


Caesar.City.RefreshCityHeros = function(idCity) {

    Caesar.City.getCityHero(idCity);
    Caesar.City.getCityHeroArmy(idCity);
    Caesar.City.getCityHeroMedal(idCity);
    Caesar.City.getCityHeroEquip(idCity);

};





Caesar.City.getCityLogo = function(lvl) {
    var l = Math.max(0, Math.min(3, Number(lvl) || 0));
    var num = ("0" + (l + 1)).slice(-2);
    return "images/world/city-list/city_citylogo_" + num + ".jpg";
};

Caesar.City.refreshBtnList = function() {
    var BtnList = "";
    var curCity = Caesar.CurrentCity && Caesar.CurrentCity.City ? Caesar.CurrentCity.City : (Caesar.CurrentCity || {});
    var idCity = Number(curCity.id_city || curCity.idCity || 0);

    for (var iii = Object.keys(Caesar.DPlayer.City).length - 1; iii >= 0; iii--) {

        var CCity = Caesar.DPlayer.City[Object.keys(Caesar.DPlayer.City)[iii]];

        if (!CCity.City) {
            continue;
        }

        var isSelected = idCity === Number(CCity.City.id_city);
        var console_hero = Caesar.Hero.getHero(CCity.City.console);
        var cityLogo = Caesar.City.getCityLogo(CCity.City.lvl);
        var bgImage = (console_hero && console_hero.Hero && Caesar.BaseData.HeroAvatar && Caesar.BaseData.HeroAvatar[console_hero.Hero.avatar])
            ? Caesar.BaseData.HeroAvatar[console_hero.Hero.avatar]
            : cityLogo;

        var safeCityName = typeof escapeHtml === "function" ? escapeHtml(CCity.City.name) : CCity.City.name;

        BtnList += `<li data-index="${iii}" data-id-city="${CCity.City.id_city}" class="${isSelected ? "selected" : ""}" title="${safeCityName}">
                                 <div class="console pull-R" style="background-image: url(${bgImage})">
                                        <label class="stroke">${safeCityName}</label>
                                 </div>
                                <button class="nav-to-city pull-L" data-x-coord="${CCity.City.x}" data-y-coord="${CCity.City.y}"></button>
                             </li>`;

    }

    $("#player-city-list ul").html(BtnList);
    if ($("#player-city-list ul .selected").length <= 0)
        $("#player-city-list ul li:last-child").addClass("selected");
};


Caesar.City.prepareCity = function(idCity) {
    Caesar.DPlayer.City[idCity] = {
        idCity: idCity
    };

    if (Number(idCity) === Number(Caesar.Config.idCities[0]))
        Caesar.CurrentCity = Caesar.City.getCity(idCity);

    Caesar.City.getCityJop(idCity).done(function(data) {

        Caesar.City.getCityBase(idCity).done(function() {

            if (!Caesar.City.RefreshInterval) {
                Caesar.City.RefreshInterval = setInterval(function() {
                    if (!Caesar.CurrentCity || !Caesar.CurrentCity.City)
                        return;
                    resourcesRefresh();
                    refreshTime();
                }, 1000);
            }
            if (Number(idCity) === Number(Caesar.Config.idCities[0]) && Caesar.GE && typeof Caesar.GE.ensureCityBackground === "function") {
                var earlyBgKey = Caesar.GE.CITY_BG_KEY_FOR_LVL(Caesar.CurrentCity && Caesar.CurrentCity.City ? Caesar.CurrentCity.City.lvl : 0);
                Caesar.GE.ensureCityBackground(earlyBgKey);
            }
            Caesar.City.getCityBuilding(idCity).done(function() {
                Caesar.City.getCityGarrison(idCity);
                Caesar.Building.getJsonData().done(function() {
                    if (Number(idCity) === Number(Caesar.Config.idCities[0])) {
                        var enterInitialCity = function() {
                            Caesar.GE.LoadingScene.scene.transition({
                                target: "City",
                                duration: 1000,
                                remove: true,
                                data: {
                                    idCity: 0
                                }
                            });

                            $("#loader-layer").remove();
                        };
                        if (Caesar.GE && typeof Caesar.GE.ensureCityBackground === "function") {
                            var readyBgKey = Caesar.GE.CITY_BG_KEY_FOR_LVL(Caesar.CurrentCity && Caesar.CurrentCity.City ? Caesar.CurrentCity.City.lvl : 0);
                            Caesar.GE.ensureCityBackground(readyBgKey, enterInitialCity);
                        } else {
                            enterInitialCity();
                        }
                    }
                });

            });

        });


        Caesar.TimedTask.getCityBuildingTasks(idCity);
        Caesar.TimedTask.getCityStudyTasks(idCity);
        Caesar.TimedTask.getCityJopTasks(idCity);
        Caesar.TimedTask.getCityArmyTasks(idCity);


        Caesar.City.getCityBarray(idCity);
        Caesar.City.getCityWounded(idCity);

        Caesar.City.getCityStorage(idCity);

        Caesar.City.getCityHero(idCity).done(function() {
            Caesar.City.getCityHeroArmy(idCity);
            Caesar.City.getCityHeroEquip(idCity);
            Caesar.City.getCityHeroMedal(idCity);
            Caesar.City.refreshBtnList();
        });




    });



}

$(document).on("PlayerReady", "html", function() {


    for (var ii in Caesar.Config.idCities) {
        Caesar.City.prepareCity(Caesar.Config.idCities[ii]);
    }





});



var city_heros = [];
var city_floor;
var interv = false;
