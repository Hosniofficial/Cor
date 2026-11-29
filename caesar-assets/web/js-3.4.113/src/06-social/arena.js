Caesar.ArenaChallange = {
    'DialogBox': function() {},
    'Arena': {}
};

Caesar.ArenaChallange.Coords = {
    'xCoord': 233,
    'yCoord': 246
};

Caesar.ArenaChallange.MaxHeroCountFactor = {
    "Arena": 1,
    "ArenaTeam": 3,
    "ArenaGuild": 5
};



Caesar.ArenaChallange.getSelectedArenaType = function() {
    return $("#NavSelectList .select-list").attr("data-value") || "Arena";
};

Caesar.ArenaChallange.getArenaData = function(callBack) {
    return Caesar.Api.request({
        endpoint: 'api/AArenaChallange/getArenaData',
        node: true,
        onJson: function(JsonObject) {
            Caesar.ArenaChallange.Arena = JsonObject.King;
            Caesar.ArenaChallange.ArenaTeam = JsonObject.Team;
            Caesar.ArenaChallange.ArenaGuild = JsonObject.Guild;

            Caesar.ArenaChallange.getFightList().done(function() {
                if (callBack)
                    callBack();
            });
        }
    });
};

Caesar.ArenaChallange.getFightList = function() {
    return Caesar.Api.request({
        endpoint: 'api/AArenaChallange/getFightList',
        node: true,
        onJson: function(JsonObject) {
            Caesar.ArenaChallange.Arena.FightList = JsonObject.King.reverse();
            Caesar.ArenaChallange.ArenaTeam.FightList = JsonObject.Team.reverse();
            Caesar.ArenaChallange.ArenaGuild.FightList = JsonObject.Guild.reverse();
        }
    });
};



Caesar.ArenaChallange.DialogBox = function() {
    return `  <div id="dialg_box" class="fullBoxContent" style="top: 125px;">
                        <div class="head_bar">
                            <img src="images/style/head_bar.png">
                            <div class="title">الميدان</div>
                        </div>
                        <div class="nav_bar">
                            <div class="left-nav">
                                <ul> 
                                    <li class="selected" id="SArenaTroops">
                                        القوات
                                    </li> 
                                    <li class="" id="SArenaField">
                                        الميدان
                                    </li>
                                    <li class="" id="SArenaRanking">
                                        التصنيف
                                    </li>
                                </ul>
                            </div>
                            <div id="NavSelectList" class="flex SelectArenaFor"></div>
                            <div class="right-nav">
                                <div class="nav_icon">
                                    <img class="close_dialog" src="images/btns/close_b.png">
                                </div>
                            </div>
                        </div>
                        <div class="box_content arenaChallange">
                            <div id="ArenaChallangeHome" class="fullBoxContent flex"></div>
                        </div>
                    </div>`;
};




Caesar.ArenaChallange.ArenaProfile = function() {

    var ArenaFor = $("#NavSelectList .select-list").attr("data-value");
    if (!ArenaFor)
        ArenaFor = "Arena";

    var Avatar = `<img ondragstart="return false;" src="${ Caesar.BaseData.HeroAvatar[Caesar.DPlayer.Player['avatar']] }">`;
    if (ArenaFor != "Arena") {
        Avatar = `  <div id="ArenaChallangeSlog">
                        <div class="slog" style="background-image: url(images/style/bottom-${Caesar.ArenaChallange[ArenaFor].Arena.slog_btm}.png);"></div>
                        <div class="slog" style="background-image: url(images/style/central-${Caesar.ArenaChallange[ArenaFor].Arena.slog_cnt}.png); margin-top: -78px;"></div>
                        <div class="slog" style="background-image: url(images/style/top-${Caesar.ArenaChallange[ArenaFor].Arena.slog_top}.png); margin-top: -82px;"></div>
                    </div>`;
    }

    var Box = `<div id="ArenaChallangeHome" class="fullBoxContent flex">
                        <div id="heroArenaSelectList">
                            <div class="prize-row">
                                <div style="font-size: 16px;line-height: 40px;direction: rtl;margin-right: 15px;">قائمة الابطال:</div>
                                <div id="selectHeroCity"></div>
                            </div>
                            <div class="RankList heroCityList hero-select-list"><ol class="ol"></ol></div>
                        </div>
                        <div class="heroControlBtns flex">
                            <div class="border"></div>
                            <div class="content">
                                <div class="heroAdding btnBlock">
                                    <button class="full-btn-2x" id="cpGoRight" disabled="disabled">
                                        <label class="cb goRight"></label>
                                    </button>
                                    <button class="full-btn-2x" id="cpGoLeft" disabled="disabled">
                                        <label class="cb goLeft"></label>
                                    </button>
                                </div>
                                <div class="heroOrder btnBlock">
                                    <button class="full-btn-2x" id="cpGoUp" disabled="disabled">
                                        <label class="cb goUp"></label>
                                    </button>
                                    <button class="full-btn-2x" id="cpGoDown" disabled="disabled">
                                        <label class="cb goDown"></label>
                                    </button>
                                </div>
                                <div class="heroConfirm btnBlock">
                                    <button id="refreshArenaHero" class="full-btn-2x">
                                        <label class="cb" style="background-image: url(images/icons/war-icon/enter-city.png)"></label>
                                    </button>
                                    <button id="saveArenaHero" class="full-btn-2x" disabled="disabled">
                                        <label class="cb" style="background-image: url(images/btns/done.png)"></label>
                                    </button>
                                </div>
                            </div>
                            <div class="border"></div>
                        </div>
                        <div id="arenaHeroList" class="arenaHeroList">
                            <div class="prize-row">
                                <div class="banner-red">قائمة الميدان</div>
                            </div>
                            <div class="hero-select-list" class="RankList"><ol></ol></div>
                        </div>
                        <div class="arenaChallangeReview flex">
                            <div class="border"></div>
                            <div class="content">
                                <div class="title">
                                    <h1 class="banner-red">الميدان</h1>
                                </div>
                                <div class="playerProfile flex">
                                    <div class="playerProfileImage">
                                        <div class="avatar">
                                            <div class="avatar-img">
                                               ${Avatar}
                                            </div>
                                        </div>
                                        <div class="avatar-name">
                                            <h2>${ Caesar.ArenaChallange[ArenaFor].Arena.ArenaName || "-----"}</h2>
                                        </div>
                                    </div>
                                    <div class="arenaChallangeProfile">
                                        <ul>
                                            <li>مستوى الميدان: ${ Caesar.ArenaChallange[ArenaFor].Arena['lvl'] || 0}</li>
                                            <li>
                                                <button id="useArenaExpBox" class="pluse"></button>
                                               خبرة: ${ Caesar.ArenaChallange[ArenaFor].Arena.exp || 0}
                                            </li>
                                            <li>فوز: ${ Caesar.ArenaChallange[ArenaFor].Arena.win || 0}</li>
                                            <li>خسارة: ${ Caesar.ArenaChallange[ArenaFor].Arena.lose || 0}</li>
                                            <li>بطل: ${ Caesar.ArenaChallange[ArenaFor].Arena.champion || 0}</li>
                                            <li>تصنيف(الجولة): ${ Caesar.ArenaChallange[ArenaFor].Arena.rank || 0}</li>
                                        </ul>
                                    </div>
                                </div>
                                <div class="th">
                                    جوائز &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; الملك
                                </div>
                                <div class="arenaKingPrize">
                                    <div class="bg prizeList"><ul>${ Caesar.ArenaChallange.PrizeList(WorldUnit.prize.PrizFor.Sp) }</ul></div>
                                </div>
                            </div>
                        </div>
                    </div>`;
    $('#ArenaChallangeHome').replaceWith(Box);
    Caesar.ArenaChallange.HeroList(Caesar.CurrentCity.City.id_city);
    Caesar.ArenaChallange.ArenaHeroList();
    var CityList = [];
    for (var idCity in Caesar.DPlayer.City)
        CityList.push({
            'title': Caesar.DPlayer.City[idCity].City['name'],
            'value': Caesar.DPlayer.City[idCity].City['id_city']
        });
    $('#selectHeroCity').html(Caesar.Ui.Select.make(CityList));
    Caesar.Ui.Select.height = 150;
    $('#heroArenaSelectList .heroCityList ol').niceScroll(SCROLL_BAR_PROP);
    $(".prizeList").niceScroll(SCROLL_BAR_PROP);
};


