var game;
var speedMult = 0.7;
var friction = 0.99;


Caesar.GE.CITY_BG_BOUNDS = {
    left: -275.81,
    top: -203.23,
    width: 1548.39,
    height: 870.97
};

Caesar.GE.CCityScene = new Phaser.Class({
    Extends: Phaser.Scene,
    initialize: function() {
        Phaser.Scene.call(this, {
            "key": "City"
        });
        Caesar.GE.CityScene = this;
    },
    init: function() {},
    preload: function() {},
    create: function() {

        this.events.on('transitionstart', function(fromScene, duration) {});
        var floor_width = 1000;
        var floor_height = 400;
        var bgBounds = Caesar.GE.CITY_BG_BOUNDS || { left: -275.81, top: -203.23, width: 1548.39, height: 870.97 };
        var bgLeft = bgBounds.left;
        var bgTop = bgBounds.top;
        var bgWidth = bgBounds.width;
        var bgHeight = bgBounds.height;
        var bgRight = bgLeft + bgWidth;
        var bgBottom = bgTop + bgHeight;
        var bgCenterX = bgLeft + (bgWidth * 0.5);
        var bgCenterY = bgTop + (bgHeight * 0.5);
        this.ConstructingHammer = null;
        this.currentHoverPlace = null;
        this.currentHoverSlot = null;

        this.input.mousePointer.motionFactor = 0.5;
        this.input.pointer1.motionFactor = 0.5;

        var cam = this.cameras.main;
        var scaleManager = this.scale;
        var minCityZoom = 1;
        var clampCityCamera = function(overrideW, overrideH) {
            var z = cam.zoom || minCityZoom;
            var winW = overrideW || cam.width || window.innerWidth;
            var winH = overrideH || cam.height || window.innerHeight;
            var halfW = winW * 0.5;
            var halfH = winH * 0.5;
            var visibleW = winW / z;
            var visibleH = winH / z;
            var menuWorldOffset = 42 / z;
            var vertOffset = 21 / z;
            // Phaser 3 Camera zoom pivots around (width * 0.5, height * 0.5), so scrollX = midX - (width * 0.5)
            // Strictly clamp within extended 16:9 countryside bounds [bgLeft..bgRight] x [bgTop - menuWorldOffset..bgBottom]
            if (visibleW >= bgWidth) {
                cam.scrollX = bgCenterX - halfW;
            } else {
                var minMidX = bgLeft + (visibleW * 0.5);
                var maxMidX = bgRight - (visibleW * 0.5);
                cam.scrollX = Phaser.Math.Clamp(cam.scrollX + halfW, minMidX, maxMidX) - halfW;
            }
            var minMidY = bgTop + (visibleH * 0.5) - menuWorldOffset;
            var maxMidY = bgBottom - (visibleH * 0.5);
            if (minMidY >= maxMidY) {
                cam.scrollY = bgCenterY - vertOffset - halfH;
            } else {
                cam.scrollY = Phaser.Math.Clamp(cam.scrollY + halfH, minMidY, maxMidY) - halfH;
            }
        };
        var cityScene = this;
        var centerCityCam = function(gameSize, force) {
            if (!force && Caesar.GE && typeof Caesar.GE.isSceneSleeping === "function" && Caesar.GE.isSceneSleeping(cityScene)) {
                return;
            }
            var winW = (gameSize && gameSize.width) || cam.width || window.innerWidth;
            var winH = (gameSize && gameSize.height) || cam.height || window.innerHeight;
            Caesar.MAX_SCREEN_WIDTH = winW;
            Caesar.MAX_SCREEN_HEIGHT = winH;
            // Cover extended 16:9 scenic world bounds so buildings match World Map scale with zero cropped slots or borders
            var zoomX = winW / bgWidth;
            var zoomY = Math.max(0.75, (winH - 42) / bgHeight);
            minCityZoom = Math.max(zoomX, zoomY, 0.90) * 1.24;
            cam.setZoom(minCityZoom);
            var vertOffset = 21 / minCityZoom;
            cam.centerOn(floor_width / 2, (bgCenterY + 24) - vertOffset);
            clampCityCamera(winW, winH);
        };
        centerCityCam(null, true);
        var onCityWake = function() {
            cityScene.isMapDraging = false;
            if (cityScene.ConstructingHammer && typeof cityScene.ConstructingHammer.setVisible === "function") {
                cityScene.ConstructingHammer.setVisible(false);
            }
            cityScene.ConstructingHammerPlace = null;
            cityScene.currentHoverPlace = null;
            cityScene.currentHoverSlot = null;
            centerCityCam(null, true);
            var curCityId = Number(Caesar.CurrentCity && Caesar.CurrentCity.City ? Caesar.CurrentCity.City.id_city : 0);
            if (Caesar.GE.CityDirty || Caesar.GE.LastCityIdRendered !== curCityId) {
                fillCityWithBuilding();
            }
        };
        scaleManager.on('resize', centerCityCam);
        this.events.on('wake', onCityWake);
        this.events.once('shutdown', function() {
            scaleManager.off('resize', centerCityCam);
            cityScene.events.off('wake', onCityWake);
        });


        var cityLvl = Number(Caesar.CurrentCity && Caesar.CurrentCity.City ? Caesar.CurrentCity.City.lvl : 0);
        var bgKey = "city_floor";
        if (cityLvl > 2) bgKey = "town_bg_3";
        else if (cityLvl > 1) bgKey = "town_bg_2";
        else if (cityLvl > 0) bgKey = "town_bg_1";
        var texMgr = this.textures || (Caesar.GE.Game && Caesar.GE.Game.textures);
        var initialKey = (!texMgr || typeof texMgr.exists !== "function" || texMgr.exists(bgKey)) ? bgKey : "__DEFAULT";
        this.cityBackground = this.add.image(bgLeft, bgTop, initialKey).setOrigin(0, 0).setDepth(0).setDisplaySize(bgWidth, bgHeight);
        if (initialKey !== bgKey && typeof Caesar.GE.ensureCityBackground === "function") {
            Caesar.GE.ensureCityBackground(bgKey, function(loadedKey) {
                var activeLvl = Number(Caesar.CurrentCity && Caesar.CurrentCity.City ? Caesar.CurrentCity.City.lvl : 0);
                var activeKey = typeof Caesar.GE.CITY_BG_KEY_FOR_LVL === "function" ? Caesar.GE.CITY_BG_KEY_FOR_LVL(activeLvl) : loadedKey;
                if (loadedKey && loadedKey === activeKey && cityScene.cityBackground && cityScene.cityBackground.scene && cityScene.cityBackground.scene.sys && typeof cityScene.cityBackground.setTexture === "function") {
                    cityScene.cityBackground.setTexture(loadedKey).setPosition(bgLeft, bgTop).setDisplaySize(bgWidth, bgHeight);
                }
            });
        }

        Caesar.GE.ConfigCityAnims();
        fillCityWithBuilding();

        var This = this;
        var downObj;
        this.isMapDraging = false;
        this.input.on('pointerdown', function() {
            This.isMapDraging = false;
        });
        this.input.on('pointerup', function() {
            This.isMapDraging = false;
            downObj = null;
        });
        this.input.on('gameobjectdown', function(p, obj, E) {
            if (This.isMapDraging)
                return;
            downObj = obj;
            E.stopPropagation();
        });
        this.input.on('gameobjectup', function(P, Obj, E) {
            var pressedObj = downObj;
            downObj = null;
            var dx = (P && P.downX !== undefined) ? (P.x - P.downX) : 0;
            var dy = (P && P.downY !== undefined) ? (P.y - P.downY) : 0;
            var dragged = This.isMapDraging || (dx * dx + dy * dy) > 36;
            if (dragged || P.downElement !== Caesar.GE.Game.canvas || P.getDuration() > 400 || Obj !== pressedObj) {
                This.isMapDraging = false;
                return;
            }
            Obj.emit("click", Obj, P, E);
            E.stopPropagation();
        });

        var hideHoverHammer = function() {
            if (This.ConstructingHammer && typeof This.ConstructingHammer.setVisible === "function") {
                This.ConstructingHammer.setVisible(false);
            }
            This.ConstructingHammerPlace = null;
            This.currentHoverPlace = null;
            This.currentHoverSlot = null;
        };

        this.input.on('gameobjectover', function(Pointer, GameObject, Event) {
            if (Pointer.isDown)
                return;
            if (Caesar.GE && typeof Caesar.GE.isModalBlockingCityInput === "function" && Caesar.GE.isModalBlockingCityInput(false))
                return;

            var BuildingPlace = (GameObject && GameObject.data && typeof GameObject.data.get === "function")
                ? GameObject.data.get("BuildingPlace")
                : (GameObject ? GameObject.BuildingPlace : null);
            if (!BuildingPlace)
                return;

            var bType = (Caesar.City.getCity().BuildingType && Caesar.City.getCity().BuildingType[BuildingPlace] !== undefined)
                ? Number(Caesar.City.getCity().BuildingType[BuildingPlace])
                : 0;

            if (!bType || bType == BUILDING_TYPS.SPACE) {
                if (This.currentHoverPlace === BuildingPlace && This.ConstructingHammer && This.ConstructingHammer.visible)
                    return;

                This.currentHoverPlace = BuildingPlace;
                This.currentHoverSlot = GameObject;
                This.ConstructingHammerPlace = BuildingPlace;

                if (!This.ConstructingHammer || !This.ConstructingHammer.scene) {
                    This.ConstructingHammer = This.add.image(GameObject.x, GameObject.y - 32, "ConstructingHammer")
                        .setDepth(Math.floor(GameObject.y) + 35)
                        .setOrigin(0, 0)
                        .setInteractive({ useHandCursor: true });

                    This.ConstructingHammer.on(Phaser.Input.Events.GAMEOBJECT_POINTER_UP, function(p, x_pos, y_pos, event) {
                        if (Caesar.GE && typeof Caesar.GE.isModalBlockingCityInput === "function" && Caesar.GE.isModalBlockingCityInput(false)) return;
                        if (p && p.event && p.event.target && p.event.target.tagName !== "CANVAS") return;
                        if (event && event.stopPropagation) event.stopPropagation();
                        if (This.ConstructingHammerPlace) {
                            buildingClick(This.ConstructingHammerPlace);
                        }
                    });
                } else {
                    This.ConstructingHammer.setPosition(GameObject.x, GameObject.y - 32)
                        .setDepth(Math.floor(GameObject.y) + 35)
                        .setVisible(true);
                }
            }
        });

        this.input.on('gameobjectout', function(Pointer, GameObject, Event) {
            var place = (GameObject && GameObject.data && typeof GameObject.data.get === "function")
                ? GameObject.data.get("BuildingPlace")
                : (GameObject ? GameObject.BuildingPlace : null);

            if (place && place === This.currentHoverPlace && GameObject !== This.ConstructingHammer) {
                var px = Pointer.worldX !== undefined ? Pointer.worldX : Pointer.x;
                var py = Pointer.worldY !== undefined ? Pointer.worldY : Pointer.y;
                var gx = GameObject.x;
                var gy = GameObject.y;
                if (px >= gx && px <= gx + 128 && py >= gy - 32 && py <= gy + 64) {
                    return;
                }
                hideHoverHammer();
            }
        });

        this.input.on('pointermove', function(p) {
            if (!p.isDown) {
                if (This.currentHoverSlot && This.ConstructingHammer && This.ConstructingHammer.visible) {
                    var px = p.worldX !== undefined ? p.worldX : p.x;
                    var py = p.worldY !== undefined ? p.worldY : p.y;
                    var gx = This.currentHoverSlot.x;
                    var gy = This.currentHoverSlot.y;
                    if (px < gx - 8 || px > gx + 136 || py < gy - 38 || py > gy + 70) {
                        hideHoverHammer();
                    }
                }
                return;
            }
            var curW = cam.width || window.innerWidth;
            var curH = cam.height || window.innerHeight;
            var curZoom = cam.zoom || minCityZoom;
            var canPanCity = curZoom > minCityZoom + 0.01 || (curW / curZoom) < bgWidth - 1 || (curH / curZoom) < bgHeight - 1;
            if (canPanCity && p.downElement === Caesar.GE.Game.canvas) {
                var moveDx = (p.downX !== undefined) ? (p.x - p.downX) : 0;
                var moveDy = (p.downY !== undefined) ? (p.y - p.downY) : 0;
                if (!This.isMapDraging && (moveDx * moveDx + moveDy * moveDy) <= 36) {
                    return;
                }
                This.isMapDraging = true;
                cam.scrollX -= (p.x - p.prevPosition.x) / curZoom;
                cam.scrollY -= (p.y - p.prevPosition.y) / curZoom;
                clampCityCamera();
            }
        });

        this.input.on('wheel', function(pointer, gameObjects, deltaX, deltaY, deltaZ) {
            var maxCityZoom = Math.max(minCityZoom * 2.2, 2.8);
            var nextZoom = Phaser.Math.Clamp(cam.zoom + (deltaY < 0 ? 0.08 : -0.08), minCityZoom, maxCityZoom);
            cam.setZoom(nextZoom);
            clampCityCamera();
        });
    }
});


