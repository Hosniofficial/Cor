/*_________________________________________hero_up_lvl_____________________*/
/*______________________________عشان اعلى اليفل بتاع البطل_________________*/

$(document).on("click", ".hero_up_lvl", function() {
    var id_hero = Caesar.CurrentHero.Hero.id_hero;
    var lvl = parseInt(Caesar.CurrentHero.Hero.lvl);
    var idCity = Caesar.CurrentCity.City.id_city;

    if (lvl >= 255)
        return;

    if (!heroAvailableForTask(id_hero)) {

        return;
    }


    if (getReqHeroXp(Caesar.CurrentHero.Hero.lvl) > Caesar.CurrentHero.Hero.exp) {
        alert_box.confirmMessage("لا توجد خبرة كافية مع البطل");
        return;
    }

    /**
     * هنا انا  بعمل تطوير للبطل ببعت اليفل والاى دى
     * وهو بيجيب من الداتا بيز البطل المطابق للمواصفات دى لو  حد فكر يلعب فى الليفل او البطل 
     * كدة مش هيحصل تطابق فى البطل الى فى الداتا بيز
     */
    $.ajax({
        url: `${API_URL}/api/AHero/upgradeHeroLvl`,
        data: {
            idHero: id_hero,
            token: Caesar.Config.AuthToken,
            server: Caesar.Config.idServer
        },
        type: 'POST',
        beforeSend: function(xhr) {

        },
        success: function(data, textStatus, jqXHR) {

            if (isJson(data)) {
                var json_data = typeof data === "string" ? JSON.parse(data) : data;
            } else {
                Caesar.LBase.Error(data);
                return;
            }

            if (json_data.state === "ok") {
                Caesar.Hero.getHero(id_hero).Hero = json_data.Hero;
                Caesar.City.getCity(idCity).City = json_data.City;

                $('.hero-profile').replaceWith(army.middle_content(Caesar.CurrentHero));
                $("#city-hero-list").html(army.hero_list());
                $("#city-hero-list").niceScroll(SCROLL_BAR_PROP);
                alert_box.succesMessage("تم تطوير البطل بنجاح");

                city_profile.refresh_hero_view();
                city_profile.refresh_resource_view();

            } else if (json_data.state === "error_max_level") {
                alert_box.confirmMessage("وصل البطل إلى الحد الأقصى للمستوى");
            } else {
                Caesar.LBase.Error(data);
            }


        },
        error: function(jqXHR, textStatus, errorThrown) {

        }
    });
});



/*
 *هزو الخبرة  بتاعة البطل  
 */
$(document).on("click", ".add_xp", function() {



    var matrial = ["exp_hero_8", "exp_hero_30", "exp_hero_100"];
    BoxOfMatrialToUse(matrial, "add_xp");

});




/*
 *هزو طاقة البطل  
 */
$(document).on("click", ".add_power", function() {

    var matrial = ["bread", "fruit", "milk", "meat"];
    BoxOfMatrialToUse(matrial, "add_power");

});




/*
 *هزو ولاء البطل  
 */
$(document).on("click", ".add_loy", function() {

    var matrial = ["luxury_1", "luxury_2", "luxury_3", "luxury_4",
        "luxury_5", "luxury_6", "luxury_7", "luxury_8", "luxury_9"
    ];
    BoxOfMatrialToUse(matrial, "add_loy");

});

/*
 * عشان اقفل البوكس والغى الشاشة السودة
 */
$(document).on("click", ".close_use_menu", function() {
    var overlay = $(this).closest("#over_lay");
    if (overlay.length) {
        overlay.remove();
    } else {
        $(this).closest("#select_from").remove();
    }
});
/*
 * عشان اقفل البوكس والغى الشاشة السودة
 */
$(document).on("click", ".close_select_menu", function() {
    var overlay = $(this).closest(".select_over_lay");
    if (overlay.length) {
        overlay.remove();
    } else {
        $(this).closest("#over_lay").remove();
    }
});

