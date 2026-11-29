Caesar.Contribute.For = {
    'Contribute': 'contribute',
    'EquipUpgrade': 'upgrade'
};

Caesar.Contribute.List = {};

Caesar.Contribute.getList = function() {
    $.ajax({
        'url': `${API_URL }/js${ Caesar['Config']['JsVersion'] }/json/contribute.json`,
        success: function(data, textStatus, jqXHR) {
            Caesar['Contribute']['List'] = data;
        }
    });
};


Caesar.Contribute.ToUpgradeBox = function(idCont) {
    var Cont = Caesar['Contribute']['List'][idCont];
    var ListOfNeed = Cont['ListOfNeed'][0];
    var Name = '';
    var Image = 'images/tech/no_army.png';
    var Desc = '';
    var EquipAttrs = '';
    if (ListOfNeed) {
        if (ListOfNeed['type'] == 'equip') {
            var EquipData = Equipment.getData(ListOfNeed['equip'], ListOfNeed['part'], ListOfNeed['lvl']);
            if (EquipData) {
                Image = EquipData['image'];
                Name = EquipData['name'];
            }
            EquipAttrs = ` equip-unit data-equi-type="${ListOfNeed['equip']}" data-equi-part="${ListOfNeed['part']}" data-equi-lvl="${ListOfNeed['lvl'] || 1}"`;
            Desc = Equipment.getPowerMarkup(ListOfNeed['equip'], ListOfNeed['part'], ListOfNeed['lvl']);
        } else if (ListOfNeed['type'] == 'item') {
            Image = Caesar['BaseData']['Items'][ListOfNeed['item']]['image'];
            Name = Caesar['BaseData']['Items'][ListOfNeed['item']]['name'];
        }
    }
    return `<div class="flex">
                <div class="prizeCol">
                    <div class="imageCol">
                        <div class="prizeBg">
                            <div class="prizeimage">
                                <div class="matrial_unit"${EquipAttrs}>
                                    <div class="img-inside-box">
                                        <div class="wrapper big-img">
                                            <div class="image" style="background-image: url(${Image})"></div>
                                        </div>
                                    </div> 
                                    <div class="txt-inside-box">
                                        <h2>${Name}</h2>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="wordsCol">
                    <ul>
                        ${Desc}
                    </ul>
                </div>
            </div>`;
};


Caesar.Contribute.PrizeBox = function(idCont) {
    var Cont = Caesar['Contribute']['List'][idCont];
    var Reword = Cont['Reword'][0];
    var Name = '';
    var Image = 'images/tech/no_army.png';
    var Desc = '';
    var EquipAttrs = '';
    if (Reword) {
        if (Reword['type'] == 'equip') {
            var EquipData = Equipment['getData'](Reword['equip'], Reword['part'], Reword['lvl']);
            if (EquipData) {
                Image = EquipData['image'];
                Name = EquipData['name'];
            }
            EquipAttrs = ` equip-unit data-equi-type="${Reword['equip']}" data-equi-part="${Reword['part']}" data-equi-lvl="${Reword['lvl'] || 1}"`;
            Desc = Equipment['getPowerMarkup'](Reword['equip'], Reword['part'], Reword['lvl']);
        } else if (Reword['type'] == 'item') {
            Image = Caesar['BaseData']['Items'][Reword['item']]['image'];
            Name = Caesar['BaseData']['Items'][Reword['item']]['name'];
        }
    }
    var ListOfNeed = {};
    for (var ii in Cont['ListOfNeed']) {
        if (Cont['ListOfNeed'][ii]['type'] == 'promotion')
            ListOfNeed = Cont['ListOfNeed'][ii];
    }
    return ` <div class="flex">
                <div class="prizeCol">
                    <div class="imageCol">
                        <div class="prizeBg">
                            <div class="prizeimage">
                                <div class="matrial_unit"${EquipAttrs}>
                                    <div class="img-inside-box">
                                        <div class="wrapper big-img">
                                            <div class="image" style="background-image: url(${Image})"></div>
                                        </div>
                                    </div> 
                                    <div class="txt-inside-box">
                                        <h2>${Name}</h2>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="wordsCol">
                    <ul>
                       ${Desc}
                    </ul>
                </div>
            </div>
            <div class="ReqFixed">
                <ul>
                    <li class="not-achieved">عدد الجائزة:${Reword['amount']}</li>
                    <li class="${ListOfNeed['promotion'] <= Caesar['DPlayer']['Player']['porm'] ? 'achieved' : 'not-achieved'}">الرتبة: ${Caesar['BaseData']['Promotion'][ListOfNeed['promotion']]['Title']}</li>
                    <li class="rtl">نسبة الحصول: 100%</li>
                </ul>
            </div>`;
};


