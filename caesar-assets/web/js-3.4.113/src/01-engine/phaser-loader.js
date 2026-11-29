Caesar.GE.LPreLoad = function() {

    Caesar.GE.LoadingScene.load.image('worldFloor', BASE_ASSET_BATH + 'images/world/worldFloor.jpg');
    Caesar.GE.LoadingScene.load.image('city_0', BASE_ASSET_BATH + 'images/world/city_0.png');
    Caesar.GE.LoadingScene.load.image('city_1', BASE_ASSET_BATH + 'images/world/city_1.png');
    Caesar.GE.LoadingScene.load.image('city_2', BASE_ASSET_BATH + 'images/world/city_2.png');
    Caesar.GE.LoadingScene.load.image('city_3', BASE_ASSET_BATH + 'images/world/city_3.png');
    Caesar.GE.LoadingScene.load.image('city_4', BASE_ASSET_BATH + 'images/world/city_4.png');
    Caesar.GE.LoadingScene.load.image('d_1', BASE_ASSET_BATH + 'images/world/wild/d_1.png');
    Caesar.GE.LoadingScene.load.image('d_2', BASE_ASSET_BATH + 'images/world/wild/d_2.png');
    Caesar.GE.LoadingScene.load.image('d_3', BASE_ASSET_BATH + 'images/world/wild/d_3.png');
    Caesar.GE.LoadingScene.load.image('d_4', BASE_ASSET_BATH + 'images/world/wild/d_4.png');
    Caesar.GE.LoadingScene.load.image('d_5', BASE_ASSET_BATH + 'images/world/wild/d_5.png');
    Caesar.GE.LoadingScene.load.image('d_6', BASE_ASSET_BATH + 'images/world/wild/d_6.png');
    Caesar.GE.LoadingScene.load.image('d_7', BASE_ASSET_BATH + 'images/world/wild/d_7.png');
    Caesar.GE.LoadingScene.load.image('d_8', BASE_ASSET_BATH + 'images/world/wild/d_8.png');
    Caesar.GE.LoadingScene.load.image('d_9', BASE_ASSET_BATH + 'images/world/wild/d_9.png');
    Caesar.GE.LoadingScene.load.image('d_10', BASE_ASSET_BATH + 'images/world/wild/d_10.png');
    Caesar.GE.LoadingScene.load.image('m_1', BASE_ASSET_BATH + 'images/world/wild/m_1.png');
    Caesar.GE.LoadingScene.load.image('m_2', BASE_ASSET_BATH + 'images/world/wild/m_2.png');
    Caesar.GE.LoadingScene.load.image('m_3', BASE_ASSET_BATH + 'images/world/wild/m_3.png');
    Caesar.GE.LoadingScene.load.image('m_4', BASE_ASSET_BATH + 'images/world/wild/m_4.png');
    Caesar.GE.LoadingScene.load.image('m_5', BASE_ASSET_BATH + 'images/world/wild/m_5.png');
    Caesar.GE.LoadingScene.load.image('m_6', BASE_ASSET_BATH + 'images/world/wild/m_6.png');
    Caesar.GE.LoadingScene.load.image('m_7', BASE_ASSET_BATH + 'images/world/wild/m_7.png');
    Caesar.GE.LoadingScene.load.image('m_8', BASE_ASSET_BATH + 'images/world/wild/m_8.png');
    Caesar.GE.LoadingScene.load.image('m_9', BASE_ASSET_BATH + 'images/world/wild/m_9.png');
    Caesar.GE.LoadingScene.load.image('m_10', BASE_ASSET_BATH + 'images/world/wild/m_10.png');
    Caesar.GE.LoadingScene.load.image('w_1', BASE_ASSET_BATH + 'images/world/wild/w_1.png');
    Caesar.GE.LoadingScene.load.image('w_2', BASE_ASSET_BATH + 'images/world/wild/w_2.png');
    Caesar.GE.LoadingScene.load.image('w_3', BASE_ASSET_BATH + 'images/world/wild/w_3.png');
    Caesar.GE.LoadingScene.load.image('w_4', BASE_ASSET_BATH + 'images/world/wild/w_4.png');
    Caesar.GE.LoadingScene.load.image('w_5', BASE_ASSET_BATH + 'images/world/wild/w_5.png');
    Caesar.GE.LoadingScene.load.image('w_6', BASE_ASSET_BATH + 'images/world/wild/w_6.png');
    Caesar.GE.LoadingScene.load.image('w_7', BASE_ASSET_BATH + 'images/world/wild/w_7.png');
    Caesar.GE.LoadingScene.load.image('w_8', BASE_ASSET_BATH + 'images/world/wild/w_8.png');
    Caesar.GE.LoadingScene.load.image('w_9', BASE_ASSET_BATH + 'images/world/wild/w_9.png');
    Caesar.GE.LoadingScene.load.image('w_10', BASE_ASSET_BATH + 'images/world/wild/w_10.png');
    Caesar.GE.LoadingScene.load.spritesheet('f_1', BASE_ASSET_BATH + 'images/world/wild/f_1.png', {
        frameWidth: 128,
        frameHeight: 128
    });
    Caesar.GE.LoadingScene.load.spritesheet('f_2', BASE_ASSET_BATH + 'images/world/wild/f_2.png', {
        frameWidth: 128,
        frameHeight: 128
    });
    Caesar.GE.LoadingScene.load.spritesheet('f_3', BASE_ASSET_BATH + 'images/world/wild/f_3.png', {
        frameWidth: 128,
        frameHeight: 128
    });
    Caesar.GE.LoadingScene.load.spritesheet('flagOverCity', BASE_ASSET_BATH + 'images/animation/flags.png', {
        frameWidth: 34,
        frameHeight: 24
    });
    [
        ['flag_england', 'Britons'],
        ['flag_france', 'Gauls'],
        ['flag_germany', 'Germans'],
        ['flag_magul', 'Huns'],
        ['flag_macdoni', 'Macedon'],
        ['flag_roma', 'Rome'],
        ['flag_spain', 'Spain'],
        ['flag_cartaga', 'Carthage'],
        ['flag_egypt', 'Egypt'],
        ['flag_greek', 'Parthia']
    ].forEach(function(flag) {
        Caesar.GE.LoadingScene.load.image(flag[0], BASE_ASSET_BATH + 'images/items/' + flag[1] + '.jpg');
    });
    Caesar.GE.LoadingScene.load.image('arrow', BASE_ASSET_BATH + 'images/animation/currentUnit.png');
    Caesar.GE.LoadingScene.load.image('godGateBtn', BASE_ASSET_BATH + 'images/godGate/godGate.png');
    Caesar.GE.LoadingScene.load.image('fireBtn', BASE_ASSET_BATH + 'images/animation/fireBtn.png');
    Caesar.GE.LoadingScene.load.image('mnawrat', BASE_ASSET_BATH + 'images/world/30.png');
    Caesar.GE.LoadingScene.load.image('front_squad', BASE_ASSET_BATH + 'images/world/front_squad.png');
    Caesar.GE.LoadingScene.load.image('front_band', BASE_ASSET_BATH + 'images/world/front_band.png');
    Caesar.GE.LoadingScene.load.image('front_squadron', BASE_ASSET_BATH + 'images/world/front_squadron.png');
    Caesar.GE.LoadingScene.load.image('front_division', BASE_ASSET_BATH + 'images/world/snap-shot/front_division.png');
    Caesar.GE.LoadingScene.load.image('armed_light_squad', BASE_ASSET_BATH + 'images/world/snap-shot/armed_light_squad.png');
    Caesar.GE.LoadingScene.load.image('armed_light_band', BASE_ASSET_BATH + 'images/world/snap-shot/armed_light_band.png');
    Caesar.GE.LoadingScene.load.image('armed_light_squadron', BASE_ASSET_BATH + 'images/world/armed_light_squadron.png');
    Caesar.GE.LoadingScene.load.image('armed_light_division', BASE_ASSET_BATH + 'images/world/snap-shot/armed_light_division.png');
    Caesar.GE.LoadingScene.load.image('armed_heavy_squad', BASE_ASSET_BATH + 'images/world/snap-shot/armed_heavy_squad.png');
    Caesar.GE.LoadingScene.load.image('armed_heavy_band', BASE_ASSET_BATH + 'images/world/snap-shot/armed_heavy_band.png');
    Caesar.GE.LoadingScene.load.image('armed_heavy_squadron', BASE_ASSET_BATH + 'images/world/snap-shot/armed_heavy_squadron.png');
    Caesar.GE.LoadingScene.load.image('armed_heavy_division', BASE_ASSET_BATH + 'images/world/armed_heavy_division.png');
    Caesar.GE.LoadingScene.load.image('guard_squad', BASE_ASSET_BATH + 'images/world/snap-shot/guard_squad.png');
    Caesar.GE.LoadingScene.load.image('guard_band', BASE_ASSET_BATH + 'images/world/snap-shot/guard_band.png');
    Caesar.GE.LoadingScene.load.image('guard_squadron', BASE_ASSET_BATH + 'images/world/snap-shot/guard_squadron.png');
    Caesar.GE.LoadingScene.load.image('guard_division', BASE_ASSET_BATH + 'images/world/snap-shot/guard_division.png');
    Caesar.GE.LoadingScene.load.image('brave_thunder', BASE_ASSET_BATH + 'images/world/brave_thunder.png');
    Caesar.GE.LoadingScene.load.image('gang', BASE_ASSET_BATH + 'images/world/gang.png');
    Caesar.GE.LoadingScene.load.image('mugger', BASE_ASSET_BATH + 'images/world/mugger.png');
    Caesar.GE.LoadingScene.load.image('thief', BASE_ASSET_BATH + 'images/world/thief.png');
    Caesar.GE.LoadingScene.load.image('carthage_gang', BASE_ASSET_BATH + 'images/world/carthage/gang.png');
    Caesar.GE.LoadingScene.load.image('carthage_teams', BASE_ASSET_BATH + 'images/world/carthage/teams.png');
    Caesar.GE.LoadingScene.load.image('carthage_rebels', BASE_ASSET_BATH + 'images/world/carthage/rebels.png');
    Caesar.GE.LoadingScene.load.image('carthage_forces', BASE_ASSET_BATH + 'images/world/carthage/forces.png');
    Caesar.GE.LoadingScene.load.image('carthage_capital', BASE_ASSET_BATH + 'images/world/carthage/capital.png');
    Caesar.GE.LoadingScene.load.image('army_capital', BASE_ASSET_BATH + 'images/world/army-capital.png');
    Caesar.GE.LoadingScene.load.image('queenCity_1', BASE_ASSET_BATH + 'images/world/queenCity_1.png');
    Caesar.GE.LoadingScene.load.image('queenCity_2', BASE_ASSET_BATH + 'images/world/queenCity_2.png');
    Caesar.GE.LoadingScene.load.image('queenCity_3', BASE_ASSET_BATH + 'images/world/queenCity_3.png');
    Caesar.GE.LoadingScene.load.image('repleCastle_1', BASE_ASSET_BATH + 'images/world/repleCastle_1.png');
    Caesar.GE.LoadingScene.load.image('repleCastle_2', BASE_ASSET_BATH + 'images/world/repleCastle_2.png');
    Caesar.GE.LoadingScene.load.image('repleCastle_3', BASE_ASSET_BATH + 'images/world/repleCastle_3.png');
    Caesar.GE.LoadingScene.load.image('wolfStatue', BASE_ASSET_BATH + 'images/world/wolf.png');
    Caesar.GE.LoadingScene.load.image('arena', BASE_ASSET_BATH + 'images/world/snap-shot/arena.png');
    Caesar.GE.LoadingScene.load.image('seaCity_1', BASE_ASSET_BATH + 'images/world/snap-shot/seaCity_1.png');
    Caesar.GE.LoadingScene.load.image('seaCity_2', BASE_ASSET_BATH + 'images/world/snap-shot/seaCity_2.png');
    Caesar.GE.LoadingScene.load.image('seaCity_3', BASE_ASSET_BATH + 'images/world/snap-shot/seaCity_3.png');
    Caesar.GE.LoadingScene.load.image('seaCity_4', BASE_ASSET_BATH + 'images/world/snap-shot/seaCity_4.png');
    Caesar.GE.LoadingScene.load.image('seaCity_5', BASE_ASSET_BATH + 'images/world/seaCity_5.png');
    Caesar.GE.LoadingScene.load.image('seaCity_6', BASE_ASSET_BATH + 'images/world/seaCity_6.png');
    Caesar.GE.LoadingScene.load.image('challangeFieldPlayer', BASE_ASSET_BATH + 'images/world/challangeFieldPlayer.png');
    Caesar.GE.LoadingScene.load.image('challangeFieldGuild', BASE_ASSET_BATH + 'images/world/challangeFieldGuild.png');
    Caesar.GE.LoadingScene.load.image('challangeFieldTeam', BASE_ASSET_BATH + 'images/world/challangeFieldTeam.png');
    Caesar.GE.LoadingScene.load.image('challangeFieldServer', BASE_ASSET_BATH + 'images/world/challangeFieldServer.png');
    Caesar.GE.LoadingScene.load.image('fightChallangePlayer', BASE_ASSET_BATH + 'images/world/fightChallangePlayer.png');
    Caesar.GE.LoadingScene.load.image('fightChallangeGuild', BASE_ASSET_BATH + 'images/world/fightChallangeGuild.png');
    Caesar.GE.LoadingScene.load.image('fightChallangeTeam', BASE_ASSET_BATH + 'images/world/fightChallangeTeam.png');
    Caesar.GE.LoadingScene.load.image('fightChallangeServer', BASE_ASSET_BATH + 'images/world/fightChallangeServer.png');
    Caesar.GE.LoadingScene.load.image('city_shield', BASE_ASSET_BATH + 'images/world/city_shield.png');
    Caesar.GE.LoadingScene.load.image('palace', BASE_ASSET_BATH + 'images/city/palace.png');
    Caesar.GE.LoadingScene.load.image('wall_0', BASE_ASSET_BATH + 'images/city/wall_0_.png');
    Caesar.GE.LoadingScene.load.image('wall_1', BASE_ASSET_BATH + 'images/city/wall_1_.png');
    Caesar.GE.LoadingScene.load.image('wall_2', BASE_ASSET_BATH + 'images/city/wall_2_.png');
    Caesar.GE.LoadingScene.load.image('wall_3', BASE_ASSET_BATH + 'images/city/wall_3_.png');
    Caesar.GE.LoadingScene.load.image('wall_4', BASE_ASSET_BATH + 'images/city/wall_4_.png');
    Caesar.GE.LoadingScene.load.image('market', BASE_ASSET_BATH + 'images/city/_market.png');
    Caesar.GE.LoadingScene.load.image('farm', BASE_ASSET_BATH + 'images/city/_farm.png');
    Caesar.GE.LoadingScene.load.image('mine', BASE_ASSET_BATH + 'images/city/_mine.png');
    Caesar.GE.LoadingScene.load.image('stone', BASE_ASSET_BATH + 'images/city/_mahger.png');
    Caesar.GE.LoadingScene.load.image('wood', BASE_ASSET_BATH + 'images/city/_wood_maker.png');
    Caesar.GE.LoadingScene.load.image('B1', BASE_ASSET_BATH + 'images/city/_B1.png');
    Caesar.GE.LoadingScene.load.image('B2', BASE_ASSET_BATH + 'images/city/_B2.png');
    Caesar.GE.LoadingScene.load.image('B3', BASE_ASSET_BATH + 'images/city/_B3.png');
    Caesar.GE.LoadingScene.load.image('B4', BASE_ASSET_BATH + 'images/city/_B4.png');
    Caesar.GE.LoadingScene.load.image('B5', BASE_ASSET_BATH + 'images/city/_B5.png');
    Caesar.GE.LoadingScene.load.image('B6', BASE_ASSET_BATH + 'images/city/_B6.png');
    Caesar.GE.LoadingScene.load.image('B7', BASE_ASSET_BATH + 'images/city/_B7.png');
    Caesar.GE.LoadingScene.load.image('B8', BASE_ASSET_BATH + 'images/city/_B8.png');
    Caesar.GE.LoadingScene.load.image('B9', BASE_ASSET_BATH + 'images/city/_B9.png');
    Caesar.GE.LoadingScene.load.image('B10', BASE_ASSET_BATH + 'images/city/_B10.png');
    Caesar.GE.LoadingScene.load.image('B11', BASE_ASSET_BATH + 'images/city/_B11.png');
    Caesar.GE.LoadingScene.load.image('no_building', BASE_ASSET_BATH + 'images/city/no_building.png');


    Caesar.GE.LoadingScene.load.image('fountain', BASE_ASSET_BATH + 'images/animation/fountain.png');
    Caesar.GE.LoadingScene.load.image('ani_wood_maker', BASE_ASSET_BATH + 'images/animation/wood_maker.png');
    Caesar.GE.LoadingScene.load.image('ani_wood_man', BASE_ASSET_BATH + 'images/animation/wood_man.png');
    Caesar.GE.LoadingScene.load.image('mine_man', BASE_ASSET_BATH + 'images/animation/mine_man.png');
    Caesar.GE.LoadingScene.load.image('stone_man', BASE_ASSET_BATH + 'images/animation/stone_man.png');
    Caesar.GE.LoadingScene.load.image('stone_carry', BASE_ASSET_BATH + 'images/animation/stone_carry.png');
    Caesar.GE.LoadingScene.load.image('no_carry', BASE_ASSET_BATH + 'images/animation/no_carry.png');
    Caesar.GE.LoadingScene.load.spritesheet('WorldUnitFire', BASE_ASSET_BATH + 'images/animation/attack_fire.png', {
        frameWidth: 42,
        frameHeight: 63
    });

    Caesar.GE.LoadingScene.load.image('cloud', BASE_ASSET_BATH + 'images/animation/cloud.png');
    Caesar.GE.LoadingScene.load.image('unit_floor', BASE_ASSET_BATH + 'images/world/unit_floor.png');
    Caesar.GE.LoadingScene.load.image('building_lvl_lable_1', BASE_ASSET_BATH + 'images/background/lable_1.png');
    Caesar.GE.LoadingScene.load.image('building_lvl_lable_2', BASE_ASSET_BATH + 'images/background/lable_2.png');
    Caesar.GE.LoadingScene.load.image('building_lvl_lable_4', BASE_ASSET_BATH + 'images/panner/study_lvl_h.png');
    Caesar.GE.LoadingScene.load.image('building_lvl_lable_5', BASE_ASSET_BATH + 'images/background/lable_5.png');
    Caesar.GE.LoadingScene.load.image('building_level_badge', BASE_ASSET_BATH + 'images/city/building_levelBg.png');

    Caesar.GE.LoadingScene.load.image('MapIconAttack', BASE_ASSET_BATH + 'images/world/WorldFloorIcon/Attack.png');
    Caesar.GE.LoadingScene.load.image('MapIconOccupy', BASE_ASSET_BATH + 'images/world/WorldFloorIcon/Occupy.png');
    Caesar.GE.LoadingScene.load.image('MapIconRainForce', BASE_ASSET_BATH + 'images/world/WorldFloorIcon/RainForce.png');
    Caesar.GE.LoadingScene.load.image('MapIconSpy', BASE_ASSET_BATH + 'images/world/WorldFloorIcon/Spy.png');
    Caesar.GE.LoadingScene.load.image('MapIconTransPort', BASE_ASSET_BATH + 'images/world/WorldFloorIcon/TransPort.png');
    Caesar.GE.LoadingScene.load.image('MapIconEnter', BASE_ASSET_BATH + 'images/world/WorldFloorIcon/Enter.png');
    Caesar.GE.LoadingScene.load.image('MapIconArena', BASE_ASSET_BATH + 'images/world/WorldFloorIcon/BattelField.png');
    Caesar.GE.LoadingScene.load.image('CoordHolder', BASE_ASSET_BATH + 'images/world/WorldFloorIcon/CoordHolder.png');
    Caesar.GE.LoadingScene.load.image('DashedLineRed', BASE_ASSET_BATH + 'images/world/DashedLine/DashedLineRed.png');
    Caesar.GE.LoadingScene.load.image('DashedLineGreen', BASE_ASSET_BATH + 'images/world/DashedLine/DashedLineGreen.png');
    Caesar.GE.LoadingScene.load.image('DashedLineLGreen', BASE_ASSET_BATH + 'images/world/DashedLine/DashedLineLGreen.png');
    Caesar.GE.LoadingScene.load.image('DashedLineBlue', BASE_ASSET_BATH + 'images/world/DashedLine/DashedLineBlue.png');
    Caesar.GE.LoadingScene.load.image('DashedLineGray', BASE_ASSET_BATH + 'images/world/DashedLine/DashedLineGray.png');


    Caesar.GE.LoadingScene.load.image('goSourceA', BASE_ASSET_BATH + 'images/world/DashedLine/goSourceA.png');
    Caesar.GE.LoadingScene.load.image('goSourceH', BASE_ASSET_BATH + 'images/world/DashedLine/goSourceH.png');
    Caesar.GE.LoadingScene.load.image('goSourceD', BASE_ASSET_BATH + 'images/world/DashedLine/goSourceD.png');
    Caesar.GE.LoadingScene.load.image('goSourceN', BASE_ASSET_BATH + 'images/world/DashedLine/goSourceN.png');


    Caesar.GE.LoadingScene.load.image('SFaceA1', BASE_ASSET_BATH + 'images/hero/faceA1.png');

    Caesar.GE.LoadingScene.load.spritesheet('FarmLabor', BASE_ASSET_BATH + 'images/animation/City/FarmLabor.png', {
        frameWidth: 42,
        frameHeight: 42
    });
    Caesar.GE.LoadingScene.load.spritesheet('FarmLaborCarryR', BASE_ASSET_BATH + 'images/animation/City/FarmLaborCarryR.png', {
        frameWidth: 42,
        frameHeight: 42
    });
    Caesar.GE.LoadingScene.load.spritesheet('FarmLaborCarryD', BASE_ASSET_BATH + 'images/animation/City/FarmLaborCarryD.png', {
        frameWidth: 42,
        frameHeight: 42
    });


    Caesar.GE.LoadingScene.load.spritesheet('StoneLabor', BASE_ASSET_BATH + 'images/animation/City/StoneLabor.png', {
        frameWidth: 42,
        frameHeight: 42
    });
    Caesar.GE.LoadingScene.load.spritesheet('StoneLaborCarryL', BASE_ASSET_BATH + 'images/animation/City/StoneLaborCarryL.png', {
        frameWidth: 42,
        frameHeight: 42
    });
    Caesar.GE.LoadingScene.load.spritesheet('StoneLaborCarryD', BASE_ASSET_BATH + 'images/animation/City/StoneLaborCarryD.png', {
        frameWidth: 42,
        frameHeight: 42
    });

    Caesar.GE.LoadingScene.load.spritesheet('IronLabor', BASE_ASSET_BATH + 'images/animation/City/IronLabor.png', {
        frameWidth: 42,
        frameHeight: 42
    });
    Caesar.GE.LoadingScene.load.spritesheet('WoodLabor', BASE_ASSET_BATH + 'images/animation/City/WoodLabor.png', {
        frameWidth: 42,
        frameHeight: 42
    });
    Caesar.GE.LoadingScene.load.spritesheet('WoodTool', BASE_ASSET_BATH + 'images/animation/City/WoodTool.png', {
        frameWidth: 65,
        frameHeight: 46
    });

    Caesar.GE.LoadingScene.load.spritesheet('Horse', BASE_ASSET_BATH + 'images/animation/City/Horse.png', {
        frameWidth: 34,
        frameHeight: 20
    });
    Caesar.GE.LoadingScene.load.spritesheet('Fountain', BASE_ASSET_BATH + 'images/animation/City/Fountain.png', {
        frameWidth: 40,
        frameHeight: 32
    });
    Caesar.GE.LoadingScene.load.spritesheet('Woman', BASE_ASSET_BATH + 'images/animation/City/Woman.png', {
        frameWidth: 28,
        frameHeight: 28
    });

    Caesar.GE.LoadingScene.load.spritesheet('noCarryWorkerD', BASE_ASSET_BATH + 'images/animation/City/noCarryWorkerD.png', {
        frameWidth: 42,
        frameHeight: 42
    });
    Caesar.GE.LoadingScene.load.spritesheet('noCarryWorkerR', BASE_ASSET_BATH + 'images/animation/City/noCarryWorkerR.png', {
        frameWidth: 42,
        frameHeight: 42
    });
    Caesar.GE.LoadingScene.load.spritesheet('noCarryWorkerL', BASE_ASSET_BATH + 'images/animation/City/noCarryWorkerL.png', {
        frameWidth: 42,
        frameHeight: 42
    });
    Caesar.GE.LoadingScene.load.spritesheet('noCarryWorkerUL', BASE_ASSET_BATH + 'images/animation/City/noCarryWorkerUL.png', {
        frameWidth: 42,
        frameHeight: 42
    });
    Caesar.GE.LoadingScene.load.spritesheet('WoodLaborCarryL', BASE_ASSET_BATH + 'images/animation/City/WoodLaborCarryL.png', {
        frameWidth: 42,
        frameHeight: 42
    });
    Caesar.GE.LoadingScene.load.spritesheet('WoodLaborCarryUL', BASE_ASSET_BATH + 'images/animation/City/WoodLaborCarryUL.png', {
        frameWidth: 42,
        frameHeight: 42
    });
    Caesar.GE.LoadingScene.load.spritesheet('IronLaborCarryDL', BASE_ASSET_BATH + 'images/animation/City/IronLaborCarryDL.png', {
        frameWidth: 42,
        frameHeight: 42
    });
    Caesar.GE.LoadingScene.load.spritesheet('IronLaborCarryUL', BASE_ASSET_BATH + 'images/animation/City/IronLaborCarryUL.png', {
        frameWidth: 42,
        frameHeight: 42
    });
    Caesar.GE.LoadingScene.load.spritesheet('PenstockWater', BASE_ASSET_BATH + 'images/animation/City/PenstockWater.png', {
        frameWidth: 23,
        frameHeight: 30
    });
    Caesar.GE.LoadingScene.load.spritesheet('HouseSmoke', BASE_ASSET_BATH + 'images/animation/City/HouseSmoke.png', {
        frameWidth: 33,
        frameHeight: 41
    });
    Caesar.GE.LoadingScene.load.spritesheet('MineSmoke', BASE_ASSET_BATH + 'images/animation/City/MineSmoke.png', {
        frameWidth: 25,
        frameHeight: 39
    });
    Caesar.GE.LoadingScene.load.spritesheet('TempleFlame', BASE_ASSET_BATH + 'images/animation/City/TempleFlame.png', {
        frameWidth: 12,
        frameHeight: 16
    });
    Caesar.GE.LoadingScene.load.spritesheet('WorkshopElevator', BASE_ASSET_BATH + 'images/animation/City/WorkshopElevator.png', {
        frameWidth: 26,
        frameHeight: 47
    });
    Caesar.GE.LoadingScene.load.spritesheet('PiazzaFlag', BASE_ASSET_BATH + 'images/animation/City/PiazzaFlag.png', {
        frameWidth: 48,
        frameHeight: 24
    });
    Caesar.GE.LoadingScene.load.spritesheet('DakFlag', BASE_ASSET_BATH + 'images/animation/City/DakFlag.png', {
        frameWidth: 12,
        frameHeight: 9
    });

    Caesar.GE.LoadingScene.load.spritesheet('UpgradingHammer', BASE_ASSET_BATH + 'images/animation/City/UpgradingHammer.png', {
        frameWidth: 161,
        frameHeight: 120
    });

    Caesar.GE.LoadingScene.load.spritesheet('UpgradingLaborL', BASE_ASSET_BATH + 'images/animation/City/UpgradingLaborL.png', {
        frameWidth: 42,
        frameHeight: 42
    });
    Caesar.GE.LoadingScene.load.spritesheet('UpgradingLaborR', BASE_ASSET_BATH + 'images/animation/City/UpgradingLaborR.png', {
        frameWidth: 42,
        frameHeight: 42
    });
    Caesar.GE.LoadingScene.load.image('UpgradingFenceU', BASE_ASSET_BATH + 'images/animation/City/UpgradingFenceU.png');
    Caesar.GE.LoadingScene.load.image('UpgradingFenceD', BASE_ASSET_BATH + 'images/animation/City/UpgradingFenceD.png');
    Caesar.GE.LoadingScene.load.image('UpgradingSupportsU', BASE_ASSET_BATH + 'images/animation/City/UpgradingSupportsU.png');
    Caesar.GE.LoadingScene.load.image('UpgradingSupportsD', BASE_ASSET_BATH + 'images/animation/City/UpgradingSupportsD.png');
    Caesar.GE.LoadingScene.load.image('UpgradingPalaceSupU', BASE_ASSET_BATH + 'images/animation/City/UpgradingPalaceSupU.png');
    Caesar.GE.LoadingScene.load.image('UpgradingPalaceSupD', BASE_ASSET_BATH + 'images/animation/City/UpgradingPalaceSupD.png');
    Caesar.GE.LoadingScene.load.image('ConstructingHammer', BASE_ASSET_BATH + 'images/city/ConstructingHammer.png');

};