Caesar.ArenaChallange.HeroList = function(idCity) {
    if (!idCity)
        idCity = Object['keys'](Caesar.DPlayer.City)[0];

    var HeroListHt = '';
    var Count = 0;

    for (var Index in Caesar['DPlayer']['Heros']) {
        var HStateImg = 'images/icons/hero/h_s_incity.png';
        if (Caesar['DPlayer']['Heros'][Index]['Hero']['id_city'] != idCity)
            continue;
        if (Number(Caesar['DPlayer']['Heros'][Index]['Hero']['in_city']) == Caesar['Hero']['HeroState']['HERO_IN_BATTEL'])
            HStateImg = 'images/icons/hero/h_s_attack_2.png';
        else if (Caesar['DPlayer']['Heros'][Index]['Hero']['in_city'] == Caesar['Hero']['HeroState']['HERO_IN_GARISON']) {
            HStateImg = 'images/icons/hero/h_s_support.png';
        }
        if (Caesar['Hero']['isConsole'](Caesar['DPlayer']['Heros'][Index]['Hero']['id_hero']))
            HStateImg = 'images/icons/hero/h_s_console.png';

        HeroListHt += `
                    <li class="tr" data-id-hero="${ Caesar['DPlayer']['Heros'][Index]['Hero']['id_hero'] }">
                        <div class="td" style="width: 25%">
                            <div class="wrapper">
                                <div class="image" style="background-image: url(${ Caesar.BaseData.HeroAvatar[Caesar['DPlayer']['Heros'][Index]['Hero']['avatar']] })">

                                </div>
                            </div>
                        </div>
                        <div class="td" style="width: 35%">
                            <div class="name${ (Caesar['DPlayer']['Heros'][Index]['Hero']['ultra_p'] > 0 ? ' POT-HERO' : '') }" style="width: 100%">${ Caesar['DPlayer']['Heros'][Index]['Hero']['name'] }</div>
                        </div>
                        <div class="td flex" style="width: 16%">
                            <button class="full-btn-3x showCityHero flex" data-id-hero="${ Caesar['DPlayer']['Heros'][Index]['Hero']['id_hero'] }"><img src="images/icons/showIcon.png"/></button>
                        </div>
                        <div class="td" style="width: 20%">
                            <div class="lvl">${ Caesar['DPlayer']['Heros'][Index]['Hero']['lvl'] }</div>
                        </div>
                        <div class="td" style="width: 15%">
                            <div class="heroState" style="background-image: url(${ HStateImg })"></div>
                        </div>
                    </li>`;
        Count++;
    }

    if (Count < 11) {
        for (var iii = 0; iii < 11 - Count; iii++)
            HeroListHt += '<li class="tr"></li>';
    }
    $('#heroArenaSelectList .heroCityList ol').html('' + HeroListHt);
};


Caesar.ArenaChallange.ArenaHeroList = function() {
    var ArenaFor = Caesar.ArenaChallange.getSelectedArenaType();

    var HeroListHtm = '';
    var Count = 0;
    for (var HIndex in Caesar.ArenaChallange[ArenaFor].HeroList) {
        const Hero = Caesar.ArenaChallange[ArenaFor].HeroList[HIndex];
        HeroListHtm += `<li class="tr" data-id-hero="${Hero.id_hero }" data-index="${ HIndex }">
                        <div class="td" style="width: 25%">
                            <div class="wrapper">
                                <div class="image" style="background-image: url(${ Caesar.BaseData.HeroAvatar[Hero['avatar']] })">

                                </div>
                            </div>
                        </div>
                        <div class="td" style="width: 40%">
                            <div class="name${ (Hero['ultra_p'] > 0 ? ' POT-HERO' : '') }" style="width: 100%">${ Hero.HeroName } (${Hero.PlayerName})</div>
                        </div>
                        <div class="td flex" style="width: 16%">
                            <button class="full-btn-3x showCityHero flex" data-id-hero="${ Hero['id_hero'] }"><img src="images/icons/showIcon.png"/></button>
                        </div>
                        <div class="td" style="width: 20%">
                            <div class="lvl">${ Hero.lvl }</div>
                        </div>
                    </li>`;
        Count++;
    }
    if (Count < 11) {
        for (var iii = 0; iii < 11 - Count; iii++)
            HeroListHtm += '<li class="tr"></li>';
    }
    $('#ArenaChallangeHome .arenaHeroList .hero-select-list ol').html('' + HeroListHtm);
};