Caesar.Contribute.RequireList = function(idCont) {
    var Cont = Caesar['Contribute']['List'][idCont];
    var List = '';

    for (var ii = 0; ii < 5; ii++) {
        var amount = 0;
        var amountNeeded = 0;
        var Image = 'images/tech/no_army.png';
        var Btn = '<div class="full-btn-3x">شراء</div>';
        if (Cont['ListOfNeed'][ii]) {
            if (Cont['ListOfNeed'][ii]['type'] == 'equip') {
                amount = Cont['ListOfNeed'][ii]['SelectedList']['length'];
                var Equip = Equipment['getData'](Cont['ListOfNeed'][ii]['equip'], Cont['ListOfNeed'][ii]['part'], Cont['ListOfNeed'][ii]['lvl']);
                Image = Equip['image'];
                Btn = `<div class="full-btn-3x SelectContReq" data-id-cont="${idCont}" data-cont-req-index="${ii}">اختيار</div>`;
                amountNeeded = Cont['ListOfNeed'][ii]['amount'];
            } else if (Cont['ListOfNeed'][ii]['type'] == 'item') {

                amount = Matrial['getPlayerAmount'](Cont['ListOfNeed'][ii]['item']);
                Image = Matrial['getMatrial'](Cont['ListOfNeed'][ii]['item'])['image'];
                Btn = `<div class="full-btn-3x BuyContReq" data-cont-req-index="${ii}">شراء</div>`;
                amountNeeded = Cont['ListOfNeed'][ii]['amount'];

            }
        }
        List += `   <li>
                        <div class="ReqUnit">
                            <div class="Reqimage">
                                <div class="ReqBg">
                                    <div class="Reqimg" style="background-image: url(${Image})"></div>
                                </div>
                            </div>
                            <div class="ReqAmount ${amount >= amountNeeded ? 'achieved' : 'not-achieved'}">${amount} / ${amountNeeded}</div>
                            <div class="ReqTitle">
                                ${Btn}
                            </div>
                        </div>
                    </li>`;
    }
    return `<ul class="flex">
                ${List}
            </ul>`;
};