Caesar.GE.ConfigCityAnims = function() {


    var Scene = Caesar.GE.CityScene;
    if (typeof Scene.anims.exists !== 'function' || !Scene.anims.exists('FarmLabor.A')) {
        Scene.anims.create({
        key: 'FarmLabor.A',
        frames: Scene.anims.generateFrameNumbers('FarmLabor'),
        frameRate: 6,
        repeat: -1
    });
    Scene.anims.create({
        key: 'FarmLaborCarryR.A',
        frames: Scene.anims.generateFrameNumbers('FarmLaborCarryR'),
        frameRate: 6,
        repeat: -1
    });
    Scene.anims.create({
        key: 'FarmLaborCarryD.A',
        frames: Scene.anims.generateFrameNumbers('FarmLaborCarryD'),
        frameRate: 6,
        repeat: -1
    });

    Scene.anims.create({
        key: 'noCarryWorkerD.A',
        frames: Scene.anims.generateFrameNumbers('noCarryWorkerD'),
        frameRate: 6,
        repeat: -1
    });
    Scene.anims.create({
        key: 'noCarryWorkerR.A',
        frames: Scene.anims.generateFrameNumbers('noCarryWorkerR'),
        frameRate: 6,
        repeat: -1
    });
    Scene.anims.create({
        key: 'noCarryWorkerL.A',
        frames: Scene.anims.generateFrameNumbers('noCarryWorkerL'),
        frameRate: 6,
        repeat: -1
    });
    Scene.anims.create({
        key: 'noCarryWorkerUL.A',
        frames: Scene.anims.generateFrameNumbers('noCarryWorkerUL'),
        frameRate: 6,
        repeat: -1
    });

    Scene.anims.create({
        key: 'StoneLabor.A',
        frames: Scene.anims.generateFrameNumbers('StoneLabor'),
        frameRate: 6,
        repeat: -1
    });
    Scene.anims.create({
        key: 'StoneLaborCarryL.A',
        frames: Scene.anims.generateFrameNumbers('StoneLaborCarryL'),
        frameRate: 6,
        repeat: -1
    });
    Scene.anims.create({
        key: 'StoneLaborCarryD.A',
        frames: Scene.anims.generateFrameNumbers('StoneLaborCarryD'),
        frameRate: 6,
        repeat: -1
    });

    Scene.anims.create({
        key: 'IronLabor.A',
        frames: Scene.anims.generateFrameNumbers('IronLabor'),
        frameRate: 6,
        repeat: -1
    });
    Scene.anims.create({
        key: 'IronLaborCarryDL.A',
        frames: Scene.anims.generateFrameNumbers('IronLaborCarryDL'),
        frameRate: 6,
        repeat: -1
    });
    Scene.anims.create({
        key: 'IronLaborCarryUL.A',
        frames: Scene.anims.generateFrameNumbers('IronLaborCarryUL'),
        frameRate: 6,
        repeat: -1
    });
    Scene.anims.create({
        key: 'WoodLabor.A',
        frames: Scene.anims.generateFrameNumbers('WoodLabor'),
        frameRate: 6,
        repeat: -1
    });
    Scene.anims.create({
        key: 'WoodLaborCarryL.A',
        frames: Scene.anims.generateFrameNumbers('WoodLaborCarryL'),
        frameRate: 6,
        repeat: -1
    });
    Scene.anims.create({
        key: 'WoodLaborCarryUL.A',
        frames: Scene.anims.generateFrameNumbers('WoodLaborCarryUL'),
        frameRate: 6,
        repeat: -1
    });
    Scene.anims.create({
        key: 'WoodTool.A',
        frames: Scene.anims.generateFrameNumbers('WoodTool'),
        frameRate: 6,
        repeat: -1
    });

    Scene.anims.create({
        key: 'PenstockWater.A',
        frames: Scene.anims.generateFrameNumbers('PenstockWater'),
        frameRate: 6,
        repeat: -1
    });
    Scene.anims.create({
        key: 'HouseSmoke.A',
        frames: Scene.anims.generateFrameNumbers('HouseSmoke'),
        frameRate: 7,
        repeat: 1
    });
    Scene.anims.create({
        key: 'MineSmoke.A',
        frames: Scene.anims.generateFrameNumbers('MineSmoke'),
        frameRate: 7,
        repeat: -1
    });
    Scene.anims.create({
        key: 'TempleFlame.A',
        frames: Scene.anims.generateFrameNumbers('TempleFlame'),
        frameRate: 8,
        repeat: -1
    });
    Scene.anims.create({
        key: 'WorkshopElevator.A',
        frames: Scene.anims.generateFrameNumbers('WorkshopElevator'),
        frameRate: 5,
        repeat: -1
    });
    Scene.anims.create({
        key: 'PiazzaFlag.A',
        frames: Scene.anims.generateFrameNumbers('PiazzaFlag'),
        frameRate: 6,
        repeat: -1
    });
    Scene.anims.create({
        key: 'DakFlag.A',
        frames: Scene.anims.generateFrameNumbers('DakFlag'),
        frameRate: 6,
        repeat: -1
    });

    Scene.anims.create({
        key: 'Horse.A',
        frames: Scene.anims.generateFrameNumbers('Horse'),
        frameRate: 5,
        repeat: -1
    });
    Scene.anims.create({
        key: 'Fountain.A',
        frames: Scene.anims.generateFrameNumbers('Fountain'),
        frameRate: 6,
        repeat: -1
    });
    Scene.anims.create({
        key: 'WomanFace.A',
        frames: Scene.anims.generateFrameNumbers('Woman', {
            frames: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]
        }),
        frameRate: 6,
        repeat: -1
    });
    Scene.anims.create({
        key: 'WomanBack.A',
        frames: Scene.anims.generateFrameNumbers('Woman', {
            frames: [10, 11, 12, 13, 14, 15, 16, 17, 18, 19]
        }),
        frameRate: 6,
        repeat: -1
    });
    Scene.anims.create({
        key: 'WomanIdle.A',
        frames: Scene.anims.generateFrameNumbers('Woman', {
            frames: [20, 21, 22, 23, 24, 25, 26, 27]
        }),
        frameRate: 4,
        repeat: -1
    });
    Scene.anims.create({
        key: 'WomanWave.A',
        frames: Scene.anims.generateFrameNumbers('Woman', {
            frames: [30, 31, 32, 33, 34, 35, 36, 37]
        }),
        frameRate: 4,
        repeat: -1
    });
    Scene.anims.create({
        key: 'Woman.A',
        frames: Scene.anims.generateFrameNumbers('Woman', {
            frames: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 30, 31, 32, 33, 34, 35, 36, 37]
        }),
        frameRate: 6,
        repeat: -1
    });

    Scene.anims.create({
        key: 'UpgradingHammer.A',
        frames: Scene.anims.generateFrameNumbers('UpgradingHammer'),
        frameRate: 10,
        repeat: -1
    });
    Scene.anims.create({
        key: 'UpgradingLaborL.A',
        frames: Scene.anims.generateFrameNumbers('UpgradingLaborL'),
        frameRate: 6,
        repeat: -1
    });
    Scene.anims.create({
        key: 'UpgradingLaborR.A',
        frames: Scene.anims.generateFrameNumbers('UpgradingLaborR'),
        frameRate: 6,
        repeat: -1
    });
    }

    Animation.FixedCityAnimation();
};

