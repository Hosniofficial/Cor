Caesar.Equip.getPlayerEquip = function() {

    return $.ajax({

        url: `${API_URL}/api/APlayerEquip/getPlayerEquip`,
        data: {
            server: Caesar.Config.idServer,
            token: Caesar.Config.AuthToken
        },
        type: 'GET',
        success: function(data, textStatus, jqXHR) {

            if (!Caesar.LBase.isJson(data))
                Caesar.LBase.Error(data);

            Caesar.DPlayer.Equip = JSON.parse(data);
            Caesar.Equip.distributeEquip();
        }
    });


};


Caesar.Equip.distributeEquip = function() {

    for (var iii in Caesar.DPlayer.Heros) {

        Caesar.DPlayer.Heros[iii].Equip = {
            boot: null,
            armor: null,
            shield: null,
            helmet: null,
            sword: null,
            belt: null,
            ring: null,
            steed: null,
            pendant: null,
            necklace: null
        };

        for (var ii in Caesar.DPlayer.Equip) {


            if (Number(Caesar.DPlayer.Equip[ii].id_hero) === Number(Caesar.DPlayer.Heros[iii].idHero)) {


                if (Caesar.DPlayer.Equip[ii].part === "boot")
                    Caesar.DPlayer.Heros[iii].Equip.boot = Caesar.DPlayer.Equip[ii];
                if (Caesar.DPlayer.Equip[ii].part === "armor")
                    Caesar.DPlayer.Heros[iii].Equip.armor = Caesar.DPlayer.Equip[ii];
                if (Caesar.DPlayer.Equip[ii].part === "shield")
                    Caesar.DPlayer.Heros[iii].Equip.shield = Caesar.DPlayer.Equip[ii];
                if (Caesar.DPlayer.Equip[ii].part === "helmet")
                    Caesar.DPlayer.Heros[iii].Equip.helmet = Caesar.DPlayer.Equip[ii];
                if (Caesar.DPlayer.Equip[ii].part === "sword")
                    Caesar.DPlayer.Heros[iii].Equip.sword = Caesar.DPlayer.Equip[ii];
                if (Caesar.DPlayer.Equip[ii].part === "belt")
                    Caesar.DPlayer.Heros[iii].Equip.belt = Caesar.DPlayer.Equip[ii];
                if (Caesar.DPlayer.Equip[ii].part === "necklace")
                    Caesar.DPlayer.Heros[iii].Equip.necklace = Caesar.DPlayer.Equip[ii];
                if (Caesar.DPlayer.Equip[ii].part === "pendant")
                    Caesar.DPlayer.Heros[iii].Equip.pendant = Caesar.DPlayer.Equip[ii];
                if (Caesar.DPlayer.Equip[ii].part === "ring")
                    Caesar.DPlayer.Heros[iii].Equip.ring = Caesar.DPlayer.Equip[ii];
                if (Caesar.DPlayer.Equip[ii].part === "steed")
                    Caesar.DPlayer.Heros[iii].Equip.steed = Caesar.DPlayer.Equip[ii];

            }

        }

    }

};

Caesar.Equip.getEquipUnit = function(idEquip) {
    for (var iii in Caesar.DPlayer.Equip)
        if (Number(Caesar.DPlayer.Equip[iii].id_equip) === Number(idEquip))
            return Caesar.DPlayer.Equip[iii];

    return {};
};

Caesar.Equip.EquipList = {},
    Caesar.Equip.getEquipData = function() {
        $.ajax({
            'url': API_URL + '/js' + Caesar['Config']['JsVersion'] + '/json/equipment/' + UserLag['language'] + '.json',
            success: function(data, textStatus, jqXHR) {
                Caesar['Equip']['EquipList'] = data;
            }
        });
    }

Caesar.Equip.PowerCache = {};
Caesar.Equip.PowerRequests = {};
Caesar.Equip.getEquipmentPower = function(equip, part, lvl) {
    var level = Number(lvl) || 1;
    var key = `${equip}_${part}_${level}`;
    if (Object.prototype.hasOwnProperty.call(Caesar.Equip.PowerCache, key)) {
        return $.Deferred().resolve(Caesar.Equip.PowerCache[key]).promise();
    }
    if (Caesar.Equip.PowerRequests[key]) {
        return Caesar.Equip.PowerRequests[key];
    }

    var request = $.ajax({
        url: `${API_URL}/api/AItem/getEquipmentPower`,
        type: 'GET',
        dataType: 'json',
        data: {
            equip: equip,
            part: part,
            lvl: level,
            token: Caesar.Config.AuthToken
        }
    }).then(function(response) {
        if (!response || response.state !== 'ok' || !response.Power) {
            throw new Error(`Equipment power is unavailable for ${key}`);
        }
        Caesar.Equip.PowerCache[key] = response.Power;
        return response.Power;
    });

    Caesar.Equip.PowerRequests[key] = request;
    request.always(function() {
        delete Caesar.Equip.PowerRequests[key];
    });
    return request;
};

