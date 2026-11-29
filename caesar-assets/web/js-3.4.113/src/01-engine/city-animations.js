function afterChangeView() {
    $(".close_dialog").click();
    $(".close_select_menu").click();
}



$(document).on("click", "#chat-box", function(e) {
    e.stopPropagation();
});


$("#nav-btn .full-btn").click(function() {

    var x_coord = parseInt($("#x_coord-input input").val());
    var y_coord = parseInt($("#y_coord-input input").val());
    if (isNaN(x_coord)) x_coord = 0;
    if (isNaN(y_coord)) y_coord = 0;
    x_coord = Math.max(0, Math.min(499, x_coord));
    y_coord = Math.max(0, Math.min(499, y_coord));

    const cam = Caesar.GE.WorldScene.cameras.main;
    const targetWorldX = Caesar.World.Map.posX(Number(x_coord), Number(y_coord)) + 64;
    const targetWorldY = Caesar.World.Map.posY(Number(x_coord), Number(y_coord)) + 32;

    if ($("#FastNav").is(':checked')) {

        cam.scrollX = Caesar.World.Map.posX(Number(x_coord), Number(y_coord)) - Math.floor(Caesar.MAX_SCREEN_WIDTH / 2 - 128);
        cam.scrollY = Caesar.World.Map.posY(Number(x_coord), Number(y_coord)) - Math.floor(Caesar.MAX_SCREEN_HEIGHT / 2 - 128);

        Animation.currentUnitArrow.put(x_coord, y_coord);
        Caesar.World.Map.Scroll(true);

        Caesar.GE.WorldScene.time.delayedCall(500, function() {
            Caesar.World.Map.clear();
            Caesar.World.Map.clear();
            Caesar.World.MapBattel.AddBattels();
            Caesar.World.Map.RefreshWorld();
        });

    } else {

        const currentCenterX = cam.scrollX + cam.width / 2;
        const currentCenterY = cam.scrollY + cam.height / 2;
        const Dist = Phaser.Math.Distance.Between(currentCenterX, currentCenterY, targetWorldX, targetWorldY);

        if (Dist < 80) {
            Animation.currentUnitArrow.put(x_coord, y_coord);
            return;
        }

        // Hide arrow completely while traveling across the map
        Animation.currentUnitArrow.hide();

        const duration = Math.min(Math.max(Dist / 2, 1000), 2800);
        var lastScrollTime = 0;

        cam.pan(targetWorldX, targetWorldY, duration, "Quad.easeInOut", true, function(camera, progress, x, y) {
            var now = Date.now();
            if (now - lastScrollTime > 50) {
                lastScrollTime = now;
                Caesar.World.Map.Scroll(false);
            }

            // Arrow ONLY reappears upon reaching target coordinates
            if (progress >= 1) {
                Animation.currentUnitArrow.put(x_coord, y_coord);
                Caesar.World.Map.Scroll(true);
                Caesar.World.Map.clear();
                Caesar.World.MapBattel.AddBattels();
                Caesar.World.Map.RefreshWorld();
            }
        });

    }


});
Animation = {};
Animation.ProductioRats = [];
Animation.ProductionTweens = [];
Animation.PluseProFontStyle = {
    fixedHeight: 20,
    fontStyle: "bold",
    fontSize: 14,
    stroke: '#000000',
    strokeThickness: 3,
    color: "#a7e328"
};
Animation.MinusProFontStyle = {
    fixedHeight: 20,
    fontStyle: "bold",
    fontSize: 14,
    stroke: '#000000',
    strokeThickness: 3,
    color: "#a7e328"
};
Animation.CityAmbientSprites = Animation.CityAmbientSprites || [];
Animation.CityAmbientTweens = Animation.CityAmbientTweens || [];
Animation.LevelEffectSprites = Animation.LevelEffectSprites || [];

Animation.clearCityAmbientEffects = function() {
    if (Animation.CityAmbientTweens) {
        Animation.CityAmbientTweens.forEach(function(tw) {
            if (tw && tw.remove) tw.remove();
        });
    }
    if (Animation.CityAmbientSprites) {
        Animation.CityAmbientSprites.forEach(function(sp) {
            if (sp && sp.destroy) sp.destroy();
        });
    }
    Animation.CityAmbientTweens = [];
    Animation.CityAmbientSprites = [];
};

Animation.clearLevelEffects = function() {
    if (Animation.LevelEffectSprites) {
        Animation.LevelEffectSprites.forEach(function(sp) {
            if (sp && sp.destroy) sp.destroy();
        });
    }
    Animation.LevelEffectSprites = [];
};

Animation.trackAmbientSprite = function(sprite) {
    if (!Animation.CityAmbientSprites)
        Animation.CityAmbientSprites = [];
    Animation.CityAmbientSprites.push(sprite);
    return sprite;
};

Animation.isCitySceneAlive = function(scene, obj) {
    if (!obj || !obj.scene || obj.active === false || !scene || !scene.sys || scene.sys.isDestroyed || !scene.tweens)
        return false;
    var status = scene.sys.settings && scene.sys.settings.status;
    return typeof status !== "number" || status < 8;
};

Animation.runPatrolRoute = function(scene, sprite, legs, initialIndex) {
    if (!scene || !sprite || !legs || !legs.length)
        return;
    var index = initialIndex || 0;
    var step = function() {
        if (!Animation.isCitySceneAlive(scene, sprite))
            return;
        var leg = legs[index % legs.length];
        index = (index + 1) % legs.length;
        if (leg.anim && sprite.anims)
            sprite.play(leg.anim, true);
        if (leg.flipX !== undefined)
            sprite.setFlipX(!!leg.flipX);
        var tw = scene.tweens.add({
            targets: sprite,
            x: leg.x,
            y: leg.y,
            ease: 'Linear',
            duration: leg.duration,
            delay: leg.delay || 0,
            onUpdate: function(tween, target) {
                if (typeof leg.depthFn === "function")
                    target.setDepth(leg.depthFn(target));
                else
                    target.setDepth(Math.floor(target.y) + 18);
            },
            onComplete: step
        });
        if (!Animation.CityAmbientTweens)
            Animation.CityAmbientTweens = [];
        Animation.CityAmbientTweens.push(tw);
    };
    step();
};