Caesar.GE.ConfigAnims = function() {

    var Scene = Caesar.GE.WorldScene;
    if (typeof Scene.anims.exists !== 'function' || !Scene.anims.exists('Forest.1')) {
        Caesar.GE.WorldScene.anims.create({
        key: 'Forest.1',
        frames: Caesar.GE.WorldScene.anims.generateFrameNumbers('f_1'),
        frameRate: 3,
        repeat: -1
    });
    Caesar.GE.WorldScene.anims.create({
        key: 'Forest.2',
        frames: Caesar.GE.WorldScene.anims.generateFrameNumbers('f_2'),
        frameRate: 3,
        repeat: -1
    });
    Caesar.GE.WorldScene.anims.create({
        key: 'Forest.3',
        frames: Caesar.GE.WorldScene.anims.generateFrameNumbers('f_3'),
        frameRate: 3,
        repeat: -1
    });
    Caesar.GE.WorldScene.anims.create({
        key: 'CityFlag.Nut',
        frames: Caesar.GE.WorldScene.anims.generateFrameNumbers('flagOverCity', {
            frames: [0, 6, 12, 18, 24, 30]
        }),
        frameRate: 6,
        repeat: -1
    });
    Caesar.GE.WorldScene.anims.create({
        key: 'CityFlag.Fri',
        frames: Caesar.GE.WorldScene.anims.generateFrameNumbers('flagOverCity', {
            frames: [1, 7, 13, 19, 25, 31]
        }),
        frameRate: 6,
        repeat: -1
    });
    Caesar.GE.WorldScene.anims.create({
        key: 'CityFlag.All',
        frames: Caesar.GE.WorldScene.anims.generateFrameNumbers('flagOverCity', {
            frames: [2, 8, 14, 20, 26, 32]
        }),
        frameRate: 6,
        repeat: -1
    });
    Caesar.GE.WorldScene.anims.create({
        key: 'CityFlag.Min',
        frames: Caesar.GE.WorldScene.anims.generateFrameNumbers('flagOverCity', {
            frames: [3, 9, 15, 21, 27, 33]
        }),
        frameRate: 6,
        repeat: -1
    });
    Caesar.GE.WorldScene.anims.create({
        key: 'CityFlag.Ene',
        frames: Caesar.GE.WorldScene.anims.generateFrameNumbers('flagOverCity', {
            frames: [4, 10, 16, 22, 28, 34]
        }),
        frameRate: 6,
        repeat: -1
    });
    Caesar.GE.WorldScene.anims.create({
        key: 'CityFlag.Dea',
        frames: Caesar.GE.WorldScene.anims.generateFrameNumbers('flagOverCity', {
            frames: [5, 11, 17, 23, 29, 35]
        }),
        frameRate: 6,
        repeat: -1
    });
        Caesar.GE.WorldScene.anims.create({
            key: 'WorldUnitFire.Ani',
            frames: Caesar.GE.WorldScene.anims.generateFrameNumbers('WorldUnitFire', {
                frames: [0, 1, 2, 3, 4, 5, 6, 7]
            }),
            frameRate: 6,
            repeat: -1
        });
    }
};


