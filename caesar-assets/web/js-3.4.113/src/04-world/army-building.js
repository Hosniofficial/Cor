var army = {

    dialogBox: function(title, nav_bar, content) {
        var nav_list = "";
        nav_bar.forEach(function(one, index) {
            nav_list += ` <li head_title = "${one["title"]}" class="${index === 0 ? "selected" : ""}" >
                                   ${one[("title_" + UserLag.language)] }
                               </li>`;
        });



        return `
                    <div id='dialg_box' class='centered-left-nav hero-dialog'>
                        <div class="head_bar">
                           <img src="images/style/head_bar.png">
                           <div class="title">${title} </div>
                        </div>
                        <div class="nav_bar">
                            <div class="left-nav">
                                <ul>${nav_list}</ul>
                            </div>
                            <div class="right-nav">
                                <div class="nav_icon">
                                    <img class="close_dialog" src="images/btns/close_b.png">
                                </div>
                            </div>
                        </div>
                        ${content}
                    </div>`;
    },

    /*
     * this will be the global list of hero
     * if   the list is for hero  all heros will be shown
     */
    hero_list: function() {


        var all_heros = "";
        var HeroLen = 0;
        var consoleHero = Caesar.CurrentCity.City.console;
        for (var iii in Caesar.DPlayer.Heros) {
            var Hero = Caesar.DPlayer.Heros[iii];
            var sel = "";
            if (Hero.Hero.id_city != Caesar.CurrentCity.City.id_city)
                continue;

            var state = '<img src="images/icons/hero/h_s_incity.png" >';
            if (Number(Hero.Hero.id_hero) === Number(consoleHero)) {

                state = '<img src="images/icons/hero/h_s_console.png">';

            } else if (Number(Hero.Hero.in_city) === Caesar.Hero.HeroState.HERO_IN_BATTEL) {

                state = '<img src="images/icons/hero/h_s_attack_2.png">';

            } else if (Number(Hero.Hero.in_city) === Caesar.Hero.HeroState.HERO_IN_GARISON) {

                state = '<img src="images/icons/hero/h_s_support.png">';

            }

            if (Number(Hero.Hero.id_hero) === Number(Caesar.CurrentHero.Hero.id_hero)) {
                sel = "selected";
            }

            all_heros += `             <div class="tr ${sel} flex" id_hero="${Hero.Hero.id_hero}">
                                            <div class="pull-L hero_lvl-box">${getArabicNumbers(Hero.Hero.lvl)}</div>
                                            <div class="hero-name ellipsis pull-L ${Hero.Hero.ultra_p > 0 ? "POT-HERO" : ""}">${Hero.Hero.name}</div>
                                            <div class="hero-state pull-L">${state}</div>
                                        </div>`;
            HeroLen++;
        }

        if (HeroLen > 13) {
            return all_heros;

        } else {
            for (var iii = 0; iii < 13 - HeroLen; iii++) {
                all_heros += "<div class='tr'></div>";
            }
            return all_heros;
        }
    },
    left_content: function() {


        var left_content = `<div class="left-content ">
                                <div id="city-hero-list" class="hero-list scrollable">
                              ${this.hero_list()}
                                </div>
                                <div id="order-hero">
                                    <div class="wrapper">
                                        <button class="order-up" data-order="up"></button>
                                        <button class="order-down" data-order="down"></button>
                                    </div>
                                </div>
                            </div>`;
        return left_content;
    },
    middle_content: function(hero) {

        if (parseInt(Caesar.CurrentHero.Hero.console) === 0) {
            var console = Translate.Button.Hero.AppointConsul[UserLag.language];
            var console_class = "add_console";
        } else {
            var console = Translate.Button.Hero.DismissConsul[UserLag.language];
            var console_class = "remove_console";
        }

        Caesar.CurrentHero.Hero.add_p_a = 0;
        Caesar.CurrentHero.Hero.add_p_b = 0;
        Caesar.CurrentHero.Hero.add_p_c = 0;


        var state = '<img src="images/icons/hero/h_s_incity.png" class="img-sml pull-R" >';
        var state_ar_title = "فى المدينة";

        if (Number(Caesar.CurrentHero.Hero.id_hero) == Caesar.CurrentCity.City.console) {

            state = '<img src="images/icons/hero/h_s_console.png"  class="pull-R">';
            state_ar_title = "قنصل المدينة";

        } else if (Number(Caesar.CurrentHero.Hero.in_city) === Caesar.Hero.HeroState.HERO_IN_BATTEL) {

            state = '<img src="images/icons/hero/h_s_attack_2.png"  class="img-sml pull-R">';
            state_ar_title = "يهاجم";

        } else if (Number(Caesar.CurrentHero.Hero.in_city) === Caesar.Hero.HeroState.HERO_IN_GARISON) {

            state = '<img src="images/icons/hero/h_s_support.png" class="img-sml pull-R">';
            state_ar_title = "حراسة";
        }

        var middle_content = `<div class="middle-content hero-profile">
                                    <div class="part-1 flex">
                                        <div class="hero_img pull-L">
                                            <img class="img-mid" src ="${Caesar.BaseData.HeroAvatar[Caesar.CurrentHero.Hero.avatar]}"/>
                                            <div class="hero_lvl-box" hero-lvl="${hero.Hero.lvl}">
                                                ${getArabicNumbers(hero.Hero.lvl)}
                                            </div>
                                        </div>
                                        <div class="hero-data pull-L">
                                            <div class="upper">
                                                <div class="pull-R">
                                                    <img src="images/btns/edit.png" class="img-sml" id="change-hero-name"/>
                                                </div>
                                                <div class="pull-R ${hero.Hero.ultra_p > 0 ? "POT-HERO" : ""}">
                                                   ${hero.Hero.name}
                                                </div>
                                            </div>
                                            <hr/>
                                            <div class="bottom flex">
                                                <div class="state-hero flex">
                                                    <span class="header-2">${state_ar_title}</span> 
                                                    ${state}
                                                </div>
                                                <div class="train btn-sml pull-R">
                                                    <button class="full-btn full-btn-3x">${Translate.Button.Hero.Exercise[UserLag.language]}</button>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div class="part-2 prief">
                                        <table border="1">
                                            <tbody>
                                                <tr>
                                                    <td>
                                                        المستوى
                                                    </td>
                                                    <td colspan="1"  hero-lvl="${hero.Hero.lvl}">
                                                      ${ getArabicNumbers(hero.Hero.lvl)}
                                                    </td>
                                                    <td colspan="2">
                                                        ${Number(hero.Hero.lvl) < 255 ? `<button class="full-btn full-btn-1x btn-sml hero_up_lvl pull-R ellipsis" ${(hero.Hero.exp >= getReqHeroXp(hero.Hero.lvl)) ? "" : "disabled='disabled'"}>
                                                            ${Translate.Button.General.Upgrade[UserLag.language]}
                                                        </button>` : ""}
                                                    </td>
                                                </tr>
                                                 <tr>
                                                    <td>
                                                        الراتب
                                                    </td>
                                                    <td colspan="1">
                                                        ${getArabicNumbers(hero.Hero.lvl * 20)}
                                                    </td>
                                                    <td colspan="2">
                                                        <button class="full-btn btn-sml pull-R full-btn-1x FIRE_HERO">${Translate.Button.Hero.Dismiss[UserLag.language]}</button>
                                                    </td>
                                                </tr>
                                                 <tr>
                                                    <td>
                                                        الامكانيات
                                                    </td>
                                                    <td colspan="3" ${hero.Hero.ultra_p > 0 ? "class='POT-HERO'" : ""}>
                                                        ${getArabicNumbers(hero.Hero.ultra_p)}
                                                    </td>
                                                </tr>
                                            </tbody>
                                        </table>
                                    </div>
                                    <div class="part-2 part-3">
                                        <table border="1">
                                            <tbody>
                                                ${Number(hero.Hero.lvl) < 255 ? `<tr>
                                                    <td>الخبرة</td>
                                                    <td colspan="2">
                                                        <div class="over-text ">${getArabicNumbers(hero.Hero.exp)}/${getReqHeroXp(hero.Hero.lvl)}</div>
                                                        <div class="colored-bar exp" style="width: ${Math.min((hero.Hero.exp / getReqHeroXp(hero.Hero.lvl)) * 100, 100)}%"></div>
                                                    </td>
                                                    <td>
                                                        <div class="full-btn btn-sml pull-R">
                                                            <div class="add_xp pluse"></div>
                                                        </div>
                                                    </td>
                                                </tr>` : ""}
                                                 <tr>
                                                    <td>
                                                        القوة البدنية
                                                    </td>
                                                    <td colspan="2">
                                                        <div class="over-text">${getArabicNumbers(hero.Hero.power)}/${getArabicNumbers(getMaxPower(hero.Hero.lvl))}</div>
                                                        <div class="colored-bar power" style="width: ${Math.min((hero.Hero.power / getMaxPower(hero.Hero.lvl)) * 100, 100)}%"></div>
                                                    </td>
                                                    <td>
                                                        <div class="full-btn btn-sml pull-R">
                                                            <div class="add_power pluse"></div>
                                                        </div>
                                                    </td>
                                                </tr>
                                                 <tr>
                                                    <td>
                                                        الولاء
                                                    </td>
                                                    <td colspan="2">
                                                        <div class="over-text">${getArabicNumbers(hero.Hero.loyal)}/100</div>
                                                        <div class="colored-bar loy" style="width: ${hero.Hero.loyal}%"></div>
                                                    </td>
                                                    <td>
                                                        <div class="full-btn btn-sml pull-R">
                                                            <div class="add_loy pluse"></div>
                                                        </div>
                                                    </td>
                                                </tr>
                                            </tbody>
                                        </table>
                                    </div>
                                   <div class="part-2 part-4">
                                        <table border="1">
                                            <tbody>
                                                <tr>
                                                    <td>
                                                        نقاط التقسيم
                                                    </td>
                                                    <td p-num="${hero.Hero.points}">
                                                       ${getArabicNumbers(hero.Hero.points)}
                                                    </td>
                                                </tr>
                                                 <tr>
                                                    <td>
                                                        قوة السيطرة
                                                    </td>
                                                    <td>
                                                         <div class="pull-L  domain-point">
                                                            <div class="point pull-L" p-num="${Number(hero.Hero.point_a)}">
                                                                ${Number(hero.Hero.point_a) + Math.ceil(Caesar.CurrentHero.Medal.medal_ceasro > Date.now() / 1000 ? (hero.Hero.point_a * 25 / 100) : 0)}
                                                            </div>
                                                            <div class="point pull-R">
                                                               + ${getArabicNumbers(hero.Hero.point_a_plus)}
                                                            </div>
                                                        </div>
                                                        <div class="pull-R">
                                                            <button class="add_point" ${Caesar.CurrentHero.Hero.points > 0 ? "" : 'disabled="disabled"'} data-point="point_a" amount="1" for="add_p_a">+</button>
                                                            <button class="add_point" ${Caesar.CurrentHero.Hero.points > 0 ? "" : 'disabled="disabled"'} data-point="point_a" amount="3" for="add_p_a">3</button>
                                                        </div>
                                                    </td>
                                                </tr>
                                                 <tr>
                                                    <td>
                                                        الشجاعة
                                                    </td>
                                                    <td>
                                                        <div class="pull-L attack-point">
                                                            <div class="point pull-L" p-num="${Number(hero.Hero.point_b)}">
                                                              ${Number(hero.Hero.point_b) + Math.ceil(Caesar.CurrentHero.Medal.medal_den > Date.now() / 1000 ? (hero.Hero.point_b * 25 / 100) : 0)}
                                                            </div>
                                                            <div class="point pull-R">
                                                               + ${getArabicNumbers(hero.Hero.point_b_plus)}
                                                            </div>
                                                        </div>
                                                        <div class="pull-R">
                                                            <button class="add_point" ${Caesar.CurrentHero.Hero.points > 0 ? "" : 'disabled="disabled"'} data-point="point_b" amount="1" for="add_p_b">+</button>
                                                            <button class="add_point" ${Caesar.CurrentHero.Hero.points > 0 ? "" : 'disabled="disabled"'} data-point="point_b" amount="3" for="add_p_b">3</button>
                                                        </div>
                                                    </td>
                                                </tr>
                                                <tr>
                                                    <td>
                                                        الدفاع
                                                    </td>
                                                    <td>
                                                        <div class="pull-L def-point">
                                                            <div class="point pull-L" p-num="${Number(hero.Hero.point_c)}">
                                                               ${parseInt(hero.Hero.point_c) + Math.ceil(Caesar.CurrentHero.Medal.medal_leo > Date.now() / 1000 ? (hero.Hero.point_c * 25 / 100) : 0)}
                                                            </div>
                                                            <div class="point pull-R">
                                                               + ${getArabicNumbers(hero.Hero.point_c_plus)}
                                                            </div>
                                                        </div>
                                                        <div class="pull-R">
                                                            <button class="add_point" ${Caesar.CurrentHero.Hero.points > 0 ? "" : 'disabled="disabled"'} data-point="point_c" amount="1" for="add_p_c">+</button>
                                                            <button class="add_point" ${Caesar.CurrentHero.Hero.points > 0 ? "" : 'disabled="disabled"'} data-point="point_c" amount="3" for="add_p_c">3</button>
                                                        </div>
                                                    </td>
                                                </tr>
                                            </tbody>
                                        </table>
                                    </div>
                                    <div class="part-5">
                                        <div class="pull-R"><button class="full-btn full-btn-3x return_points_all">${Translate.Button.Hero.Reverse[UserLag.language]}</button></div>
                                        <div class="pull-L"><button class="full-btn full-btn-3x return_points" disabled="disabled">${Translate.Button.Hero.Reset[UserLag.language]}</button></div>
                                        <div class="pull-L"><button class="full-btn full-btn-3x save_points" disabled="disabled">${Translate.Button.Hero.Save[UserLag.language]}</button></div>
                                    </div>
                                    <div class="part-6">
                                         <div class="full-btn full-btn-2x  ${console_class}">${console}</div>
                                    </div>
                                </div>`;
        return middle_content;
    },
    getCurrentArmy: function(hero) {


        return $.ajax({
            url: `${API_URL}/api/AHeroArmy/refreshHeroArmy`,
            data: {
                idHero: hero.Hero.id_hero,
                token: Caesar.Config.AuthToken,
                server: Caesar.Config.idServer
            },
            type: 'GET',
            beforeSend: function(xhr) {

            },
            success: function(data, textStatus, jqXHR) {
                if (!Caesar.LBase.isJson(data))
                    return Caesar.LBase.Error(data);

                var JsonObject = JSON.parse(data);
                Caesar.Hero.getHero(hero.Hero.id_hero).Army = JsonObject.HeroArmy;

                $("#after-ajax-hero-army").html(Hero.armyReview());
                $("#after-ajax-hero-cap").html(getArabicNumbers(getHeroCap(Caesar.Hero.getHero(hero.Hero.id_hero).Army)) + "/" + getArabicNumbers(getHeroMaxCap(Caesar.Hero.getHero(hero.Hero.id_hero))));
                $("#after-ajax-hero-cap").next(".filak").css("width", (getHeroCap(Caesar.Hero.getHero(hero.Hero.id_hero).Army) * 100 / getHeroMaxCap(Caesar.Hero.getHero(hero.Hero.id_hero))) + "%");

                army.refreshArmy_leftTrade();
                army.refreshArmy_rightTrade();

            },

            error: function(jqXHR, textStatus, errorThrown) {

                console.error(errorThrown);

            }
        });
    },
    refreshArmy_leftTrade: function(army) {
        if (!army)
            army = Caesar.CurrentHero.Army;
        var army_list = `
                        <li class="sol hero_sol dropArmyImage dargOverArmyImage" id="f_1_1" army_place="f_1"  army-type="sol-${army.f_1_type}" data-id-hero="${army.id_hero}" data-drop-place="hero" data-army-place="f_1">
                            <div class="permit-layer"></div>
                            <button class="unit-wrapper armyImageDragToChange" id="cell-1" army-type="sol-${army.f_1_type}" draggable="true" data-id-hero="${army.id_hero}" data-drag-place="hero" data-army-place="f_1">
                               <div class="img-bg" style="background-image: url(images/tech/${army_typs[army.f_1_type]})"></div>
                            </button>
                             
                            <div class="amount ${Fixed.getArmyAmountColor(army.f_1_num)}" amount="${army.f_1_num}">${getArabicNumbers(army.f_1_num)}</div>
                        </li>
                        <li class="sol hero_sol dropArmyImage dargOverArmyImage" id="f_2_1" army_place="f_2"  army-type="sol-${army.f_2_type}" data-id-hero="${army.id_hero}" data-drop-place="hero" data-army-place="f_2">
                            <div class="permit-layer"></div>
                            <button class="unit-wrapper armyImageDragToChange" id="cell-2" army-type="sol-${army.f_2_type}" draggable="true" data-id-hero="${army.id_hero}" data-drag-place="hero" data-army-place="f_2" >
                               <div class="img-bg" style="background-image: url(images/tech/${army_typs[army.f_2_type]})"></div>
                            </button>
                            <div class="amount ${Fixed.getArmyAmountColor(army.f_2_num)}" amount="${army.f_2_num}">${getArabicNumbers(army.f_2_num)}</div>
                        </li>
                        <li class="sol hero_sol dropArmyImage dargOverArmyImage" id="f_3_1" army_place="f_3"  army-type="sol-${army.f_3_type}" data-id-hero="${army.id_hero}" data-drop-place="hero" data-army-place="f_3">
                            <div class="permit-layer"></div>
                            <button class="unit-wrapper armyImageDragToChange" id="cell-3" army-type="sol-${army.f_3_type}" draggable="true" data-id-hero="${army.id_hero}" data-drag-place="hero" data-army-place="f_3">
                               <div class="img-bg" style="background-image: url(images/tech/${army_typs[army.f_3_type]})"></div>
                            </button>
                            <div class="amount ${Fixed.getArmyAmountColor(army.f_3_num)}" amount="${army.f_3_num}">${getArabicNumbers(army.f_3_num)}</div>
                        </li>
                        <li class="sol hero_sol dropArmyImage dargOverArmyImage" id="b_1_1" army_place="b_1"  army-type="sol-${army.b_1_type}" data-id-hero="${army.id_hero}" data-drop-place="hero" data-army-place="b_1">
                            <div class="permit-layer"></div>
                            <button class="unit-wrapper armyImageDragToChange" id="cell-4" army-type="sol-${army.b_1_type}" draggable="true"  data-id-hero="${army.id_hero}" data-drag-place="hero" data-army-place="b_1">
                               <div class="img-bg" style="background-image: url(images/tech/${army_typs[army.b_1_type]})"></div>
                            </button>
                            <div class="amount ${Fixed.getArmyAmountColor(army.b_1_num)}" amount="${army.b_1_num}">${getArabicNumbers(army.b_1_num)}</div>
                         </li>
                        <li class="sol hero_sol dropArmyImage dargOverArmyImage" id="b_2_1" army_place="b_2"  army-type="sol-${army.b_2_type}" data-id-hero="${army.id_hero}" data-drop-place="hero" data-army-place="b_2">
                            <div class="permit-layer"></div>
                            <button class="unit-wrapper armyImageDragToChange" id="cell-5" army-type="sol-${army.b_2_type}" draggable="true"  data-id-hero="${army.id_hero}" data-drag-place="hero" data-army-place="b_2">
                               <div class="img-bg" style="background-image: url(images/tech/${army_typs[army.b_2_type]})"></div>
                            </button>
                            <div class="amount ${Fixed.getArmyAmountColor(army.b_2_num)}" amount="${army.b_2_num}">${getArabicNumbers(army.b_2_num)}</div>
                         </li>
                        <li class="sol hero_sol dropArmyImage dargOverArmyImage" id="b_3_1" army_place="b_3"  army-type="sol-${army.b_3_type}" data-id-hero="${army.id_hero}" data-drop-place="hero" data-army-place="b_3">
                            <div class="permit-layer"></div>
                            <button class="unit-wrapper armyImageDragToChange" id="cell-6" army-type="sol-${army.b_3_type}" draggable="true" data-id-hero="${army.id_hero}" data-drag-place="hero" data-army-place="b_3">
                               <div class="img-bg" style="background-image: url(images/tech/${army_typs[army.b_3_type]})"></div>
                            </button>
                            <div class="amount ${Fixed.getArmyAmountColor(army.b_3_num)}" amount="${army.b_3_num}">${getArabicNumbers(army.b_3_num)}</div>
                        </li>
                            `;


        $("#hero-left-ol").html(army_list);
        $("#A_A_R_Hero_cap").html(getHeroCapById(army.id_hero) + "/" + getHeroMaxCap(Caesar.Hero.getHero(army.id_hero)));

    },
    refreshArmy_rightTrade: function(army) {

        if (!army) {
            if (!Caesar.NextHero || !Caesar.NextHero.Army)
                return;
            army = Caesar.NextHero.Army;
        }
        if (!army)
            return;

        var army_list = `
                        <li class="sol hero_sol dropArmyImage dargOverArmyImage" id="f_1_2" army_place="f_1"  army-type="sol-${army.f_1_type}" data-id-hero="${army.id_hero}" data-drop-place="hero" data-army-place="f_1">
                            <div class="permit-layer"></div>
                            <button class="unit-wrapper armyImageDragToChange" id="cell-1-2" army-type="sol-${army.f_1_type}" draggable="true" data-id-hero="${army.id_hero}" data-drag-place="hero" data-army-place="f_1">
                               <div class="img-bg" style="background-image: url(images/tech/${army_typs[army.f_1_type]})"></div>
                            </button>
                            <div class="amount ${Fixed.getArmyAmountColor(army.f_1_num)}" amount="${army.f_1_num}">${getArabicNumbers(army.f_1_num)}</div>
                        </li>
                        <li class="sol hero_sol dropArmyImage dargOverArmyImage" id="f_2_2" army_place="f_2"  army-type="sol-${army.f_2_type}" data-id-hero="${army.id_hero}" data-drop-place="hero" data-army-place="f_2">
                            <div class="permit-layer"></div>
                            <button class="unit-wrapper armyImageDragToChange" id="cell-2-2" army-type="sol-${army.f_2_type}" draggable="true" data-id-hero="${army.id_hero}" data-drag-place="hero" data-army-place="f_2">
                               <div class="img-bg" style="background-image: url(images/tech/${army_typs[army.f_2_type]})"></div>
                            </button>
                            <div class="amount stroke ${Fixed.getArmyAmountColor(army.f_2_num)}" amount="${army.f_2_num}">${getArabicNumbers(army.f_2_num)}</div>
                         </li>
                        <li class="sol hero_sol dropArmyImage dargOverArmyImage" id="f_3_2" army_place="f_3"  army-type="sol-${army.f_3_type}" data-id-hero="${army.id_hero}" data-drop-place="hero" data-army-place="f_3">
                            <div class="permit-layer"></div>
                            <button class="unit-wrapper armyImageDragToChange" id="cell-3-2" army-type="sol-${army.f_3_type}" draggable="true" data-id-hero="${army.id_hero}" data-drag-place="hero" data-army-place="f_3">
                               <div class="img-bg" style="background-image: url(images/tech/${army_typs[army.f_3_type]})"></div>
                            </button>
                            <div class="amount stroke ${Fixed.getArmyAmountColor(army.f_3_num)}" amount="${army.f_3_num}">${getArabicNumbers(army.f_3_num)}</div>
                        </li>
                        <li class="sol hero_sol dropArmyImage dargOverArmyImage" id="b_1_2" army_place="b_1"  army-type="sol-${army.b_1_type}" data-id-hero="${army.id_hero}" data-drop-place="hero" data-army-place="b_1">
                            <div class="permit-layer"></div>
                            <button class="unit-wrapper armyImageDragToChange" id="cell-4-2" army-type="sol-${army.b_1_type}" draggable="true" data-id-hero="${army.id_hero}" data-drag-place="hero" data-army-place="b_1">
                               <div class="img-bg" style="background-image: url(images/tech/${army_typs[army.b_1_type]})"></div>
                            </button>
                            <div class="amount stroke ${Fixed.getArmyAmountColor(army.b_1_num)}" amount="${army.b_1_num}">${getArabicNumbers(army.b_1_num)}</div>
                        </li>
                        <li class="sol hero_sol dropArmyImage dargOverArmyImage" id="b_2_2" army_place="b_2"  army-type="sol-${army.b_2_type}" data-id-hero="${army.id_hero}" data-drop-place="hero" data-army-place="b_2">
                            <div class="permit-layer"></div>
                            <button class="unit-wrapper armyImageDragToChange" id="cell-5-2" army-type="sol-${army.b_2_type}" draggable="true" data-id-hero="${army.id_hero}" data-drag-place="hero" data-army-place="b_2">
                               <div class="img-bg" style="background-image: url(images/tech/${army_typs[army.b_2_type]})"></div>
                            </button>

                             <div class="amount stroke ${Fixed.getArmyAmountColor(army.b_2_num)}" amount="${army.b_2_num}">${getArabicNumbers(army.b_2_num)}</div>
                         </li>
                        <li class="sol hero_sol dropArmyImage dargOverArmyImage" id="b_3_2" army_place="b_3"  army-type="sol-${army.b_3_type}" data-id-hero="${army.id_hero}" data-drop-place="hero" data-army-place="b_3">
                            <div class="permit-layer"></div>
                            <button class="unit-wrapper armyImageDragToChange" id="cell-6-2" army-type="sol-${army.b_3_type}" draggable="true" data-id-hero="${army.id_hero}" data-drag-place="hero" data-army-place="b_3">
                               <div class="img-bg" style="background-image: url(images/tech/${army_typs[army.b_3_type]})"></div>
                            </button>
                            <div class="amount stroke ${Fixed.getArmyAmountColor(army.b_3_num)}" amount="${army.b_3_num}">${getArabicNumbers(army.b_3_num)}</div>
                        </li>
                        `;


        $("#hero-right-ol").html(army_list);
        $("#sec-hero-filak").html(getHeroCapById(Number(army.id_hero)) + "/" + getHeroMaxCap(Caesar.Hero.getHero(army.id_hero)));

    },
    dialogBoxContent_forHeroRight: function(hero) {

        return `   <div id="hero-wrapper">
                        ${this.middle_content(hero)}
                        <div class="right-content">
                             <div class="row row-1">
                                 <div class="medal mid-1">
                                     <img src="images/icons/hero/25_domain.png" class="pull-L" m_type="medal_ceasro"/>
                                     <div class="header-2 pull-R">
                                        ${Caesar.CurrentHero.Medal.medal_ceasro > Date.now() / 1000 ? ` زيادة السيطرة بنسبة ٢٥%  : <span class="time_counter" time-end="${(Caesar.CurrentHero.Medal.medal_ceasro)}"></span>` : ""}
                                     </div>
                                 </div>
                                 <div class="medal mid-2">
                                     <img src="images/icons/hero/25_attack.png" class="pull-L" m_type="medal_den"/> 
                                     <div class="header-2 pull-R">
                                     ${Caesar.CurrentHero.Medal.medal_den > Date.now() / 1000 ? ` زيادة الشجاعة بنسبة ٢٥%  : <span class="time_counter" time-end="${(Caesar.CurrentHero.Medal.medal_den)}"></span>` : ""}
                                     </div>
                                 </div>
                                 <div class="medal mid-3">
                                     <img src="images/icons/hero/25_def.png" class="pull-L" m_type="medal_leo"/>
                                     <div class="header-2 pull-R">
                                         ${Caesar.CurrentHero.Medal.medal_leo > Date.now() / 1000 ? ` زيادة الدفاع بنسبة ٢٥%  : <span class="time_counter" time-end="${(Caesar.CurrentHero.Medal.medal_leo)}"></span>` : ""}
                                     </div>
                                 </div>
                                 <div class="medal mid-4">
                                     <img src="images/icons/hero/ceaser_eagle.png" class="pull-L" m_type="ceaser_eagle"/>
                                     <div class="header-2 pull-R"> 
                                         ${Caesar.CurrentHero.Medal.ceaser_eagle > Date.now() / 1000 ? `زيادة السعة بنسبة ٢٥%  : <span class="time_counter" time-end="${(Caesar.CurrentHero.Medal.ceaser_eagle)}"></span>` : ""}
                                     </div>
                                 </div>
                             </div>
                             <div class="row row-2 equi_preveiw">
                                ${Hero.equipBreview()}
                             </div>
                             <div class="row row-3">
                                 <div class="pull-L col-1">الفيلق</div>
                                 <div class="pull-L col-2">
                                     <div class="over-text " id="after-ajax-hero-cap">${getHeroCapById(Caesar.CurrentHero.Hero.id_hero) + "/" + getHeroMaxCap(Caesar.CurrentHero)}</div>
                                     <div class="colored-bar filak" style="width: ${Math.min((getHeroCapById(Caesar.CurrentHero.Hero.id_hero) * 100 / getHeroMaxCap(Caesar.CurrentHero)), 100) + "%"}"></div>
                                 </div>
                                 <div class="pull-L col-3">
                                     <div class="pluse add-eagle-to-hero"></div>
                                 </div>
                             </div>
                             <div class="row row-4">
                                 <div class="col-1" id="after-ajax-hero-army">
                                     ${Hero.armyReview()}
                                 </div>
                                 <div class="col-2">
                                         <button class="full-btn full-btn-3x" ${Hero.inBattel(Caesar.CurrentHero) ? "" : "disabled = 'disabled'"}>استعادة</button>
                                 </div>
                             </div>
                         </div>
                    
                    </div>`;


    },
    dialogBoxContent_forHero: function(hero) {

        var hero_content = ` <div  id="hero-dial-over-view" class="box_content hero_dial">
                               ${this.left_content()}
                               ${this.dialogBoxContent_forHeroRight(hero)}
                            </div>`;
        return hero_content;
    },
    dialogBoxContent_forCampRight: function(hero, battel) {

        if (typeof battel !== "undefined") {
            battel_data.x_coord = battel.x_coord;
            battel_data.y_coord = battel.y_coord;
            battel_data.ar_title = battel.ar_title;
            battel_data.task = battel.task;
            battel_data.time = battel.time;
            battel_data.task_title = BATTAL_TASKS[battel.task].ar_title;
            battel_data.type = battel.type;
        }


        return `<div id="hero-wrapper">
                ${this.middle_content(Caesar.CurrentHero)}
                <div class="right-content">
                    <div class="row row-1">
                        <div>
                             <label class="header-2">المهام</label>
                            <select name="target">

                                <option value="${battel_data.task}" selected> ${battel_data.task_title}</option>

                            </select>
                            <label class="header-2">هدف</label>
                            <select name="tasks">
                                <option> ${battel_data.ar_title}</option>
                            </select>
                        </div>
                        <div style="direction: rtl">
                            <label class="header-2"> وقت الارسال:</label> <span id="AFTER_AJAX_ATTACK_TIME">${changeTimeFormat(calAttakTime())}</span>
                        </div>
                        <div style="direction: rtl">
                            <label class="header-2">اعلان:</label> 
                            <input type="checkbox" name="friend" value="ON" />
                            <label class="header-2">الاصدقاء</label> 
                            <input type="checkbox" name="friend" value="ON" />
                            <label class="header-2">${Translate.Button.Chat.League[UserLag.language]}</label> 
                        </div>
                        <h1 class="header-2">شروط الانسحاب</h1>
                        <div style="direction: rtl">
                            <div>
                                <input type="checkbox" name="friend" value="ON" />
                                <label class="header-2">انتهاء كل قواتك</label> 
                            </div>
                            <div>
                                <input type="checkbox" name="friend" value="ON" />
                                <label class="header-2">انتهاء نسبة من قواتك</label> 
                            </div>
                        </div>
                    </div>
                    <div class="row row-2 equi_preveiw">
                        ${Hero.equipBreview()}
                    </div>
                    <div class="row row-3">
                        <div class="pull-L col-1">الفيلق</div>
                        <div class="pull-L col-2">
                            <div class="over-text "> ${(getHeroCapById(Caesar.CurrentHero.Hero.id_hero))}/${(getHeroMaxCap(Caesar.CurrentHero))}</div>
                            <div class="colored-bar filak" style="width:${getHeroCapById(Caesar.CurrentHero.Hero.id_hero) * 100 / getHeroMaxCap(Caesar.CurrentHero)}%"></div>
                        </div>
                        <div class="pull-L col-3">
                            <div class="pluse add-eagle-to-hero"></div>
                        </div>
                    </div>
                    <div class="row row-4">
                        <div class="col-1" id="after-ajax-hero-army">
                          ${Hero.armyReview()}
                        </div>
                        <div class="col-2">
                              <button class="full-btn full-btn-3x enter" id="start_battel"  ${ Hero.readyForBattel() ? "" : "disabled='disabled'"}>${Translate.Button.Hero.Launch[UserLag.language]}</button>
                              <button id="confirm_battel"  ${ Hero.readyForBattel() ? "" : "disabled='disabled'"}></button>
                        </div>
                    </div>
                </div>
                 </div>`;
    },
    dialogBoxContent_forCamp: function(hero, battel) {




        var camp_content = `<div class="box_content hero_dial" id="hero-dial-camp">
                                ${this.left_content()}
                                ${this.dialogBoxContent_forCampRight(hero, battel)}
                            </div>`;
        return camp_content;
    },
    rightTrade: function(sec_hero) {

        if (!sec_hero) {
            return;
        }
        Caesar.NextHero = sec_hero;
        var state = '<img src="images/icons/hero/h_s_incity.png" class="img-sml pull-R " >';
        var state_ar_title = "فى المدينة";
        if (parseInt(sec_hero.Hero.id_hero) === Caesar.CurrentCity.City.console) {

            state = '<img src="images/icons/hero/h_s_console.png"  class="pull-R">';
            state_ar_title = "قنصل المدينة";

        } else if (parseInt(sec_hero.Hero.in_city) === Caesar.Hero.HeroState.HERO_IN_BATTEL) {

            state = '<img src="images/icons/hero/h_s_attack_2.png"  class="img-sml pull-R">';
            state_ar_title = "يهاجم";

        } else if (Number(sec_hero.Hero.in_city) === Caesar.Hero.HeroState.HERO_IN_GARISON) {

            state = '<img src="images/icons/hero/h_s_support.png" class="img-sml pull-R">';
            state_ar_title = "حراسة";
        }



        var right = `
                    <div class="part-1 flex">
                        <div class="hero_img pull-L">
                            <img class="img-mid" src ="${Caesar.BaseData.HeroAvatar[Caesar.NextHero.Hero.avatar]}"/>
                            <div class="hero_lvl-box">
                                   ${(Caesar.NextHero.Hero.lvl)}
                            </div>
                        </div>
                        <div class="hero-data pull-L">
                            <div class="upper">
                                 <div class="pull-R" style="background-color: red; ">

                                </div>
                                <div class="pull-R">
                                    <div id="selected_hero">
                                        <span  ${Caesar.NextHero.Hero.ultra_p > 0 ? "class='POT-HERO'" : ""}>${Caesar.NextHero.Hero.name}</span>
                                        <span class="pull-R" style="margin-right: 3px; margin-top: 1px; display:block"><img src="images/btns/down.png" style=" height: 17px;"/></span>
                                    </div>
                                    <div id="select_hero" class="select_option" id_hero="${Caesar.NextHero.Hero.id_hero}">
                                        <ol>

                                        </ol>
                                    </div>                    
                                </div> 
                            </div>
                            <hr/>
                            <div class="bottom flex">
                                <div class="state-hero flex">
                                    <span class="header-2">${state_ar_title}</span>
                                    ${state}
                                </div>
                                <div class="train btn-sml pull-R">
                                    <button class="full-btn full-btn-3x"> ${Translate.Button.Hero.Exercise[UserLag.language]}</button>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="part-2 hero-2">
                        <ol style="direction: rtl; clear: both">
                            <li><div class="header-2">القوة البدنية</div> <div class="header-2">${Caesar.NextHero.Hero.power}/${getMaxPower(Caesar.NextHero.Hero.lvl)}</div></li>
                            <li><div class="header-2">الفيلق</div><div class="header-2"  id="sec-hero-filak">${getHeroCap(Caesar.NextHero.Army)}/${getHeroMaxCap(Caesar.NextHero)}</div></li>
                            <li><div class="header-2">قوة السيطرة</div><div class="header-2 ltr">
                                   ${(parseInt(Caesar.NextHero.Hero.point_a) + Math.ceil(Caesar.NextHero.Medal.medal_ceasro > Date.now() / 1000 ? (Caesar.NextHero.Hero.point_a * 25 / 100) : 0))} + ${sec_hero.Hero.point_a_plus}</div></li>
                            <li><div class="header-2">الشجاعة</div><div class="header-2 ltr">
                                   ${(parseInt(sec_hero.Hero.point_b) + Math.ceil(sec_hero.Medal.medal_den > Date.now() / 1000 ? (sec_hero.Hero.point_b * 25 / 100) : 0))} + ${sec_hero.Hero.point_b_plus}</div></li>
                            <li><div class="header-2"> الدفاع</div><div class="header-2 ltr">
                                   ${(parseInt(sec_hero.Hero.point_c) + Math.ceil(sec_hero.Medal.medal_leo > Date.now() / 1000 ? (sec_hero.Hero.point_c * 25 / 100) : 0))} + ${sec_hero.Hero.point_c_plus}</div></li>    
                        </ol>
                    </div>
                    <div class="row row-4 army_container" id_hero="${Caesar.NextHero.Army.id_hero}"  army="hero">
                        <div class="col-1 full">
                            <ol id="hero-right-ol">

                            </ol>
                        </div>
                    </div>
                `;

        $("#after-call-rightTrade").html(right);
        this.getCurrentArmy(Caesar.NextHero);




    },
    dialogBoxContent_forHeroTradeRight: function(hero_sec) {

        var state = '<img src="images/icons/hero/h_s_incity.png" class="img-sml pull-R" >';
        var state_ar_title = "فى المدينة";
        if (parseInt(Caesar.CurrentHero.Hero.id_hero) === Caesar.CurrentCity.City.console) {

            state = '<img src="images/icons/hero/h_s_console.png"  class="pull-R">';
            state_ar_title = "قنصل المدينة";

        } else if (parseInt(Caesar.CurrentHero.Hero.in_city) === Caesar.Hero.HeroState.HERO_IN_BATTEL) {

            state = '<img src="images/icons/hero/h_s_attack_2.png"  class="img-sml pull-R">';
            state_ar_title = "يهاجم";

        } else if (Number(Caesar.CurrentHero.Hero.in_city) === Caesar.Hero.HeroState.HERO_IN_GARISON) {

            state = '<img src="images/icons/hero/h_s_support.png" class="img-sml pull-R">';
            state_ar_title = "حراسة";
        }
        return `
                        <div id="hero-wrapper">
                            <div class="middle-content">
                                <div class="part-1 flex">
                                    <div class="hero_img pull-L">
                                        <img class="img-mid" src ="${Caesar.BaseData.HeroAvatar[Caesar.CurrentHero.Hero.avatar]}"/>
                                        <div class="hero_lvl-box">
                                           ${getArabicNumbers(Caesar.CurrentHero.Hero.lvl)}
                                        </div>
                                    </div>
                                    <div class="hero-data pull-L">
                                        <div class="upper">
                                            <div class="pull-L"></div>
                                            <div class="pull-R">
                                                   ${Caesar.CurrentHero.Hero.name}
                                            </div>
                                        </div>
                                        <hr/>
                                        <div class="bottom flex">
                                            <div class="state-hero flex">
                                                <span class="header-2">${state_ar_title}</span>
                                                ${state}
                                            </div>
                                            <div class="train btn-sml pull-R">
                                                <button class="full-btn"> ${Translate.Button.Hero.Exercise[UserLag.language]}</button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div class="part-2 hero-1">
                                    <ol style="direction: rtl; clear: both">
                                        <li><div class="header-2">القوة البدنية</div> <div class="header-2">${Caesar.CurrentHero.Hero.power}/${getMaxPower(Caesar.CurrentHero.Hero.lvl)}</div></li>
                                        <li><div class="header-2">الفيلق</div><div class="header-2" id="A_A_R_Hero_cap">${getHeroCap(Caesar.CurrentHero.Army)}/${getHeroMaxCap(Caesar.CurrentHero)}</div></li>
                                        <li><div class="header-2">قوة السيطرة</div><div class="header-2 ltr">
                                            ${parseInt(Caesar.CurrentHero.Hero.point_a) + Math.ceil(Caesar.CurrentHero.Medal.medal_ceasro > Date.now() / 1000 ? (Caesar.CurrentHero.Hero.point_a * 25 / 100) : 0)} + ${Caesar.CurrentHero.Hero.point_a_plus}</div></li>
                                        <li><div class="header-2">الشجاعة</div><div class="header-2 ltr">
                                            ${parseInt(Caesar.CurrentHero.Hero.point_b) + Math.ceil(Caesar.CurrentHero.Medal.medal_den > Date.now() / 1000 ? (Caesar.CurrentHero.Hero.point_b * 25 / 100) : 0)} + ${Caesar.CurrentHero.Hero.point_b_plus}</div></li>
                                        <li><div class="header-2"> الدفاع</div><div class="header-2 ltr">
                                            ${parseInt(Caesar.CurrentHero.Hero.point_c) + Math.ceil(Caesar.CurrentHero.Medal.medal_leo > Date.now() / 1000 ? (Caesar.CurrentHero.Hero.point_c * 25 / 100) : 0)} + ${Caesar.CurrentHero.Hero.point_c_plus}</div></li>    
                                    </ol>
                                </div>
                                <div class="row row-4 army_container" id_hero="${Caesar.CurrentHero.Hero.id_hero}"  army="hero">
                                    <div class="col-1 full">
                                        <ol id="hero-left-ol">
                                         
                                        </ol>
                                    </div>
                                </div>
                            </div>
                            <div class="mid-of-mid pull-L">
                                <div class="trade-btns">
                                    <div class="trade">
                                        <button  id="swap_army"></button>
                                    </div>
                                    <div class="down">
                                        <button  id="left-down" id_hero = "${Caesar.CurrentHero.Hero.id_hero}"></button>
                                        <button  id="right-down" id_hero = "${Caesar.NextHero !== null ? Caesar.NextHero.Hero.id_hero : -1}"></button>
                                    </div>
                                </div>
                            </div>
                            <div class="right-content" id="after-call-rightTrade"> 
                                
                            </div>
                               
                            <div id="down-trade-army" class="down-trade army_container" army="city">
                                ${this.downTradeArmy()}
                            </div>
                        </div>`;
    },
    dialogBoxContent_forHeroTrade: function(hero_sec) {



        var heroTrade = `<div class="box_content hero_dial for_trade">
                            ${this.left_content()}
                            ${this.dialogBoxContent_forHeroTradeRight(hero_sec)}
                        </div>`;
        return heroTrade;
    },
    downTradeArmy() {
        return `<ul>
                    <li class="sol dropArmyImage dargOverArmyImage"  id="d_1" army-type="sol-1" data-drop-place="city" data-army-place="army_a">
                        <div class="permit-layer"></div>
                        <button class="sol-down img armyImageDragToChange" id="sol-1" army-type="sol-1" draggable="true" data-drag-place="city" data-army-place="army_a">
                            <div class="img-bg" style="background-image: url(images/tech/soldier01.jpg)"></div>
                        </button>
                        <div class="amount stroke ${Fixed.getArmyAmountColor(Caesar.CurrentCity.City.army_a)}" amount="${Caesar.CurrentCity.City.army_a}">${Caesar.CurrentCity.City.army_a}</div>
                    </li>
                    <li class="sol dropArmyImage dargOverArmyImage"  id="d_2"  army-type="sol-2" data-drop-place="city" data-army-place="army_b">
                        <div class="permit-layer"></div>
                        <button class="sol-down img armyImageDragToChange" id="sol-2" army-type="sol-2" draggable="true" data-drag-place="city" data-army-place="army_b">
                             <div class="img-bg" style="background-image: url(images/tech/soldier02.jpg)"></div>
                        </button>
                        <div class="amount stroke ${Fixed.getArmyAmountColor(Caesar.CurrentCity.City.army_b)}" amount="${Caesar.CurrentCity.City.army_b}">${Caesar.CurrentCity.City.army_b}</div>
                    </li>
                    <li class="sol dropArmyImage dargOverArmyImage"  id="d_3"  army-type="sol-3"  data-drop-place="city" data-army-place="army_c">
                        <div class="permit-layer"></div>
                        <button class="sol-down img armyImageDragToChange" id="sol-3" army-type="sol-3" draggable="true" data-drag-place="city" data-army-place="army_c">
                             <div class="img-bg" style="background-image: url(images/tech/soldier03.jpg)"></div>
                        </button>
                        <div class="amount stroke ${Fixed.getArmyAmountColor(Caesar.CurrentCity.City.army_c)}" amount="${Caesar.CurrentCity.City.army_c}">${Caesar.CurrentCity.City.army_c}</div>
                    </li>
                    <li class="sol dropArmyImage dargOverArmyImage"  id="d_4"  army-type="sol-4"  data-drop-place="city" data-army-place="army_d">
                        <div class="permit-layer"></div>
                        <button class="sol-down img armyImageDragToChange" id="sol-4" army-type="sol-4" draggable="true" data-drag-place="city" data-army-place="army_d">
                             <div class="img-bg" style="background-image: url(images/tech/soldier04.jpg)"></div>
                        </button>
                        <div class="amount stroke ${Fixed.getArmyAmountColor(Caesar.CurrentCity.City.army_d)}" amount="${Caesar.CurrentCity.City.army_d}">${Caesar.CurrentCity.City.army_d}</div>
                    </li>
                    <li class="sol dropArmyImage dargOverArmyImage"  id="d_5"  army-type="sol-5"  data-drop-place="city" data-army-place="army_e">
                        <div class="permit-layer"></div>
                        <button  class="sol-down img armyImageDragToChange" id="sol-5" army-type="sol-5" draggable="true" data-drag-place="city" data-army-place="army_e">
                             <div class="img-bg" style="background-image: url(images/tech/soldier05.jpg)"></div>
                        </button>
                        <div class="amount stroke ${Fixed.getArmyAmountColor(Caesar.CurrentCity.City.army_e)}" amount="${Caesar.CurrentCity.City.army_e}">${Caesar.CurrentCity.City.army_e}</div>
                    </li>
                    <li class="sol dropArmyImage dargOverArmyImage"  id="d_6"  army-type="sol-6" data-drop-place="city" data-army-place="army_f">
                        <div class="permit-layer"></div>
                        <button class="sol-down img armyImageDragToChange"  id="sol-6" army-type="sol-6" draggable="true" data-drag-place="city" data-army-place="army_f">
                            <div class="img-bg" style="background-image: url(images/tech/soldier06.jpg)"></div>
                        </button>
                        <div class="amount stroke ${Fixed.getArmyAmountColor(Caesar.CurrentCity.City.army_f)}" amount="${Caesar.CurrentCity.City.army_f}">${Caesar.CurrentCity.City.army_f}</div>
                    </li>
                </ul>`;
    },
    'getEquipList': function(offset, partFilter) {
        isNaN(offset) && (offset = 0);
        typeof partFilter != 'string' && (partFilter = 'all');
        var pageSize = 24,
            availableEquipments = [],
            html = '';
        for (var equipmentKey in Caesar['DPlayer']['Equip'])
            if ((partFilter === Caesar['DPlayer']['Equip'][equipmentKey]['part'] || partFilter === 'all') && !Caesar['DPlayer']['Equip'][equipmentKey]['id_hero'])
                availableEquipments.push(Caesar['DPlayer']['Equip'][equipmentKey]);

        var totalPages = Math['max'](Math['ceil'](availableEquipments.length / pageSize), 1);
        offset = Number(offset);
        if (isNaN(offset) || offset < 0)
            offset = 0;
        offset = Math['min'](Math['floor'](offset / pageSize) * pageSize, (totalPages - 1) * pageSize);

        for (var slotIndex = 0; slotIndex < pageSize; slotIndex++) {
            var equipmentIndex = offset + slotIndex,
                equipment = availableEquipments[equipmentIndex];
            if (equipment) {
                var equipmentType = equipment['type'],
                    equipmentPart = equipment['part'],
                    equipmentLevel = equipment['lvl'];
                html += '<div class=\"unite-eq\">\x0a                                    <button style=\"background-image: url(' + Equipment['getImage'](equipmentType, equipmentPart, equipmentLevel) + ')\" \x0a                                 id_equip =\"' + equipment['id_equip'] + '\" equip_part=\"' + equipmentPart + '\"\x0a                                         equip_type=\"' + equipmentType + '\" data-list-part=\"' + partFilter + '\"\x0a                                         data-offset=\"' + equipmentIndex + '\"\x0a                                         class=\"avail_equip putable-equi equip-unit\" data-equi-part=\"' + equipmentPart + '\" data-equi-lvl=\"' + equipmentLevel + '\" data-equi-type=\"' + equipmentType + '\"\x0a                                        ></button>\x0a                             </div> ';
            } else {
                html += ' <div class=\"unite-eq\">\x0a                                    <button disabled=\"disabled\" class=\"avail_equip\" style=\"background-image: url(images/icons/hero/eq-bg.png)\"></button>\x0a                                </div>  ';
            }
        }
        var currentPage = Math['floor'](offset / pageSize) + 1;
        $('#navigate-btn .lable')['html'](currentPage + '/' + totalPages);
        $('#navigate-btn')['attr']('data-offset', offset);
        return html;
    },
    'HeroEquipUnit': function(Part) {
        return `<div class="EquiUnitWrapper wrapper">
                    <button style="background-image: url(${getEquipData(Caesar['CurrentHero']['Equip'][Part])['image']})" 
                        id="${Part} " equip_part="helmet" id_equip="${getEquipData(Caesar['CurrentHero']['Equip'][Part])['id_equip']}"
                        class="on_equip equip-unit" data-equi-type="${getEquipData(Caesar['CurrentHero']['Equip'][Part])['type']}" 
                        data-equi-lvl="${getEquipData(Caesar['CurrentHero']['Equip'][Part])['lvl']}" data-equi-part="${Part }"></button>
                </div>`;
    },
    'HeroEquip': function() {

        var EquipTab = `<div id="HeroEquipBox" class="equip">
                            <table>
                                <tbody>
                                    <tr>
                                        <td class="eq-helmet">
                                            ${ this.HeroEquipUnit('helmet') }
                                        </td>
                                        <td colspan="2"></td>
                                        <td class="eq-beads">
                                            ${this.HeroEquipUnit('pendant') }
                                        </td>
                                    </tr>
                                    <tr>
                                        <td class="eq-neck">
                                            ${this.HeroEquipUnit('necklace') }
                                        </td>
                                        <td colspan="2"></td>
                                        <td class="eq-belt">
                                            ${this.HeroEquipUnit('belt') }
                                        </td>
                                    </tr>
                                    <tr>
                                        <td>
                                            ${this.HeroEquipUnit('armor') }
                                        </td>
                                        <td colspan="2"></td>
                                        <td class="eq-ring">
                                            ${this.HeroEquipUnit('ring') }
                                        </td>
                                    </tr>
                                    <tr>
                                        <td class="eq-boot">
                                            ${this.HeroEquipUnit('boot') }
                                        </td>
                                        <td class="eq-sword">
                                            ${this.HeroEquipUnit('sword') }
                                        </td>
                                        <td class="eq-shield">
                                            ${this.HeroEquipUnit('shield') }
                                        </td>
                                        <td class="eq-horse">
                                            ${this.HeroEquipUnit('steed') }
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>`;

        $('#HeroEquipBox').replaceWith(EquipTab);

        return EquipTab;
    },
    'dialogBoxContent_forEquiRight': function() {
        var EquipList = this['getEquipList']();
        return `<div id="hero-wrapper">
                    <div class="middle-content">
                        <div class="part-1 hero-name">
                            <h1 class="header-2 banner-red">${ Caesar['CurrentHero']['Hero']['name'] }</h1>
                        </div>
                        ${ this.HeroEquip() }
                        <div class="row row-4">
                            <div class="col-1 full" id="after-ajax-hero-army">
                               ${ Hero['armyReview']() }
                            </div>
                        </div>
                    </div>
                    <div class="right-content blue-ribbon"> 
                        <div  id="eq-part-select"  class="eq-select-bar">
                            <ul>
                                <li class="selected">
                                    <button data-equi-part="all" class="eq-unit-select" style="background-image: url(images/icons/hero/eq-list-all.png)"></button>
                                </li>
                                <li>
                                    <button data-equi-part="sword" class="eq-unit-select" style="background-image: url(images/icons/hero/eq-list-sword.png)"></button>
                                </li>
                                <li>
                                    <button data-equi-part="shield" class="eq-unit-select" style="background-image: url(images/icons/hero/eq-list-shield.png)"></button>
                                </li>
                                <li>
                                    <button data-equi-part="helmet" class="eq-unit-select" style="background-image: url(images/icons/hero/eq-list-helmet.png)"></button>
                                </li>
                                <li>
                                    <button data-equi-part="armor" class="eq-unit-select" style="background-image: url(images/icons/hero/eq-list-armor.png)"></button>
                                </li>
                                <li>
                                    <button data-equi-part="belt" class="eq-unit-select" style="background-image: url(images/icons/hero/eq-list-belt.png)"></button>
                                </li>
                                <li>
                                    <button data-equi-part="ring" class="eq-unit-select" style="background-image: url(images/icons/hero/eq-list-ring.png)"></button>
                                </li>
                                <li>
                                    <button data-equi-part="necklace" class="eq-unit-select" style="background-image: url(images/icons/hero/eq-list-necklase.png)"></button>
                                </li>
                                <li>
                                    <button data-equi-part="boot" class="eq-unit-select" style="background-image: url(images/icons/hero/eq-list-boot.png)"></button>
                                </li>
                                <li>
                                    <button data-equi-part="pendant" class="eq-unit-select" style="background-image: url(images/icons/hero/eq-list-meskah.png)"></button>
                                </li>
                                <li>
                                    <button data-equi-part="steed" class="eq-unit-select" style="background-image: url(images/icons/hero/eq-list-horse.png)"></button>
                                </li>
                            </ul>
                        </div>
                        <div id="equip-list-heroDia" class="all-eq-table">
                            ${ EquipList }
                        </div>
                        <div id="navigate-btn" data-offset="0">
                            <div class="wrapper">
                                <div class="left">
                                    <button  class="GO_L_1 go-one-page-eq-left"></button>
                                </div>
                                <div class="lable">
                                    1/${ Math['max'](Math['ceil'](Caesar['DPlayer']['Equip']['filter'](function (Hero) {
                                                return !Hero['id_hero'];
                                            })['length'] / 24), 1) }
                                </div>
                                <div class="right">
                                    <button class="GO_R_1 go-one-page-eq-right"></button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>`;
    },
    'dialogBoxContent_forEqui': function() {
        var Box = `<div  id="hero-dial-equip" class="box_content hero_dial hero-equip">
                            ${ this['left_content']() }  
                            ${ this['dialogBoxContent_forEquiRight']() }
                        </div>`;
        return Box;
    },
    dialogBoxContent_forHeroLearnRight: function(hero) {

        return `
                <div id="hero-wrapper">
                    ${this.middle_content(hero)}
                    <div class="right-content learn_hero">
                        <div class="row row-1">
                            <p>
                                 بعد اختيار احدى صفات البطل  ( الشجاعة , قوة السيطرة , الدفاع)
                                 التى تريد تطويرها عليك اختيار نوع الميدالية ثم اضغط تعليم
                                 لإنهاء العملية؛ لكل نوع من الميداليات نسب مختلفة من النجاح والفشل.
                            </p>
                            <ul>
                                <li>    
                                    <input id="trigger_1" type="radio" name="point_plus_for" checked="true"  value="point_a_plus">
                                    <label for="trigger_1" class="checker"></label>
                                    <span> قوة السيطرة</span>
                                </li>
                                <li>    
                                    <input id="trigger_2" type="radio" name="point_plus_for"  value="point_b_plus">
                                    <label for="trigger_2" class="checker"></label>
                                    <span> الشجاعة</span>
                                </li>
                                <li>    
                                    <input id="trigger_3" type="radio" name="point_plus_for"  value="point_c_plus">
                                    <label for="trigger_3" class="checker"></label>
                                    <span> الدفاع</span>
                                </li>
                            </ul>
                        </div>
                        <div class="row row-2">
                            <div class="max-point">
                                <h1>
                                    اقصى عدد نقاط للسيطرة: ١٠ نقاط
                                </h1>
                                <h1>
                                    اقصى عدد نقاط للشجاعة: ١٠ نقاط
                                </h1>
                                <h1>
                                    اقصى عدد نقاط للدفاع: ١٠ نقاط
                                </h1>

                            </div>
                            <div class="promotion">
                                <div class="th ellipsis">${Translate.Title.TH.RquiredNobleRank[UserLag.language]}</div>
                                <div class="trow bg-btn-blu" id="req_for_medal">قسطور</div>
                                <div class="th ellipsis">${Translate.Title.TH.CurrentNobleRank[UserLag.language]}</div>
                                <div class="trow bg-btn-blu" >${Caesar.BaseData.Promotion[Caesar.DPlayer.Player.porm].Title}</div>
                            </div>
                        </div>
                        <div class="row row-3">
                        </div>
                        <div class="row row-4">
                            <div matrial_type="motiv_7" class="matrial_unit">
                                <div class="img-inside-box">
                                    <div class="player_amount">
                                        <img src="images/icons/shopQuantityBG.png">
                                        <p id="medal_amount_player">${getArabicNumbers(Matrial.getPlayerAmount("medal_bronz"))}</p>
                                    </div>
                                    <img id="medal_image" src="${Caesar.BaseData.Items['medal_bronz'].image}" class="big-img">

                                </div>
                            </div>
                            <div class="col-2">
                                <ul>
                                    <li>    
                                        <input id="use_coper_med" type="radio" name="used_meddal" class="check-for-medal" checked="true" value="medal_bronz">
                                        <label for="use_coper_med" class="checker"></label>
                                        <span>استعمال ١٠ ميداليات نحاسية</span>
                                    </li>
                                    <li>    
                                        <input id="use_silver_med" type="radio" name="used_meddal" class="check-for-medal"  value="medal_silver">
                                        <label for="use_silver_med" class="checker"></label>
                                        <span>استعمال ١٠ ميداليات فضية</span>
                                    </li>
                                    <li>    
                                        <input id="use_golden_med" type="radio" name="used_meddal" class="check-for-medal"   value="medal_gold">
                                        <label for="use_golden_med" class="checker"></label>
                                        <span>استعمال ١٠ ميداليات ذهبية</span>
                                    </li>
                                </ul>
                            </div>
                        </div>
                        <div class="row row-5">
                            <button  class="full-btn full-btn-3x" id="learn-hero-point">${Translate.Button.Hero.Educate[UserLag.language]}</button>
                        </div>
                    </div>
                </div>`;
    },
    dialogBoxContent_forHeroLearn: function(hero) {

        var camp_content = `<div class="box_content hero_dial">
                                ${this.left_content()}
                                ${this.dialogBoxContent_forHeroLearnRight(hero)}
                            </div>`;
        return camp_content;
    }
};