Caesar.ArenaChallange.PrizeList = function(PrizeFor) {

    var Prize = WorldUnit['prize'].getUnitAllLvlsPrize(WUT_CHALLAGE_FIELD_PLAYER, PrizeFor);
    var ArenaFor = $("#NavSelectList .select-list").attr("data-value");
    if (ArenaFor == 'ArenaTeam')
        Prize = WorldUnit['prize'].getUnitAllLvlsPrize(WUT_CHALLAGE_FIELD_TEAM, PrizeFor);
    if (ArenaFor == 'ArenaGuild')
        Prize = WorldUnit['prize'].getUnitAllLvlsPrize(WUT_CHALLAGE_FIELD_GUILD, PrizeFor);

    if (!Prize.length)
        return '<li>يتم إعلان الجوائز بعد انتهاء المنافسة</li>';

    var PrizeListHt = '';
    for (var ii in Prize)
        PrizeListHt += `<li>
                        <div class="golden-border">
                            <div class="unit-image" style="background-image: url(${Matrial['image'](Prize[ii]['prize'])})">
                                <div class="amount stroke">(${Prize[ii]['amount_min'] == Prize[ii]['amount_max'] ? Prize[ii]['amount_max'] : `${Prize[ii]['amount_min']}-${Prize[ii]['amount_max']}`})X</div>
                            </div>
                        </div>
                    </li>`;
    return PrizeListHt;
};

Caesar.ArenaChallange.getRankList = function() {
    var RankListHt = '';
    var ArenaFor = $("#NavSelectList .select-list").attr("data-value");
    if (!ArenaFor)
        ArenaFor = "Arena";
    for (var iii = 0; iii < 10; iii++) {
        var Player = Caesar.ArenaChallange[ArenaFor].FightList[iii];
        if (Player)
            RankListHt += `<div class="tr" rank="1">
                                <div class="td ellipsis" style="width: 11%">${ Player.rank }</div>
                                <div class="td ellipsis" style="width: 20%">${escapeHtml(Player.PlayerName || Player.TeamName || Player.GuildName)}</div>
                                <div class="td flex ellipsis" style="width: 25%">
                                    <div class="guildIcon">
                                        ${ (Player.idGuild || Player.idTeam ? `<div class="image-slog" style="background-image: url(images/style/bottom-${ Player['slog_btm'] }.png)"></div>
                                            <div class="image-slog" style="background-image: url(images/style/central-${ Player['slog_cnt'] }.png); margin-top: -100%" ></div>
                                            <div class="image-slog" style="background-image: url(images/style/top-${ Player['slog_top'] }.png);  margin-top: -100%"></div>` : '') }
                                        
                                    </div>
                                    <h1 class="guildName">
                                        ${ArenaFor == "Arena" ? (Player['idGuild'] ? escapeHtml(Player['GuildName']) : '---') : ""}
                                        ${ArenaFor == "ArenaTeam" ? Player.LeaderName : ""}
                                        ${ArenaFor == "ArenaGuild" ? Player.LeaderName : ""}
                                    </h1>
                                </div>
                                <div class="td ellipsis" style="width: 20%">${ Player['porm'] ? Caesar['BaseData']['Promotion'][Player['porm']]['Title'] : Player.mem_num}</div>
                                <div class="td ellipsis" style="width: 11%">${ Player['arenaLvl'] }</div>
                                <div class="td ellipsis" style="width: 13%">
                                    ${ArenaFor == "Arena" ? `<button class="full-btn-3x ellipsis startFightPlayer" data-id-player="${ Player['idPlayer'] }" >اختر</button>` : ""}
                                    ${ArenaFor == "ArenaTeam" ? `<button class="full-btn-3x ellipsis startFightTeam" data-id-team="${ Player['idTeam'] }" >اختر</button>` : ""}
                                    ${ArenaFor == "ArenaGuild" ? `<button class="full-btn-3x ellipsis startFightGuild" data-id-guild="${ Player['idGuild'] }" >اختر</button>` : ""}
                                </div>
                            </div>`;
        else
            RankListHt += `<div class="tr" rank="1"></div>`;
    }
    $('#arenaChallangeFightList').html(`<div class="th">
                                            <div class="td_1 ellipsis" style="width: 11%">تصنيف</div>
                                            <div class="td_2 ellipsis" style="width: 20%">${ArenaFor == "Arena" ? "الملك" : (ArenaFor == "ArenaTeam" ? "الفريق" : "الحلف")}</div>
                                            <div class="td_3 ellipsis" style="width: 25%">${ArenaFor == "Arena" || ArenaFor == "ArenaGuild" ? "الحلف" : "الفريق"}</div>
                                            <div class="td_4 ellipsis" style="width: 20%">${ArenaFor == "ArenaTeam" || ArenaFor == "ArenaGuild" ? "عدد الأعضاء" : "الرتب"}</div>
                                            <div class="td_4 ellipsis" style="width: 11%">مستوى</div>
                                            <div class="td_7 ellipsis" style="width: 13%">اختر</div>
                                        </div> 
                                    ${RankListHt}`);
};