Caesar['Contribute']['ContributeBox'] = function(idCont) {

    var Cat = Caesar['Contribute']['List'][idCont]['cat'];
    for (var ii in Caesar['Contribute']['List'][idCont]['ListOfNeed'])
        Caesar['Contribute']['List'][idCont]['ListOfNeed'][ii]['SelectedList'] = [];

    return `<div class="topBox flex">
                <div id="contributeBoxToUpgrade" class="col-ii">
                    ${Caesar['Contribute']['ToUpgradeBox'](idCont)}
                </div>
                <div class="col-i">
                    <div class="midCol">
                        <div class="success-rate font-2">
                            نسبة النجاح <br> 100%
                        </div>
                        <div id="${Cat == Caesar['Contribute']['For']['EquipUpgrade'] ? 'ContributeUpStart' : 'ContributeStart'}" data-id-cont="${idCont}" class="full-btn-3x">${Cat == Caesar['Contribute']['For']['EquipUpgrade'] ? 'تطوير' : 'مساهمة'}</div>
                    </div>
                </div>
                <div class="col-ii">
                   ${Caesar['Contribute']['PrizeBox'](idCont)}
                </div>
            </div>
            <div class="bottomBox flex">
                <div class="col-ii" style="width: 25%;">
                    <div class="buttonLList">
                        <div class="buttonWrapper">
                            <div class="full-btn-3x ${Cat == Caesar['Contribute']['For']['EquipUpgrade'] ? 'UpOther' : 'ConOther'}">${Cat == Caesar['Contribute']['For']['EquipUpgrade'] ? 'تطوير اخر' : 'مساهمة اخرى'}</div>
                        </div>
                        <div class="buttonWrapper">
                            <div class="full-btn-3x ${Cat == Caesar['Contribute']['For']['EquipUpgrade'] ? 'ContributeForC' : 'ContributeForUp'}">${Cat == Caesar['Contribute']['For']['EquipUpgrade'] ? 'مساهمة' : 'تطوير'}</div>
                        </div>
                        <div class="buttonWrapper">
                            <div class="full-btn-3x">المعدات الخاصة</div>
                        </div>
                        <div class="buttonWrapper">
                            <div class="full-btn-3x">شراء ذهب</div>
                        </div>
                        <div class="buttonWrapper font-2" style="width: 70%">
                             <img src="images/icons/resource/gold.png" style="width: 18px; vertical-align: middle;"> <label style="line-height: 40px;"> لديك: ${Caesar['DPlayer']['Player']['gold']}</label>
                        </div>
                    </div>
                </div>
                <div id="contributReqList" class="col-iii flex">
                    <div id="ReqListBox" class="ReqList flex">
                        ${ Caesar['Contribute']['RequireList'](idCont) }
                    </div>
                </div>
            </div>`;
};


Caesar['Contribute']['DialogBox'] = function(ContFor) {
    var idCont;
    for (var iii in Caesar['Contribute']['List']) {
        if (Caesar['Contribute']['List'][iii]['cat'] === ContFor) {
            idCont = iii;
            break;
        }
    }
    return `<div id="dialg_box" class="fullBoxContent" style="top: 125px;">
                <div class="head_bar">
                    <img src="images/style/head_bar.png">
                    <div class="title">المساهمة</div>
                </div>
                <div class="nav_bar">
                    <div class="left-nav">
                        <ul> 
                            <li class="ContributeForUp ${ContFor == Caesar['Contribute']['For']['EquipUpgrade'] ? ' selected' : ''}" >
                                تطوير
                            </li> 
                            <li class="ContributeForC ${ContFor == Caesar['Contribute']['For']['Contribute'] ? ' selected' : ''}">
                                مساهمة
                            </li>
                        </ul>
                    </div>
                    <div class="right-nav">
                        <div class="nav_icon">
                            <img class="close_dialog" src="images/btns/close_b.png" style="float: right; margin-right: 15px; margin-top: 20px">
                        </div>
                    </div>
                </div>
                <div class="box_content contributeBox solidBg">
                    ${Caesar['Contribute']['ContributeBox'](idCont)}
                </div>
            </div>`;
};