Animation.cityProductionRate = function() {

    Animation.ProductioRats.forEach(function(OneRate) {
        OneRate.destroy();
    });
    Animation.ProductionTweens.forEach(function(OneTween) {
        OneTween.remove();
    });
    Animation.ProductioRats = [];
    Animation.ProductionTweens = [];

    /* resource  in city animation (Call of Roma ResourceIncreashShowLayer positions) */
    const coin_in = Number(Caesar.CurrentCity && Caesar.CurrentCity.City && Caesar.CurrentCity.City.coin_in) || 0;
    const coin_out = Number(Caesar.CurrentCity && Caesar.CurrentCity.City && Caesar.CurrentCity.City.coin_out) || 0;
    const coin_in_ratio = parseFloat(Math.round(((coin_in - coin_out) / (30 * 60)) * 100) / 100);
    Animation.ProductioRats.push(Caesar.GE.CityScene.add.text(
        BuildingOnFloor.palace.x + 64,
        BuildingOnFloor.palace.y + 118,
        coin_in_ratio >= 0 ? "+" + coin_in_ratio : String(coin_in_ratio),
        coin_in_ratio >= 0 ? Animation.PluseProFontStyle : Animation.MinusProFontStyle).setDepth(1000).setOrigin(0, 0));

    const food_in = Number(Caesar.CurrentCity && Caesar.CurrentCity.City && Caesar.CurrentCity.City.food_in) || 0;
    const food_out = Number(Caesar.CurrentCity && Caesar.CurrentCity.City && Caesar.CurrentCity.City.food_out) || 0;
    const food_in_ratio = parseFloat(Math.round(((food_in - food_out) / (30 * 60)) * 100) / 100);
    Animation.ProductioRats.push(Caesar.GE.CityScene.add.text(
        BuildingOnFloor.farm.x + 10,
        BuildingOnFloor.farm.y + 67,
        food_in_ratio >= 0 ? "+" + food_in_ratio : String(food_in_ratio),
        food_in_ratio >= 0 ? Animation.PluseProFontStyle : Animation.MinusProFontStyle).setDepth(1000).setOrigin(0, 0));

    const wood_in = Number(Caesar.CurrentCity && Caesar.CurrentCity.City && Caesar.CurrentCity.City.wood_in) || 0;
    const wood_out = Number(Caesar.CurrentCity && Caesar.CurrentCity.City && Caesar.CurrentCity.City.wood_out) || 0;
    var wood_in_ratio = parseFloat(Math.round(((wood_in - wood_out) / (30 * 60)) * 100) / 100);
    Animation.ProductioRats.push(Caesar.GE.CityScene.add.text(
        BuildingOnFloor.wood.x + 30,
        BuildingOnFloor.wood.y + 72,
        wood_in_ratio >= 0 ? "+" + wood_in_ratio : String(wood_in_ratio),
        wood_in_ratio >= 0 ? Animation.PluseProFontStyle : Animation.MinusProFontStyle).setDepth(1000).setOrigin(0, 0));

    const stone_in = Number(Caesar.CurrentCity && Caesar.CurrentCity.City && Caesar.CurrentCity.City.stone_in) || 0;
    var stone_in_ratio = parseFloat(Math.round((stone_in / (30 * 60)) * 100) / 100);
    Animation.ProductioRats.push(Caesar.GE.CityScene.add.text(
        BuildingOnFloor.stone.x + 78,
        BuildingOnFloor.stone.y + 15,
        stone_in_ratio >= 0 ? "+" + stone_in_ratio : String(stone_in_ratio),
        stone_in_ratio >= 0 ? Animation.PluseProFontStyle : Animation.MinusProFontStyle).setDepth(1000).setOrigin(0, 0));

    const metal_in = Number(Caesar.CurrentCity && Caesar.CurrentCity.City && Caesar.CurrentCity.City.metal_in) || 0;
    var metal_in_ratio = parseFloat(Math.round((metal_in / (30 * 60)) * 100) / 100);
    Animation.ProductioRats.push(Caesar.GE.CityScene.add.text(
        BuildingOnFloor.mine.x + 75,
        BuildingOnFloor.mine.y + 75,
        metal_in_ratio >= 0 ? "+" + metal_in_ratio : String(metal_in_ratio),
        metal_in_ratio >= 0 ? Animation.PluseProFontStyle : Animation.MinusProFontStyle).setDepth(1000).setOrigin(0, 0));



    Animation.ProductioRats.forEach(function(El, Ind) {
        Animation.ProductionTweens.push(Caesar.GE.CityScene.tweens.add({
            targets: El,
            y: "-=50",
            alpha: 0.2,
            ease: 'Linear',
            repeat: -1,
            duration: 3000
        }));
    });
    return;

};

