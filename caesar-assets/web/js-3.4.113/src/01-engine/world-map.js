Caesar.World.Map.getEntity = function(xCoord, yCoord) {

    var Unit = WorldUnit.getWorldUnit(xCoord, yCoord);

    if (WorldUnit.isRiver(Unit.ut) || WorldUnit.isEmpty(Unit.ut) || (Unit.ut) == WUT_BUSY_UNIT) {
        return Caesar.GE.WorldScene.add.rectangle(Caesar.World.Map.posX(xCoord, yCoord), Caesar.World.Map.posY(xCoord, yCoord), 128, 128).setOrigin(0, 0).setDepth(0);
    } else if (WorldUnit.isWood(Unit.ut))
        return Caesar.GE.WorldScene.add
            .sprite(
                Caesar.World.Map.posX(xCoord, yCoord),
                Caesar.World.Map.posY(xCoord, yCoord),
                Caesar.World.UnitTypeData[Unit.ut].tileName).setDepth(Caesar.World.Map.posZ(xCoord, yCoord)).setOrigin(0, 0).play(Caesar.World.UnitTypeData[Unit.ut].AnimKey);


    return Caesar.GE.WorldScene.add
        .image(
            Caesar.World.Map.posX(xCoord, yCoord),
            Caesar.World.Map.posY(xCoord, yCoord),
            Caesar.World.UnitTypeData[Unit.ut].tileName).setDepth(Caesar.World.Map.posZ(xCoord, yCoord)).setOrigin(0, 0);


};




Caesar.World.Map.base = {
    x: 0,
    y: 0
};
Caesar.World.Map.active = false;
Caesar.World.Map.dragging = false;
Caesar.World.Map.dragStartOn = 0;
Caesar.World.Map.dragStartAt = {
    x: 0,
    y: 0
};
Caesar.World.Map.lastMouse = {
    x: 0,
    y: 0
};
Caesar.World.Map.diff = {
    x: 0,
    y: 0
};


Caesar.World.Map.deltaDrag = {
    x: 0,
    y: 0
};


function getWorldSceneUnits(scene) {
    var units = new Set();
    scene.children.list.forEach(function(entity) {
        if (!entity.data || typeof entity.data.get !== "function")
            return;

        var xCoord = entity.data.get("xCoord");
        var yCoord = entity.data.get("yCoord");
        if (xCoord === undefined || xCoord === null || yCoord === undefined || yCoord === null
            || !Number.isFinite(Number(xCoord)) || !Number.isFinite(Number(yCoord)))
            return;

        var unit = WorldUnit.getWorldUnit(Number(xCoord), Number(yCoord));
        if (unit)
            units.add(unit);
    });
    return units;
}


function clearCityFlagEntities(unit) {
    if (unit.CityFlagEntite)
        unit.CityFlagEntite.destroy();
    delete unit.CityFlagEntite;

    if (unit.CityFlagTextEntite)
        unit.CityFlagTextEntite.destroy();
    delete unit.CityFlagTextEntite;
}


Caesar.World.Map.DeletUnit = function(xCoord, yCoord) {
    var Unit = WorldUnit.getWorldUnit(xCoord, yCoord);
    delete Unit.entite;
    delete Unit.floor;

    if ($.isArray(Unit.UnitFire)) {
        for (var iii in Unit.UnitFire) {
            Unit.UnitFire[iii].destroy();
        }
        delete(Unit.UnitFire);
    }

    clearCityFlagEntities(Unit);

    if (Unit.SecondaryFlagEntite) {
        Unit.SecondaryFlagEntite.destroy();
        delete Unit.SecondaryFlagEntite;
    }
    if (Unit.SecondaryFlagExpiryTimer) {
        clearTimeout(Unit.SecondaryFlagExpiryTimer);
        delete Unit.SecondaryFlagExpiryTimer;
        delete Unit.SecondaryFlagExpiryTimerAt;
    }



};