Caesar.ArenaChallange.ArenaField = function() {

    var ArenaFor = $("#NavSelectList .select-list").attr("data-value");
    if (!ArenaFor)
        ArenaFor = "Arena";

    var FileldList = `  <div id="ArenaChallangeHome" class="fullBoxContent flex">
                            <div class="col-i">
                                <div id="arenaChallangeFightList" class="RankList"></div>
                            </div>
                            <div class="col-ii">
                                <div class="row-i solidBg flex">
                                    <div class="arenaChallangePrief">
                                        <div>
                                            <div class="li">
                                                <label class="lable">وقت الانتهاء: </label>
                                                <label class="time_counter value green"
                                                    time-start="${ Math.floor(Date.now() / 1000) }" 
                                                    time-end="${ (Math.floor(new Date(TimeRest.restEvery12()).getTime() / 1000) - 60) }">
                                                    ${ changeTimeFormat(Math.floor(new Date(TimeRest.restEvery12()).getTime() / 1000) - 60 - Math.floor(Date.now() / 1000)) }
                                                </label>
                                            </div>
                                            <div class="li flex">
                                                <div class="lable">وقت الانتظار: </div>
                                                ${ Date.now() / 1000 - Caesar.ArenaChallange[ArenaFor].Arena['lastAttackTime'] < 10 * 60 ?
            `<div class="time_counter value red" time-start="${ Math.floor(Date.now() / 1000) }" 
                                                    time-end="${ (Math.floor(Date.now() / 1000) + (Caesar.ArenaChallange[ArenaFor].Arena['lastAttackTime'] + 60 * 10 - Date.now() / 1000)) }">
                                                    ${ changeTimeFormat(Math.floor(Date.now() / 1000) + (Caesar.ArenaChallange[ArenaFor].Arena['lastAttackTime'] + 60 * 10 - Date.now() / 1000) - Math.floor(Date.now() / 1000)) }
                                                </div>
                                                <div>
                                                    <button id="SpeedUpArenaAtt" class="smallAcce" style="width: 20px; height: 20px; vertical-align: top; margin-right: 10px;"></button></div>` : '' }

                                            </div>
                                            <div class="li">
                                                <label class="lable"> عدد الجولات: </label>
                                                <label class="value"> ${ Caesar.ArenaChallange[ArenaFor].Arena['attempt'] }/10</label>
                                                <label><button id="useAttemptBox" class="pluse"></button></label>
                                            </div>
                                            <div class="li flex">
                                                <label class="lable"> شراء جولات: </label>
                                                <div id="buyArenaChallangeAtt" class="value flex"> 
                                                    <button class="full-btn-3x buyBtn" data-amount="10">+ 10</button>
                                                    <button class="full-btn-3x buyBtn" data-amount="25">+ 25</button>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div class="row-ii flex">
                                    <div class="prizeListWrapper">
                                        <h1 class="header-2 banner-red">جوائز الفوز</h1>
                                        <ul> ${ Caesar.ArenaChallange.PrizeList(WorldUnit['prize']['PrizFor']['Win']) }</ul>
                                    </div>
                                    <div class="prizeListWrapper">
                                        <h1 class="header-2 banner-red">جوائز الخسارة</h1>
                                        <ul> ${ Caesar.ArenaChallange.PrizeList(WorldUnit['prize']['PrizFor']['Lose']) }</ul>
                                    </div>
                                </div>
                            </div>
                        </div>`;
    $('#ArenaChallangeHome').replaceWith(FileldList);
    Caesar.ArenaChallange['getRankList']();
};


Caesar.ArenaChallange.ArenaRankingList = function(offset, OrderBy = 0) {
    return Caesar.Api.request({
        endpoint: '/api/AArenaChallange/getRankList',
        method: 'GET',
        data: {
            offset: offset,
            orderBy: OrderBy
        },
        onJson: function(JsonData) {
            var RankList = '';

            for (var ii = 0; ii < 10; ii++) {
                if (JsonData[ii]) {
                    RankList += `<div class="tr" rank="1">
                                    <div class="td ellipsis" style="width: 10%">${ (offset + ii + 1) }</div>
                                    <div class="td ellipsis" style="width: 20%">${ JsonData[ii]['PlayerName'] }</div>
                                    <div class="td flex ellipsis" style="width: 20%">
                                        <div class="cont">
                                            <div class="guildIcon">
                                            ${ (JsonData[ii]['idGuild'] ? `<div class="image-slog" style="background-image: url(images/style/bottom-${ JsonData[ii]['slog_btm'] }.png)"></div>
                                                    <div class="image-slog" style="background-image: url(images/style/central-${ JsonData[ii]['slog_cnt'] }.png); margin-top: -100%" ></div>
                                                    <div class="image-slog" style="background-image: url(images/style/top-${ JsonData[ii]['slog_top'] }.png);  margin-top: -100%"></div>` : '') }

                                            </div>
                                            <h1 class="guildName">${ (JsonData[ii]['idGuild'] ? escapeHtml(JsonData[ii]['GuildName']) : '---') }</h1>
                                        </div>
                                    </div>
                                    <div class="td ellipsis" style="width: 10%">${ Caesar['BaseData']['Promotion'][JsonData[ii]['porm']]['Title'] }</div>
                                    <div class="td ellipsis" style="width: 10%">${ JsonData[ii]['lvl'] }</div>
                                    <div class="td ellipsis" style="width: 10%">${ JsonData[ii]['exp'] }</div>
                                    <div class="td ellipsis" style="width: 10%">${ JsonData[ii].lose }/${ JsonData[ii]['win'] }</div>
                                    <div class="td ellipsis" style="width: 10%">${ JsonData[ii].champion }</div>
                                </div>`;
                } else {
                    RankList += '<div class="tr" rank="1"></div>';

                }
            }
            $('#ArenaChallangeRankList').html(`<div class="th">
                                                    <div class="td ellipsis" style="width: 10%">تصنيف</div>
                                                    <div class="td ellipsis" style="width: 20%">الملك</div>
                                                    <div class="td ellipsis" style="width: 20%">الحلف</div>
                                                    <div class="td ellipsis" style="width: 10%">الرتبة</div>
                                                    <div class="td ellipsis" style="width: 10%">مستوى</div>
                                                    <div class="td ellipsis" style="width: 10%">خبرة</div>
                                                    <div class="td ellipsis" style="width: 10%">فوز/خسارة</div>
                                                    <div class="td ellipsis" style="width: 10%">بطل</div>
                                                </div>
                                            ${RankList} `);
            $('#ArenaChallangeRankCPage').attr('data-offset', offset);
            $('#ArenaChallangeRankCPage').html(Math.floor(offset / 10) + 1);
        }
    });
};