Animation.FarmAnimation = function() {
    var scene = Caesar.GE && Caesar.GE.CityScene;
    if (!scene)
        return;

    // Stationary field workers (COR RoleWorkAniLayer [16,301] + field harvesters inside wheat plots)
    Animation.trackAmbientSprite(scene.add.sprite(16, 301, "FarmLabor").setOrigin(0, 0).setDepth(355).play("FarmLabor.A"));
    Animation.trackAmbientSprite(scene.add.sprite(42, 336, "FarmLabor").setOrigin(0.5, 0.5).setScale(0.90).setDepth(356).playAfterDelay("FarmLabor.A", 350));
    Animation.trackAmbientSprite(scene.add.sprite(74, 318, "FarmLabor").setOrigin(0.5, 0.5).setScale(0.90).setDepth(355).playAfterDelay("FarmLabor.A", 180));

    // Carrying grain from farm (44,324) -> outer gate road (108,372) -> behind wall gate (115..265) -> main boulevard to Palace (508,168) -> return empty-handed
    var spawnGrainCarrier = function(startX, startY, startLeg) {
        var farmDepth = function(t) {
            if (t.x >= 115 && t.x <= 265) {
                var wallDepth = (typeof BuildingOnFloor !== "undefined" && BuildingOnFloor.wall && typeof BuildingOnFloor.wall.depth === "number")
                    ? BuildingOnFloor.wall.depth
                    : 200;
                return wallDepth - 5;
            }
            var base = Math.floor(t.y) + 18;
            return (t.x < 130 && t.y >= 270) ? Math.max(base, 356) : base;
        };
        var sp = Animation.trackAmbientSprite(scene.add.sprite(startX, startY, "FarmLaborCarryD").setOrigin(0.5, 0.9).setDepth(380));
        var legs = [
            { x: 108, y: 372, anim: "FarmLaborCarryD.A", duration: 2400, depthFn: farmDepth },
            { x: 508, y: 168, anim: "FarmLaborCarryR.A", duration: 13500, depthFn: farmDepth },
            { x: 108, y: 372, anim: "noCarryWorkerL.A", duration: 13500, depthFn: farmDepth },
            { x: 44, y: 324, anim: "noCarryWorkerUL.A", duration: 2400, depthFn: farmDepth }
        ];
        Animation.runPatrolRoute(scene, sp, legs, startLeg);
    };
    spawnGrainCarrier(44, 324, 0);
    spawnGrainCarrier(305, 271, 2);
};


Animation.StoneAnimation = function() {
    var scene = Caesar.GE && Caesar.GE.CityScene;
    if (!scene)
        return;

    // Stationary quarry workers (COR RoleWorkAniLayer [593,8] + pit masons)
    Animation.trackAmbientSprite(scene.add.sprite(593, 8, "StoneLabor").setOrigin(0, 0).setDepth(75).play("StoneLabor.A"));
    Animation.trackAmbientSprite(scene.add.sprite(642, 28, "StoneLabor").setOrigin(0.5, 0.5).setScale(0.92).setDepth(76).playAfterDelay("StoneLabor.A", 220));
    Animation.trackAmbientSprite(scene.add.sprite(665, 24, "StoneLabor").setOrigin(0.5, 0.5).setScale(0.92).setFlipX(true).setDepth(76).playAfterDelay("StoneLabor.A", 120));

    // Quarry stone carrier along terrace behind Palace east wing (675,68) <-> (595,114)
    var stoneCarrier = Animation.trackAmbientSprite(scene.add.sprite(675, 68, "StoneLaborCarryL").setOrigin(0.5, 0.9).setDepth(120));
    Animation.runPatrolRoute(scene, stoneCarrier, [
        { x: 595, y: 114, anim: "StoneLaborCarryL.A", duration: 4800, depthFn: function() { return 120; } },
        { x: 675, y: 68, anim: "noCarryWorkerR.A", duration: 4800, depthFn: function() { return 120; } }
    ], 0);
};


Animation.IronAnimation = function() {
    var scene = Caesar.GE && Caesar.GE.CityScene;
    if (!scene)
        return;

    // Stationary iron miners (COR RoleWorkAniLayer [854,70] + headframe miners)
    Animation.trackAmbientSprite(scene.add.sprite(854, 70, "IronLabor").setOrigin(0, 0).setDepth(95).play("IronLabor.A"));
    Animation.trackAmbientSprite(scene.add.sprite(826, 46, "IronLabor").setOrigin(0.5, 0.5).setScale(0.92).setFlipX(true).setDepth(96).playAfterDelay("IronLabor.A", 150));
    Animation.trackAmbientSprite(scene.add.sprite(846, 52, "IronLabor").setOrigin(0.5, 0.5).setScale(0.92).setFlipX(true).setDepth(96).playAfterDelay("IronLabor.A", 300));

    // Ore carrier from Mine entrance (842,102) -> hillside trail (754,58) -> Palace east corridor (672,92 -> 662,138) -> Palace steps (565,168) -> return empty-handed
    var ironDepth = function(t) {
        if (t.x >= 740)
            return Math.max(Math.floor(t.y) + 18, 95);
        if (t.x >= 682 && t.y < 95)
            return 94;
        return Math.floor(t.y) + 18;
    };
    var ironCarrier = Animation.trackAmbientSprite(scene.add.sprite(842, 102, "IronLaborCarryUL").setOrigin(0.5, 0.9).setDepth(120));
    Animation.runPatrolRoute(scene, ironCarrier, [
        { x: 754, y: 58, anim: "IronLaborCarryUL.A", duration: 3400, depthFn: ironDepth },
        { x: 672, y: 92, anim: "IronLaborCarryDL.A", duration: 3100, depthFn: ironDepth },
        { x: 662, y: 138, anim: "IronLaborCarryDL.A", duration: 1700, depthFn: ironDepth },
        { x: 565, y: 168, anim: "IronLaborCarryDL.A", duration: 3500, depthFn: ironDepth },
        { x: 662, y: 138, anim: "noCarryWorkerR.A", duration: 3500, depthFn: ironDepth },
        { x: 672, y: 92, anim: "noCarryWorkerR.A", duration: 1700, depthFn: ironDepth },
        { x: 754, y: 58, anim: "noCarryWorkerR.A", duration: 3100, depthFn: ironDepth },
        { x: 842, y: 102, anim: "noCarryWorkerD.A", duration: 3400, depthFn: ironDepth }
    ], 0);
};