$(document).on("drop", ".dropArmyImage", function(e) {
    e.preventDefault();
    e.stopPropagation();
    Caesar.HeroArmy.dropArmy(e, this);
});

$(document).on("dragover", ".dargOverArmyImage", function(e) {
    allowDrop(e);
});
$(document).on("dragstart", ".armyImageDragToChange", function(e) {

    Caesar.HeroArmy.dragArmy(e, this);
});
$(document).on("dragend", ".armyImageDragToChange", function(e) {
    Caesar.HeroArmy.dragArmyEnd(e, this);
});
/*___________________________clickable nav bar________________________________*/

$(document).on("click", ".left-nav ul  li", function() {

    var head_tite = $(this).attr("head_title");

    switch (head_tite) {
        case "hero":
            var content = army.dialogBoxContent_forHeroRight(Caesar.CurrentHero);
            $("#hero-wrapper").replaceWith(content);
            $(".box_content").attr("class", "box_content hero_dial");
            $(".box_content").attr("id", "hero-dial-over-view");
            break;
        case "trade":
            Caesar.NextHero = null;
            for (var iii in Caesar.DPlayer.Heros) {
                var Hero = Caesar.DPlayer.Heros[iii];
                if (Number(Caesar.CurrentCity.City.id_city) !== Number(Hero.Hero.id_city))
                    continue;
                if (Number(Caesar.CurrentHero.Hero.id_hero) === Number(Hero.Hero.id_hero))
                    continue;
                if (Number(Hero.Hero.in_city) !== 1)
                    continue;
                Caesar.NextHero = Hero;
                break;
            }

            var content = army.dialogBoxContent_forHeroTradeRight();
            $("#hero-wrapper").replaceWith(content);
            $(".box_content").attr("class", "box_content hero_dial for_trade");
            $(".box_content").removeAttr("id");
            army.rightTrade(Caesar.NextHero);
            army.refreshArmy_leftTrade();
            break;

        case "equi":
            var content = army.dialogBoxContent_forEquiRight();
            $("#hero-wrapper").replaceWith(content);
            $(".box_content").attr("class", "box_content hero_dial hero-equip");
            $(".box_content").attr("id", "hero-dial-equip");
            break;

        case "camp":

            var content = army.dialogBoxContent_forCampRight(Caesar.CurrentHero);
            $("#hero-wrapper").replaceWith(content);
            $(".box_content").attr("class", "box_content hero_dial");
            $(".box_content").attr("id", "hero-dial-camp");
            break;
        case "hero_learning":

            var content = army.dialogBoxContent_forHeroLearnRight(Caesar.CurrentHero);
            $("#hero-wrapper").replaceWith(content);
            $(".box_content").attr("class", "box_content hero_dial");
            $(".box_content").removeAttr("id");
            break;
    }

});