/*
 * هنا بقى لما اضغط على  باتون الاستعمال  بتاع المتريل للبطل بس 
 * اول حاجة هجيب نوع الاستعامل  يعنى للطاقة ولا الولاء ولا الخبرة
 * وهجيب نوع المتريل 
 */

$(document).on("click", ".use_matrial_hero", function() {

    var matrial_name = $(this).attr("matrial_name");
    var use_for = $(this).attr("use_for");
    var amount = $(this).attr("amount");
    var other = $(this).attr("data-other");
    var title = `تأكيد استعمال ${getArabicNumbers(amount)} ${Caesar.BaseData.Items[matrial_name].name} من  صندوق المواد الخاص`;
    var content = alert_box.confirmUse_single(use_for, matrial_name, title, other);
    var alert = alert_box.alert(Translate.Button.Building.Confirm[UserLag.language], content);

    $("body").append(alert);
    $("#over_lay_alert #useItemButton").trigger("focus");
});





/*
 *  USER wants to add  points to hero
 */
$(document).on("keydown", ".add_point", function(event) {
    if (event.keyCode === 13 || event.keyCode === 32) {
        // Cancel the default action, if needed
        event.preventDefault();
        // Trigger the button element with a click
        $(this).click();
    }

});
$(document).on("click", ".add_point", function() {
    var amount = Number($(this).attr("amount"));
    var point_for = $(this).attr("for");
    var heroPoint = $(this).attr("data-point");
    var old_amount = Caesar.CurrentHero.Hero.points;
    Caesar.CurrentHero.Hero[point_for] += amount;

    if (heroPoint === "point_a" && !Hero.traitPointAOk(Caesar.CurrentHero)) {
        alert_box.confirmMessage("لا يمكن ان تكون نقاط السيطرة طاغية على باقى السمات");
        Caesar.CurrentHero.Hero[point_for] -= amount;
        return;
    } else if (heroPoint === "point_b" && !Hero.traitPointBOk(Caesar.CurrentHero)) {
        alert_box.confirmMessage("لا يمكن ان تكون نقاط الشجاعة طاغية على باقى السمات");
        Caesar.CurrentHero.Hero[point_for] -= amount;
        return;
    } else if (heroPoint === "point_c" && !Hero.traitPointCOk(Caesar.CurrentHero)) {
        alert_box.confirmMessage("لا يمكن ان تكون نقاط الدفاع  طاغية على باقى السمات");
        Caesar.CurrentHero.Hero[point_for] -= amount;
        return;
    }

    if ((old_amount > 2 && amount === 3) || (old_amount > 0 && amount === 1)) {

        Caesar.CurrentHero.Hero.points -= amount;

        $(".part-4 tr:first-child td:nth-child(2)").html(getArabicNumbers(Caesar.CurrentHero.Hero.points));
        $(".part-4 tr:first-child td:nth-child(2)").attr("p-num", Caesar.CurrentHero.Hero.points);

        /* secound decrement the crorespond value*/
        var old_point = parseInt($(this).parent(".pull-R").prev(".pull-L").children(".pull-L").attr("p-num"));
        $(this).parent(".pull-R").prev(".pull-L").children(".pull-L").html(getArabicNumbers(old_point + amount));
        $(this).parent(".pull-R").prev(".pull-L").children(".pull-L").attr("p-num", (old_point + amount));

        /*
         * third change point in object 
         * add_p_a
         * add_p_b 
         * add_p_c 
         */

        /*third move disable attribuite  from the  button of save and retrive point*/
        $(".return_points").removeAttr("disabled");
        $(".save_points").removeAttr("disabled");
    }




    /* ها عشان   لو دول اخر نقط هو بيضيفها*/

    if (parseInt($(".part-4 tr:first-child td:nth-child(2)").attr("p-num")) <= 0) {
        $(".add_point").attr("disabled", "disabled");
    } else if (parseInt($(".part-4 tr:first-child td:nth-child(2)").attr("p-num")) <= 2) {
        $(".add_point[amount=3]").attr("disabled", "disabled");
    }

});

