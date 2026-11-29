Caesar.World.WorldMapIcon.Rad = 70;

Caesar.World.WorldMapIcon.MapIcon = {
    AttackOnlyUnit: [{
            Deg: -90,
            Icon: "MapIconAttack",
            Task: Caesar.BaseData.BattelTasks.BATTEL_TASK_CONQUER,
            YOffset: 0
        },
        {
            Deg: 90,
            Icon: "MapIconArena",
            Task: Caesar.BaseData.BattelTasks.BATTEL_TASK_OPEN_BATTEL_FIELD,
            YOffset: -15
        },
        {
            Deg: 90,
            Icon: "Text",
            Id: "Title",
            YOffset: -15
        },
        {
            Deg: -90,
            Icon: "Text",
            Id: "Coord",
            YOffset: 40
        },
        {
            Deg: -90,
            Icon: "Text",
            Id: "CoordBg",
            YOffset: 38
        }
    ],
    BarrayAttack: [{
            Deg: -15,
            Icon: "MapIconRainForce",
            Task: Caesar.BaseData.BattelTasks.BATTEL_TASK_SUPPORT,
            YOffset: 0
        },
        {
            Deg: -65,
            Icon: "MapIconSpy",
            Task: Caesar.BaseData.BattelTasks.BATTEL_TASK_SPY,
            YOffset: 0
        },
        {
            Deg: -115,
            Icon: "MapIconOccupy",
            Task: Caesar.BaseData.BattelTasks.BATTEL_TASK_DOMINATE,
            YOffset: 0
        },
        {
            Deg: -165,
            Icon: "MapIconAttack",
            Task: Caesar.BaseData.BattelTasks.BATTEL_TASK_CONQUER,
            YOffset: 0
        },
        {
            Deg: 90,
            Icon: "MapIconArena",
            Task: Caesar.BaseData.BattelTasks.BATTEL_TASK_OPEN_BATTEL_FIELD,
            YOffset: -15
        },
        {
            Deg: 90,
            Icon: "Text",
            Id: "Title",
            YOffset: -15
        },
        {
            Deg: -90,
            Icon: "Text",
            Id: "Coord",
            YOffset: 40
        },
        {
            Deg: -90,
            Icon: "Text",
            Id: "CoordBg",
            YOffset: 38
        }
    ],
    CityAttack: [{
            Deg: 10,
            Icon: "MapIconTransPort",
            Task: Caesar.BaseData.BattelTasks.BATTEL_TASK_SUPPLY,
            YOffset: 0
        },
        {
            Deg: -40,
            Icon: "MapIconRainForce",
            Task: Caesar.BaseData.BattelTasks.BATTEL_TASK_SUPPORT,
            YOffset: 0
        },
        {
            Deg: -90,
            Icon: "MapIconSpy",
            Task: Caesar.BaseData.BattelTasks.BATTEL_TASK_SPY,
            YOffset: 0
        },
        {
            Deg: -140,
            Icon: "MapIconOccupy",
            Task: Caesar.BaseData.BattelTasks.BATTEL_TASK_DOMINATE,
            YOffset: 0
        },
        {
            Deg: -190,
            Icon: "MapIconAttack",
            Task: Caesar.BaseData.BattelTasks.BATTEL_TASK_CONQUER,
            YOffset: 0
        },
        {
            Deg: 90,
            Icon: "MapIconArena",
            Task: Caesar.BaseData.BattelTasks.BATTEL_TASK_OPEN_BATTEL_FIELD,
            YOffset: -15
        },
        {
            Deg: 90,
            Icon: "Text",
            Id: "Title",
            YOffset: -15
        },
        {
            Deg: -90,
            Icon: "Text",
            Id: "Coord",
            YOffset: 40
        },
        {
            Deg: -90,
            Icon: "Text",
            Id: "CoordBg",
            YOffset: 38
        }
    ],
    MyCity: [{
            Deg: -45,
            Icon: "MapIconTransPort",
            Task: Caesar.BaseData.BattelTasks.BATTEL_TASK_SUPPLY,
            YOffset: 0
        },
        {
            Deg: -90,
            Icon: "MapIconRainForce",
            Task: Caesar.BaseData.BattelTasks.BATTEL_TASK_HERO_TRANS,
            YOffset: 0
        },
        {
            Deg: -135,
            Icon: "MapIconEnter",
            Task: Caesar.BaseData.BattelTasks.BATTEL_TASK_ENTER_CITY,
            YOffset: 0
        },
        {
            Deg: 90,
            Icon: "MapIconArena",
            Task: Caesar.BaseData.BattelTasks.BATTEL_TASK_OPEN_BATTEL_FIELD,
            YOffset: -15
        },
        {
            Deg: 90,
            Icon: "Text",
            Id: "Title",
            YOffset: -15
        },
        {
            Deg: -90,
            Icon: "Text",
            Id: "Coord",
            YOffset: 40
        },
        {
            Deg: -90,
            Icon: "Text",
            Id: "CoordBg",
            YOffset: 38
        }
    ]
};