// to  swap  army brtween heros





function findMaxNumForArmyBuild(army_type) {
    var army_obj = Caesar.BaseData.Army[army_type];
    if (!army_obj) return 0;

    var currentCity = (Caesar.CurrentCity && Caesar.CurrentCity.City) ? Caesar.CurrentCity.City : {};
    var min_num = Infinity;

    if (army_obj.food > 0) {
        min_num = Math.min(min_num, Math.floor((Number(currentCity.food) || 0) / army_obj.food));
    }
    if (army_obj.coin > 0) {
        min_num = Math.min(min_num, Math.floor((Number(currentCity.coin) || 0) / army_obj.coin));
    }
    if (army_obj.wood > 0) {
        min_num = Math.min(min_num, Math.floor((Number(currentCity.wood) || 0) / army_obj.wood));
    }
    if (army_obj.stone > 0) {
        min_num = Math.min(min_num, Math.floor((Number(currentCity.stone) || 0) / army_obj.stone));
    }
    if (army_obj.metal > 0) {
        min_num = Math.min(min_num, Math.floor((Number(currentCity.metal) || 0) / army_obj.metal));
    }
    if (army_obj.people > 0) {
        min_num = Math.min(min_num, Math.floor((Number(currentCity.pop) || 0) / army_obj.people));
    }
    if (!isFinite(min_num)) min_num = 0;

    if (army_type === "wall_a" || army_type === "wall_b" || army_type === "wall_c") {
        var currentCityId = Number(currentCity.id_city) || 0;
        var cityData = (Caesar.City && typeof Caesar.City.getCity === "function") ? Caesar.City.getCity(currentCityId) : null;
        var wallLvl = Number(cityData && cityData.BuildingLvl ? cityData.BuildingLvl["wall"] : 0) || 0;
        var wallCap = Number(currentCity.wall_cap);
        if (isNaN(wallCap) || wallCap <= 0) {
            wallCap = wallLvl * 5000;
        }

        var built_space = (Number(currentCity.wall_a) || 0) * 1 +
            (Number(currentCity.wall_b) || 0) * 3 +
            (Number(currentCity.wall_c) || 0) * 5;

        // Account for active queued wall tasks in Caesar.TimedTask.TaskList.Army
        var queued_space = 0;
        var wallSpaceMap = { "wall_a": 1, "wall_b": 3, "wall_c": 5 };
        if (Caesar.TimedTask && Caesar.TimedTask.TaskList && Caesar.TimedTask.TaskList.Army) {
            for (var tId in Caesar.TimedTask.TaskList.Army) {
                var task = Caesar.TimedTask.TaskList.Army[tId];
                if (Number(task.id_city) === currentCityId) {
                    var qType = task.army_type || task.item_id;
                    if (wallSpaceMap[qType]) {
                        var qAmount = Number(task.amount || task.lvl_to) || 0;
                        queued_space += qAmount * wallSpaceMap[qType];
                    }
                }
            }
        }

        var total_used_space = built_space + queued_space;
        var available_space = Math.max(0, wallCap - total_used_space);
        var unit_space = Number(army_obj.wall_space) || 1;
        var max_by_space = Math.floor(available_space / unit_space);

        min_num = Math.min(max_by_space, min_num);
    }

    return Math.max(0, Math.floor(min_num));
}