/*
 *  هرجع النقط  تانى لو اللاعب ماتكاش على حفظ النقط
 */

$(document).on("click", ".return_points", function() {
    var total_points = Caesar.CurrentHero.Hero.add_p_a + Caesar.CurrentHero.Hero.add_p_b + Caesar.CurrentHero.Hero.add_p_c;


    $(".domain-point .point:first").attr("p-num", Caesar.CurrentHero.Hero.point_a);
    $(".attack-point .point:first").attr("p-num", Caesar.CurrentHero.Hero.point_b);
    $(".def-point    .point:first").attr("p-num", Caesar.CurrentHero.Hero.point_c);

    /* second we chang point in html*/
    $(".part-4 tr:first-child td:nth-child(2)").html(Caesar.CurrentHero.Hero.points);

    Caesar.CurrentHero.Hero.add_p_a = 0;
    Caesar.CurrentHero.Hero.add_p_b = 0;
    Caesar.CurrentHero.Hero.add_p_c = 0;

    $(".part-4 tr:nth-child(2) .point:first-child").html(Caesar.CurrentHero.Hero.point_a);
    $(".part-4 tr:nth-child(3) .point:first-child").html(Caesar.CurrentHero.Hero.point_b);
    $(".part-4 tr:nth-child(4) .point:first-child").html(Caesar.CurrentHero.Hero.point_c);

    /*disable buttons*/
    $(".save_points").attr("disabled", "disabled");
    $(".return_points").attr("disabled", "disabled");
});

/*  when the save point button clicked*/
$(document).on("click", ".save_points", function() {


    /* disable button to prevent problems*/
    $(this).attr("disabled", "disabled");
    $(".return_points").attr("disabled", "disabled");

    var total_points = Caesar.CurrentHero.Hero.add_p_a + Caesar.CurrentHero.Hero.add_p_b + Caesar.CurrentHero.Hero.add_p_c;
    var idCity = Caesar.CurrentCity.City.id_city;
    var idHero = Caesar.CurrentHero.Hero.id_hero;

    if (total_points > 0) {
        $.ajax({
            url: `${API_URL}/api/AHero/setHeroPoints`,
            data: {
                pointA: Caesar.CurrentHero.Hero.add_p_a,
                pointB: Caesar.CurrentHero.Hero.add_p_b,
                pointC: Caesar.CurrentHero.Hero.add_p_c,
                idHero: Caesar.CurrentHero.Hero.id_hero,
                token: Caesar.Config.AuthToken,
                server: Caesar.Config.idServer
            },
            type: 'POST',
            beforeSend: function(xhr) {

            },
            success: function(data, textStatus, jqXHR) {

                if (isJson(data)) {
                    var json_data = typeof data === "string" ? JSON.parse(data) : data;
                } else {
                    Caesar.LBase.Error(data);
                    return;
                }

                if (json_data.state === "ok") {
                    /* change hero point in global obj*/
                    Caesar.City.getCity(idCity).City = json_data.CityRes;
                    Caesar.Hero.getHero(idHero).Hero = json_data.Hero;

                    $("#city-hero-list .selected").click();
                    city_profile.refresh_resource_view();


                    /*    هصفر المتغيرات عشان لو اللاعب حب  يحفظ الحاجة تانى*/
                    Caesar.CurrentHero.Hero.add_p_a = 0;
                    Caesar.CurrentHero.Hero.add_p_b = 0;
                    Caesar.CurrentHero.Hero.add_p_c = 0;
                } else if (json_data.state === "error_hero_point_limit") {
                    alert_box.failMessage("لا يمكن لأي خاصية أن تتجاوز مجموع الخاصيتين الأخريين");
                } else {
                    alert_box.failMessage("تعذر حفظ توزيع نقاط البطل");
                }

            },
            error: function(jqXHR, textStatus, errorThrown) {

            }
        });
    }

});


/* return all heros points  by trago3
 * هرع النقط  بالتراجع*/