function addMapUnite(el) {

    var unit = WorldUnit.getWorldUnit(Caesar.World.Map.realCoord(el.x), Caesar.World.Map.realCoord(el.y));
    if (!unit)
        return false;

    if (!$.isEmptyObject(unit.entite)) {
        unit.entite.setPosition(Caesar.World.Map.posX(el.x, el.y), Caesar.World.Map.posY(el.x, el.y));
        return false;

    }




    var tile = Caesar.World.Map.getEntity(unit.x, unit.y);



    tile.setInteractive({
            hitArea: new Phaser.Geom.Polygon(Caesar.World.UnitTypeData[unit.ut].hitArea),
            hitAreaCallback: Phaser.Geom.Polygon.Contains
        })
        .on("click", function(e) {
            uniteMapClick(unit.x, unit.y);
        })
        .on("pointerover", function(P) {
            Caesar.GE.WorldScene.UnitFloor.setPosition(Caesar.World.Map.posX(el.x, el.y), Caesar.World.Map.posY(el.x, el.y) + TILE_SIZE / 2);

            if (tile.PointerOver)
                return;
            tile.PointerOver = true;

            if (WorldUnit.isEmpty(unit.ut) || true) {
                Caesar.World.WorldMapIcon.removeWorldUnitIcons();
                Caesar.World.WorldMapIcon.showUnitCoords(el.x, el.y);
                return;
            }

            WorldUtil.showMapTooltip(el.x, el.y);

        })
        .on("pointerout", function() {
            tile.PointerOver = false;
            Caesar.World.WorldMapIcon.removeUnitCoords();
        }).setOrigin(0, 0);

    unit.entite = tile;
    tile.setDataEnabled();
    tile.data.set("xCoord", unit.x);
    tile.data.set("yCoord", unit.y);


    return true;





}

function addMapWorldFloor(el) {

    var realX = Caesar.World.Map.realCoord(el.x);
    var realY = Caesar.World.Map.realCoord(el.y);

    var unit = WorldUnit.getWorldUnit(realX, realY);


    if (typeof unit.floor === "object" && !$.isEmptyObject(unit.floor)) {

        unit.floor.setPosition(
            Caesar.World.Map.posX(el.x, el.y),
            Caesar.World.Map.posY(el.x, el.y)
        );
        return false;
    }
    unit.floor = Caesar.GE.WorldScene.add.image(Caesar.World.Map.posX(el.x, el.y), Caesar.World.Map.posY(el.x, el.y), "worldFloor").setDepth(-1).setOrigin(0, 0);
    unit.floor.setDataEnabled();
    unit.floor.data.set("xCoord", realX);
    unit.floor.data.set("yCoord", realY);
    unit.floor.data.set("isFloor", true);
    return true;
}



Caesar.World.Map.mouseMoveFn = function(Pointer, ObjArr) {


    var cam = Caesar.GE.WorldScene.cameras.main;
    if (!Pointer.isDown) {
        return;
    }


    if (Caesar.World.Map.dragStartOn === 0) {
        Caesar.World.Map.dragStartOn = Date.now();
        Caesar.World.Map.dragStartAt.x = cam.x;
        Caesar.World.Map.dragStartAt.y = cam.y;
    }
    Caesar.GE.WorldScene.isMapDraging = true;
    cam.scrollX -= (Pointer.x - Pointer.prevPosition.x) / cam.zoom;
    cam.scrollY -= (Pointer.y - Pointer.prevPosition.y) / cam.zoom;
    Caesar.World.Map.Scroll();

};


Caesar.World.Map.mouseUpFn = function(e) {

    Caesar.World.Map.clear();
    Caesar.World.Map.clear();
    Caesar.World.Map.RefreshWorld();
    Caesar.World.MapBattel.AddBattels();
    Caesar.World.Map.dragging = false;
    Caesar.World.Map.dragStartOn = 0;

    Caesar.GE.WorldScene.time.delayedCall(500, function() {
        Caesar.GE.WorldScene.isMapDraging = false;
    });

};



Caesar.World.Map.mouseDownFn = function(P) {


    if (Caesar.World.Map.dragging)
        return;

    Caesar.World.Map.base.x = Caesar.GE.WorldScene.cameras.main.scrollX;
    Caesar.World.Map.base.y = Caesar.GE.WorldScene.cameras.main.scrollY;
    Caesar.World.Map.dragging = true;



};