Caesar.ArenaChallange.ArenaRanking = function() {
    var Box = `
                    <div id="ArenaChallangeHome" class="fullBoxContent">
                        <div id ="ArenaChallangeRankList" class="RankList">
                            <div class="th">
                                <div class="td ellipsis" style="width: 10%">تصنيف</div>
                                <div class="td ellipsis" style="width: 20%">الملك</div>
                                <div class="td ellipsis" style="width: 20%">الحلف</div>
                                <div class="td ellipsis" style="width: 10%">الرتبة</div>
                                <div class="td ellipsis" style="width: 10%">مستوى</div>
                                <div class="td ellipsis" style="width: 10%">خبرة</div>
                                <div class="td ellipsis" style="width: 10%">فوز/خسارة</div>
                                <div class="td ellipsis" style="width: 10%">بطل</div>
                            </div>
                            <div class="tr" rank="1"></div>
                            <div class="tr" rank="1"></div>
                            <div class="tr" rank="1"></div>
                            <div class="tr" rank="1"></div>
                            <div class="tr" rank="1"></div>
                            <div class="tr" rank="1"></div>
                            <div class="tr" rank="1"></div>
                            <div class="tr" rank="1"></div>
                            <div class="tr" rank="1"></div>
                            <div class="tr" rank="1"></div>
                        </div>
                        <div class="right-content-footer">  
                            <div class="buttons">  
                                <ul class="flex">  
                                    <li id="show-my-rank">  
                                        <button class="full-btn full-btn-2x full">اعرض تصنيفي</button>  
                                    </li> 
                                    <li>
                                        <div id="ArenaChallangeRankNav" class="nav_icon flex">
                                            <div class="most-left-btn"></div>
                                            <div class="left-btn"></div>
                                            <h1>  <span id="ArenaChallangeRankCPage" data-offset="0">1</span>/${ Math['ceil'](Caesar['ServerData']['player_num'] / 10) }</h1>
                                            <div  class="right-btn"></div>
                                            <div  class="most-right-btn"></div>    
                                        </div>
                                    </li>

                                    <li id="nav_input" class="flex">  
                                        <input type="text" class="only_num input">
                                        <button class="full-btn full-btn-1x ellipsis">  
                                            اذهب الى    
                                        </button>
                                    </li>

                                    <li id="search_select" style=" float: left; width: 85px;">  
                                        <select>
                                            <option value="name" selected="">الاسم</option>
                                        </select>
                                    </li>
                                    <li id="nav_search" class="flex">  
                                        <input type="text" class="input">
                                        <button class="full-btn full-btn-1x ellipsis">  
                                            بحث
                                        </button>
                                    </li>
                                </ul>  
                            </div>  
                        </div>
                    </div>`;
    $('#ArenaChallangeHome').replaceWith(Box);
    Caesar.ArenaChallange['ArenaRankingList'](0);
};

$(document).on('click', '#ArenaChallangeBtnWrapper button', function() {
    dialogBoxShow(Caesar.ArenaChallange['DialogBox'](), function() {
        $("#NavSelectList").html(Caesar.Ui.Select.make(
            [{
                    value: "Arena",
                    title: "ميدان تحدى الملك"
                },
                {
                    value: "ArenaTeam",
                    title: "ميدان تحدى الفريق"
                },
                {
                    value: "ArenaGuild",
                    title: "ميدان تحدى الحلف"
                }
            ],
            0, {
                width: 158,
                height: 200
            }));
        Caesar.ArenaChallange.ArenaProfile();
    });
});


$(document).on("click", "#NavSelectList.SelectArenaFor .unit-option", function() {
    setTimeout(function() {
        $(".left-nav .selected").click();
    }, 150);
});


$(document).on('click', '#SArenaTroops', function() {
    Caesar.ArenaChallange.ArenaProfile();
    Caesar.ArenaChallange.getArenaData().done(function() {
        Caesar.ArenaChallange.ArenaProfile();
    });
});

$(document).on('click', '#SArenaField', function() {
    Caesar.ArenaChallange.ArenaField();
    Caesar.ArenaChallange.getFightList().done(function() {
        Caesar.ArenaChallange.ArenaField();
    });
});

$(document).on('click', '#SArenaRanking', function() {
    Caesar.ArenaChallange['ArenaRanking']();
});

$(document).on('click', '#selectHeroCity .unit-option', function() {
    var idCity = $(this).attr('data-value');
    Caesar.ArenaChallange.HeroList(idCity);
});


$(document).on('click', '#heroArenaSelectList .heroCityList .tr', function() {
    if (!$('#refreshArenaHero').is(':disabled'))
        return alert_box.failMessage('عليك تفعيل زر التعديل اولا');
    var idHero = $(this).attr('data-id-hero');
    if (!idHero)
        return;
    $('#heroArenaSelectList .heroCityList .selected').removeClass('selected');
    $(this)['addClass']('selected');
    $('#cpGoRight').removeAttr('disabled');
    $('#cpGoLeft').attr('disabled', 'disabled');
    $('#cpGoUp').attr('disabled', 'disabled');
    $('#cpGoDown').attr('disabled', 'disabled');

    $('#ArenaChallangeHome .arenaHeroList .hero-select-list .tr').each(function() {
        var idHeroI = $(this).attr('data-id-hero');
        if (!idHeroI)
            return;
        if (idHeroI == idHero) {
            $('#ArenaChallangeHome .arenaHeroList .hero-select-list .selected').removeClass('selected');
            $(this)['addClass']('selected');
            $('#cpGoLeft').removeAttr('disabled');
            $('#cpGoUp').removeAttr('disabled');
            $('#cpGoDown').removeAttr('disabled');
            $('#cpGoRight').attr('disabled', 'disabled');
        }
    });
});