Caesar.Contribute.ReqSelectListContent = function(idCont, ReqIndex) {
    var Cont = Caesar['Contribute']['List'][idCont];
    var ReqList = Cont['ListOfNeed'][ReqIndex];
    var List = `<div class="th">
                            <div class="td_1 ellipsis" style="width: 60%">المطلوب</div>
                            <div class="td_2 ellipsis" style="width: 20%">متاح</div>
                            <div class="td_3 ellipsis" style="width: 20%">اختر</div>
                        </div>`;
    var Count = 0;
    for (var UEqui in Caesar['DPlayer']['Equip']) {
        if (Caesar['DPlayer']['Equip'][UEqui]['type'] != ReqList['equip'])
            continue;
        if (Caesar['DPlayer']['Equip'][UEqui]['part'] != ReqList['part'])
            continue;
        if (Caesar['DPlayer']['Equip'][UEqui]['lvl'] != ReqList['lvl'])
            continue;
        var Btn = `<button class="rightMark" style="background-size: auto 70%; height: 100%; width: 100%; margin: 0px; vertical-align: top"></button>`;
        if (Caesar['DPlayer']['Equip'][UEqui]['id_hero'] > 0)
            var Btn = `<button class="uiBtnCloseDown downEquipFromHero"
                                    style="background-size: 85%; height: 100%; width: 100%; margin: 0px; vertical-align: top"
                                    data-id-cont="${idCont}" data-cont-req-index="${ReqIndex}" data-id-equip="${Caesar['DPlayer']['Equip'][UEqui]['id_equip']}" 
                                    data-id-hero="${Caesar['DPlayer']['Equip'][UEqui]['id_hero']}"></button>`;
        List += `'<li class="tr">
                            <div class="td_1" style="width: 20%">
                                <div class="wrapper">
                                    <div class="image" style="background-image: url(${ Equipment['getData'](ReqList['equip'], ReqList['part'], ReqList['lvl'])['image']})"></div>
                                </div>
                            </div>
                            <div class="td_1" style="width: 40%">${ Equipment['getData'](ReqList['equip'], ReqList['part'], ReqList['lvl'])['name']}</div>
                            <div class="td_3" style="width: 20%">${Btn}</div>
                            <div class="td_4" style="width: 20%">
                                <button style="margin:0px; height: 100%; width: 100%; vertical-align: top;"
                                class="${Cont['ListOfNeed'][ReqIndex]['SelectedList']['indexOf'](Caesar['DPlayer']['Equip'][UEqui]['id_equip']) >= 0 ? 'uiCheckedBox' : 'uiUnCheckBox'}  full ConSelectReqItem"
                                 data-id-cont="${idCont}" data-cont-req-index="${ReqIndex}" data-id-equip="${Caesar['DPlayer']['Equip'][UEqui]['id_equip']}"></button>
                            </div>
                        </li>`;
        Count++;
    }
    for (var In = 9 - Count; In > 0; In--)
        List += '<li class="tr"></li>';
    $('#ContSelList')['html'](List);
};


Caesar.Contribute.ReqSelectList = function(idCont, ReqIndex) {
    var Cont = Caesar['Contribute']['List'][idCont];
    var ListOfNeed = Cont['ListOfNeed'][ReqIndex];
    if (!ListOfNeed)
        return alert_box['failMessage']('لا يمكن اختيار المتاح');
    if (ListOfNeed['type'] != 'equip')
        return alert_box['failMessage']('المعدات فقط هى ما يمكن اختيارها');
    var List = `   <div id="over_lay" class="select_over_lay">
                            <div id="select_from">
                                <div class="head_bar">
                                    <img src="images/style/head_bar.png" class="banner">
                                    <div class="title">قائمة المتاح</div>
                                    <img class="close close_select_menu" src="images/btns/close_b.png">
                                </div>
                                <p style="clear: both"></p>
                                <div id="hero-select-list">
                                    <ol id="ContSelList" style="overflow-y: hidden; outline: currentcolor none medium;" tabindex="4"></ol>
                                    <div>
                                        <div class="configBtn" id="ContSelectedReqConf">
                                            <button class="full-btn-3x" data-id-cont="${ idCont }">تأكيد</button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>`;
    $('body')['append'](List);
    Caesar.Contribute.ReqSelectListContent(idCont, ReqIndex);
    $('#ContSelList')['niceScroll'](SCROLL_BAR_PROP);
};