Caesar.World.Map.Scroll = function(Force) {

    var viewport = {
        x: Caesar.GE.WorldScene.cameras.main.scrollX,
        y: Caesar.GE.WorldScene.cameras.main.scrollY
    };



    if (Math.abs(viewport.x - Caesar.World.Map.base.x) >= 50 || Math.abs(viewport.y - Caesar.World.Map.base.y) >= 50 || Force) {

        var FloorCount = 0;
        var UnitCount = 0;

        Caesar.World.Map.base.x = viewport.x;
        Caesar.World.Map.base.y = viewport.y;

        var xCoord = Caesar.World.Map.xCoord(viewport.x, viewport.y) - 2;
        var yCoord = Caesar.World.Map.yCoord(viewport.x, viewport.y);
        var widthInTile = Caesar.World.Map.widthInTile() + 4;
        var heightInTile = Caesar.World.Map.heightInTile() + 4;

        var vvv = 0;
        var kkk = 0;

        for (; vvv <= heightInTile; vvv++) {
            for (; kkk <= widthInTile; kkk++) {

                UnitCount += addMapUnite({
                    x: xCoord + vvv + kkk,
                    y: yCoord + vvv - kkk
                });
                UnitCount += addMapUnite({
                    x: xCoord + vvv + kkk + 1,
                    y: yCoord + vvv - kkk
                });

            }
            kkk = 0;
        }




        var floorXStart = Math.round(xCoord / 10) * 10 - 20;
        var floorYStart = Math.round(yCoord / 10) * 10 - 10;
        var iii = 0;
        var jjj = 0;

        for (; iii <= heightInTile + 20; iii += 10) {
            for (; jjj <= widthInTile + 10; jjj += 10) {


                FloorCount += addMapWorldFloor({
                    x: floorXStart + iii + jjj,
                    y: floorYStart + iii - jjj
                });
                FloorCount += addMapWorldFloor({
                    x: floorXStart + iii + jjj + 10,
                    y: floorYStart + iii - jjj
                });

            }
            jjj = 0;
        }
    }


};



Caesar.World.Map.RefreshWorld = function() {
    if (!Caesar.GE || !Caesar.GE.WorldScene || !Caesar.GE.WorldScene.children || (Caesar.GE.isSceneSleeping && Caesar.GE.isSceneSleeping(Caesar.GE.WorldScene))) {
        Caesar.World.Map._dirtyFlags = true;
        return;
    }
    Caesar.World.Map._dirtyFlags = false;
    Animation.cityFlag();
    Animation.cityColonizerFlag();
    Animation.WorldFire();
};

Caesar.World.Map.clear = function() {


    if (Caesar.GE.WorldScene.children.list.length < 500)
        return;

    var R = Caesar.World.getRectView();
    Caesar.GE.WorldScene.children.list.forEach(function(Obj, Index) {
        if (!Phaser.Geom.Rectangle.Overlaps(Obj.getBounds(), R)) {
            if (Obj.data)
                Caesar.World.Map.DeletUnit(Obj.data.get("xCoord"), Obj.data.get("yCoord"));

            Obj.destroy();
        }
    });

};

Caesar.World.Map.CityFound = false;

Caesar.World.Map.getWorldCity = function() {

    return $.ajax({
        url: `https://${WS_HOST}:${WS_PORT}/api/AWorld/getWorldCity`,
        type: 'POST',
        crossDomain: true,
        data: {
            token: Caesar.Config.AuthToken,
            idPlayer: Caesar.DPlayer.Player.id_player
        },
        success: function(data, textStatus, jqXHR) {

            if (!Caesar.LBase.isJson(data))
                return Caesar.LBase.Error(data);
            var JsonObject = JSON.parse(data);
            var Unit;
            for (var iii in JsonObject) {

                Unit = WorldUnit.getWorldUnit(JsonObject[iii].x, JsonObject[iii].y);
                if (!Unit)
                    continue;


                Unit.idGuild = JsonObject[iii].ig;
                Unit.CityLvl = JsonObject[iii].l;
                Unit.idCity = JsonObject[iii].ic;
                Unit.idPlayer = JsonObject[iii].ip;
                Unit.CityFlag = JsonObject[iii].f;
                Unit.CityFlagExpiresAt = Number(JsonObject[iii].fe) || 0;
                Unit.CityFlagTag = String(JsonObject[iii].ft || "");
                Unit.city_flag = String(JsonObject[iii].cf || "");
                Unit.ut = Number(JsonObject[iii].l) + WUT_CITY_LVL_0;
                Unit.l = JsonObject[iii].l;
                Unit.t = Number(JsonObject[iii].l) + 17;
                Caesar.World.Map.CityFound = true;
            }

        },
        error: function(jqXHR, textStatus) {
            console.error("[World map] Failed to load city data", jqXHR.status, textStatus);
        }
    });

    /*
     
     ws.send(JSON.stringify({
     url: "World/getWorldCity"
     }));*/


};