$(document).on('click', '#ArenaChallangeHome .arenaHeroList .hero-select-list .tr', function() {
    if (!$('#refreshArenaHero').is(':disabled'))
        return alert_box.failMessage('عليك تفعيل زر التعديل اولا');
    var idHero = $(this).attr('data-id-hero');
    if (!idHero)
        return;
    $('#ArenaChallangeHome .arenaHeroList .hero-select-list .selected').removeClass('selected');
    $(this)['addClass']('selected');
    $('#cpGoUp').removeAttr('disabled');
    $('#cpGoDown').removeAttr('disabled');
    $('#cpGoLeft').removeAttr('disabled');
    $('#cpGoRight').attr('disabled', 'disabled');

    var Hero = Caesar.Hero.getHero(idHero);
    if (Hero)
        Caesar.ArenaChallange.HeroList(Hero['Hero']['id_city']);

    $('#heroArenaSelectList .heroCityList .tr').each(function() {
        var idHeroI = $(this).attr('data-id-hero');
        if (!idHeroI)
            return;
        if (idHeroI == idHero) {
            $('#heroArenaSelectList .heroCityList .selected').removeClass('selected');
            $(this)['addClass']('selected');
            $('#cpGoLeft').removeAttr('disabled');
            $('#cpGoUp').removeAttr('disabled');
            $('#cpGoDown').removeAttr('disabled');
            $('#cpGoRight').attr('disabled', 'disabled');
        }
    });
});


$(document).on('click', '#cpGoRight', function() {

    var idHero = $('#heroArenaSelectList .heroCityList .selected').attr('data-id-hero');
    if (!idHero)
        return;
    const AllHeros = [].concat(Caesar.ArenaChallange.Arena.HeroList, Caesar.ArenaChallange.ArenaGuild.HeroList, Caesar.ArenaChallange.ArenaTeam.HeroList);
    for (var ii in AllHeros) {
        if (AllHeros[ii].id_hero == idHero)
            return alert_box.failMessage("البطل موجود فى ميدان أخر لا يمكنك إضافة هذا البطل");
    }
    var ArenaFor = $("#NavSelectList .select-list").attr("data-value");
    if (!ArenaFor)
        ArenaFor = "Arena";

    if (Caesar.ArenaChallange[ArenaFor].HeroList.length >= Caesar.ArenaChallange[ArenaFor].Arena['lvl'] * Caesar.ArenaChallange.MaxHeroCountFactor[ArenaFor])
        return alert_box.failMessage('وصل الميدان للحد الاقصى من الابطال');
    const CuHero = Caesar.Hero.getHero(idHero);
    Caesar.ArenaChallange[ArenaFor].HeroList.push({
        'id_hero': idHero,
        HeroName: CuHero.Hero.name,
        PlayerName: Caesar.DPlayer.Player.name,
        avatar: CuHero.Hero.avatar,
        ultra_p: CuHero.Hero.ultra_p,
        lvl: CuHero.Hero.lvl

    });
    Caesar.ArenaChallange.ArenaHeroList();
});


$(document).on('click', '#cpGoLeft', function() {

    var idHero = $('#ArenaChallangeHome .arenaHeroList .hero-select-list .selected').attr('data-id-hero');
    if (!idHero)
        return;
    var ArenaFor = $("#NavSelectList .select-list").attr("data-value");
    if (!ArenaFor)
        ArenaFor = "Arena";



    if (!Caesar.Hero.getHero(idHero)) {
        if (ArenaFor == 'ArenaTeam') {
            if (!Caesar.Team.PlayerTeam || !Caesar.Team.PlayerTeam.Player)
                return alert_box.failMessage("لست عضو فى أى فريق!");
            if (Caesar.Team.PlayerTeam.Player.rank < Caesar.Team.RANK_DATA.LEADER)
                return alert_box.confirmDialog("فقط قائد الفريق هو القادر على حذف أبطال اللاعبين الأخرين \n يمكنك فقط حذف أبطالك من الميدان!");
        } else if (ArenaFor == 'ArenaGuild') {

            if (!Caesar.DPlayer.GuildData)
                return alert_box.failMessage("لست عضو فى أى حلف!");
            if (Caesar.DPlayer.GuildData.rank < Guild.RANK_DATA.MENSTER)
                return alert_box.confirmDialog("فقط رتبة وزير أو أعلى يمكنها حذف أبطال اللاعبين الأخرين \n يمكنك فقط حذف أبطالك من الميدان!");

        }
    }



    Caesar.ArenaChallange[ArenaFor].HeroList.forEach(function(Hero, Index) {
        if (Hero.id_hero == idHero)
            Caesar.ArenaChallange[ArenaFor].HeroList.splice(Index, 1);
    });

    Caesar.ArenaChallange.ArenaHeroList();
});



$(document).on('click', '#cpGoUp', function() {

    var idHero = $('#ArenaChallangeHome .arenaHeroList .hero-select-list .selected').attr('data-id-hero');
    var Index = Number($('#ArenaChallangeHome .arenaHeroList .hero-select-list .selected').attr('data-index'));
    if (!idHero)
        return;
    if (!Index || Index <= 0)
        return;
    var ArenaFor = Caesar.ArenaChallange.getSelectedArenaType();

    if (ArenaFor == 'ArenaTeam') {
        if (!Caesar.Team.PlayerTeam || !Caesar.Team.PlayerTeam.Player)
            return alert_box.failMessage("لست عضو فى أى فريق!");
        if (Caesar.Team.PlayerTeam.Player.rank < Caesar.Team.RANK_DATA.LEADER)
            return alert_box.confirmDialog("فقط قائد الفريق هو القادر على إعادة ترتيب الأبطال داخل الميدان!");
    } else if (ArenaFor == 'ArenaGuild') {

        if (!Caesar.DPlayer.GuildData)
            return alert_box.failMessage("لست عضو فى أى حلف!");
        if (Caesar.DPlayer.GuildData.rank < Guild.RANK_DATA.MENSTER)
            return alert_box.confirmDialog("فقط رتبة وزير أو أعلى يمكنها إعادة ترتيب الأبطال داخل الميدان !");

    }

    [Caesar.ArenaChallange[ArenaFor].HeroList[Index - 1], Caesar.ArenaChallange[ArenaFor].HeroList[Index]] = [Caesar.ArenaChallange[ArenaFor].HeroList[Index], Caesar.ArenaChallange[ArenaFor].HeroList[Index - 1]];

    Caesar.ArenaChallange.ArenaHeroList();
    $('#ArenaChallangeHome .arenaHeroList .hero-select-list .tr').each(function() {
        var idHeroI = $(this).attr('data-id-hero');
        if (!idHeroI)
            return;
        if (idHeroI == idHero)
            $(this).trigger('click');
    });
});