Caesar.GE.CITY_BG_KEY_FOR_LVL = function(lvl) {
    var n = Number(lvl || 0);
    if (n > 2) return "town_bg_3";
    if (n > 1) return "town_bg_2";
    if (n > 0) return "town_bg_1";
    return "city_floor";
};

Caesar.GE.CITY_BG_PATHS = {
    city_floor: "images/city/city_floor.jpg",
    town_bg_1: "images/city/background_townBackground1.jpg",
    town_bg_2: "images/city/background_townBackground2.jpg",
    town_bg_3: "images/city/background_townBackground3.jpg"
};

Caesar.GE.ensureCityBackground = function(bgKey, onReady) {
    var game = Caesar.GE && Caesar.GE.Game;
    var textures = game && game.textures;
    var key = bgKey || "city_floor";
    var relPath = Caesar.GE.CITY_BG_PATHS[key] || Caesar.GE.CITY_BG_PATHS.city_floor;
    if (!textures || typeof textures.exists !== "function" || textures.exists(key)) {
        if (typeof onReady === "function") onReady(key);
        return;
    }
    Caesar.GE._pendingBgLoads = Caesar.GE._pendingBgLoads || {};
    if (Caesar.GE._pendingBgLoads[key]) {
        if (typeof onReady === "function") Caesar.GE._pendingBgLoads[key].push(onReady);
        return;
    }
    Caesar.GE._pendingBgLoads[key] = typeof onReady === "function" ? [onReady] : [];
    var finish = function(ok) {
        var cbs = (Caesar.GE._pendingBgLoads && Caesar.GE._pendingBgLoads[key]) || [];
        if (Caesar.GE._pendingBgLoads) delete Caesar.GE._pendingBgLoads[key];
        for (var i = 0; i < cbs.length; i++) {
            cbs[i](ok ? key : null);
        }
    };
    var basePath = typeof BASE_ASSET_BATH !== "undefined" ? BASE_ASSET_BATH : "";
    var loadViaPhaser = function() {
        var scene = Caesar.GE.CityScene || Caesar.GE.LoadingScene;
        if (!scene || !scene.load) {
            finish(false);
            return;
        }
        scene.load.image(key, basePath + relPath);
        scene.load.once("filecomplete-image-" + key, function() { finish(true); });
        scene.load.once("loaderror", function(fileObj) { if (fileObj && fileObj.key === key) finish(false); });
        scene.load.start();
    };
    if (typeof fetch === "function" && typeof createImageBitmap === "function") {
        fetch(basePath + relPath)
            .then(function(res) {
                if (!res.ok) throw new Error("HTTP " + res.status);
                return res.blob();
            })
            .then(function(blob) {
                return createImageBitmap(blob);
            })
            .then(function(bitmap) {
                if (!textures.exists(key)) {
                    textures.addImage(key, bitmap);
                }
                finish(true);
            })
            .catch(loadViaPhaser);
        return;
    }
    loadViaPhaser();
};