Caesar.World.Map.getWorldCityColonized = function() {

    ws.send(JSON.stringify({
        url: "World/getWorldCityColonized"
    }));
};

Caesar.World.Map.getWorldFiredUnit = function() {

    ws.send(JSON.stringify({
        url: "World/getWorldFireUnit"
    }));
};

function t(x_coord, y_coord) {}


Caesar.World.Map.OnEmptyUnitClick = function(Unit) {


    var city_counts = Object.keys(Caesar.DPlayer.City).length;
    var requiredResources = 10000;
    var requiredPorm = city_counts;

    var box = ` <div id="unit_review" class="bg-general" x_coord="${Unit.x}" y_coord="${Unit.y}" type="0" lvl="${Unit.l}">
                        <div class="header">
                            <div class="title banner-red">
                                مكان خالى
                            </div>
                            <div class="close_RB">
                                <img src="images/btns/close_b.png">
                            </div>
                        </div>
                        <div class="content">
                            <div class="right_cont">
                                <div class="dist">
                                    <div class="coord-info">
                                        <div class="coords" title="الإحداثيات">[${Unit.y} , ${Unit.x}]</div>
                                        <div class="mile" title="المسافة">${getDistance(Unit.x, Unit.y)} ميل</div>
                                    </div>
                                    <div class="copy-coord-icon">
                                        <button class="copy-coord" data-x-coord="${Unit.x}" data-y-coord="${Unit.y}" title="نسخ الإحداثيات"></button>
                                        <button class="add-fav-coord-btn" data-x-coord="${Unit.x}" data-y-coord="${Unit.y}" data-title="حقل [${Unit.x}, ${Unit.y}]" title="إضافة إلى المفضلة"></button>
                                    </div>
                                </div>
                                <div class="new-city-req-table">
                                    <table class="req_table " border="0"> 
                                        <tbody> 
                                            <tr> 
                                                <td> 
                                                    <img src="images/icons/resource/food.png">
                                                    <div class="amount ${Number(Caesar.CurrentCity.City.food) < requiredResources ? "not_enough" : "enough"}">
                                                        ${requiredResources}
                                                    </div> 
                                                </td> 
                                                <td> 
                                                    <img src="images/icons/resource/stone.png">
                                                    <div class="amount ${Number(Caesar.CurrentCity.City.stone) < requiredResources ? "not_enough" : "enough"}">
                                                        ${requiredResources}
                                                    </div> 
                                                </td> 
                                            </tr> 
                                            <tr> 
                                                <td> 
                                                    <img src="images/icons/resource/wood.png">
                                                    <div class="amount ${Number(Caesar.CurrentCity.City.wood) < requiredResources ? "not_enough" : "enough"}">
                                                        ${requiredResources}
                                                    </div> 
                                                </td> 
                                                <td> 
                                                    <img src="images/icons/resource/metal.png">
                                                    <div class="amount ${Number(Caesar.CurrentCity.City.metal) < requiredResources ? "not_enough" : "enough"} ">
                                                        ${requiredResources}
                                                    </div> 
                                                </td> 
                                            </tr> 
                                            <tr> 
                                                <td> 
                                                    <img src="images/icons/resource/coin.png">
                                                    <div class="amount ${Number(Caesar.CurrentCity.City.coin) < requiredResources ? "not_enough" : "enough"}">
                                                        ${requiredResources}
                                                    </div> 
                                                </td> 
                                                <td> 
                                                    <img src="images/style/wait.png"> 
                                                    <div class="amount sol-people"> 
                                                        0 ث
                                                    </div> 
                                                </td> 
                                            </tr> 
                                        </tbody> 
                                    </table> 
                                    
                                    <div class="province">${Translate.Text.Province[UserLag.language]}: ${Caesar.World.Province.getTitle(Unit.x, Unit.y)}</div>
                                    
                                </div>
                            </div>
                            <div class="left_cont">
                                <div class="unite_image">
                                    <div style="background-image:url(images/world/snap-shot/empty-place.jpg)"></div>
                                </div>
                                <div class="required-prom">
                                    <label>تصنيف النبيل:</label><span class="${city_counts >= 10 || Number(Caesar.DPlayer.Player.porm) < requiredPorm ? "not_enough" : "enough" }">${city_counts >= 10 ? "الحد الأقصى للمدن" : ((Caesar.BaseData.Promotion[requiredPorm] || {}).Title || "غير متاح")}</span>
                                </div>
                            </div>
                        </div>
                        <div class="footer  new-city-footer">
                            <ul>
                                <div class="inputs">
                                    <div class="input-wrapper pull-L">
                                        <input id="new-city-name" ${canBuildNewCity(Unit.x, Unit.y) ? "" : "disabled='disabled'"} type="text" class="input" placeholder="اسم المدينة الجديدة"/>
                                    </div>
                                    <div  id="new-city-confirm" class="pull-R">
                                        <button class="full-btn-3x" ${canBuildNewCity(Unit.x, Unit.y) ? "" : "disabled='disabled'"} data-x-coord="${Unit.x}" data-y-coord="${Unit.y}"> بناء مدينة</button>
                                    </div>
                                </div>
                            </ul>

                        </div>
                    </div>`;

    $("#unit_review").remove();
    $("body").append(box);



};