$(document).on('click', '#cpGoDown', function() {
    var idHero = $('#ArenaChallangeHome .arenaHeroList .hero-select-list .selected').attr('data-id-hero');
    var Index = Number($('#ArenaChallangeHome .arenaHeroList .hero-select-list .selected').attr('data-index'));
    if (!idHero)
        return;
    if (Index + 1 >= Caesar.ArenaChallange.Arena.HeroList['length'])
        return;
    var ArenaFor = Caesar.ArenaChallange.getSelectedArenaType();

    if (ArenaFor == 'ArenaTeam') {
        if (!Caesar.Team.PlayerTeam || !Caesar.Team.PlayerTeam.Player)
            return alert_box.failMessage("لست عضو فى أى فريق!");
        if (Caesar.Team.PlayerTeam.Player.rank < Caesar.Team.RANK_DATA.LEADER)
            return alert_box.confirmDialog("فقط قائد الفريق هو القادر على إعادة ترتيب الأبطال داخل الميدان!");
    } else if (ArenaFor == 'ArenaGuild') {

        if (!Caesar.DPlayer.GuildData)
            return alert_box.failMessage("لست عضو فى أى حلف!");
        if (Caesar.DPlayer.GuildData.rank < Guild.RANK_DATA.MENSTER)
            return alert_box.confirmDialog("فقط رتبة وزير أو أعلى يمكنها إعادة ترتيب الأبطال داخل الميدان !");

    }
    [Caesar.ArenaChallange[ArenaFor].HeroList[Index], Caesar.ArenaChallange[ArenaFor].HeroList[Index + 1]] = [Caesar.ArenaChallange[ArenaFor].HeroList[Index + 1], Caesar.ArenaChallange[ArenaFor].HeroList[Index]];
    Caesar.ArenaChallange.ArenaHeroList();

    $('#ArenaChallangeHome .arenaHeroList .hero-select-list .tr').each(function() {
        var idHeroI = $(this).attr('data-id-hero');
        if (!idHeroI)
            return;
        if (idHeroI == idHero)
            $(this).trigger('click');
    });
});


$(document).on('click', '#refreshArenaHero', function() {
    alert_box['confirmDialog']('تأكيد تعديل أبطال الميدان', function() {
        $('#saveArenaHero').removeAttr('disabled');
        $('#refreshArenaHero').attr('disabled', 'disabled');
    });
});



$(document).on('click', '#saveArenaHero', function() {
    var ArenaFor = Caesar.ArenaChallange.getSelectedArenaType();

    alert_box.confirmDialog('تأكيد حفظ التعديلات على البطل', function() {
        var idHeros = [];
        for (var ii in Caesar.ArenaChallange[ArenaFor].HeroList)
            idHeros.push(Caesar.ArenaChallange[ArenaFor].HeroList[ii]['id_hero']);
        Caesar.Api.request({
            endpoint: 'api/AArenaChallange/saveHeroList',
            node: true,
            data: {
                HeroList: idHeros.join('-'),
                ArenaFor: ArenaFor
            },
            onJson: function(JsonData) {
                if (JsonData['state'] == 'error_1')
                    alert_box.failMessage('عدد الابطال اكبر من مستوى الميدان');

                if (JsonData.state == "ok")
                    alert_box.succesMessage("تم حفظ الأبطال بالميدان");
                Caesar.ArenaChallange.getArenaData().done(function() {
                    Caesar.ArenaChallange.ArenaProfile();
                });
            }
        });
    });
});


Caesar.ArenaChallange.startFight = function(endpoint, payload, levelErrorMessage) {
    return Caesar.Api.request({
        endpoint: endpoint,
        node: true,
        data: payload,
        onJson: function(JsonData) {
            if (JsonData['state'] == 'ok') {
                Caesar.ArenaChallange.getArenaData(function() {
                    Caesar.ArenaChallange.ArenaField();
                });
            } else if (JsonData['state'] == 'error_1' || JsonData['state'] == 'error_2') {
                alert_box.failMessage(levelErrorMessage);
            } else if (JsonData['state'] == 'error_3') {
                alert_box.failMessage('عدد الابطال غير كافى للقتال');
            } else if (JsonData['state'] == 'error_4') {
                alert_box.failMessage('وقت الانتظار لم ينتهى');
            } else if (JsonData['state'] == 'error_5') {
                alert_box.failMessage('لا يوجد محاولات كافية');
            }
        }
    });
};

$(document).on('click', '.startFightPlayer', function() {
    Caesar.ArenaChallange.startFight(
        'api/AArenaChallange/fightSomeOne',
        { idPlayerToFight: $(this).attr('data-id-player') },
        'لا يمكنك قتال لاعب فى هذا المستوى'
    );
});

$(document).on('click', '.startFightTeam', function() {
    Caesar.ArenaChallange.startFight(
        'api/AArenaChallange/fightSomeTeam',
        { idTeamToFight: $(this).attr('data-id-team') },
        'لا يمكنك قتال فريق فى هذا المستوى'
    );
});

$(document).on('click', '.startFightGuild', function() {
    Caesar.ArenaChallange.startFight(
        'api/AArenaChallange/fightSomeGuild',
        { idGuildToFight: $(this).attr('data-id-guild') },
        'لا يمكنك قتال حلف فى هذا المستوى'
    );
});