Animation.WoodAnimation = function() {
    var scene = Caesar.GE && Caesar.GE.CityScene;
    if (!scene)
        return;

    // Stationary woodcutters (COR RoleWorkAniLayer [907,194] + sawmill workers + crane JackAni at 860+1, 148+6)
    Animation.trackAmbientSprite(scene.add.sprite(907, 194, "WoodLabor").setOrigin(0, 0).setDepth(225).play("WoodLabor.A"));
    Animation.trackAmbientSprite(scene.add.sprite(872, 174, "WoodLabor").setOrigin(0.5, 0.5).setScale(0.92).setFlipX(true).setDepth(225).playAfterDelay("WoodLabor.A", 140));
    Animation.trackAmbientSprite(scene.add.sprite(862, 188, "WoodLabor").setOrigin(0.5, 0.5).setScale(0.92).setDepth(225).playAfterDelay("WoodLabor.A", 280));
    Animation.trackAmbientSprite(scene.add.sprite(861, 154, "WoodTool").setOrigin(0, 0).setDepth(222).playAfterDelay("WoodTool.A", 100));

    // Lumber carrier along paved avenue from Sawmill (868,226) -> Palace plaza (555,172) -> return empty-handed
    var woodCarrier = Animation.trackAmbientSprite(scene.add.sprite(868, 226, "WoodLaborCarryUL").setOrigin(0.5, 0.9).setDepth(244));
    Animation.runPatrolRoute(scene, woodCarrier, [
        { x: 780, y: 178, anim: "WoodLaborCarryUL.A", duration: 3400 },
        { x: 705, y: 142, anim: "WoodLaborCarryUL.A", duration: 3000 },
        { x: 635, y: 148, anim: "WoodLaborCarryL.A", duration: 2600 },
        { x: 555, y: 172, anim: "WoodLaborCarryL.A", duration: 3200 },
        { x: 635, y: 148, anim: "noCarryWorkerR.A", duration: 3200 },
        { x: 705, y: 142, anim: "noCarryWorkerR.A", duration: 2600 },
        { x: 780, y: 178, anim: "noCarryWorkerD.A", duration: 3000 },
        { x: 868, y: 226, anim: "noCarryWorkerD.A", duration: 3400 }
    ], 0);
};

Animation.refreshLevelEffects = function(cityLvl) {
    var scene = Caesar.GE && Caesar.GE.CityScene;
    if (!scene)
        return;
    Animation.clearLevelEffects();
    var lvl = (cityLvl !== undefined) ? Number(cityLvl) : Number(Caesar.CurrentCity && Caesar.CurrentCity.City ? Caesar.CurrentCity.City.lvl : 0);
    // Aqueduct waterfall (Call of Roma PenstockNullahAni at 10, 63) appears on townBackground1..3 (lvl >= 1)
    if (lvl > 0) {
        Animation.LevelEffectSprites.push(scene.add.sprite(10, 63, "PenstockWater")
            .setOrigin(0, 0)
            .setDepth(15)
            .play("PenstockWater.A"));
    }
};

Animation.FixedCityAnimation = function() {
    var scene = Caesar.GE && Caesar.GE.CityScene;
    if (!scene)
        return;

    Animation.clearCityAmbientEffects();
    Animation.FarmAnimation();
    Animation.StoneAnimation();
    Animation.IronAnimation();
    Animation.WoodAnimation();
    Animation.refreshLevelEffects();

    // Citizen 1 strolling along wide central boulevard clear of all buildings and Palace (depth sorted)
    var womanWalker = Animation.trackAmbientSprite(scene.add.sprite(330, 265, "Woman").setOrigin(0.5, 0.9).setDepth(285));
    Animation.runPatrolRoute(scene, womanWalker, [
        { x: 455, y: 202, anim: "WomanBack.A", duration: 9500 },
        { x: 455, y: 202, anim: "WomanWave.A", duration: 2400 },
        { x: 330, y: 265, anim: "WomanFace.A", duration: 9500 },
        { x: 330, y: 265, anim: "WomanIdle.A", duration: 2200 }
    ], 0);

    // Citizen 2 strolling across the Palace fountain plaza & front steps
    var womanPlazaWalker = Animation.trackAmbientSprite(scene.add.sprite(458, 192, "Woman").setOrigin(0.5, 0.9).setDepth(210));
    Animation.runPatrolRoute(scene, womanPlazaWalker, [
        { x: 548, y: 166, anim: "WomanBack.A", duration: 6500 },
        { x: 548, y: 166, anim: "WomanWave.A", duration: 2000 },
        { x: 458, y: 192, anim: "WomanFace.A", duration: 6500 },
        { x: 458, y: 192, anim: "WomanIdle.A", duration: 2000 }
    ], 0);

    // Drifting atmosphere clouds (Call of Roma Town.cloud across city width)
    var spawnCloud = function(startX, startY, durationMs, alphaVal) {
        var cloud = Animation.trackAmbientSprite(scene.add.image(startX, startY, "cloud")
            .setOrigin(0, 0)
            .setAlpha(alphaVal)
            .setDepth(950));
        var moveCloud = function() {
            if (!Animation.isCitySceneAlive(scene, cloud))
                return;
            var tw = scene.tweens.add({
                targets: cloud,
                x: 1080,
                ease: 'Linear',
                duration: Math.max(4000, Math.round(durationMs * (1080 - cloud.x) / 1250)),
                onComplete: function() {
                    if (!Animation.isCitySceneAlive(scene, cloud))
                        return;
                    cloud.x = -170;
                    cloud.y = 20 + Math.floor(Math.random() * 220);
                    moveCloud();
                }
            });
            Animation.CityAmbientTweens.push(tw);
        };
        moveCloud();
    };
    spawnCloud(-140, 45, 42000, 0.34);
    spawnCloud(420, 190, 54000, 0.26);
};