Caesar.World.WorldMapIcon.getIconList = function(xCoord, yCoord) {

    var Unit = WorldUnit.getWorldUnit(Caesar.World.Map.realCoord(xCoord), Caesar.World.Map.realCoord(yCoord));

    if (
        WorldUnit.isArena(Unit.ut) ||
        WorldUnit.isArmyCapital(Unit.ut) || WorldUnit.isAsianSquads(Unit.ut) ||
        WorldUnit.isCamp(Unit.ut) || WorldUnit.isCarthagianArmies(Unit.ut) ||
        WorldUnit.isSeaCity(Unit.ut) || WorldUnit.isQueenCity(Unit.ut) ||
        WorldUnit.isRepelCastle(Unit.ut) || WorldUnit.isThiefs(Unit.ut) ||
        WorldUnit.isGang(Unit.ut) || WorldUnit.isMugger(Unit.ut) ||
        WorldUnit.isStatueWar(Unit.ut) || WorldUnit.isStatueWalf(Unit.ut)
    )
        return Caesar.World.WorldMapIcon.MapIcon.AttackOnlyUnit;
    if (WorldUnit.isBarrary(Unit.ut))
        return Caesar.World.WorldMapIcon.MapIcon.BarrayAttack;
    if (WorldUnit.isCity(Unit.ut))
        return Caesar.World.WorldMapIcon.MapIcon.CityAttack;

    return Caesar.World.WorldMapIcon.MapIcon.AttackOnlyUnit;
};

Caesar.World.WorldMapIcon.IconClicked = function(xCoord, yCoord, BattelTask) {
    Caesar.World.WorldMapIcon.Clicked(Caesar.World.Map.realCoord(xCoord), Caesar.World.Map.realCoord(yCoord), BattelTask);
};



Caesar.World.WorldMapIcon.showWorldUnitIcons = function(xCoord, yCoord) {

    this.removeWorldUnitIcons();
    var x = Caesar.World.Map.posX(xCoord, yCoord) + 64;
    var y = Caesar.World.Map.posY(xCoord, yCoord) + 80;
    var z = Caesar.World.Map.posZ(xCoord, yCoord) + 15;

    var IconList = Caesar.World.WorldMapIcon.getIconList(xCoord, yCoord);
    var xPos, yPos;

    //var Icon = {0: "MapIconAttack", "1": "MapIconOccupy", "2": "MapIconRainForce", "3": "MapIconSpy", "4": "MapIconTransPort", "5": "MapIconEnter", "5": "MapIconEnter", "6": "MapIconArena"};

    for (var iii in IconList) {
        xPos = Math.cos(Phaser.Math.DegToRad(IconList[iii].Deg));
        yPos = Math.sin(Phaser.Math.DegToRad(IconList[iii].Deg));
        if (IconList[iii].Icon == "Text") {
            if (IconList[iii].Id == "Title") {
                Caesar.GE.WorldScene.WorldUnitIcons[iii] = Caesar.GE.WorldScene.add.text(0, 0, "أرض المعركة", {
                    fixedHeight: 20,
                    fontStyle: "bold",
                    fontSize: 14,
                    stroke: '#000000',
                    strokeThickness: 3
                }).setDepth(z + 10).setOrigin(0.5, 0.5);
            } else if (IconList[iii].Id == "Coord") {
                Caesar.GE.WorldScene.WorldUnitIcons[iii] = Caesar.GE.WorldScene.add.text(0, 0, `${xCoord}  ${yCoord}`, {
                    fixedHeight: 20,
                    fontStyle: "bold",
                    fontSize: 14,
                    stroke: '#000000',
                    strokeThickness: 3
                }).setDepth(z + 10).setOrigin(0.5, 0.5);
            } else if (IconList[iii].Id == "CoordBg") {
                Caesar.GE.WorldScene.WorldUnitIcons[iii] = Caesar.GE.WorldScene.add.image(x + 20 * xPos, y + 20 * yPos, "CoordHolder").setDepth(z + 9).setScale(0.8, 0.6)
            }


        } else {
            Caesar.GE.WorldScene.WorldUnitIcons[iii] = Caesar.GE.WorldScene.add.image(x + 20 * xPos, y + 20 * yPos, IconList[iii].Icon).setDepth(z + 10)
                .setInteractive()
                .on("click", function(Obj) {
                    Caesar.World.WorldMapIcon.IconClicked(Obj.data.get("xCoord"), Obj.data.get("yCoord"), Obj.data.get("BattelTask"));
                });
            Caesar.GE.WorldScene.WorldUnitIcons[iii].setDataEnabled();
            Caesar.GE.WorldScene.WorldUnitIcons[iii].data.set('BattelTask', IconList[iii].Task);
            Caesar.GE.WorldScene.WorldUnitIcons[iii].data.set('xCoord', Caesar.World.Map.realCoord(xCoord));
            Caesar.GE.WorldScene.WorldUnitIcons[iii].data.set('yCoord', Caesar.World.Map.realCoord(yCoord));
        }

    }

    this.tweenWorldUnitIcons(x, y, IconList);

    Caesar.GE.WorldScene.CircleUnitIcon = Caesar.GE.WorldScene.add.circle(x, y, Caesar.World.WorldMapIcon.Rad).setStrokeStyle(4, 0x000000)
        .setDepth(z + 9)
        .setInteractive(new Phaser.Geom.Circle(70, 70, Caesar.World.WorldMapIcon.Rad + 10), Phaser.Geom.Circle.Contains)
        .on("pointerover", function(P, X, Y, E) {
            E.stopPropagation();
        })
        .on("pointerdown", function(P, X, Y, E) {
            Caesar.World.WorldMapIcon.removeWorldUnitIcons();
        });
    Caesar.GE.WorldScene.CircleUnitIcon.canClickThrough = true;
    Caesar.GE.WorldScene.tweens.add({
        targets: Caesar.GE.WorldScene.CircleUnitIcon,
        scale: {
            from: 0.75,
            to: 1
        },
        ease: 'Cubic', // 'Cubic', 'Elastic', 'Bounce', 'Back'
        duration: 600
    });
};