Caesar.World.Map.onBarrayClicked = function(Unit) {
    var unitObj = getUnitObj(Unit.ut);
    var title = `${Caesar.World.UnitTypeData[Unit.ut].Title}  مستوى ${getArabicNumbers(Unit.l)}`;
    var desc = reviewBox.descForBarray(Unit.ut, Unit.l);
    var box = reviewBox.getSmallBox(Unit.x, Unit.y, Unit.ut, title, desc, Unit.l, Unit.s, `images/world/snap-shot/${Caesar.World.UnitTypeData[Unit.ut].WSnapShoot}`);
    $("#unit_review").remove();
    $("body").append(box);
    addRemainBarryData(Unit.x, Unit.y);
};



Caesar.World.Map.OnSeaCityClicked = function(Unit) {
    var Box = reviewBox.getSmallBox(Unit.x, Unit.y, Unit.ut, Caesar.World.UnitTypeData[Unit.ut].Title, Caesar.World.UnitTypeData[Unit.ut].Desc, Unit.l, Unit.s, 'images/world/snap-shot/' + Caesar.World.UnitTypeData[Unit.ut].WSnapShoot);
    $('#unit_review')['remove'](), $('body')['append'](Box);
};

Caesar.World.Map.OnCityClicked = function(Unit) {

    $.ajax({

        url: `${API_URL}/api/AWorld/getCityData`,
        data: {
            xCoord: Unit.x,
            yCoord: Unit.y,
            server: Caesar.Config.idServer,
            token: Caesar.Config.AuthToken
        },
        type: 'GET',
        beforeSend: function(xhr) {

        },
        success: function(data, textStatus, jqXHR) {

            if (!Caesar.LBase.isJson(data))
                return Caesar.LBase.Error(data);
            var JsonData = JSON.parse(data);


            var desc = reviewBox.descForCity(JsonData);

            var box = reviewBox.getSmallBox(Unit.x, Unit.y,
                Unit.ut, JsonData.CityName, desc, Unit.l,
                Unit.s, PLAYER_FACES[JsonData.avatar]);

            $("#unit_review").remove();
            $("body").append(box);

        },
        error: function(jqXHR, textStatus, errorThrown) {
            console.error(errorThrown);
        }
    });

};