function fire_attack_animation() {
    return;
    Crafty.e('2D, Canvas, fire_start, SpriteAnimation, worldEnt')
        .reel("walking", 650, [
            [0, 0],
            [1, 0],
            [2, 0],
            [3, 0],
            [4, 0],
            [5, 0],
            [6, 0],
            [7, 0],
            [0, 1],
            [1, 1],
            [2, 1],
            [3, 1],
            [4, 1],
            [5, 1],
            [6, 1],
            [7, 1],
            [0, 2],
            [1, 2],
            [2, 2],
            [3, 2],
            [4, 2],
            [5, 2],
            [6, 2],
            [7, 2]
        ])
        .animate("walking", -1)
        .attr({
            x: 800 + 100,
            y: 600 + 50,
            z: 50
        });


}
var WORLD_NUIT_ON_FIRE = [];


Animation.fireWorldUnit = function(xCoord, yCoord) {


    var Unit = WorldUnit.getWorldUnit(xCoord, yCoord);

    if (!Unit.s)
        return;

    if (!Unit.entite || $.isEmptyObject(Unit.entite)) {
        return;
    }

    if (Unit.UnitFire && Unit.UnitFire.length > 0)
        return;
    Unit.UnitFire = [];

    const x = Caesar.World.Map.posX(xCoord, yCoord);
    const y = Caesar.World.Map.posY(xCoord, yCoord);
    const z = Caesar.World.Map.posZ(xCoord, yCoord);
    const lvl = Unit.l;
    const type = Unit.ut;
    const Scene = Caesar.GE.WorldScene;

    if (WorldUnit.isRiver(type))
        return;
    if (Unit.entite.data.get("HasFire"))
        return;


    if (WorldUnit.isBarrary(type) && lvl < 4 || WorldUnit.isGangStar(type)) {
        Unit.UnitFire[0] = Scene.add.sprite(x + 52, y + 24, "WorldUnitFire").setDepth(z).setOrigin(0, 0).play("WorldUnitFire.Ani");
    } else if (WorldUnit.isBarrary(type)) {

        Unit.UnitFire[0] = Scene.add.sprite(x + 32, y + 16, "WorldUnitFire").setDepth(z).setOrigin(0, 0).play("WorldUnitFire.Ani");
        Unit.UnitFire[1] = Scene.add.sprite(x + 72, y + 16, "WorldUnitFire").setDepth(z).setOrigin(0, 0).play("WorldUnitFire.Ani");
        Unit.UnitFire[2] = Scene.add.sprite(x + 52, y + 42, "WorldUnitFire").setDepth(z).setOrigin(0, 0).play("WorldUnitFire.Ani");

    } else if (WorldUnit.isCityLv1(type)) {

        Unit.UnitFire[0] = Scene.add.sprite(x + 42, y + 12, "WorldUnitFire").setDepth(z).setOrigin(0, 0).play("WorldUnitFire.Ani");
        Unit.UnitFire[1] = Scene.add.sprite(x + 75, y + 20, "WorldUnitFire").setDepth(z).setOrigin(0, 0).play("WorldUnitFire.Ani");
        Unit.UnitFire[2] = Scene.add.sprite(x + 12, y + 20, "WorldUnitFire").setDepth(z).setOrigin(0, 0).play("WorldUnitFire.Ani");
        Unit.UnitFire[3] = Scene.add.sprite(x + 46, y + 42, "WorldUnitFire").setDepth(z).setOrigin(0, 0).play("WorldUnitFire.Ani");

    } else if (WorldUnit.isCityLv2(type)) {

        Unit.UnitFire[0] = Scene.add.sprite(x + 42, y, "WorldUnitFire").setDepth(z).setOrigin(0, 0).play("WorldUnitFire.Ani");
        Unit.UnitFire[1] = Scene.add.sprite(x + 80, y + 16, "WorldUnitFire").setDepth(z).setOrigin(0, 0).play("WorldUnitFire.Ani");
        Unit.UnitFire[2] = Scene.add.sprite(x + 12, y + 12, "WorldUnitFire").setDepth(z).setOrigin(0, 0).play("WorldUnitFire.Ani");
        Unit.UnitFire[3] = Scene.add.sprite(x + 52, y + 30, "WorldUnitFire").setDepth(z).setOrigin(0, 0).play("WorldUnitFire.Ani");

    } else if (WorldUnit.isCityLv3(type)) {

        Unit.UnitFire[0] = Scene.add.sprite(x + 48, y - 10, "WorldUnitFire").setDepth(z).setOrigin(0, 0).play("WorldUnitFire.Ani");
        Unit.UnitFire[1] = Scene.add.sprite(x + 88, y + 12, "WorldUnitFire").setDepth(z).setOrigin(0, 0).play("WorldUnitFire.Ani");
        Unit.UnitFire[2] = Scene.add.sprite(x + 8, y + 8, "WorldUnitFire").setDepth(z).setOrigin(0, 0).play("WorldUnitFire.Ani");
        Unit.UnitFire[3] = Scene.add.sprite(x + 60, y + 32, "WorldUnitFire").setDepth(z).setOrigin(0, 0).play("WorldUnitFire.Ani");

    } else if (WorldUnit.isSeaCity(type)) {

        Unit.UnitFire[0] = Scene.add.sprite(x + 240, y + 70, "WorldUnitFire").setDepth(z).setOrigin(0, 0).play("WorldUnitFire.Ani");
        Unit.UnitFire[1] = Scene.add.sprite(x + 150, y + 75, "WorldUnitFire").setDepth(z).setOrigin(0, 0).play("WorldUnitFire.Ani");
        Unit.UnitFire[2] = Scene.add.sprite(x + 275, y + 150, "WorldUnitFire").setDepth(z).setOrigin(0, 0).play("WorldUnitFire.Ani");
        Unit.UnitFire[3] = Scene.add.sprite(x + 175, y + 190, "WorldUnitFire").setDepth(z).setOrigin(0, 0).play("WorldUnitFire.Ani");
        Unit.UnitFire[4] = Scene.add.sprite(x + 60, y + 175, "WorldUnitFire").setDepth(z).setOrigin(0, 0).play("WorldUnitFire.Ani");
        Unit.UnitFire[5] = Scene.add.sprite(x + 175, y + 260, "WorldUnitFire").setDepth(z).setOrigin(0, 0).play("WorldUnitFire.Ani");

    } else {

        Unit.UnitFire[0] = Scene.add.sprite(x + 42, y, "WorldUnitFire").setDepth(z).setOrigin(0, 0).play("WorldUnitFire.Ani");
        Unit.UnitFire[1] = Scene.add.sprite(x + 80, y + 16, "WorldUnitFire").setDepth(z).setOrigin(0, 0).play("WorldUnitFire.Ani");
        Unit.UnitFire[2] = Scene.add.sprite(x + 12, y + 12, "WorldUnitFire").setDepth(z).setOrigin(0, 0).play("WorldUnitFire.Ani");
        Unit.UnitFire[3] = Scene.add.sprite(x + 52, y + 30, "WorldUnitFire").setDepth(z).setOrigin(0, 0).play("WorldUnitFire.Ani");
    }

    Unit.entite.data.set("HasFire", true);

};