// build army




$(document).on("dragover dragenter drop paste", "input, .only_num", function(e) {
    if ($(this).attr("data-pastable") !== "true") {
        e.preventDefault();
        alert_box.failMessage("لا يمكنك النسخ بهذه الطريقة");
    }


});


$(document).on("click", ".build_army", function() {


    var self_ = $(this);
    var army_type = null;
    var building_place = $("#dialg_box .mili_building").attr("data-building-place");
    var image = $(".selected_sol").children("img").attr("src");
    var ar_title = $(".selected_sol").children(".title").html();
    var lvl = $("#dialg_box .mili_building").attr("data-building-lvl");
    var amount = Number($(".sol-2-build-amount").val());
    var dividBy = $("#select-production select").val();

    if (isNaN(amount) || amount < 1) {
        alert_box.confirmMessage("لا يمكنك تجنيد هذه الكمية");
        return;
    }


    var working_count = 0;
    /*  first get the working count */
    for (var uuu in Caesar.TimedTask.TaskList.Army) {

        if (Number(Caesar.CurrentCity.City.id_city) !== Number(Caesar.TimedTask.TaskList.Army[uuu].id_city))
            continue;
        if (Caesar.TimedTask.TaskList.Army[uuu].place !== building_place)
            continue;
        working_count++;
    }


    if (dividBy === "none" && (working_count >= 10 || Number(Caesar.City.getCity().BuildingLvl[building_place]) <= working_count)) {
        alert_box.confirmMessage("وصل عدد المتدربين الى اقصى مستوى لا يمكنك تدريب قوات اخرى");
        return;
    }


    $(".sol-2-build").each(function() {
        if ($(this).hasClass("selected_sol")) {
            army_type = $(this).attr("army_type");
        }
    });

    if (army_type === "wall_a" || army_type === "wall_b" || army_type === "wall_c") {
        if (amount > findMaxNumForArmyBuild(army_type)) {
            alert_box.confirmMessage("مساحة الدفاعات داخل السور لا  تكفى للعدد الحالى ");
            return;
        }
    }




    if (Caesar.BaseData.Army[army_type].condetion.place_lvl > Caesar.City.getCity().BuildingLvl[building_place] ||
        Caesar.BaseData.Army[army_type].condetion.lvl > Caesar.DPlayer.PlayerEdu[Caesar.BaseData.Army[army_type].condetion.study]) {
        alert_box.confirmMessage("لا يستوفى هذا المبنى الشروط اللازمة لبناء الجيش");
        return;
    }


    if (army_type === null) {

        alert_box.confirmMessage("عليك اختيار نوع القوات لإنتاجه");

    } else if (amount > findMaxNumForArmyBuild(army_type)) {

        alert_box.confirmMessage("لا يمكنك انتاج هذا العدد من الجنود");

    } else if (!amount) {

        alert_box.confirmMessage("عليك تحديد العدد المطلوب إنتاجه");

    } else {
        var idCity = Caesar.CurrentCity.City.id_city;
        $.ajax({
            url: `${API_URL}/api/AArmyBuild/buildArmy`,
            data: {
                amount: amount,
                armyType: army_type,
                idCity: Caesar.CurrentCity.City.id_city,
                buildingPlace: building_place,
                templePlace: (cityHasType(BUILDING_TYPS.WORSHIP) && Number(Caesar.CurrentCity.City.helper) === 3) ? cityHasType(BUILDING_TYPS.WORSHIP) : false,
                divideBy: dividBy,
                token: Caesar.Config.AuthToken,
                server: Caesar.Config.idServer
            },
            type: 'POST',
            beforeSend: function(xhr) {
                self_.attr("disabled", "disabled");
                waitCursor();
            },
            success: function(data, textStatus, jqXHR) {

                self_.removeAttr("disabled");
                unwaitCursor();

                if (isJson(data)) {
                    var json_data = typeof data === "string" ? JSON.parse(data) : data;
                } else {
                    Caesar.LBase.Error(data);
                    return;
                }


                if (json_data.state === "ok") {

                    /* calculate the decrease in city resources*/
                    Caesar.City.getCity(idCity).City = json_data.City;
                    city_profile.refresh_resource_view();


                    for (var ii in json_data.armyBatches) {
                        Caesar.TimedTask.TaskList.Army[json_data.armyBatches[ii].id] = json_data.armyBatches[ii];
                    }
                    Caesar.TimedTask.refreshListView();
                    Building.militrayProduction.left(building_place);
                    $(".sol-2-build-amount").val(0);

                } else if (json_data.state === "error_1") {
                    alert_box.failMessage(json_data.msg || "مساحة الدفاعات داخل السور لا تكفى للعدد المطلوب");
                } else if (json_data.state === "error_2") {
                    alert_box.failMessage(json_data.msg || "عدد السكان العاطلين لا يكفى للعدد المطلوب");
                } else if (json_data.state === "error_3") {
                    alert_box.failMessage("نوع التقسيم غير معروف");
                } else if (json_data.state === "error_4") {
                    alert_box.failMessage("الكمية غير صحيحة");
                } else if (json_data.state === "error_5") {
                    alert_box.failMessage("الموارد غير كافية");
                } else if (json_data.state === "error_7_1") {
                    alert_box.failMessage("مستوى المبنى غير كافى");
                } else if (json_data.state === "error_7") {
                    alert_box.failMessage("وصل عدد الدفعات الى الحد الاقصى فى المبنى");
                } else if (json_data.state === "error_no_available_building") {
                    alert_box.failMessage(json_data.msg || "لا توجد ثكنة متاحة بدون دفعات تصنيع نشطة");
                } else if (json_data.state === "error_6_2") {
                    alert_box.failMessage("مستوى الدراسة غير كافى");
                } else {

                    alert_box.confirmMessage("حدث خطأ");

                }



            },
            error: function(jqXHR, textStatus, errorThrown) {
                console.error(errorThrown);
            }
        });

    }


});