$(document).on("click", ".return_points_all", function() {
    var box = `<div id="over_lay" >
                    <div id="select_from">
                        <div class="head_bar">
                            <img src="images/style/head_bar.png" class="banner">
                            <div class="title">${Translate.Button.General.Use[UserLag.language]}</div>
                            <img class="close close_use_menu" src="images/btns/close_b.png">
                        </div>
                        <p style="clear: both"></p>
                        <ul class="select_item">
                            <li>
                                <div  class=" pull-L left">
                                    <div class="ar_title">نظام تراجع</div>
                                    <div class="quant">
                                        ${getArabicNumbers(Matrial.getPlayerAmount("retreat_point"))}
                                    </div>
                                    <div class="image">
                                        <img src="images/items/item014.jpg"/>
                                    </div>
                                </div>
                                <div class="pull-R right">
                                    <div class="header">
                                        <button class="full-btn use_matrial_hero" use_for="retreat_points"  matrial_name="retreat_point" amount="${Math.floor(Caesar.CurrentHero.Hero.lvl / 10 + 1)}"> ${Translate.Button.General.Use[UserLag.language]}</button>
                                    </div> 
                                    <div class="desc">
                                        يُستخدم لإرجاع نقاط البطل الموزعة وإعادة ترتيبها وفق حاجتك.
                                    </div>
                                </div>
                            </li>

                        </ul>
                    </div>
                </div>`;
    $("body").append(box);
});


/*                           تعين القنصل            _                     */

$(document).on("click", ".add_console", function() {


    if (Number(Caesar.CurrentHero.Hero.in_city) !== 1) {

        alert_box.confirmMessage("لا يمكنك تعيين البطل قنصلًا لأن البطل خارج المدينة");
        return;
    }

    var self = $(this);
    var idHero = Caesar.CurrentHero.Hero.id_hero;
    var idCity = Caesar.CurrentCity.City.id_city;

    $.ajax({
        url: `${API_URL}/api/AHero/addConsole`,
        data: {
            idHero: idHero,
            idCity: idCity,
            token: Caesar.Config.AuthToken,
            server: Caesar.Config.idServer
        },
        type: 'POST',
        beforeSend: function(xhr) {
            self.attr("disabled", "disabled");
            waitCursor();
        },
        success: function(data, textStatus, jqXHR) {
            self.removeAttr("disabled");
            unwaitCursor();
            if (!Caesar.LBase.isJson(data))
                Caesar.LBase.Error(data);



            var json_data = JSON.parse(data);

            if (json_data.state === "ok") {
                Caesar.City.getCity(idCity).City = json_data.City;
                for (var iii in json_data.HeroList) {
                    if (Caesar.Hero.getHero(json_data.HeroList[iii].id_hero))
                        if (Caesar.Hero.getHero(json_data.HeroList[iii].id_hero).Hero)
                            Caesar.Hero.getHero(json_data.HeroList[iii].id_hero).Hero = json_data.HeroList[iii];

                }
                city_profile.refresh_resource_view();
                city_profile.refresh_hero_view();

                $("#city-hero-list .tr").each(function(el) {

                    if (Number($(el).attr("id_hero")) === Number(json_data.City.console)) {

                    }

                });

                Caesar.City.refreshBtnList();
                $("#city-hero-list").html(army.hero_list());
                $("#city-hero-list .selected").click();

            } else if (json_data.state === "error_1") {
                alert_box.failMessage("البطل ليس فى المدينة");
            }



        },
        error: function(jqXHR, textStatus, errorThrown) {

        }
    });

});

/*                           تعين القنصل            _                     */

