Caesar.Item.useItemBoxFunc = function() {

    function registerGiftBoxPack(itemKey, endpoint) {
        if (!Caesar.BaseData.Items[itemKey]) return;
        Caesar.BaseData.Items[itemKey].UseFunc = function(amount) {
            return $.ajax({
                url: `${NODE_URL}/api/AItemBoxUse/${endpoint}`,
                type: 'POST',
                data: {
                    Item: itemKey,
                    amount: amount,
                    token: Caesar.Config.AuthToken,
                    server: Caesar.Config.idServer
                },
                success: function(data, textStatus, jqXHR) {
                    if (!Caesar.LBase.isJson(data))
                        Caesar.LBase.Error(data);
                    var JsonObject = JSON.parse(data);
                    if (JsonObject.state === "ok") {
                        showMatrialGiftList(JsonObject.Item);
                        for (var iii in JsonObject.Item) {
                            Matrial.givePlayer(JsonObject.Item[iii].Item, JsonObject.Item[iii].amount);
                        }
                    }
                }
            });
        };
    }

    registerGiftBoxPack('gift_box', 'useGiftBox');
    registerGiftBoxPack('wood_box', 'useWoodBox');
    registerGiftBoxPack('golden_box', 'useGoldenBox');

    [
        'beginner_back_1', 'beginner_back_2', 'beginner_back_3', 'beginner_back_4', 'beginner_back_5',
        'beginner_back_6', 'beginner_back_7', 'beginner_back_8', 'beginner_back_9', 'beginner_back_10'
    ].forEach(function(itemKey) {
        registerGiftBoxPack(itemKey, 'useBeginnerPack');
    });

    if (Caesar.BaseData.Items.army_box) {
        Caesar.BaseData.Items.army_box.UseFunc = function(amount) {
            var idCity = Caesar.CurrentCity.City.id_city;

            return $.ajax({
                url: `${NODE_URL}/api/AItemBoxUse/useArmyBox`,
                type: 'POST',
                data: {
                    Item: "army_box",
                    amount: amount,
                    idCity: idCity,
                    token: Caesar.Config.AuthToken,
                    server: Caesar.Config.idServer
                },
                success: function(data, textStatus, jqXHR) {
                    if (!Caesar.LBase.isJson(data))
                        Caesar.LBase.Error(data);
                    var JsonObject = JSON.parse(data);
                    if (JsonObject.state === "ok") {
                        if (JsonObject.City && typeof JsonObject.City === "object") {
                            Caesar.City.getCity(idCity).City = JsonObject.City;
                        }
                        city_profile.refresh_army_view();
                        city_profile.refresh_resource_view();
                    }
                }
            });
        };
    }

    ['tagned_3p', 'tagned_4p', 'tagned_5p', 'tagned_6p', 'tagned_7p', 'tagned_8p'].forEach(function(itemKey) {
        if (!Caesar.BaseData.Items[itemKey]) return;
        Caesar.BaseData.Items[itemKey].UseFunc = function(amount) {
            var idCity = Caesar.CurrentCity.City.id_city;

            return $.ajax({
                url: `${NODE_URL}/api/AItemBoxUse/useHeroPacks`,
                type: 'POST',
                data: {
                    Item: itemKey,
                    amount: amount,
                    idCity: idCity,
                    token: Caesar.Config.AuthToken,
                    server: Caesar.Config.idServer
                },
                success: function(data, textStatus, jqXHR) {
                    if (!Caesar.LBase.isJson(data))
                        Caesar.LBase.Error(data);
                    var JsonObject = JSON.parse(data);
                    if (JsonObject.state === "ok") {
                        Caesar.City.getCityHero(idCity);
                        Caesar.City.getCityHeroMedal(idCity);
                        Caesar.City.getCityBase(idCity);
                        Caesar.City.getCityHeroArmy(idCity);
                        alert_box.succesMessage("تم اضافة بطل بنجاح");
                    }
                }
            });
        };
    });

    [
        'coin_a', 'coin_b', 'coin_c', 'coin_d',
        'food_a', 'food_b', 'food_c', 'food_d',
        'wood_a', 'wood_b', 'wood_c', 'wood_d',
        'stone_a', 'stone_b', 'stone_c', 'stone_d',
        'metal_a', 'metal_b', 'metal_c', 'metal_d'
    ].forEach(function(itemKey) {
        if (!Caesar.BaseData.Items[itemKey]) return;
        Caesar.BaseData.Items[itemKey].UseFunc = function(amount) {
            var idCity = Caesar.CurrentCity.City.id_city;

            return $.ajax({
                url: `${NODE_URL}/api/AItemBoxUse/useResourcePacks`,
                type: 'POST',
                data: {
                    Item: itemKey,
                    amount: amount,
                    idCity: idCity,
                    token: Caesar.Config.AuthToken,
                    server: Caesar.Config.idServer
                },
                success: function(data, textStatus, jqXHR) {
                    if (!Caesar.LBase.isJson(data))
                        Caesar.LBase.Error(data);
                    var JsonObject = JSON.parse(data);
                    if (JsonObject.state === "ok") {
                        if (JsonObject.City && typeof JsonObject.City === "object") {
                            Caesar.City.getCity(idCity).City = JsonObject.City;
                        }
                        city_profile.refresh_resource_view();
                    }
                }
            });
        };
    });

    var rewardBoxItems = [
        'hidden_box',
        'king_chest',
        'roma_colosseum_box',
        'senate_golden_box',
        'senate_platinum_box',
        'senate_silver_box',
        'golden_supply_crate',
        'silver_supply_crate',
        'sol_chest',
        'vertumnus_box',
        'winter_pack'
    ];
    for (var bIdx = 0; bIdx < rewardBoxItems.length; bIdx++) {
        (function(boxKey) {
            if (!Caesar.BaseData.Items[boxKey]) return;
            Caesar.BaseData.Items[boxKey].UseFunc = function(amount) {
                var idCity = Caesar.CurrentCity.City.id_city;
                return $.ajax({
                    url: `${NODE_URL}/api/AItemBoxUse/useGiftBox`,
                    type: 'POST',
                    data: {
                        Item: boxKey,
                        amount: amount,
                        idCity: idCity,
                        token: Caesar.Config.AuthToken,
                        server: Caesar.Config.idServer
                    },
                    success: function(data) {
                        if (!Caesar.LBase.isJson(data))
                            Caesar.LBase.Error(data);
                        var JsonObject = JSON.parse(data);
                        if (JsonObject.state === "ok") {
                            showMatrialGiftList(JsonObject.Item);
                            for (var iii in JsonObject.Item) {
                                Matrial.givePlayer(JsonObject.Item[iii].Item, JsonObject.Item[iii].amount);
                            }
                            if (JsonObject.City && typeof JsonObject.City === "object") {
                                Caesar.City.getCity(idCity).City = JsonObject.City;
                            }
                            city_profile.refresh_resource_view();
                        }
                    }
                });
            };
        })(rewardBoxItems[bIdx]);
    }

};