$(document).on("keyup change", ".sol-2-build-amount", function() {
    var army_type = $("#dialg_box .middle-content .selected_sol").attr("army_type");

    if (!army_type) {
        return false;
    }
    var army = Caesar.BaseData.Army[army_type];
    if (!army) {
        return false;
    }
    var rawVal = $(this).val();
    var val_ = Math.max(1, parseInt(rawVal, 10) || 0);

    var foodVal = (Number(army.food) || 0) === 0 ? "---" : Math.max(army.food * val_, army.food);
    var woodVal = (Number(army.wood) || 0) === 0 ? "---" : Math.max(army.wood * val_, army.wood);
    var metalVal = (Number(army.metal) || 0) === 0 ? "---" : Math.max(army.metal * val_, army.metal);
    var coinVal = (Number(army.coin) || 0) === 0 ? "---" : Math.max(army.coin * val_, army.coin);
    var stoneVal = (Number(army.stone) || 0) === 0 ? "---" : Math.max(army.stone * val_, army.stone);
    var peopleVal = (Number(army.people) || 0) === 0 ? "---" : Math.max(army.people * val_, army.people);

    $("#dialg_box .leftOfRight .army_req_table .sol-food").html(foodVal);
    $("#dialg_box .leftOfRight .army_req_table .sol-wood").html(woodVal);
    $("#dialg_box .leftOfRight .army_req_table .sol-metal").html(metalVal);
    $("#dialg_box .leftOfRight .army_req_table .sol-coin").html(coinVal);
    $("#dialg_box .leftOfRight .army_req_table .sol-stone").html(stoneVal);
    $("#dialg_box .leftOfRight .army_req_table .sol-people").html(peopleVal);
    var amount = Math.max(0, parseInt(rawVal, 10) || 0);
    var duration = Math.max(
        army.time * amount,
        army.time
    );
    $("#dialg_box .leftOfRight .army_req_table .sol-time").html(changeTimeFormat(duration));
});