$(document).on('click', '#ArenaChallangeRankNav .right-btn', function() {
    var offset = Number($('#ArenaChallangeRankCPage').attr('data-offset')) || 0;
    Caesar.ArenaChallange.ArenaRankingList(Math['min'](offset + 10, Caesar['ServerData']['player_num'] - Caesar['ServerData']['player_num'] % 10));
});

$(document).on('click', '#ArenaChallangeRankNav .left-btn', function() {
    var offset = Number($('#ArenaChallangeRankCPage').attr('data-offset')) || 0;
    Caesar.ArenaChallange.ArenaRankingList(Math['max'](offset - 10, 0));
});

$(document).on('click', '#ArenaChallangeRankNav .most-left-btn', function() {
    Caesar.ArenaChallange.ArenaRankingList(0);
});

$(document).on('click', '#ArenaChallangeRankNav .most-right-btn', function() {
    Caesar.ArenaChallange.ArenaRankingList(Caesar['ServerData']['player_num'] - Caesar['ServerData']['player_num'] % 10);
});


$(document).on('click', '#buyArenaChallangeAtt .buyBtn', function() {
    var ArenaFor = Caesar.ArenaChallange.getSelectedArenaType();
    var amount = $(this).attr('data-amount');
    Caesar.Api.request({
        endpoint: '/api/AArenaChallange/buyBattelAttempt',
        data: {
            amount: amount,
            ArenaFor: ArenaFor
        },
        onJson: function(JsonData) {
            if (JsonData['state'] === 'ok') {
                Caesar.ArenaChallange.getArenaData(function() {
                    Caesar.ArenaChallange.ArenaField();
                });
                Player_profile['getPlayerBaseData']();
                alert_box['succesMessage']('+' + amount + ' محاولة');
            } else if (JsonData['state'] == 'error_0') {
                alert_box['confirmMessage']('ليس لديك ذهب كافى');
            } else if (JsonData['state'] === 'error_1') {
                alert_box['confirmMessage']('لا يمكنك شراء محاولات اكتر من مرة');
            }
        }
    });
});


$(document).on('click', '#SpeedUpArenaAtt', function() {
    var ArenaFor = Caesar.ArenaChallange.getSelectedArenaType();
    alert_box.confirmDialog('تأكيد  تسريع انتظار الجولة مقابل 2 ذهبة', function() {
        Caesar.Api.request({
            endpoint: '/api/AArenaChallange/speedUpAtte',
            data: { ArenaFor: ArenaFor },
            onJson: function(JsonData) {
                if (JsonData['state'] === 'ok') {
                    Caesar.ArenaChallange.getArenaData(function() {
                        Caesar.ArenaChallange.ArenaField();
                    });
                    Player_profile.getPlayerBaseData();
                    alert_box.succesMessage('تسريع المحاولة');
                }
            }
        });
    });
});

Caesar.ArenaChallange.addExpByBox = function(idItem) {
    var ArenaFor = Caesar.ArenaChallange.getSelectedArenaType();
    Caesar.Api.request({
        endpoint: '/api/AArenaChallange/addExpByBox',
        data: {
            Item: idItem,
            ArenaFor: ArenaFor
        },
        onJson: function(JsonData) {
            $('.close-alert')['click']();
            $('.close_select_menu')['click']();

            if (JsonData['state'] == 'ok') {
                alert_box['succesMessage']('خبرة +' + JsonData['Exp']);
                Caesar.ArenaChallange.getArenaData().done(function() {
                    Caesar.ArenaChallange.ArenaProfile();
                });
                Matrial['takeFrom'](idItem, 1);
            } else if (JsonData['state'] == 'error_0') {
                alert_box.failMessage('لا توجد مواد كافية');
            }
        }
    });
};


Caesar.ArenaChallange.addAttByBox = function(idItem) {
    var ArenaFor = Caesar.ArenaChallange.getSelectedArenaType();

    Caesar.Api.request({
        endpoint: '/api/AArenaChallange/addAttByBox',
        data: {
            Item: idItem,
            ArenaFor: ArenaFor
        },
        onJson: function(JsonData) {
            $('.close-alert')['click']();
            $('.close_select_menu')['click']();

            if (JsonData['state'] == 'ok') {
                alert_box['succesMessage']('محاولة +' + JsonData['Att']);
                Matrial['takeFrom'](idItem, 1);
                Caesar.ArenaChallange.getArenaData(function() {
                    Caesar.ArenaChallange.ArenaField();
                });
            } else if (JsonData['state'] == 'error_0') {
                alert_box.failMessage('لا توجد مواد كافية');
            }
        }
    });
};


$(document).on('click', '#useArenaExpBox', function() {
    var Items = ['arena_exp_1', 'arena_exp_5', 'arena_exp_10', 'arena_exp_25'];
    BoxOfMatrialToUse(Items, 'addArenaExp');
});

$(document).on('click', '#useAttemptBox', function() {
    var Items = ['arena_attempt_1', 'arena_attempt_5', 'arena_attempt_10'];
    BoxOfMatrialToUse(Items, 'addArenaAtt');
});

$(document).on('click', '#heroArenaSelectList .showCityHero', function(e) {
    e['stopPropagation']();
    var idHero = $(this).attr('data-id-hero');
    Caesar['Hero']['showHeroDetail'](Caesar.Hero.getHero(idHero));
});


$(document).on('click', '#arenaHeroList .showCityHero', function(e) {
    e['stopPropagation']();
    var idHero = $(this).attr('data-id-hero');
    var Hero = Caesar.Hero.getHero(idHero);
    var HeroArmy = Hero['Army'];

    for (var Index in Caesar.ArenaChallange.Arena.HeroList) {
        if (Caesar.ArenaChallange.Arena.HeroList[Index]['id_hero'] == idHero)
            HeroArmy = Caesar.ArenaChallange.Arena.HeroList[Index];
    }
    var HeroRev = {
        'Hero': Hero['Hero'],
        'Equip': Hero['Equip'],
        'Medal': Hero['Medal'],
        'Army': HeroArmy
    };
    Caesar['Hero']['showHeroDetail'](HeroRev);
});