Caesar.Animation.cityFlagProp = {

};
Animation.WorldFire = function() {
    Caesar.GE.WorldScene.children.list.forEach(function(El) {
        if (!El.data || El.data.get("isFloor") === true)
            return;

        const xCoord = El.data.get("xCoord");
        const yCoord = El.data.get("yCoord");
        Animation.fireWorldUnit(xCoord, yCoord);

    });
};

Animation.cityFlag = function() {

    Caesar.GE.WorldScene.children.list.forEach(function(El) {
        if (!El.data || El.data.get("isFloor") === true)
            return;

        const xCoord = El.data.get("xCoord");
        const yCoord = El.data.get("yCoord");
        const Unit = WorldUnit.getWorldUnit(xCoord, yCoord);

        if (!Unit || !WorldUnit.isCity(Unit.ut))
            return;
        const x = Caesar.World.Map.posX(xCoord, yCoord);
        const y = Caesar.World.Map.posY(xCoord, yCoord);
        const z = Caesar.World.Map.posZ(xCoord, yCoord);
        let Pos = {
            x: x + 36,
            y: y + 50,
            z: z + 10
        };
        if (Number(Unit.ut) === WUT_CITY_LVL_3)
            Pos = {
                x: x + 30,
                y: y + 45,
                z: z + 10
            };

        if (!Unit.CityFlagEntite) {
            let FramName = "CityFlag.Nut";
            if (Unit.idPlayer == Caesar.DPlayer.Player.id_player)
                FramName = "CityFlag.Min";
            else if (!Unit.idGuild || !Caesar.Guild.GuildData)
                FramName = "CityFlag.Nut";
            else if (Unit.idGuild == Caesar.DPlayer.Player.id_guild)
                FramName = "CityFlag.All";
            else {
                for (var jjj in Caesar.Guild.Allay) {
                    if (Number(Caesar.Guild.Allay[jjj].idGuild) === Number(Unit.idGuild)) {
                        if (Number(Caesar.Guild.Allay[jjj].state) === 1) {
                            FramName = "CityFlag.Ene";
                        } else if (Number(Caesar.Guild.Allay[jjj].state) === 2) {
                            FramName = "CityFlag.Fri";
                        }
                    }
                }
            }

            Unit.CityFlagEntite = Caesar.GE.WorldScene.add.sprite(Pos.x, Pos.y, 'flagOverCity').setOrigin(0, 0).play(FramName).setDepth(Pos.z);
        }

        let playerFlag = "";
        if (Unit.CityColonized && Unit.CityColonizerFlag && Unit.CityColonizerFlag !== "0") {
            playerFlag = String(Unit.CityColonizerFlag).trim();
        } else if (Unit.idPlayer == Caesar.DPlayer.Player.id_player) {
            playerFlag = String(Caesar.DPlayer.Player.city_flag || "").trim();
        } else if (Unit.city_flag && Unit.city_flag !== "0") {
            playerFlag = String(Unit.city_flag).trim();
        }

        if (playerFlag && playerFlag !== "0") {
            playerFlag = playerFlag.substring(0, 3);
            let textX = Pos.x + 17;
            let textY = Pos.y + 4;
            if (Unit.CityFlagTextEntite) {
                if (Unit.CityFlagTextEntite.x !== textX || Unit.CityFlagTextEntite.y !== textY) {
                    Unit.CityFlagTextEntite.setPosition(textX, textY);
                }
                if (Unit.CityFlagTextEntite.text !== playerFlag) {
                    Unit.CityFlagTextEntite.setText(playerFlag);
                }
            } else {
                Unit.CityFlagTextEntite = Caesar.GE.WorldScene.add.text(
                    textX,
                    textY,
                    playerFlag,
                    {
                        fontFamily: "Arial",
                        fontSize: "10px",
                        fontStyle: "bold",
                        color: "#ffffff",
                        stroke: "#000000",
                        strokeThickness: 2,
                        align: "center"
                    }
                ).setOrigin(0.5, 0).setDepth(Pos.z + 2);
            }
        } else if (Unit.CityFlagTextEntite) {
            Unit.CityFlagTextEntite.destroy();
            delete Unit.CityFlagTextEntite;
        }

        const validFlags = [
            "flag_england", "flag_france", "flag_germany", "flag_magul",
            "flag_macdoni", "flag_roma", "flag_spain", "flag_cartaga",
            "flag_egypt", "flag_greek"
        ];
        const expiresAt = Number(Unit.CityFlagExpiresAt) || 0;
        const isFlagActive = validFlags.indexOf(Unit.CityFlag) !== -1 &&
            expiresAt > Math.floor(Date.now() / 1000);
        if (!isFlagActive) {
            if (Unit.SecondaryFlagEntite) {
                Unit.SecondaryFlagEntite.destroy();
                delete Unit.SecondaryFlagEntite;
                delete Unit.SecondaryFlagItem;
            }
            if (Unit.SecondaryFlagTagEntite) {
                Unit.SecondaryFlagTagEntite.destroy();
                delete Unit.SecondaryFlagTagEntite;
            }
            if (Unit.SecondaryFlagExpiryTimer) {
                clearTimeout(Unit.SecondaryFlagExpiryTimer);
                delete Unit.SecondaryFlagExpiryTimer;
                delete Unit.SecondaryFlagExpiryTimerAt;
            }
            return;
        }

        if (Unit.SecondaryFlagItem !== Unit.CityFlag) {
            if (Unit.SecondaryFlagEntite)
                Unit.SecondaryFlagEntite.destroy();
            Unit.SecondaryFlagEntite = Caesar.GE.WorldScene.add.image(x + 54, y + 27, Unit.CityFlag)
                .setOrigin(0, 0)
                .setDisplaySize(20, 14)
                .setDepth(z + 12);
            Unit.SecondaryFlagItem = Unit.CityFlag;
        }
        if (Unit.SecondaryFlagExpiryTimerAt !== expiresAt) {
            if (Unit.SecondaryFlagExpiryTimer)
                clearTimeout(Unit.SecondaryFlagExpiryTimer);
            Unit.SecondaryFlagExpiryTimerAt = expiresAt;
            Unit.SecondaryFlagExpiryTimer = setTimeout(function() {
                if (Unit.SecondaryFlagEntite)
                    Unit.SecondaryFlagEntite.destroy();
                delete Unit.SecondaryFlagEntite;
                delete Unit.SecondaryFlagItem;
                if (Unit.SecondaryFlagTagEntite)
                    Unit.SecondaryFlagTagEntite.destroy();
                delete Unit.SecondaryFlagTagEntite;
                delete Unit.SecondaryFlagExpiryTimer;
                delete Unit.SecondaryFlagExpiryTimerAt;
            }, Math.max(0, (expiresAt * 1000) - Date.now()));
        }

    });


};