Caesar.GE.CWorldScene = new Phaser.Class({
    Extends: Phaser.Scene,
    initialize: function() {
        Phaser.Scene.call(this, {
            "key": "World"
        });
        Caesar.GE.WorldScene = this;
    },
    init: function() {},
    preload: function() {},
    create: function() {

        var worldScene = this;
        Caesar.GE.ConfigAnims();
        var cam = this.cameras.main;
        var worldScaleManager = this.scale;
        var onWorldResize = function(gameSize, force) {
            if (!force && Caesar.GE && typeof Caesar.GE.isSceneSleeping === "function" && Caesar.GE.isSceneSleeping(worldScene)) {
                return;
            }
            var nextW = (gameSize && gameSize.width) || cam.width || window.innerWidth;
            var nextH = (gameSize && gameSize.height) || cam.height || window.innerHeight;
            Caesar.MAX_SCREEN_WIDTH = nextW;
            Caesar.MAX_SCREEN_HEIGHT = nextH;
            if (Caesar.World && Caesar.World.Map && typeof Caesar.World.Map.Scroll === "function") {
                Caesar.World.Map.Scroll(true);
            }
        };
        var onWorldWake = function() {
            worldScene.isMapDraging = false;
            var nextW = (cam && cam.width) || window.innerWidth;
            var nextH = (cam && cam.height) || window.innerHeight;
            Caesar.MAX_SCREEN_WIDTH = nextW;
            Caesar.MAX_SCREEN_HEIGHT = nextH;
            var curCity = Caesar.CurrentCity && Caesar.CurrentCity.City ? Caesar.CurrentCity.City : null;
            if (curCity) {
                var inputX = parseInt($("#x_coord-input input").val(), 10);
                var inputY = parseInt($("#y_coord-input input").val(), 10);
                var isPanning = !!(cam.panEffect && cam.panEffect.isRunning);
                var isNavigatingElsewhere = isPanning || (!isNaN(inputX) && !isNaN(inputY) && (inputX !== Number(curCity.x) || inputY !== Number(curCity.y)));
                if (!isNavigatingElsewhere) {
                    cam.scrollX = Caesar.World.Map.posX(curCity.x, curCity.y) - Caesar.MAX_SCREEN_WIDTH / 2 + 64;
                    cam.scrollY = Caesar.World.Map.posY(Number(curCity.x), Number(curCity.y)) - Caesar.MAX_SCREEN_HEIGHT / 2 + 128;
                    if (typeof Animation !== "undefined" && Animation.currentUnitArrow && typeof Animation.currentUnitArrow.put === "function") {
                        Animation.currentUnitArrow.put(curCity.x, curCity.y);
                    }
                }
            }
            if (Caesar.World && Caesar.World.Map && typeof Caesar.World.Map.Scroll === "function") {
                Caesar.World.Map.Scroll(false);
            }
            if (Caesar.World && Caesar.World.MapBattel && typeof Caesar.World.MapBattel.AddBattels === "function") {
                Caesar.World.MapBattel.AddBattels();
            }
            if (Caesar.World && Caesar.World.Map && Caesar.World.Map._dirtyFlags) {
                Caesar.World.Map.RefreshWorld();
            }
        };
        worldScaleManager.on('resize', onWorldResize);
        this.events.on('wake', onWorldWake);
        this.events.once('shutdown', function() {
            worldScaleManager.off('resize', onWorldResize);
            worldScene.events.off('wake', onWorldWake);
        });
        cam.scrollX = Caesar.World.Map.posX(Caesar.CurrentCity.City.x, Caesar.CurrentCity.City.y) - Caesar.MAX_SCREEN_WIDTH / 2 + 64;
        cam.scrollY = Caesar.World.Map.posY(Number(Caesar.CurrentCity.City.x), Number(Caesar.CurrentCity.City.y)) - Caesar.MAX_SCREEN_HEIGHT / 2 + 128;
        Animation.currentUnitArrow.add();
        if (Caesar.CurrentCity && Caesar.CurrentCity.City) {
            Animation.currentUnitArrow.put(Caesar.CurrentCity.City.x, Caesar.CurrentCity.City.y);
            $("#x_coord-input input").val(Caesar.CurrentCity.City.x);
            $("#y_coord-input input").val(Caesar.CurrentCity.City.y);
        }
        cam.on("camerapancomplete", function() {

            Caesar.World.MapBattel.AddBattels();
            Caesar.World.Map.RefreshWorld();
        });

        Caesar.World.Map.Scroll(true);
        Caesar.World.Map.RefreshWorld();

        var This = this;
        var downObj;
        this.isMapDraging = false;

        this.input.on('gameobjectdown', function(p, obj, E) {
            if (this.isMapDraging)
                return;
            downObj = obj;
            E.stopPropagation();

        });
        this.input.on('gameobjectup', function(P, Obj, E) {

            if (P.downElement !== Caesar.GE.Game.canvas || P.getDuration() > 250)
                return;
            Obj.emit("click", Obj, P, E);
            E.stopPropagation();
        });


        this.input.on('pointerdown', Caesar.World.Map.mouseDownFn);
        this.input.on('pointerup', Caesar.World.Map.mouseUpFn);
        this.input.on('pointermove', Caesar.World.Map.mouseMoveFn);
        this.UnitFloor = this.add.image(0, 0, "unit_floor").setOrigin(0, 0).setDepth(0);
        this.UnitFloor.ignoreDestroy = true;
        this.WorldUnitIcons = {};

        this.time.delayedCall(1000, function() {
            Caesar.World.MapBattel.AddBattels();
        });
        this.cursors = {
            left: this.input.keyboard.addKey('left'),
            right: this.input.keyboard.addKey('right'),
            up: this.input.keyboard.addKey('up'),
            down: this.input.keyboard.addKey('down')
        };
        this.KeySpeed = 4;
        this.input.keyboard.on('keyup', function(eventName, event) {
            This.KeySpeed = 4;
            This.time.delayedCall(500, function() {
                This.isMapDraging = false;
            });

        });
    },
    update: function(time, delta) {

        for (var iii in Caesar.World.MapBattel.BattelList) {
            let OneBattel = Caesar.World.MapBattel.BattelList[iii];

            if (OneBattel && OneBattel.Line)
                OneBattel.Line.tilePositionX -= 0.25;
        }

        if (this.cursors.up.isDown) {
            this.isMapDraging = true;
            this.cameras.main.scrollY -= this.KeySpeed;
            this.KeySpeed = Math.min(this.KeySpeed + 0.5, 20);
            if (time % 5 == 0)
                Caesar.World.Map.Scroll(true);
            if (time % 10 == 0)
                Caesar.World.Map.clear();
            if (time % 20 == 0)
                Caesar.World.MapBattel.AddBattels();


        } else if (this.cursors.down.isDown) {
            this.isMapDraging = true;
            this.cameras.main.scrollY += this.KeySpeed;
            this.KeySpeed = Math.min(this.KeySpeed + 0.5, 20);
            if (time % 5 == 0)
                Caesar.World.Map.Scroll(true);
            if (time % 10 == 0)
                Caesar.World.Map.clear();
            if (time % 20 == 0)
                Caesar.World.MapBattel.AddBattels();

        }

        if (this.cursors.left.isDown) {
            this.isMapDraging = true;
            this.cameras.main.scrollX -= this.KeySpeed;
            this.KeySpeed = Math.min(this.KeySpeed + 0.5, 20);
            if (time % 5 == 0)
                Caesar.World.Map.Scroll(true);
            if (time % 10 == 0)
                Caesar.World.Map.clear();
            if (time % 20 == 0)
                Caesar.World.MapBattel.AddBattels();

        } else if (this.cursors.right.isDown) {
            this.isMapDraging = true;
            this.cameras.main.scrollX += this.KeySpeed;
            this.KeySpeed = Math.min(this.KeySpeed + 0.5, 20);
            if (time % 5 == 0)
                Caesar.World.Map.Scroll(true);
            if (time % 10 == 0)
                Caesar.World.Map.clear();
            if (time % 20 == 0)
                Caesar.World.MapBattel.AddBattels();
        }


    }
});