$(document).on("click", ".acce-army-build", function() {
    var matrial_to_use = [
        "train_acce_30",
        "train_acce_50"
    ];
    if ($(".mili_building").attr("data-building-place") === "wall") {
        matrial_to_use = [
            "wall_acce"
        ];
    }

    var idTask = $(this).attr("data-id-task");
    BoxOfMatrialToUse(matrial_to_use, "army_build_acce", 1, idTask);

});

$(document).on("click", '.cancel-army-build', function() {

    var building_blace = $("#dialg_box .box_header").attr("place");
    var id_work = $(this).parents(".current-working").attr('id_work');
    var self_ = $(this);
    alert_box.confirmDialog("تأكيد الغاء دفعة الانتاج الحالية", function() {
        var idCity = Number(Caesar.CurrentCity.City.id_city);
        $.ajax({
            url: `${API_URL}/api/AArmyBatch/cancelBatch`,
            data: {
                idBatch: id_work,
                token: Caesar.Config.AuthToken,
                server: Caesar.Config.idServer
            },
            type: 'POST',
            beforeSend: function(xhr) {

            },
            success: function(data, textStatus, jqXHR) {

                if (isJson(data)) {
                    var jsonData = JSON.parse(data);
                } else {

                    Caesar.LBase.Error(data);

                }


                if (jsonData.state === "ok") {

                    for (var iii in Caesar.TimedTask.TaskList.Army) {
                        var Task = Caesar.TimedTask.TaskList.Army[iii];
                        if (Number(Task.id_city) !== idCity)
                            continue;
                        if (Task.place !== building_blace)
                            continue;
                        delete(Caesar.TimedTask.TaskList.Army[iii])

                    }
                    for (var iii in jsonData.armyBatches) {
                        Caesar.TimedTask.TaskList.Army[jsonData.armyBatches[iii].id] = jsonData.armyBatches[iii];
                    }

                    Building.militrayProduction.left(building_blace);
                    Caesar.City.getCity(idCity).City = jsonData.cityRes;
                    city_profile.refresh_resource_view();

                } else {

                    alert_box.failMessage("حدث خطأ");

                }

            },
            error: function(jqXHR, textStatus, errorThrown) {

            }
        });

    });

});