Caesar.Contribute.GetSelectList = function(ContFor, Offset, EquipType = 'all') {
    var StartFrom = 0;

    var FoundCount = 0;
    var ContUnit = '';
    for (var List in Caesar['Contribute']['List']) {

        var Reword = Caesar['Contribute']['List'][List]['Reword'][0];
        if (Caesar['Contribute']['List'][List]['cat'] != ContFor)
            continue;
        if (Reword['type'] == 'equip' && EquipType != 'all' && Reword['part'] != EquipType)
            continue;
        if (StartFrom < Offset) {
            StartFrom++;
            continue;
        }
        var Name = ' ';
        var Image = 'images/tech/no_army.png';
        if (Reword['type'] == 'equip') {
            Image = Equipment['getData'](Reword['equip'], Reword['part'], Reword['lvl'])['image'];
            Name = Equipment['getData'](Reword['equip'], Reword['part'], Reword['lvl'])['name'];
        } else if (Reword['type'] == 'item') {
            Image = Matrial['getMatrial'](Reword['item'])['image'];
            Name = Matrial['getMatrial'](Reword['item'])['name'];
        }

        ContUnit += `  <div class="unit-contribute" data-id-cont="${List}">
                            <div class="unite-eq">
                                <button style="background-image: url(${Image})" class="avail_equip unitCont"></button>
                            </div>  
                            <div class="title">${Name}</div>
                        </div>`;
        FoundCount++;
        if (FoundCount == 16)
            break;
    }

    for (var iii = FoundCount - 16; iii > 0; iii--)
        ContUnit += `  <div class="unit-contribute">
                            <div class="unite-eq">
                                <button style="background-image: url(${ Image })" class="avail_equip unitCont"></button>
                            </div>  
                            <div class="title">${ Name }</div>
                        </div>`;

    $('#SelectContributeList')['html'](ContUnit);

    var offsetMax = 0;
    for (var Listi in Caesar['Contribute']['List'])
        if (Caesar['Contribute']['List'][Listi]['cat'] == ContFor) {
            var RewordI = Caesar['Contribute']['List'][Listi]['Reword'][0];
            if (RewordI['type'] == 'equip' && EquipType != 'all' && RewordI['part'] != EquipType)
                continue;
            offsetMax++;
        }

    var Footer = `<div class="wrapper">
                        <div class="left">
                            <button class="GO_L_1 goContListL" data-offset="${ Offset }" data-cont-for="${ContFor}" data-offset-max="${ offsetMax }" data-filter="${ EquipType }"></button>
                        </div>
                        <div class="lable">${ (Math['ceil'](Offset / 16) + 1) }/${ Math['ceil'](offsetMax / 16) }</div>
                        <div class="right">
                            <button class="GO_R_1 goContListR"  data-offset="${ Offset }" data-cont-for="${ContFor}" data-offset-max="${ offsetMax }" data-filter="${ EquipType }"></button>
                        </div>
                    </div>`;
    $('#navigate-btn')['html'](Footer);
};



$(document)['on']('click', '#select_from #navigate-btn .goContListL', function() {
    var Offset = Number($(this)['attr']('data-offset'));
    var ContFor = $(this)['attr']('data-cont-for');
    var Filter = $(this)['attr']('data-filter');
    if (Offset - Offset % 16 - 16 < 0)
        return;
    Caesar.Contribute.GetSelectList(ContFor, Math.max(0, Offset - Offset % 16 - 16), Filter);
});


$(document)['on']('click', '#select_from #navigate-btn .goContListR', function() {
    var Offset = Number($(this)['attr']('data-offset'));
    var ContFor = $(this)['attr']('data-cont-for');
    var Filter = $(this)['attr']('data-filter');
    if (Offset - Offset % 16 + 16 >= $(this).attr('data-offset-max'))
        return;
    Caesar.Contribute.GetSelectList(ContFor, Math['max'](0, Offset - Offset % 16 + 16), Filter);
});