Caesar.World.WorldMapIcon.removeWorldUnitIcons = function() {

    for (var ii in Caesar.GE.WorldScene.WorldUnitIcons) {
        if (Caesar.GE.WorldScene.WorldUnitIcons[ii])
            Caesar.GE.WorldScene.WorldUnitIcons[ii].destroy();
    }
    if (Caesar.GE.WorldScene.Tween)
        Caesar.GE.WorldScene.Tween.remove();
    if (Caesar.GE.WorldScene.CircleUnitIcon)
        Caesar.GE.WorldScene.CircleUnitIcon.destroy();
};


Caesar.World.WorldMapIcon.removeUnitCoords = function() {
    var coords = Caesar.GE && Caesar.GE.WorldScene && Caesar.GE.WorldScene.UnitCoords;
    if (!coords)
        return;
    if (coords.Bg && coords.Bg.scene)
        coords.Bg.setVisible(false);
    if (coords.Text && coords.Text.scene)
        coords.Text.setVisible(false);
};
Caesar.World.WorldMapIcon.showUnitCoords = function(xCoord, yCoord) {
    var scene = Caesar.GE && Caesar.GE.WorldScene;
    if (!scene || !scene.add)
        return;

    var x = Caesar.World.Map.posX(xCoord, yCoord) + 64;
    var y = Caesar.World.Map.posY(xCoord, yCoord) + 80;
    var z = Caesar.World.Map.posZ(xCoord, yCoord) + 15;
    var label = xCoord + "  " + yCoord;
    var coords = scene.UnitCoords;

    if (!coords || !coords.Text || !coords.Text.scene || !coords.Bg || !coords.Bg.scene) {
        coords = {
            Text: scene.add.text(x, y, label, {
                fixedHeight: 20,
                fontStyle: "bold",
                fontSize: 14,
                stroke: '#000000',
                strokeThickness: 3
            }).setDepth(z + 10).setOrigin(0.5, 0.5),
            Bg: scene.add.image(x, y, "CoordHolder").setDepth(z + 9).setScale(0.8, 0.6),
            lastLabel: label
        };
        scene.UnitCoords = coords;
        return;
    }

    coords.Bg.setPosition(x, y).setDepth(z + 9).setVisible(true);
    coords.Text.setPosition(x, y).setDepth(z + 10).setVisible(true);
    if (coords.lastLabel !== label) {
        coords.lastLabel = label;
        coords.Text.setText(label);
    }
};

Caesar.World.WorldMapIcon.tweenWorldUnitIcons = function(x, y, IconList) {
    var Rad = 70;
    var xPos, yPos;
    Caesar.GE.WorldScene.Tween = Caesar.GE.WorldScene.tweens.add({
        targets: Object.values(Caesar.GE.WorldScene.WorldUnitIcons),
        x: {
            getStart: function(target, key, value, targetIndex, totalTargets, tween) {
                if (!IconList[targetIndex]) {
                    return 0;
                }


                return x + 52.5 * Math.cos(Phaser.Math.DegToRad(IconList[targetIndex].Deg));
            },
            getEnd: function(target, key, value, targetIndex, totalTargets, tween) {
                if (!IconList[targetIndex]) {
                    return 0;
                }
                return x + Rad * Math.cos(Phaser.Math.DegToRad(IconList[targetIndex].Deg));
            }
        },
        y: {
            getStart: function(target, key, value, targetIndex, totalTargets, tween) {
                if (!IconList[targetIndex]) {
                    return 0;
                }
                return y + 52.5 * Math.sin(Phaser.Math.DegToRad(IconList[targetIndex].Deg));
            },
            getEnd: function(target, key, value, targetIndex, totalTargets, tween) {
                if (!IconList[targetIndex]) {
                    return 0;
                }
                return y + Rad * Math.sin(Phaser.Math.DegToRad(IconList[targetIndex].Deg)) + IconList[targetIndex].YOffset;
            }
        },
        ease: 'Cubic', // 'Cubic', 'Elastic', 'Bounce', 'Back'
        duration: 600
    });

};
/* global WorldUnit */