$(document).on("click", ".remove_console", function() {

    var self = $(this);

    var idHero = Caesar.CurrentHero.Hero.id_hero;
    var idCity = Caesar.CurrentCity.City.id_city;

    $.ajax({
        url: `${API_URL}/api/AHero/removeConsole`,
        data: {
            idCity: idCity,
            token: Caesar.Config.AuthToken,
            server: Caesar.Config.idServer
        },
        type: 'POST',
        beforeSend: function(xhr) {
            self.attr("disabled", "disabled");
            waitCursor();
        },
        success: function(data, textStatus, jqXHR) {
            self.removeAttr("disabled");
            unwaitCursor();
            if (!Caesar.LBase.isJson(data))
                Caesar.LBase.Error(data);



            var json_data = JSON.parse(data);

            if (json_data.state === "ok") {
                Caesar.City.getCity(idCity).City = json_data.City;
                for (var iii in json_data.HeroList) {
                    if (Caesar.Hero.getHero(json_data.HeroList[iii].id_hero))
                        if (Caesar.Hero.getHero(json_data.HeroList[iii].id_hero).Hero)
                            Caesar.Hero.getHero(json_data.HeroList[iii].id_hero).Hero = json_data.HeroList[iii];

                }
                city_profile.refresh_resource_view();
                city_profile.refresh_hero_view();


                Caesar.City.refreshBtnList();
                $("#city-hero-list").html(army.hero_list());
                $("#city-hero-list .selected").click();


            } else if (json_data.state === "error_1") {
                alert_box.failMessage("البطل ليس فى المدينة");
            }



        },
        error: function(jqXHR, textStatus, errorThrown) {

        }
    });

});


/*                                  تفعيل الماديليات                                   */

$(document).on("click", ".medal img", function() {

    var medal_type = $(this).attr("m_type");

    var matrial = [medal_type];
    BoxOfMatrialToUse(matrial, "add_medal");


});








/*      SHOW DORP DOWN LIST OF HEROS      ON trade section*/
$(document).on("click", "#selected_hero", function() {

    if ($(this).hasClass("active")) {

        $("#select_hero ol").empty();
        $("#select_hero").hide();
        $(this).removeClass("active");

    } else {

        $(this).addClass("active");
        var id_hero = $(this).attr("id_hero");

        var all_list = "";

        Caesar.DPlayer.Heros.forEach(function(el) {

            if (Number(Caesar.CurrentCity.City.id_city) !== Number(el.Hero.id_city))
                return;
            if (Number(el.Hero.id_hero) === Number(Caesar.NextHero.Hero.id_hero))
                return;
            if (Number(el.Hero.id_hero) === Number(Caesar.CurrentHero.Hero.id_hero))
                return;


            var state = '<img src="images/icons/hero/h_s_incity.png" class="img-sml" >';

            if (parseInt(el.id_hero) === Caesar.CurrentCity.City.console) {

                state = '<img src="images/icons/hero/h_s_console.png">';


            } else if (parseInt(el.in_city) === Caesar.Hero.HeroState.HERO_IN_BATTEL) {

                state = '<img src="images/icons/hero/h_s_attack_2.png"  class="img-sml">';


            } else if (Number(el.in_city) === Caesar.Hero.HeroState.HERO_IN_GARISON) {

                state = '<img src="images/icons/hero/h_s_support.png" class="img-sml">';
            }

            all_list += `  <li id_hero="${el.Hero.id_hero}">
                                <div class="part-1">  
                                    <div class="hero_img pull-L">   
                                        <img class="img-mid" src="${Caesar.BaseData.HeroAvatar[el.Hero.avatar]}">    
                                        <div class="hero_lvl-box">${el.Hero.lvl}          
                                        </div>       
                                    </div>        
                                    <div class="hero-data pull-L">   
                                        <div class="upper">        
                                            <div class="pull-R" >    
                                                ${state}  
                                            </div>                    
                                            <div class="pull-R">${el.Hero.name}</div>      
                                        </div>          
                                    </div>     
                                </div>
                            </li>`;




        });

        $("#select_hero ol").append(all_list);
        $('#select_hero').show();
        $("#select_hero").niceScroll(SCROLL_BAR_PROP);
    }



});


/*                           change sec hero                    */

$(document).on("click", "#select_hero ol li", function() {

    var id_hero = $(this).attr("id_hero");

    $("#right-down").attr("id_hero", id_hero);
    army.rightTrade(Caesar.Hero.getHero(parseInt(id_hero)));

});