Caesar.Contribute.SelectContBox = function(ContFor) {

    var Box = `<div id="over_lay" class="select_over_lay">
                        <div id="select_from" style="width: 520px;margin-left: -260px;">
                            <div class="head_bar">
                                <img src="images/style/head_bar.png" class="banner">
                                <div class="title">قائمة المساهمة</div>
                                <img class="close close_select_menu" src="images/btns/close_b.png">
                            </div>
                            <p style="clear: both"></p>
                            <div style="width: 84%;margin: auto; margin-top: 35px;">
                                <div class="right-content blue-ribbon"> 
                                    <div id="eq-part-select" class="eq-select-bar">
                                        <ul${ ContFor == Caesar.Contribute.For.Contribute ? ' style="display: none;"' : '' } id="FilterContList" data-cont-for="${ ContFor }">
                                            <li class="selected">
                                                <button data-equi-part="all"      class="eq-unit-select-forCont" style="background-image: url(images/icons/hero/eq-list-all.png)"></button>
                                            </li>
                                            <li>
                                                <button data-equi-part="sword"    class="eq-unit-select-forCont" style="background-image: url(images/icons/hero/eq-list-sword.png)"></button>
                                            </li>
                                            <li>
                                                <button data-equi-part="shield"   class="eq-unit-select-forCont" style="background-image: url(images/icons/hero/eq-list-shield.png)"></button>
                                            </li>
                                            <li>
                                                <button data-equi-part="helmet"   class="eq-unit-select-forCont" style="background-image: url(images/icons/hero/eq-list-helmet.png)"></button>
                                            </li>
                                            <li>
                                                <button data-equi-part="armor"    class="eq-unit-select-forCont" style="background-image: url(images/icons/hero/eq-list-armor.png)"></button>
                                            </li>
                                            <li>
                                                <button data-equi-part="belt"     class="eq-unit-select-forCont" style="background-image: url(images/icons/hero/eq-list-belt.png)"></button>
                                            </li>
                                            <li>
                                                <button data-equi-part="ring"     class="eq-unit-select-forCont" style="background-image: url(images/icons/hero/eq-list-ring.png)"></button>
                                            </li>
                                            <li>
                                                <button data-equi-part="necklace" class="eq-unit-select-forCont" style="background-image: url(images/icons/hero/eq-list-necklase.png)"></button>
                                            </li>
                                            <li>
                                                <button data-equi-part="boot"     class="eq-unit-select-forCont" style="background-image: url(images/icons/hero/eq-list-boot.png)"></button>
                                            </li>
                                            <li>
                                                <button data-equi-part="pendant"  class="eq-unit-select-forCont" style="background-image: url(images/icons/hero/eq-list-meskah.png)"></button>
                                            </li>
                                            <li>
                                                <button data-equi-part="steed"    class="eq-unit-select-forCont" style="background-image: url(images/icons/hero/eq-list-horse.png)"></button>
                                            </li>
                                        </ul>
                                    </div>
                                    <div id="SelectContributeList" class="all-eq-table"></div>
                                    <div id="navigate-btn" class="ContNavBtn" style="margin-bottom: 10px;margin-top: 10px;">
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>`;
    $('body')['append'](Box);
    Caesar.Contribute.GetSelectList(ContFor, 0);

};

$(document)['on']('click', '#helpGateBtnWrapper', function() {
    dialogBoxShow(Caesar.Contribute.DialogBox(Caesar.Contribute.For.EquipUpgrade));
});


$(document)['on']('click', '.ContributeForUp', function() {
    $('#dialg_box').replaceWith(Caesar['Contribute']['DialogBox'](Caesar['Contribute']['For']['EquipUpgrade']));
});

$(document)['on']('click', '.ContributeForC', function() {
    $('#dialg_box').replaceWith(Caesar['Contribute']['DialogBox'](Caesar['Contribute']['For']['Contribute']));
});

$(document)['on']('click', '.SelectContReq', function() {
    var idCont = $(this)['attr']('data-id-cont');
    var ReqIndex = $(this)['attr']('data-cont-req-index');
    Caesar['Contribute']['ReqSelectList'](idCont, ReqIndex);
});