// intraction in hero list
$(document).on("click", ".hero-list .tr", function() {
    /*
     * هنا بقى بخلى البطل هو الى البوكس يتغير عشانة
     */

    if ($(this).attr("id_hero")) {
        $("#city-hero-list .selected").removeClass("selected");
        $(this).addClass("selected");

        var id_hero = parseInt($(this).attr("id_hero"));
        Caesar.CurrentHero = Caesar.Hero.getHero(id_hero);

    } else {
        return;
    }

    /*
     * looping  through nav bar to get the current box content
     */
    var title_head = "hero";
    $(".nav_bar .left-nav li").each(function() {
        if ($(this).hasClass("selected")) {
            title_head = $(this).attr("head_title");
        }
    });
    var scroll = $("#city-hero-list").getNiceScroll(0);
    switch (title_head) {
        case "hero":

            var content = army.dialogBoxContent_forHeroRight(Caesar.CurrentHero);
            $("#hero-wrapper").replaceWith(content);
            army.getCurrentArmy(Caesar.CurrentHero);

            break;

        case "trade":


            var content = army.dialogBoxContent_forHeroTradeRight();
            $("#hero-wrapper").replaceWith(content);
            var idCity = Number(Caesar.CurrentCity.City.id_city);
            for (var iii in Caesar.DPlayer.Heros) {
                var CHero = Caesar.DPlayer.Heros[iii];
                if (Number(CHero.Hero.id_city) !== idCity)
                    continue;
                if (Caesar.CurrentHero.Hero.id_hero !== CHero.Hero.id_hero) {
                    Caesar.NextHero = Caesar.DPlayer.Heros[iii];
                    break;
                }

            }
            army.getCurrentArmy(Caesar.CurrentHero);
            army.rightTrade(Caesar.NextHero);

            break;

        case "equi":

            var content = army.dialogBoxContent_forEquiRight();
            $("#hero-wrapper").replaceWith(content);
            army.getCurrentArmy(Caesar.CurrentHero);
            $('.box_content')['attr']('class', 'box_content hero_dial hero-equip'),
                $('.box_content')['attr']('id', 'hero-dial-equip');
            break;

        case "camp":

            var content = army.dialogBoxContent_forCampRight(Caesar.CurrentHero);
            $("#hero-wrapper").replaceWith(content);
            army.getCurrentArmy(Caesar.CurrentHero);
            getHeroEquip(Caesar.CurrentHero.Hero.id_hero);
            break;

        case "hero_learning":


            $("#hero-wrapper").replaceWith(army.dialogBoxContent_forHeroLearnRight(Caesar.CurrentHero));
            break;
    }


    var sc = scroll.getScrollTop();
    // scroll.remove();
    //$("#city-hero-list").niceScroll(SCROLL_BAR_PROP).setScrollTop(sc);

});