Caesar.World.Map.OnOtherUnitClicked = function(Unit) {

    campDB.showDialogBox(Unit.x, Unit.y);
    $("#camp-over-view-desc").niceScroll(SCROLL_BAR_PROP);

    WorldUnit.refreshUnitData(Unit.x, Unit.y).done(function(data) {

        if (isJson(data)) {
            var jsonData = JSON.parse(data);
            if (jsonData.state !== "ok" || !jsonData.army) {
                alert_box.failMessage("تعذر تحميل بيانات جيوش الهدف");
                return;
            }
            var targetLvl = Number(jsonData.l);
            var targetUt = Number(jsonData.ut);
            if (!isNaN(targetLvl)) {
                Unit.l = targetLvl;
                var u = WorldUnit.getWorldUnit(Unit.x, Unit.y);
                if (u) u.l = targetLvl;
            }
            if (!isNaN(targetUt)) {
                Unit.ut = targetUt;
                var u = WorldUnit.getWorldUnit(Unit.x, Unit.y);
                if (u) u.ut = targetUt;
            }
            Unit._lvlRefreshed = true;
            var u = WorldUnit.getWorldUnit(Unit.x, Unit.y);
            if (u) u._lvlRefreshed = true;
        } else {
            alert_box.failMessage("استجابة غير صالحة من الخادم عند تحميل جيوش الهدف");
            return;
        }
        campDB.equipRow(jsonData.equip || []);

        $('#lvlChangableUnit').html(campDB.armyContainer(Unit.x, Unit.y, jsonData.army));
        if ($('#camp-prize ul').length) {
            $('#camp-prize ul').html(WorldUnit.prize.prizeAllLvlsList(Unit.x, Unit.y));
        }

        var maxLvl = (Caesar.World.UnitTypeData && Caesar.World.UnitTypeData[Unit.ut]) ? Caesar.World.UnitTypeData[Unit.ut].maxLvl : 50;
        if (Number(Unit.l) > Number(maxLvl)) {
            return;
        } else if (Number(Unit.lo) === 1) {
            return;
        } else {
            $("#JOIN_ATTACK").removeAttr("disabled");
            $("#START_ATTACK").removeAttr("disabled");
        }
    }).fail(function() {
        alert_box.failMessage("تعذر الاتصال بالخادم لتحميل جيوش الهدف");
    });
}

Caesar.World.MapBattel = {};







Caesar.World.MapBattel.BattelList = {};

Caesar.World.MapBattel.getBattleKey = function(Battel) {
    return Number(Battel.id_battel) > 0
        ? `id:${Number(Battel.id_battel)}`
        : `${Battel.xCity}.${Battel.yCity}-${Battel.xCoord}.${Battel.yCoord}`;
};

Caesar.World.MapBattel.getAllBattels = function() {
    WS_utile.Ack({
        url: "Battel/getAllWorldBattels",
        data: {},
        callBack: function(Res) {
            for (var oldKey in Caesar.World.MapBattel.BattelList) {
                Caesar.World.MapBattel.removeBattel(Caesar.World.MapBattel.BattelList[oldKey]);
            }
            Caesar.World.MapBattel.BattelList = {};
            if (Res && Res.length) {
                for (var iii = 0; iii < Res.length; iii++) {
                    var battel = Res[iii];
                    var battelKey = Caesar.World.MapBattel.getBattleKey(battel);
                    Caesar.World.MapBattel.BattelList[battelKey] = battel;
                }
            }

            Caesar.World.MapBattel.AddBattels();
        }
    });
};


Caesar.World.MapBattel.removeBattel = function(Battel) {
    const BattelKey = Caesar.World.MapBattel.getBattleKey(Battel);
    const currentBattle = Caesar.World.MapBattel.BattelList[BattelKey];
    if (!currentBattle)
        return;

    if (currentBattle.Line)
        currentBattle.Line.destroy();
    if (currentBattle.GoSourceBtn)
        currentBattle.GoSourceBtn.destroy();
    if (currentBattle.GoDistBtn)
        currentBattle.GoDistBtn.destroy();
    if (currentBattle.GoHeroAvatarBtn)
        currentBattle.GoHeroAvatarBtn.destroy();
    if (currentBattle.TimeElapsed)
        currentBattle.TimeElapsed.destroy();

    delete Caesar.World.MapBattel.BattelList[BattelKey];
};


Caesar.World.MapBattel.LineColor = function(OneBattel) {
    var LineKey = "DashedLineGray";
    if (OneBattel.idPlayer == Caesar.DPlayer.Player.id_player)
        LineKey = "DashedLineBlue";
    else if (!OneBattel.idGuild || !Caesar.Guild.GuildData)
        LineKey = "DashedLineGray";
    else if (OneBattel.idGuild == Caesar.DPlayer.Player.id_guild)
        LineKey = "DashedLineLGreen";
    else {
        for (var jjj in Caesar.Guild.Allay) {
            if (Number(Caesar.Guild.Allay[jjj].idGuild) === Number(OneBattel.idGuild)) {

                if (Number(Caesar.Guild.Allay[jjj].state) === 1) {
                    LineKey = "DashedLineRed";

                } else if (Number(Caesar.Guild.Allay[jjj].state) === 2) {
                    LineKey = "DashedLineGreen";
                }
            }
        }
    }

    return LineKey;
};