Animation.cityColonizerFlag = function() {
    return;
    Crafty("WorldUnit").each(function(index) {

        var world_unit = WorldUnit.getWorldUnit(this.coord_x, this.coord_y);

        if (!$.isEmptyObject(world_unit.CityColonizerFlagEntite)) {
            return;
        }
        if (!WorldUnit.isCity(world_unit.ut) || !world_unit.CityColonized) {
            return;
        }

        var x = Caesar.World.Map.posX(this.coord_x, this.coord_y);
        var y = Caesar.World.Map.posY(this.coord_x, this.coord_y);
        var z = Caesar.World.Map.posZ(this.coord_x, this.coord_y);

        var lvl = world_unit.l;






        var flag_array = [
            [0, 0],
            [0, 1],
            [0, 2],
            [0, 3],
            [0, 4],
            [0, 5]
        ];

        if (world_unit.ColonizerIdPlayer === Caesar.DPlayer.Player.id_player) {
            flag_array = [
                [3, 0],
                [3, 1],
                [3, 2],
                [3, 3],
                [3, 4],
                [3, 5]
            ];
        } else if (!Caesar.Guild.GuildData || !world_unit.ColonizerIdGuild) {

            flag_array = [
                [0, 0],
                [0, 1],
                [0, 2],
                [0, 3],
                [0, 4],
                [0, 5]
            ];

        } else if (Number(Caesar.DPlayer.Player.id_guild) === Number(world_unit.ColonizerIdGuild)) {
            flag_array = [
                [2, 0],
                [2, 1],
                [2, 2],
                [2, 3],
                [2, 4],
                [2, 5]
            ];
        } else {
            for (var jjj in Caesar.Guild.Allay) {
                if (Number(Caesar.Guild.Allay[jjj].idGuild) === Number(world_unit.ColonizerIdGuild)) {

                    if (Number(Caesar.Guild.Allay[jjj].state) === 1) {
                        flag_array = [
                            [4, 0],
                            [4, 1],
                            [4, 2],
                            [4, 3],
                            [4, 4],
                            [4, 5]
                        ];

                    } else if (Number(Caesar.Guild.Allay[jjj].state) === 2) {
                        flag_array = [
                            [1, 0],
                            [1, 1],
                            [1, 2],
                            [1, 3],
                            [1, 4],
                            [1, 5]
                        ];
                    }
                }
            }
        }


        if (Number(world_unit.ut) === WUT_CITY_LVL_0) {

            world_unit.CityFlagEntite =
                Crafty.e('2D, Canvas, flag_over_city, SpriteAnimation, worldEnt')
                .reel("city_flag", 650, flag_array)
                .animate("city_flag", -1)
                .attr({
                    x: x + 36,
                    y: y + 35,
                    z: z + 10,
                    coord_x: world_unit.x,
                    coord_y: world_unit.y
                })
                .attach(Crafty.e('2D, Canvas, Text, stroke')
                    .attr({
                        x: x + 34,
                        y: y + 38,
                        w: 35,
                        h: 20,
                        avoidCss3dTransforms: true,
                        z: 9 ** 9
                    })
                    .text("")
                    .textColor('white')
                    .textFont({
                        size: '12px',
                        lineHeight: "20px"
                    })
                    .textAlign("center"));


        } else if (Number(world_unit.ut) === WUT_CITY_LVL_1) {

            world_unit.CityFlagEntite =
                Crafty.e('2D, Canvas, flag_over_city, SpriteAnimation, worldEnt')
                .reel("city_flag", 650, flag_array)
                .animate("city_flag", -1)
                .attr({
                    x: x + 36,
                    y: y + 35,
                    z: z + 10,
                    coord_x: world_unit.x,
                    coord_y: world_unit.y
                })
                .attach(Crafty.e('2D, Canvas, Text, stroke')
                    .attr({
                        x: x + 34,
                        y: y + 48,
                        w: 35,
                        h: 20,
                        avoidCss3dTransforms: true,
                        z: 9e15
                    })
                    .text("")
                    .textColor('white')
                    .textFont({
                        size: '12px',
                        lineHeight: "20px"
                    })
                    .textAlign("center"));

        } else if (Number(world_unit.ut) === WUT_CITY_LVL_2) {

            world_unit.CityFlagEntite =
                Crafty.e('2D, Canvas, flag_over_city, SpriteAnimation, worldEnt')
                .reel("city_flag", 650, flag_array)
                .animate("city_flag", -1)
                .attr({
                    x: x + 36,
                    y: y + 35,
                    z: z + 10,
                    coord_x: world_unit.x,
                    coord_y: world_unit.y
                })
                .attach(Crafty.e('2D, Canvas, Text, stroke')
                    .attr({
                        x: x + 34,
                        y: y + 48,
                        w: 35,
                        h: 20,
                        avoidCss3dTransforms: true,
                        z: 9e29
                    })
                    .text("")
                    .textColor('white')
                    .textFont({
                        size: '12px',
                        lineHeight: "20px"
                    })
                    .textAlign("center"));

        } else if (Number(world_unit.ut) === WUT_CITY_LVL_3) {

            world_unit.CityFlagEntite =
                Crafty.e('2D, Canvas, flag_over_city, SpriteAnimation, worldEnt')
                .reel("city_flag", 650, flag_array)
                .animate("city_flag", -1)
                .attr({
                    x: x + 30,
                    y: y + 30,
                    z: z + 10,
                    coord_x: world_unit.x,
                    coord_y: world_unit.y
                })
                .attach(Crafty.e('2D, Canvas, Text, stroke, worldEnt')
                    .attr({
                        x: x + 34,
                        y: y + 60,
                        w: 35,
                        h: 20,
                        avoidCss3dTransforms: true,
                        z: 9e29
                    })
                    .text("" + world_unit.CityFlag)
                    .textColor('white')
                    .textFont({
                        size: '12px',
                        lineHeight: "20px"
                    })
                    .textAlign("center"));

        } else {
        }
    });


};