$(document)['on']('click', '.downEquipFromHero', function() {
    var idEquip = $(this)['attr']('data-id-equip');
    var idHero = $(this)['attr']('data-id-hero');
    var Hero = Caesar.Hero.getHero(idHero);
    var idCont = $(this)['attr']('data-id-cont');
    var ReqIndex = $(this)['attr']('data-cont-req-index');
    if (!Hero) {
        Caesar['Contribute']['ReqSelectListContent'](idCont, ReqIndex);
        return alert_box['failMessage']('هذة المعدة ليست بالبطل');
    }


    var Equip = Caesar['Equip']['getEquipUnit'](idEquip);
    var EquipData = Equipment['getData'](Equip['type'], Equip['part'], Equip['lvl']);

    alert_box['confirmDialog'](`تأكيد سحب ${ EquipData['name'] } من البطل ${ Hero['Hero']['name'] } (${ Hero['Hero']['lvl'] })`,
        function() {
            Caesar.Hero.getEquipOffHero(idEquip)['done'](function(data) {
                Caesar['Contribute']['ReqSelectListContent'](idCont, ReqIndex);
                var JsonData = JSON['parse'](data);
                if (JsonData['state'] == 'ok')
                    alert_box['succesMessage']('تم سحب المعدة بنجاح');
            });
        });
});



$(document)['on']('click', '.ConSelectReqItem', function() {
    var idEquip = Number($(this)['attr']('data-id-equip'));
    var idCont = $(this)['attr']('data-id-cont');
    var ReqIndex = $(this)['attr']('data-cont-req-index');
    var Cont = Caesar['Contribute']['List'][idCont];
    var Count = $('#ContSelList .uiCheckedBox')['length'];
    var Equip = Caesar['Equip']['getEquipUnit'](idEquip);

    if (Equip['id_hero'] > 0) {
        alert_box['failMessage']('عليك سحب المعدة من البطل اولا');
        $(this)['removeClass']('uiCheckedBox');
        $(this)['addClass']('uiUnCheckBox');
        Caesar['Contribute']['ReqSelectListContent'](idCont, ReqIndex);
        return;
    }
    if (Count > Cont['ListOfNeed'][ReqIndex]['amount']) {
        $(this)['removeClass']('uiCheckedBox');
        $(this)['addClass']('uiUnCheckBox');
        Caesar['Contribute']['ReqSelectListContent'](idCont, ReqIndex);
        alert_box['succesMessage']('تم تحديد العدد المطلوب');
        return;
    }
    if (Cont['ListOfNeed'][ReqIndex]['SelectedList']['indexOf'](idEquip) >= 0) {
        $(this)['removeClass']('uiCheckedBox');
        $(this)['addClass']('uiUnCheckBox');
        Caesar['Contribute']['ReqSelectListContent'](idCont, ReqIndex);
        return;
    }
    Cont['ListOfNeed'][ReqIndex]['SelectedList'].push(idEquip);
    Caesar['Contribute']['ReqSelectListContent'](idCont, ReqIndex);
});


$(document)['on']('click', '#ContSelectedReqConf button', function() {
    var idCont = $(this)['attr']('data-id-cont');
    $('#over_lay')['remove']();
    $('#ReqListBox')['html'](Caesar['Contribute']['RequireList'](idCont));
});

$(document)['on']('click', '.UpOther', function() {
    Caesar['Contribute']['SelectContBox'](Caesar['Contribute']['For']['EquipUpgrade']);
});

$(document)['on']('click', '.ConOther', function() {
    Caesar['Contribute']['SelectContBox'](Caesar['Contribute']['For']['Contribute']);
});

$(document)['on']('click', '#FilterContList li', function() {
    $('#FilterContList li')['removeClass']('selected');
    $(this)['addClass']('selected');
    var EquiPart = $(this)['children']()['attr']('data-equi-part');
    var ContFor = $('#FilterContList')['attr']('data-cont-for');
    Caesar['Contribute']['GetSelectList'](ContFor, 0, EquiPart);
});


