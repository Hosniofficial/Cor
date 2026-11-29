Caesar.Item.useItemFunc = function() {

    if (Caesar.BaseData.Items["flag"]) {
        Caesar.BaseData.Items["flag"][`UseFunc`] = function() {
            return promptChangePlayerFlag();
        };
    }

    [
        "flag_england", "flag_france", "flag_germany", "flag_magul",
        "flag_macdoni", "flag_roma", "flag_spain", "flag_cartaga",
        "flag_egypt", "flag_greek"
    ].forEach(function(item) {
        if (!Caesar.BaseData.Items[item])
            return;
        Caesar.BaseData.Items[item][`UseFunc`] = function() {
            var result = $.Deferred();
            var itemName = Caesar.BaseData.Items[item] ? Caesar.BaseData.Items[item].name : "الشعار";
            alert_box.confirmDialog(
                "هل تريد تفعيل " + itemName + " كشعار فوق راية مدينتك الحالية لمدة 7 أيام؟",
                function() {
                    $.ajax({
                        url: `${API_URL}/api/AItemUse/useFlag`,
                        type: 'POST',
                        data: {
                            Item: item,
                            amount: 1,
                            idCity: Caesar.CurrentCity.City.id_city,
                            token: Caesar.Config.AuthToken,
                            server: Caesar.Config.idServer
                        }
                    }).done(function(data) {
                        if (Caesar.LBase.isJson(data)) {
                            var response = JSON.parse(data);
                            if (response.state === "ok") {
                                Caesar.CurrentCity.City = response.City;
                                alert_box.succesMessage("تم تفعيل الشعار على المدينة بنجاح لمدة 7 أيام");
                                if (typeof ws !== "undefined" && ws && ws.readyState === 1) {
                                    ws.send(JSON.stringify({
                                        url: "World/refreshCityFlag",
                                        data: { idCity: response.City.id_city }
                                    }));
                                }
                                Caesar.World.Map.getWorldCity().done(function() {
                                    Caesar.World.Map.RefreshWorld();
                                });
                            } else if (response.state === "error_no_item") {
                                alert_box.failMessage("لا تمتلك هذا الشعار");
                            } else {
                                alert_box.failMessage("تعذر تفعيل الشعار");
                            }
                        }
                        result.resolve(data);
                    }).fail(function(jqXHR) {
                        alert_box.failMessage("تعذر الاتصال بالخادم لتفعيل الشعار");
                        result.reject(jqXHR);
                    });
                }
            );
            $("#btn-confirm-no").one("click", function() {
                result.resolve(JSON.stringify({ state: "cancelled" }));
            });
            return result.promise();
        };
    });

    Caesar.BaseData.Items[`motiv_60`][`UseFunc`] = function(amount) {

        return $.ajax({
            url: `${NODE_URL}/api/AItemUse/useMotivSpeech`,
            type: 'POST',
            data: {
                Item: "motiv_60",
                amount: amount,
                token: Caesar.Config.AuthToken,
                server: Caesar.Config.idServer
            },
            success: function(data, textStatus, jqXHR) {
                if (!Caesar.LBase.isJson(data))
                    Caesar.LBase.Error(data);
                var JsonObject = JSON.parse(data);
                if (JsonObject.state === "ok") {
                    Player_profile.getPlayerStateData();
                    Caesar.Building.refreshView();
                }
            }
        });

    };

    Caesar.BaseData.Items[`motiv_7`][`UseFunc`] = function(amount) {

        return $.ajax({
            url: `${NODE_URL}/api/AItemUse/useMotivSpeech`,
            type: 'POST',
            data: {
                Item: "motiv_7",
                amount: amount,
                token: Caesar.Config.AuthToken,
                server: Caesar.Config.idServer
            },
            success: function(data, textStatus, jqXHR) {
                if (!Caesar.LBase.isJson(data))
                    Caesar.LBase.Error(data);
                var JsonObject = JSON.parse(data);
                if (JsonObject.state === "ok") {
                    Fixed.refresePlayerStateList();
                    Caesar.Building.refreshView();
                }
            }
        });

    };

    Caesar.BaseData.Items[`prot_pop`][`UseFunc`] = function(amount) {

        return $.ajax({
            url: `${NODE_URL}/api/AItemUse/useProtPop`,
            type: 'POST',
            data: {
                Item: "prot_pop",
                amount: amount,
                idCity: Caesar.CurrentCity.City.id_city,
                token: Caesar.Config.AuthToken,
                server: Caesar.Config.idServer
            },
            success: function(data, textStatus, jqXHR) {
                if (!Caesar.LBase.isJson(data))
                    Caesar.LBase.Error(data);
                var JsonObject = JSON.parse(data);
                if (JsonObject.state === "ok") {
                    Caesar.CurrentCity.City = JsonObject.City;
                    city_profile.refresh_resource_view();
                }
            }
        });

    };

    var playerStateBuffEndpoints = {
        peace: 'useCeaseFire',
        medical_moun: 'useMedicalStatue',
        mediacl_statue: 'useMedicalStatue',
        sparta_stab: 'useAttackAdvancer',
        qulinds_shaft: 'useAttackAdvancer',
        marmlo_helmet: 'useDefenceAdvancer',
        march_prot: 'useDefenceAdvancer'
    };
    Object.keys(playerStateBuffEndpoints).forEach(function(itemKey) {
        if (!Caesar.BaseData.Items[itemKey]) return;
        var endpoint = playerStateBuffEndpoints[itemKey];
        Caesar.BaseData.Items[itemKey].UseFunc = function(amount) {
            return $.ajax({
                url: `${NODE_URL}/api/AItemUse/${endpoint}`,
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
                        Player_profile.getPlayerStateData();
                    }
                }
            });
        };
    });

    if (Caesar.BaseData.Items.a_play) {
        Caesar.BaseData.Items.a_play.UseFunc = function(amount) {
            return $.ajax({
                url: `${NODE_URL}/api/AItemUse/useTheatrics`,
                type: 'POST',
                data: {
                    Item: "a_play",
                    amount: amount,
                    idCity: Caesar.CurrentCity.City.id_city,
                    token: Caesar.Config.AuthToken,
                    server: Caesar.Config.idServer
                },
                success: function(data, textStatus, jqXHR) {
                    if (!Caesar.LBase.isJson(data))
                        Caesar.LBase.Error(data);
                    var JsonObject = JSON.parse(data);
                    if (JsonObject.state === "ok") {
                        Caesar.CurrentCity.City = JsonObject.City;
                        city_profile.refresh_resource_view();
                    }
                }
            });
        };
    }

    if (Caesar.BaseData.Items.freedom_help) {
        Caesar.BaseData.Items.freedom_help.UseFunc = function(amount) {
            return $.ajax({
                url: `${NODE_URL}/api/AItemUse/useFreedomHelp`,
                type: 'POST',
                data: {
                    Item: "freedom_help",
                    amount: amount,
                    idCity: Caesar.CurrentCity.City.id_city,
                    token: Caesar.Config.AuthToken,
                    server: Caesar.Config.idServer
                },
                success: function(data, textStatus, jqXHR) {
                    if (!Caesar.LBase.isJson(data))
                        Caesar.LBase.Error(data);
                    var JsonObject = JSON.parse(data);
                    if (JsonObject.state === "ok") {
                        Caesar.CurrentCity.City = JsonObject.City;
                        city_profile.refresh_resource_view();
                        alert_box.succesMessage("تم رفع الاستعمار بنجاح");
                        Caesar.World.Map.getWorldCityColonized();
                    }
                }
            });
        };
    }

    if (Caesar['BaseData']['Items']['random_move'])
        Caesar['BaseData']['Items']['random_move']['UseFunc'] = function(amount) {
            return alert_box['randomMove'](function() {
                var Province = $('#move-city-to .select-list')['attr']('data-value');
                return $.ajax({
                    'url': NODE_URL + '/api/AItemUse/useRandomMove',
                    'type': 'POST',
                    'data': {
                        'Item': 'random_move',
                        'amount': 1,
                        'idCity': Caesar['CurrentCity']['City']['id_city'],
                        token: Caesar['Config']['AuthToken'],
                        server: Caesar['Config']['idServer'],
                        'province': Province
                    },
                    success: function(data, textStatus, jqXHR) {
                        if (!Caesar['LBase']['isJson'](data))
                            return Caesar['LBase']['Error'](data);
                        var JsonData = JSON['parse'](data);
                        if (JsonData['state'] === 'ok')
                            Caesar['City']['getCityBase']()['done'](function(baseData) {
                                $('#city-data .coords')['html']('[ ' + Caesar['CurrentCity']['City']['y'] + ' , ' + Caesar['CurrentCity']['City']['x'] + ' ]');
                                alert_box['succesMessage']('قد تم نقل مدينتك بنجاح الى الاحداثيات الاتية <br/>' + '[ ' + Caesar['CurrentCity']['City']['x'] + ' , ' + Caesar['CurrentCity']['City']['y'] + ' ]');

                                Caesar.World.Map.getWorldCity().done(function() {
                                    if ($('#WorldCity')['attr']('data-view') === 'world') {
                                        $('#x_coord-input input')['val'](Caesar['CurrentCity']['City']['x']);
                                        $('#y_coord-input input')['val'](Caesar['CurrentCity']['City']['y']);
                                        $('#nav-btn button')['click']();
                                    }
                                    $(".close-alert_container").click();
                                    $(".close_dialog").click();
                                });
                            });
                        else if (JsonData['state'] === 'error_army_outside') {
                            alert_box.failMessage(JsonData['msg'] || 'لا يمكن نقل المدينة أثناء وجود قوات أو أبطال في مهمات خارج المدينة');
                        } else if (JsonData['state'] === 'error_no_place_empty') {
                            setTimeout(function() {
                                alert_box['confirmMessage']('عذرًا، لا يمكنك نقل المدينة إلى هذا الموقع لأنه غير فارغ.');
                            }, 100);
                        } else {
                            alert_box.failMessage(typeof data === "string"
                                ? data
                                : "تعذر إكمال نقل المدينة");
                            if (window.CAESAR_ENV !== "production") {
                                console.error(data);
                            }
                        }
                    }
                });
            });
        };

    Caesar.BaseData.Items[`certain_move`][`UseFunc`] = function(amount) {

        return $.ajax({
            url: `${NODE_URL}/api/AItemUse/useCertainMove`,
            type: 'POST',
            data: {
                Item: "certain_move",
                amount: amount,
                idCity: Caesar.CurrentCity.City.id_city,
                newX: Number($("#new-city-x-coord").val()),
                newY: Number($("#new-city-y-coord").val()),
                token: Caesar.Config.AuthToken,
                server: Caesar.Config.idServer
            },
            success: function(data, textStatus, jqXHR) {
                if (!Caesar.LBase.isJson(data))
                    return Caesar.LBase.Error(data);

                var JsonObject = JSON.parse(data);
                if (JsonObject.state === "ok") {
                    alert_box.succesMessage("قد تم نقل مدينتك بنجاح الى الاحداثيات الاتية <br/>" + "[ " + Caesar.CurrentCity.City.x + " , " + Caesar.CurrentCity.City.y + " ]<br/><span style='color:#e67e22;font-size:12px;'>ملاحظة: لا يمكنك القيام بأي حملات عسكرية لمدة 24 ساعة من الآن.</span>");
                    Caesar.City.getCityBase().done(function(data) {

                        $("#city-data .coords").html("[ " + Caesar.CurrentCity.City.y + " , " + Caesar.CurrentCity.City.x + " ]");

                        Caesar.World.Map.getWorldCity().done(function() {
                            if ($('#WorldCity')['attr']('data-view') === 'world') {
                                $('#x_coord-input input')['val'](Caesar['CurrentCity']['City']['x']);
                                $('#y_coord-input input')['val'](Caesar['CurrentCity']['City']['y']);
                                $('#nav-btn button')['click']();
                            }

                            $(".close-alert_container").click();
                            $(".close_dialog").click();
                        });
                    });

                } else if (JsonObject.state === "error_army_outside") {
                    alert_box.failMessage(JsonObject.msg || "لا يمكن نقل المدينة أثناء وجود قوات أو أبطال في مهمات خارج المدينة");
                } else if (JsonObject.state === "error_coord") {
                    alert_box.failMessage("الإحداثيات غير صحيحة، يجب أن تكون بين 0 و 499");
                } else if (JsonObject.state === "error_no_place_empty") {
                    setTimeout(function() {
                        alert_box.confirmMessage("عذرًا، لا يمكنك نقل المدينة إلى هذا الموقع لأنه غير فارغ.");
                    }, 500)
                } else {
                    Caesar.LBase.Error(data);
                }
            }
        });

    };

    var cityResourceBuffEndpoints = {
        wheat_1: 'useWheat',
        wheat_7: 'useWheat',
        stone_1: 'useStone',
        stone_7: 'useStone',
        wood_1: 'useWood',
        wood_7: 'useWood',
        metal_1: 'useMetal',
        metal_7: 'useMetal',
        coin_1: 'useCoin',
        coin_7: 'useCoin'
    };
    Object.keys(cityResourceBuffEndpoints).forEach(function(itemKey) {
        if (!Caesar.BaseData.Items[itemKey]) return;
        var endpoint = cityResourceBuffEndpoints[itemKey];
        Caesar.BaseData.Items[itemKey].UseFunc = function(amount) {
            var idCity = Caesar.CurrentCity.City.id_city;
            return $.ajax({
                url: `${NODE_URL}/api/AItemUse/${endpoint}`,
                type: 'POST',
                data: {
                    Item: itemKey,
                    amount: amount,
                    idCity: Caesar.CurrentCity.City.id_city,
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
                        Player_profile.getPlayerStateData();
                    }
                }
            });
        };
    });

    if (Caesar['BaseData']['Items']['gold_5']) {
        ['gold_5', 'gold_1', 'gold_10', 'gold_25', 'gold_75', 'gold_100', 'gold_500', 'gold_1000'].forEach(function(itemKey) {
            if (!Caesar['BaseData']['Items'][itemKey]) return;
            Caesar['BaseData']['Items'][itemKey]['UseFunc'] = function(amount) {
                var cityId = Caesar['CurrentCity']['City']['id_city'];
                return $.ajax({
                    url: NODE_URL + '/api/AItemUse/useGoldPack',
                    type: 'POST',
                    data: {
                        Item: itemKey,
                        amount: amount,
                        idCity: cityId,
                        token: Caesar['Config']['AuthToken'],
                        server: Caesar['Config']['idServer']
                    },
                    success: function(responseText) {
                        if (!Caesar['LBase']['isJson'](responseText))
                            return Caesar['LBase']['Error'](responseText);
                        var response = JSON['parse'](responseText);
                        response['state'] === 'ok' && Player_profile['getPlayerBaseData']();
                    }
                });
            };
        });
    }

    function sendArenaPackUse(itemKey, endpoint, tabSelector, successMessage, amount) {
        return $.ajax({
            url: `${NODE_URL}/api/AItemUse/${endpoint}`,
            type: 'POST',
            data: {
                Item: itemKey,
                amount: amount,
                idCity: Caesar.CurrentCity.City.id_city,
                token: Caesar.Config.AuthToken,
                server: Caesar.Config.idServer
            },
            success: function(data, textStatus, jqXHR) {
                if (!Caesar.LBase.isJson(data))
                    Caesar.LBase.Error(data);
                var JsonObject = JSON.parse(data);
                if (JsonObject.state === "ok") {
                    Caesar.ArenaChallange.getArenaData().done(function() {
                        $(tabSelector).click();
                    });
                    $(".close-alert").click();
                    alert_box.succesMessage(successMessage);
                }
            }
        });
    }

    Caesar.BaseData.Items[`arena_attempt_1`][`UseFunc`] = function(amount) {
        return sendArenaPackUse("arena_attempt_1", "useArenaAttempt", "#SArenaField", "تم إضافة 1 محاولة للميدان", amount);
    };

    [
        { key: "arena_attempt_5", endpoint: "useArenaAttempt", tab: "#SArenaField", msg: "تمت إضافة 5 محاولات للميدان" },
        { key: "arena_attempt_10", endpoint: "useArenaAttempt", tab: "#SArenaField", msg: "تمت إضافة 10 محاولات للميدان" },
        { key: "arena_exp_1", endpoint: "useArenaExpPack", tab: "#SArenaTroops", msg: "تمت إضافة نقطة خبرة واحدة للميدان" },
        { key: "arena_exp_5", endpoint: "useArenaExpPack", tab: "#SArenaTroops", msg: "تمت إضافة 5 نقاط خبرة للميدان" },
        { key: "arena_exp_10", endpoint: "useArenaExpPack", tab: "#SArenaTroops", msg: "تمت إضافة 10 نقاط خبرة للميدان" },
        { key: "arena_exp_25", endpoint: "useArenaExpPack", tab: "#SArenaTroops", msg: "تمت إضافة 25 نقطة خبرة للميدان" }
    ].forEach(function(cfg) {
        if (!Caesar.BaseData.Items[cfg.key]) return;
        Caesar.BaseData.Items[cfg.key].UseFunc = function(amount) {
            return sendArenaPackUse(cfg.key, cfg.endpoint, cfg.tab, cfg.msg, amount);
        };
    });
};