Animation.currentUnitArrow = {
    arrow: null,
    tween: null,
    x: 0,
    y: 0,
    z: 0
};

Animation.currentUnitArrow.add = function() {
    if (Animation.currentUnitArrow.tween) {
        try { Animation.currentUnitArrow.tween.remove(); } catch(e) {}
        Animation.currentUnitArrow.tween = null;
    }
    if (Animation.currentUnitArrow.arrow && typeof Animation.currentUnitArrow.arrow.destroy === "function") {
        try { Animation.currentUnitArrow.arrow.destroy(); } catch(e) {}
    }
    Animation.currentUnitArrow.arrow = null;
    if (Caesar.GE.WorldScene && Caesar.GE.WorldScene.add) {
        Animation.currentUnitArrow.arrow = Caesar.GE.WorldScene.add.image(0, 0, "arrow").setDepth(0).setVisible(false);
    }
};

Animation.currentUnitArrow.hide = function() {
    if (Animation.currentUnitArrow.tween) {
        try { Animation.currentUnitArrow.tween.remove(); } catch(e) {}
        Animation.currentUnitArrow.tween = null;
    }
    if (Animation.currentUnitArrow.arrow && typeof Animation.currentUnitArrow.arrow.setVisible === "function") {
        Animation.currentUnitArrow.arrow.setVisible(false);
    }
};

Animation.currentUnitArrow.put = function(x, y) {
    if (!Animation.currentUnitArrow.arrow || !Animation.currentUnitArrow.arrow.scene || typeof Animation.currentUnitArrow.arrow.setVisible !== "function") {
        Animation.currentUnitArrow.add();
    }
    if (!Animation.currentUnitArrow.arrow) return;

    Animation.currentUnitArrow.x = Caesar.World.Map.posX(x, y) + 50;
    Animation.currentUnitArrow.y = Caesar.World.Map.posY(x, y) + 5;
    Animation.currentUnitArrow.z = Caesar.World.Map.posZ(x, y) + 1;
    Animation.currentUnitArrow.arrow.setVisible(true);
    Animation.currentUnitArrow.arrow.setPosition(Animation.currentUnitArrow.x, Animation.currentUnitArrow.y);
    Animation.currentUnitArrow.arrow.setDepth(Animation.currentUnitArrow.z);

    if (Animation.currentUnitArrow.tween) {
        try { Animation.currentUnitArrow.tween.remove(); } catch(e) {}
        Animation.currentUnitArrow.tween = null;
    }

    if (Caesar.GE.WorldScene && Caesar.GE.WorldScene.tweens) {
        Animation.currentUnitArrow.tween = Caesar.GE.WorldScene.tweens.add({
            targets: Animation.currentUnitArrow.arrow,
            x: Animation.currentUnitArrow.arrow.x,
            y: Animation.currentUnitArrow.arrow.y + 30,
            ease: 'Linear',
            repeat: -1,
            duration: 1000,
            yoyo: true
        });
    }
};