$(document).on("change", ".check-for-medal", function() {

    var value = $(this).val();

    var image;
    var rank_needed;
    var amount;
    var req = false;

    switch (value) {

        case "medal_bronz":

            rank_needed = `<span class="${Number(Caesar.DPlayer.Player.porm) >= 3 ? "green" : "red"}">قسطور</span>`;
            req = Number(Caesar.DPlayer.Player.porm) >= 3 ? true : false;
            break;

        case "medal_silver":

            rank_needed = `<span class="${Number(Caesar.DPlayer.Player.porm) >= 5 ? "green" : "red"}">نائب</span>`;
            req = Number(Caesar.DPlayer.Player.porm) >= 5 ? true : false;
            break;

        case "medal_gold":

            rank_needed = `<span class="${Number(Caesar.DPlayer.Player.porm) >= 8 ? "green" : "red"}">دكتاتور</span>`;
            req = Number(Caesar.DPlayer.Player.porm) >= 8 ? true : false;
            break;

    }

    $("#req_for_medal").html(rank_needed);
    $("#medal_image").attr("src", Caesar.BaseData.Items[value].image);
    $("#medal_amount_player").html(getArabicNumbers(Matrial.getPlayerAmount(value)));



});

$(document).on("click", "#learn-hero-point", function() {

    var point_for = $(".learn_hero .row-1 ul li input[name='point_plus_for']:checked").val();
    var meddal = $(".learn_hero .row-4 ul li input[name='used_meddal']:checked").val();

    if (Matrial.getPlayerAmount(meddal) < 10) {

        alert_box.confirmMessage("ليس لديك عدد كافى من الميداليات");
        return;

    } else if (!point_for) {

        alert_box.confirmMessage("عليك اختيار النقط المراد اضافتها");
        return;

    } else if (parseInt(Caesar.CurrentHero.Hero.in_city) !== 1) {

        alert_box.confirmMessage("لا يمكنك تعليم بطل وهو فى مهمة خارج المدينة");
        return;

    }

    var points_ar_title = point_for === "point_a_plus" ? "نقاط سيطرة" : (point_for === "point_b_plus" ? "نقاط الشجاعة" : "نقاط دفاع");

    var idHero = Caesar.CurrentHero.Hero.id_hero;
    var idCity = Caesar.CurrentCity.City.id_city;

    $.ajax({

        url: `${API_URL}/api/AHero/educate`,
        data: {
            idHero: idHero,
            medalToUse: meddal,
            pointFor: point_for,
            token: Caesar.Config.AuthToken,
            server: Caesar.Config.idServer

        },
        type: 'POST',
        beforeSend: function(xhr) {

        },
        success: function(data, textStatus, jqXHR) {

            if (!Caesar.LBase.isJson(data))
                Caesar.LBase.Error(data);

            var jsonObject = JSON.parse(data);
            if (jsonObject.state === "ok") {

                if (jsonObject.PointAdded === 0) {

                    var msg = `فشل عملية تعليم البطل, حصلت على  ${getArabicNumbers(jsonObject.PointAdded)} 
                                    من ${points_ar_title} , ولم تخسر نقاط,و قد استهلكت ١٠ ${Caesar.BaseData.Items[meddal].name}  خلال هذة العملية`;
                    alert_box.succesMessage(msg);
                    Matrial.takeFrom(meddal, 10);

                } else if (jsonObject.PointAdded > 0) {

                    var msg = `نجحت عملية تعليم البطل, حصلت على  ${getArabicNumbers(jsonObject.PointAdded)} 
                                    من ${points_ar_title} ,و قد استهلكت ١٠  ${Caesar.BaseData.Items[meddal].name} خلال هذة العملية`;
                    alert_box.succesMessage(msg);
                    Matrial.takeFrom(meddal, 10);

                } else if (jsonObject.PointAdded < 0) {

                    var msg = `فشل عملية تعليم البطل, خسرت  ${getArabicNumbers(jsonObject.PointAdded * -1)} 
                                    من ${points_ar_title} ,و قد استهلكت ١٠  ${Caesar.BaseData.Items[meddal].name} خلال هذة العملية`;
                    alert_box.failMessage(msg);
                    Matrial.takeFrom(meddal, 10);

                }
            }


            Caesar.Hero.getHero(idHero).Hero = jsonObject.Hero;
            Caesar.City.getCity(idCity).City = jsonObject.City;
            $(".hero_dial .hero-profile").replaceWith(army.middle_content(Caesar.CurrentHero));
            $("#medal_amount_player").html(getArabicNumbers(Matrial.getPlayerAmount(meddal)));
            city_profile.refresh_resource_view();
        },
        error: function(jqXHR, textStatus, errorThrown) {

        }

    });

});