Caesar.GE.syncGameScale = function() {
    var gw = document.getElementById("GameWindow");
    var nextW = (gw && gw.clientWidth) || window.innerWidth;
    var nextH = (gw && gw.clientHeight) || window.innerHeight;
    Caesar.MAX_SCREEN_WIDTH = nextW;
    Caesar.MAX_SCREEN_HEIGHT = nextH;
    if (Caesar.GE && Caesar.GE.Game && Caesar.GE.Game.scale) {
        if (typeof Caesar.GE.Game.scale.getParentBounds === "function") {
            Caesar.GE.Game.scale.getParentBounds();
        }
        Caesar.GE.Game.scale.resize(nextW, nextH);
    }
};

Caesar.GE.isSceneSleeping = function(scene) {
    return !!(scene && scene.sys && typeof scene.sys.isSleeping === "function" && scene.sys.isSleeping());
};

Caesar.GE.switchSceneView = function(fromKey, toKey) {
    var game = Caesar.GE && Caesar.GE.Game;
    var mgr = game && game.scene;
    if (!mgr) {
        return;
    }
    var fromScene = mgr.getScene(fromKey);
    if (fromScene && fromScene.scene && typeof fromScene.scene.switch === "function" && mgr.isProcessing) {
        fromScene.scene.switch(toKey);
        return;
    }
    if (typeof mgr.switch === "function") {
        mgr.switch(fromKey, toKey);
    } else if (fromScene && fromScene.scene && typeof fromScene.scene.switch === "function") {
        fromScene.scene.switch(toKey);
    }
};