Caesar.World.MapBattel.AddBattels = function() {


    var OneBattel;
    for (var iii in Caesar.World.MapBattel.BattelList) {

        OneBattel = Caesar.World.MapBattel.BattelList[iii];
        if (OneBattel.Line)
            continue;
        if (OneBattel.timeEnd < Date.now() / 1000) {
            Caesar.World.MapBattel.removeBattel(OneBattel);
            continue;
        }
        // Origin coordinates are intentionally stripped from the server response to hide
        // troop movements. Skip line drawing when they are absent to avoid a zero-width
        // Phaser tileSprite error.
        if (!OneBattel.xCity || !OneBattel.yCity)
            continue;

        let x1 = Caesar.World.Map.posX(OneBattel.xCity, OneBattel.yCity) + 64;
        let y1 = Caesar.World.Map.posY(OneBattel.xCity, OneBattel.yCity) + 64;
        let x2 = Caesar.World.Map.posX(OneBattel.xCoord, OneBattel.yCoord) + 64;
        let y2 = Caesar.World.Map.posY(OneBattel.xCoord, OneBattel.yCoord) + 64;

        if (!Phaser.Geom.Intersects.LineToRectangle(new Phaser.Geom.Line(x1, y1, x2, y2), Caesar.World.getRectView()))
            continue;



        Caesar.World.MapBattel.BattelLine(OneBattel, x1, y1, x2, y2);


    }
};


Caesar.World.MapBattel.BattelLine = function(OneBattel, x1, y1, x2, y2) {


    const LineWidth = Phaser.Math.Distance.Between(x1, y1, x2, y2);
    const LineAngle = Phaser.Math.Angle.Between(x1, y1, x2, y2);
    OneBattel.Line = Caesar.GE.WorldScene.add.tileSprite(x1, y1, LineWidth, 4, this.LineColor(OneBattel)).setDepth(Caesar.World.Map.posZ(255, 255))
        .setInteractive({
            cursor: 'pointer'
        });
    OneBattel.Line.input.hitArea.setTo(0, -4, LineWidth, 12);
    OneBattel.Line.setOrigin(0, 0);
    OneBattel.Line.setRotation(LineAngle);
    OneBattel.Line.on("destroy", function() {
        delete OneBattel.Line;
    });
    this.BattelLineOver(OneBattel, x1, y1, x2, y2);

    OneBattel.Line.on("pointerup", function(P, X, Y, E) {
        Caesar.World.WorldMapIcon.removeWorldUnitIcons();
        Caesar.World.WorldMapIcon.removeUnitCoords();
        Caesar.GE.WorldScene.tweens.add({
            targets: OneBattel.GoSourceBtn,
            x: x1 + (X - 60) * Math.cos(LineAngle) - 25 * Math.cos(Math.PI / 2 - LineAngle),
            y: y1 + (X - 60) * Math.sin(LineAngle) + 25 * Math.sin(Math.PI / 2 - LineAngle),
            ease: 'Cubic', // 'Cubic', 'Elastic', 'Bounce', 'Back'
            duration: 600
        });
        Caesar.GE.WorldScene.tweens.add({
            targets: OneBattel.GoDistBtn,
            x: x1 + (X + 60) * Math.cos(LineAngle) - 25 * Math.cos(Math.PI / 2 - LineAngle),
            y: y1 + (X + 60) * Math.sin(LineAngle) + 25 * Math.sin(Math.PI / 2 - LineAngle),
            ease: 'Cubic', // 'Cubic', 'Elastic', 'Bounce', 'Back'
            duration: 600
        });
        Caesar.GE.WorldScene.tweens.add({
            targets: OneBattel.GoHeroAvatarBtn,
            x: x1 + (X) * Math.cos(LineAngle) - 25 * Math.cos(Math.PI / 2 - LineAngle),
            y: y1 + (X) * Math.sin(LineAngle) + 25 * Math.sin(Math.PI / 2 - LineAngle),
            ease: 'Cubic', // 'Cubic', 'Elastic', 'Bounce', 'Back'
            duration: 600
        });
        Caesar.GE.WorldScene.tweens.add({
            targets: OneBattel.TimeElapsed,
            x: x1 + (X) * Math.cos(LineAngle) - 50 * Math.cos(Math.PI / 2 - LineAngle),
            y: y1 + (X) * Math.sin(LineAngle) + 50 * Math.sin(Math.PI / 2 - LineAngle),
            ease: 'Cubic', // 'Cubic', 'Elastic', 'Bounce', 'Back'
            duration: 600
        });
        E.stopPropagation();
    });


};
Caesar.World.MapBattel.changeTimeFormat = function(time_diff) {
    if (isNaN(time_diff))
        return "---";
    time_diff = parseInt(time_diff);
    var days = Math.floor(time_diff / (60 * 60 * 24));
    var hours = Math.floor((time_diff % (60 * 60 * 24)) / (60 * 60));
    var minutes = Math.floor((time_diff % (60 * 60)) / (60));
    var seconds = Math.floor((time_diff % (60)) / 1);
    return ` ث ${seconds} د ${minutes} س ${hours} ي ${days} `;
    return (getArabicNumbers(seconds) + " ث " + (minutes > 0 ? getArabicNumbers(minutes) +
        " د " : "") + (hours > 0 ? getArabicNumbers(hours) +
        " س " : "") + (days > 0 ? getArabicNumbers(days) +
        " ي " : ""));
}