Caesar.Equip.getPlayerAmount = function(EquipType, Part, Lvl = 1) {

    var Count = 0;
    for (var ii in Caesar['DPlayer']['Equip']) {
        if (Caesar['DPlayer']['Equip'][ii]['type'] == EquipType &&
            Caesar['DPlayer']['Equip'][ii]['part'] == Part &&
            Caesar['DPlayer']['Equip'][ii]['lvl'] == Lvl)
            Count++;
    }
    return Count;
};
$(document)['on']('PlayerReady', 'html', function() {
    Caesar.Equip.getEquipData();
});

Caesar.Equip.EquipFeature = {
    0: {
        Title: "لا توجد"
    },
    1: {
        Title: "وابل السهام"
    },
    2: {
        Title: "وابل السهام"
    },
    3: {
        Title: "الدرع"
    }
};

var Equipment = {

    secoundryList: ["belt", "necklace", "pendant", "ring", "steed"],

    getName: function(equip, part, lvl = 1) {
        let Equip = Caesar['Equip']['EquipList'][`${equip}_${part}_${lvl}`];
        if (!Equip)
            return "";
        return Equip.name;
    },
    getEquipData: function(equip, part, lvl) {

        if (!Caesar.Equip.EquipList[`${equip}_${part}_${lvl}`])
            return {
                Texture2D: "Texture2D'/Game/images/equip/equip228.equip228'",
                desc: "تزيد من الحيوية والهجوم لدى القوات.",
                image: "images/equip/equip228.jpg",
                long_desc: "من معدّات إحتفالية العامين للقيصر, المخلصين والشجعان فقط من يحصلون عليها. علامةُ فارقة بين المعدّات والأسلحة.",
                name: "مصفح الـڤيكنج",
                orid: 197
            };


        return Caesar.Equip.EquipList[`${equip}_${part}_${lvl}`];
    },
    getPowerMarkup: function(equip, part, lvl = 1) {
        var power = Caesar.Equip.PowerCache[`${equip}_${part}_${lvl}`];
        if (!power)
            return "<p>مرر المؤشر فوق المعدة لعرض إحصاءاتها</p>";

        var stats = [
            ["حيوية", power.vitality],
            ["هجوم", power.attack],
            ["دفاع", power.defence],
            ["انجراح", power.damage],
            ["اجتياح", power.break],
            ["تصدى", power.anti_break],
            ["تدمير", power.strike],
            ["حصانة", power.immunity]
        ];
        var feature = Caesar.Equip.EquipFeature[power.sp_attr] || Caesar.Equip.EquipFeature[0];
        var statsMarkup = stats.map(function(stat) {
            return `<li><span>${stat[0]}</span><strong>+${Number(stat[1]) || 0}</strong></li>`;
        }).join("");

        return `<div class="equipment-power">
                    <strong class="equipment-power-title">قوة المعدة</strong>
                    <ul class="equipment-power-list">${statsMarkup}</ul>
                    <div class="equipment-power-feature">خواص: ${feature.Title}</div>
                </div>`;
    },
    getImage: function(equip, part, lvl) {
        let Equip = Caesar['Equip']['EquipList'][`${equip}_${part}_${lvl}`];
        if (!Equip)
            return "";
        return Equip.image;
    },

    getPlayerEquip: function() {
        return $.ajax({
            url: "api/city.php",
            type: 'GET',
            data: {
                get_available_equip: true,
                id_player: ID_PLAYER,
                token: TOKEN
            },
            dataType: 'JSON',
            success: function(data, textStatus, jqXHR) {
                available_Equip = data;

                if ($("#equip-list-heroDia").length) {

                    $("#equip-list-heroDia").html(army.getEquipList());

                }

            },
            error: function(jqXHR, textStatus, errorThrown) {
                console.error(errorThrown);
            }

        });
    },
    getPlayerAmount: function(equip, part, lvl) {

        var count = 0;
        for (var iii in Caesar.DPlayer.Heros) {

            for (var jjj in Caesar.DPlayer.Heros[iii]) {

                for (var kkk in Caesar.DPlayer.Heros[iii][jjj].equip) {

                    if (Caesar.DPlayer.Heros[iii][jjj].equip[kkk] &&
                        Caesar.DPlayer.Heros[iii][jjj].equip[kkk].type === equip &&
                        Caesar.DPlayer.Heros[iii][jjj].equip[kkk].part === part) {
                        count++;
                    }
                }

            }

        }

        for (var iii in Caesar.DPlayer.Equip) {

            if (Caesar.DPlayer.Equip[iii] &&
                Caesar.DPlayer.Equip[iii].type === equip &&
                Caesar.DPlayer.Equip[iii].part === part) {
                count++;
            }

        }

        return count;

    },

    'getData': function(Equip, Part, Lvl) {
        return Caesar['Equip']['EquipList'][Equip + '_' + Part + '_' + (Lvl || 1)];
    }

};