Caesar.GE.isModalBlockingCityInput = function(allowBuildingDialog) {
    if (typeof document === "undefined") {
        return false;
    }
    var isShown = function(el) {
        return !!(el && el.isConnected !== false && (!el.style || el.style.display !== "none") && !el.hidden);
    };
    var dlg = document.getElementById("dialg_box");
    if (isShown(dlg) && (!allowBuildingDialog || !dlg.classList || !dlg.classList.contains("for_building"))) {
        return true;
    }
    if (isShown(document.getElementById("Box-mid"))) {
        return true;
    }
    if (isShown(document.getElementById("alert_container"))) {
        return true;
    }
    if (isShown(document.getElementById("luck-wheel-over-lay"))) {
        return true;
    }
    var overlays = document.getElementsByClassName("modal-overlay");
    for (var i = 0; i < overlays.length; i++) {
        if (isShown(overlays[i])) {
            return true;
        }
    }
    return false;
};

$(document).ready(function() {
    var containerEl = document.getElementById("GameWindow");
    var initW = (containerEl && containerEl.clientWidth) || window.innerWidth;
    var initH = (containerEl && containerEl.clientHeight) || window.innerHeight;
    Caesar.MAX_SCREEN_WIDTH = initW;
    Caesar.MAX_SCREEN_HEIGHT = initH;

    const phaserConfig = {
        type: Phaser.AUTO,
        parent: "GameWindow",
        width: initW,
        height: initH,
        backgroundColor: "#0e0a07",
        scale: {
            mode: Phaser.Scale.RESIZE,
            autoCenter: Phaser.Scale.NO_CENTER
        },
        render: {
            antialias: true,
            pixelArt: false,
            roundPixels: false,
            mipmapFilter: "LINEAR_MIPMAP_LINEAR"
        },
        loader: {
            maxParallelDownloads: 8
        },
        scene: [Caesar.GE.CLoadingScene, Caesar.GE.CCityScene, Caesar.GE.CWorldScene],
        audio: {
            noAudio: true
        },
        fps: {
            min: 10,
            target: 20
        }
    };

    Caesar.GE.Game = new Phaser.Game(phaserConfig);
    var glPipelines = Caesar.GE.Game && Caesar.GE.Game.renderer && Caesar.GE.Game.renderer.pipelines && Caesar.GE.Game.renderer.pipelines.classes;
    var pipelineConst = typeof Phaser !== "undefined" && Phaser.Renderer && Phaser.Renderer.WebGL && Phaser.Renderer.WebGL.Pipelines;
    if (glPipelines && pipelineConst && typeof glPipelines.delete === "function") {
        glPipelines.delete(pipelineConst.LIGHT_PIPELINE);
        glPipelines.delete(pipelineConst.POINTLIGHT_PIPELINE);
        glPipelines.delete(pipelineConst.ROPE_PIPELINE);
    }
    window.addEventListener("resize", Caesar.GE.syncGameScale);
});