Caesar.World.MapBattel.BattelLineOver = function(OneBattel, x1, y1, x2, y2) {

    const LineAngle = Phaser.Math.Angle.Between(x1, y1, x2, y2);
    OneBattel.GoSourceBtn = Caesar.GE.WorldScene.add.image(x1, y1, "goSourceN").setDepth(Caesar.World.Map.posZ(255, 255)).setRotation(LineAngle);
    OneBattel.GoHeroAvatarBtn = Caesar.GE.WorldScene.add.image(x1, y1, "SFaceA1").setDepth(Caesar.World.Map.posZ(255, 255)).setRotation(LineAngle);
    OneBattel.TimeElapsed = Caesar.GE.WorldScene.add.text(x1, y1, `${this.changeTimeFormat(OneBattel.timeEnd - Date.now()/1000)}`, {
            fixedHeight: 20,
            fontStyle: "bold",
            fontSize: 14,
            stroke: '#000000',
            strokeThickness: 3,
            backgroundColor: "#000000"
        })
        .setDepth(Caesar.World.Map.posZ(255, 255)).setOrigin(0.5, 0.5).setRotation(LineAngle);
    OneBattel.GoDistBtn = Caesar.GE.WorldScene.add.image(x1, y1, "goSourceN").setDepth(Caesar.World.Map.posZ(255, 255)).setRotation(LineAngle).setFlipX(true);

    OneBattel.GoSourceBtn.setInteractive().on("pointerover", function(P) {
        if (P.isDown)
            OneBattel.GoSourceBtn.setTexture("goSourceA");
        else
            OneBattel.GoSourceBtn.setTexture("goSourceH");
    }).on("pointerout", function(P) {
        OneBattel.GoSourceBtn.setTexture("goSourceN");
    }).on("pointerup", function() {
        alert_box.confirmDialog("تأكيد الذهاب الى مصدر الهجوم", function() {
            Caesar.World.navigateTo(OneBattel.xCity, OneBattel.yCity);
        });
    });

    OneBattel.GoDistBtn.setInteractive().on("pointerover", function(P) {
        if (P.isDown)
            OneBattel.GoDistBtn.setTexture("goSourceA");
        else
            OneBattel.GoDistBtn.setTexture("goSourceH");
    }).on("pointerout", function(P) {
        OneBattel.GoDistBtn.setTexture("goSourceN");
    }).on("pointerup", function() {
        alert_box.confirmDialog("تأكيد الذهاب الى جهة الهجوم", function() {
            Caesar.World.navigateTo(OneBattel.xCoord, OneBattel.yCoord);
        });
    });


    OneBattel.GoHeroAvatarBtn.setInteractive().on("click", function() {
        alert_box.confirmMessage("Clicked")
    })

};


Caesar.World.MapBattel.newBattel = function(Battel) {
    const BattelKey = Caesar.World.MapBattel.getBattleKey(Battel);
    Caesar.World.MapBattel.BattelList[BattelKey] = Battel;
    Caesar.World.MapBattel.AddBattels();


};


Caesar.World.MapBattel.battelEnded = function(Battel) {

};
var WorldCurrentUnit = {};


Caesar.World.unitWidth = 128;
Caesar.World.unitHeight = 128;

MAX_SCREEN_WIDTH = $(document).width();
MAX_SCREEN_HEIGHT = $(document).height();




const TILE_SIZE = 128;








//Crafty.WORLD_MOVES = 0;