function finishArmyBuild(index) {




}


$(document).on("click", "#confirm_battel", function() {
    battelStart();
});
Caesar.Hero.HeroState = {
    HERO_IN_CITY: 1,
    HERO_IN_BATTEL: 0,
    HERO_IN_GARISON: 2
};

Caesar.Hero.getHero = function(idHero) {
    for (var iii in Caesar.DPlayer.Heros) {
        if (Caesar.DPlayer.Heros[iii].idHero)
            if (Number(Caesar.DPlayer.Heros[iii].idHero) === Number(idHero))
                return Caesar.DPlayer.Heros[iii];
        if (Caesar.DPlayer.Heros[iii].Hero)
            if (Number(Caesar.DPlayer.Heros[iii].Hero.id_hero) === Number(idHero))
                return Caesar.DPlayer.Heros[iii];
            else if (Caesar.DPlayer.Heros[iii].Army)
            if (Number(Caesar.DPlayer.Heros[iii].Army.id_hero) === Number(idHero))
                return Caesar.DPlayer.Heros[iii];
            else if (Caesar.DPlayer.Heros[iii].Medal)
            if (Number(Caesar.DPlayer.Heros[iii].Medal.id_hero) === Number(idHero))
                return Caesar.DPlayer.Heros[iii];
    }

    return false;
};



Caesar.Hero.orderHeors = function() {

    Caesar.DPlayer.Heros.sort((a, b) => ((a && a.Hero ? a.Hero.ord : 0) > (b && b.Hero ? b.Hero.ord : 0)) ? 1 : (((b && b.Hero ? b.Hero.ord : 0) > (a && a.Hero ? a.Hero.ord : 0)) ? -1 : 0));
    //.map(el=>el[0]);
};

Caesar.Hero.isConsole = function(idHero) {
    for (var idCity in Caesar['DPlayer']['City'])
        if (Caesar['DPlayer']['City'][idCity]['City']['console'] == idHero) return true;
    return false;
};


$(document).on("click", ".show-hero-theater", function() {

    var hero_data = JSON.parse($(this).attr("data-hero"));

    var hero = {};
    hero.image = hero_data.hero_image !== undefined ? hero_data.hero_image : (hero_data.avatar !== undefined ? hero_data.avatar : 0);
    hero.lvl = hero_data.hero_lvl !== undefined ? hero_data.hero_lvl : (hero_data.lvl !== undefined ? hero_data.lvl : 1);
    var nameIdx = hero_data.hero_name !== undefined ? hero_data.hero_name : (hero_data.name !== undefined ? hero_data.name : 0);
    hero.name = Caesar.BaseData.HeroTheaterName[nameIdx] || nameIdx;
    hero.point_a = Number(hero.lvl) + 20;
    hero.point_b = Number(hero.lvl) + 15;
    hero.point_c = Number(hero.lvl) + 20;
    hero.ultra_p = hero_data.ultra_p !== undefined && hero_data.ultra_p !== null ? Number(hero_data.ultra_p) : 0;
    hero.id_in_theater = hero_data.id_hero;

    showHero(hero, hero.id_in_theater);

});