$.ajax({
    url: "js" + JS_VERSION + "/json/equipment/" + (UserLag.language) + ".json",
    success: function(data, textStatus, jqXHR) {
        EQUIP_DATA = data || {};
        for (var k in data) {
            var parts = k.split('_');
            if (parts.length >= 3) {
                var eqType = parts[0];
                var eqPart = parts[1];
                var eqLvl  = parseInt(parts[2], 10) || 1;
                if (!EQUIP_DATA[eqType]) EQUIP_DATA[eqType] = { sec: {} };
                if ($.inArray(eqPart, Equipment.secoundryList) > -1) {
                    if (!EQUIP_DATA[eqType].sec[eqPart]) EQUIP_DATA[eqType].sec[eqPart] = [];
                    EQUIP_DATA[eqType].sec[eqPart][eqLvl - 1] = data[k];
                } else {
                    EQUIP_DATA[eqType][eqPart] = data[k];
                }
            }
        }
        $.ajax({

            url: "api/equip.php",
            data: {
                GET_EQUIP_POWER: true
            },
            type: 'GET',
            beforeSend: function(xhr) {

            },
            success: function(equip_power, textStatus, jqXHR) {

                var jsonData = typeof equip_power === "string" ? JSON.parse(equip_power) : equip_power;
                var secEquip = Equipment.secoundryList;
                var equip;

                for (var ii in jsonData) {
                    if (!jsonData[ii] || !jsonData[ii].equip || !jsonData[ii].part) continue;

                    if (!EQUIP_DATA[jsonData[ii].equip]) {
                        EQUIP_DATA[jsonData[ii].equip] = { sec: {} };
                    }

                    if ($.inArray(jsonData[ii].part, secEquip) > -1) {
                        if (!EQUIP_DATA[jsonData[ii].equip].sec[jsonData[ii].part]) {
                            EQUIP_DATA[jsonData[ii].equip].sec[jsonData[ii].part] = [];
                        }
                        var lvlIndex = (jsonData[ii].lvl || 1) - 1;
                        if (!EQUIP_DATA[jsonData[ii].equip].sec[jsonData[ii].part][lvlIndex]) {
                            EQUIP_DATA[jsonData[ii].equip].sec[jsonData[ii].part][lvlIndex] = {};
                        }
                        equip = EQUIP_DATA[jsonData[ii].equip].sec[jsonData[ii].part][lvlIndex];
                    } else {
                        if (!EQUIP_DATA[jsonData[ii].equip][jsonData[ii].part]) {
                            EQUIP_DATA[jsonData[ii].equip][jsonData[ii].part] = {};
                        }
                        equip = EQUIP_DATA[jsonData[ii].equip][jsonData[ii].part];
                    }

                    if (equip) {
                        equip.attack = jsonData[ii].attack;
                        equip.defence = jsonData[ii].defence;
                        equip.damage = jsonData[ii].damage;
                        equip.vitality = jsonData[ii].vitality;
                        equip.break = jsonData[ii].break;
                        equip.anti_break = jsonData[ii].anti_break;
                        equip.strike = jsonData[ii].strike;
                        equip.immunity = jsonData[ii].immunity;
                    }
                }

            },
            error: function(jqXHR, textStatus, errorThrown) {

            }

        });

    }
});