Caesar.GE.Loading = function(percent) {
    var pct = Math.max(0, Math.min(100, Math.floor(percent)));
    if (Caesar.GE._lastLoadPct === pct) {
        return;
    }
    Caesar.GE._lastLoadPct = pct;
    if (!Caesar.GE._loadPercentEl || !Caesar.GE._loadPercentEl.isConnected) {
        Caesar.GE._loadPercentEl = document.getElementById("load-percent");
    }
    if (!Caesar.GE._loadBarEl || !Caesar.GE._loadBarEl.isConnected) {
        Caesar.GE._loadBarEl = document.querySelector("#load-bar div");
    }
    if (Caesar.GE._loadPercentEl) {
        Caesar.GE._loadPercentEl.textContent = pct + "%";
    }
    if (Caesar.GE._loadBarEl) {
        Caesar.GE._loadBarEl.style.width = percent + "%";
    }
};


Caesar.GE.CLoadingScene = new Phaser.Class({
    Extends: Phaser.Scene,
    initialize: function() {
        Phaser.Scene.call(this, {
            "key": "LoadingScene"
        });
        Caesar.GE.LoadingScene = this;
    },
    init: function() {},
    preload: function() {

        Caesar.GE.LPreLoad();
        this.load.on('progress', function(value) {
            Caesar.GE.Loading(value * 100);
        });
        this.load.on('complete', function() {
            $.ajax({
                url: API_URL + "/home/HLogIn/playerEnterServerWeb",
                type: 'POST',
                data: {
                    server: SERVER_ID,
                    authToken: TOKEN
                },
                beforeSend: function(xhr) {

                },
                success: function(data, textStatus, jqXHR) {
                    if (!Caesar['LBase']['isJson'](data)) {
                        Caesar.LBase.Error(data);
                        return;
                    }
                    var JsonData = JSON['parse'](data);
                    if (JsonData['state'] !== 'ok') {
                        console.error('[Player login] Failed:', JsonData['state'] || 'unknown');
                        return;
                    }
                    if (typeof JsonData['AuthToken'] !== 'string' || JsonData['AuthToken'] === '') {
                        console.error('[Player login] Failed: missing AuthToken');
                        return;
                    }
                    Caesar['Config']['WsPort'] = JsonData['WsPort'];
                    Caesar['Config']['WsHost'] = JsonData['WsHost'];
                    Caesar['DPlayer']['Player'] = JsonData['Player'];
                    Caesar['ServerData'] = JsonData.Server;
                    Caesar['Config']['AuthToken'] = JsonData['AuthToken'];
                    Caesar['Config']['idServer'] = JsonData['idServer'];
                    Caesar['Config']['idCities'] = JsonData['idCities'];
                    Caesar['Config']['JsVersion'] = JsonData['JsVersion'];
                    Caesar['Config']['PayLink'] = JsonData['PayLink'];
                    Caesar['Config']['RechCode'] = JsonData['RechCode'];

                    if (Caesar['DPlayer']['Player']['panned'] >= $['now']() / 1000) {
                        alert_box.failMessage('هذا الحساب محظور');
                        return;
                    }

                    $['ajaxSetup']({
                        'data': {
                            'idPlayerV': Caesar['DPlayer']['Player']['id_player']
                        }
                    });

                    Caesar['Contribute']['getList']();
                    $('html')['trigger']('PlayerReady');

                    },
                    error: function(jqXHR, textStatus, errorThrown) {
                        alert_box.failMessage("تعذر الاتصال بالخادم لإتمام الشراء");
                    }

            });

        });
    },
    create: function() {
        Caesar.GE.LoadingScene.events.on('transitionout', function(targetScene, duration) {});
    },
    update: function() {}
});