Caesar.Item.useArmyBackFunc = function() {
    var armyPackEndpoints = {
        army_all_1: 'useArmyPackMini',
        army_all_2: 'useArmyPackMedium',
        army_all_3: 'useArmyPackLarge',
        army_a_100: 'useArmyPackA100',
        army_b_100: 'useArmyPackB100',
        army_c_100: 'useArmyPackC100',
        army_d_100: 'useArmyPackD100',
        army_e_100: 'useArmyPackE100',
        army_f_100: 'useArmyPackF100',
        army_a_1000: 'useArmyPackA1000',
        army_b_1000: 'useArmyPackB1000',
        army_c_1000: 'useArmyPackC1000',
        army_d_1000: 'useArmyPackD1000',
        army_e_1000: 'useArmyPackE1000',
        army_f_1000: 'useArmyPackF1000'
    };

    Object.keys(armyPackEndpoints).forEach(function(itemKey) {
        if (!Caesar.BaseData.Items[itemKey]) return;
        var endpoint = armyPackEndpoints[itemKey];
        Caesar.BaseData.Items[itemKey].UseFunc = function(amount) {
            var idCity = Caesar.CurrentCity.City.id_city;

            return $.ajax({
                url: `${NODE_URL}/api/AItemArmyPack/${endpoint}`,
                type: 'POST',
                data: {
                    Item: itemKey,
                    amount: amount,
                    idCity: idCity,
                    token: Caesar.Config.AuthToken,
                    server: Caesar.Config.idServer
                },
                success: function(data, textStatus, jqXHR) {
                    if (!Caesar.LBase.isJson(data))
                        Caesar.LBase.Error(data);
                    var JsonObject = JSON.parse(data);
                    if (JsonObject.state === "ok") {
                        if (JsonObject.City && typeof JsonObject.City === "object") {
                            Caesar.City.getCity(idCity).City = JsonObject.City;
                        }
                        city_profile.refresh_resource_view();
                        city_profile.refresh_army_view();
                    }
                }
            });
        };
    });
};