$(document)['on']('click', '.unit-contribute', function() {
    var idCont = $(this)['attr']('data-id-cont');
    $('.close_select_menu')['click']();
    $('.contributeBox')['html'](Caesar['Contribute']['ContributeBox'](idCont));
});



$(document)['on']('click', '#ContributeUpStart', function() {

    var idCont = $(this)['attr']('data-id-cont');
    var Cont = Caesar['Contribute']['List'][idCont];
    if (!Cont['ListOfNeed'][0]['SelectedList'][0])
        return alert_box['failMessage']('عليك اختيار المعدة اولا');

    $.ajax({
        'url': `${API_URL }/api/AContribute/upgradeEquip`,
        'data': {
            'idCont': idCont,
            'idEquip': Cont['ListOfNeed'][0]['SelectedList'][0],
            'idCity': Caesar['CurrentCity']['idCity'],
            server: Caesar['Config']['idServer'],
            token: Caesar['Config']['AuthToken']
        },
        'type': 'POST',
        success: function(data, textStatus, jqXHR) {

            if (!Caesar['LBase']['isJson'](data))
                return Caesar['LBase']['Error'](data);
            var JsonData = JSON['parse'](data);

            if (JsonData['state'] === 'ok') {

                Caesar['Equip']['getEquipUnit'](JsonData['Equip']['id_equip'])['id_hero'] = JsonData['Equip']['id_hero'];
                Caesar['Equip']['getEquipUnit'](JsonData['Equip']['id_equip'])['on_hero'] = JsonData['Equip']['on_hero'];
                Caesar['Equip']['getEquipUnit'](JsonData['Equip']['id_equip'])['lvl'] = JsonData['Equip']['lvl'];
                Caesar['Equip']['distributeEquip']();
                alert_box['succesMessage']('تم تطوير المعدة بنجاح');
                $('.contributeBox')['html'](Caesar['Contribute']['ContributeBox'](idCont));

            } else if (JsonData['state'] === 'error_0') {

                alert_box['failMessage']('المساهمة غير موجودة');

            } else if (JsonData['state'] === 'error_1') {

                alert_box['failMessage']('لا تمتلك هذة المعدة');

            } else if (JsonData['state'] === 'error_2') {

                alert_box['failMessage']('لا يمكن تطوير معده يستخدمها بطل');

            } else if (JsonData['state'] === 'error_5') {

                alert_box['failMessage']('المتطلبات غير موجودة');
            }
        }
    });
});


$(document)['on']('click', '#ContributeStart', function() {
    var idCont = $(this)['attr']('data-id-cont');
    var Cont = Caesar['Contribute']['List'][idCont];

    $.ajax({
        'url': `${API_URL}/api/AContribute/contribute`,
        'data': {
            'idCont': idCont,
            'idCity': Caesar['CurrentCity']['idCity'],
            server: Caesar['Config']['idServer'],
            token: Caesar['Config']['AuthToken']
        },
        'type': 'POST',
        success: function(data, textStatus, jqXHR) {

            if (!Caesar['LBase']['isJson'](data))
                return Caesar['LBase']['Error'](data);
            var JsonData = JSON['parse'](data);

            if (JsonData['state'] === 'ok') {
                alert_box['succesMessage']('تم المساهمة بنجاح');
                Player_profile['refreshMatrialBox']()['done'](function() {
                    $('.contributeBox')['html'](Caesar['Contribute']['ContributeBox'](idCont));
                });
            } else if (JsonData['state'] === 'error_0') {

                alert_box['failMessage']('المساهمة غير موجودة');

            } else if (JsonData['state'] === 'error_5') {

                alert_box['failMessage']('المتطلبات غير موجودة');
            }
        }
    });
});


