var menu_bar = {
    dialogBox: function(title, nav_bar, content, page_num, dialogClass = "") {

        var nav_list = "";
        var hasPageControls = parseInt(page_num) !== 0 || dialogClass.indexOf("paged-dialog") !== -1;
        nav_bar.forEach(function(one, index) {
            nav_list += ` <li head_title = "${one["title"]}" class="${index === 0 ? "selected" : ""}" >
                                   ${one[("title_" + UserLag.language)]}
                               </li>`;
        });



        return `
                    <div id='dialg_box' class="${dialogClass}">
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
                                 ${
            !hasPageControls ? "" : `
                                    <img id="nav-item-box-right" data-current-offset="1" src="images/btns/right.png" class="right">
                                    <h1 id="page-nav-holder"> 1/${page_num}</h1>
                                    <img id="nav-item-box-left" data-current-offset="1" src="images/btns/left.png" class="left">
                                                                        `
            }
                                
                                </div>
                            </div>
                        </div>
                        ${content}
                    </div>`;

    },
    dialogBoxContent_mall: function(Box) {

        return `<div class="box_content" id="mall-matrial" data-page-for="mall" data-item-box="${Box}"> 
                    <div class="right-content full show-item-list">
                        <ul class='total total_mat' mat_table='${Box}'>${Caesar.Item.ItemMallBox(Box)} </ul>
                    </div>
                    <div class="right-content-footer">
                        <div class="buttons pull-R">
                            <ul>
                                <li>
                                    <div class="full-btn full-btn-2x">${Translate.Button.MenuList.BuyGold[UserLag.language]}</div>
                                </li>
                            </ul>
                        </div>
                        <div class="budget pull-L">
                            <div class="txt">
                                 ${Translate.Title.TH.YouHave[UserLag.language]}:${getArabicNumbers(Caesar.DPlayer.Player.gold)}
                            </div>
                            <div>
                                <img src="images/icons/gold_money.jpg">
                            </div>
                        </div>
                    </div>
                </div>`;
    },

    dialogBoxContent_ItemBox: function(Box) {


        return ` <div class="box_content" id="matrial-player" data-page-for="box-item" data-item-box="${Box}">
                     <div class="right-content full show-item-list">
                         <ul class='total total_mat' mat_table='${Box}'>${Caesar.Item.ItemBox(Box)}</ul>
                     </div>
                     <div class="right-content-footer">
                         <div class="buttons pull-R">
                             <ul>
                                 <li>
                                     <div class="full-btn full-btn-3x" id="goToMall">
                                         ${Translate.Button.MenuList.GetSomeGold[UserLag.language]}
                                     </div>
                                 </li>
                                 <li>
                                     <div class="full-btn full-btn-3x">
                                         ${Translate.Button.MenuList.BuyItems[UserLag.language]}
                                     </div>
                                 </li>
                             </ul>
                         </div>
                         <div class="budget pull-L">
                             <div class="txt">
                                 ${getArabicNumbers(Caesar.DPlayer.Player.gold)}: لديك
                             </div>
                             <div>
                                 <img src="images/icons/gold_money.jpg">
                             </div>
                         </div>
                     </div>
                 </div>`;
    },
    dialogBoxContent_trade: function(content) {

        return Trading.dailogBox_allMat();
    },

    dialogBoxcontent_Ranks: function(union = "") {
        return Caesar.Rank.EmptyBox();

        var output = `  <div class="box_content for_Ranks ">  
                                   <div class="left-content full">  
                                         
                                        
                                   </div>  
                                   <div class="right-content-footer" rank_for="${ union === true ? "unuions" : "players"}">  
                                      <div class="buttons">  
                                          <ul class="flex">  
                                              <li id="show-my-rank">  
                                                    <button class="full-btn full-btn-2x full">${Translate.Button.General.ViewRank[UserLag.language]}</button>  
                                              </li> 
                                              <li>
                                                    <div class="nav_icon flex">
                                                        <div data-move="most-left" src="images/style/left.jpg" class="left move_p_rank pull-L most-left-btn"></div>
                                                        <div data-move="left" src="images/style/left.jpg" class="left move_p_rank  pull-L left-btn"></div>
                                                        <h1>  <span  id="current_page_num">1</span>/${union ? getArabicNumbers(Math.ceil(SERVER_DATA.guild_num / 10)) : getArabicNumbers(Math.ceil(SERVER_DATA.player_num / 10))}</h1>
                                                        <div data-move="right" src="images/style/right.jpg" class="right move_p_rank pull-R right-btn"></div>
                                                        <div data-move="most-right" src="images/style/right.jpg" class="right move_p_rank pull-R most-right-btn"></div>  
                                                  </div>
                                              </li>
                                              
                                              <li id="nav_input" class="flex">  
                                                    <input type="text"  class="only_num input"/>
                                                    <button class="full-btn full-btn-1x ellipsis">  
                                                        ${Translate.Button.General.GoTo[UserLag.language]}    
                                                    </button>
                                              </li>
        
                                              <li id="search_select" style=" float: left; width: 85px;">  
                                                    <select>
                                                        <option value="name" selected>الاسم</option>
                                                    </select>
                                              </li>
                                              <li id="nav_search" class="flex">  
                                                    <input type="text" class="input"/>
                                                    <button class="full-btn full-btn-1x ellipsis">  
                                                     ${Translate.Button.General.Search[UserLag.language]}
                                                   </button>
                                              </li>
                                              
                                          </ul>  
                                      </div>  
                                       
                                  </div>  
                               </div>`;
        return output;
    },
    getContentForRanks: function(rank_for, offset) {
        $("#DialBoxFooter").attr("data-rank-for", rank_for)
        switch (rank_for) {

            case Caesar.Rank.RankFor.Player:
                return Caesar.Rank.PlayerGeneralRank(offset);

            case Caesar.Rank.RankFor.Guild:
                return Caesar.Rank.GuildGeneralRank(offset);

            case Caesar.Rank.RankFor.Hero:
                return Caesar.Rank.HeroGeneralRank(offset);
            case Caesar.Rank.RankFor.City:
                return Caesar.Rank.CityGeneralRank(offset);

        }




    }
};



/*____________________________________________________________________________*/
/*_________________________REPORTS OBJECT ____________________________________*/
/*____________________________________________________________________________*/

// show dialog box  from  th menue bar
$(document).on("click", ".menu-list", function(e) {

    var data_show = $(this).attr("data-show");
    switch (data_show) {

        case "trade":
            var dialog_box = menu_bar.dialogBox(Translate.Title.MenuList.Exchange[UserLag.language], NavBar.Exchange, Trading.dailogBox_allMat(), Trading.calPageNum("trade-all"), "centered-left-nav paged-dialog");

            dialogBoxShow(dialog_box, function() {
                var page_num = Trading.calPageNum();
                $("#dialg_box .nav_icon h1").html(1 + "/" + page_num);
                $("#dialg_box").attr("type", "exchange");
                $("#dialg_box").attr("data-cat", "trade-all");
                $("#dialg_box .right-content .total").attr("mat_table")
                Trading.dailogBox_allMat();
            });


            break;
        case "matrial":
            var dialog_box = menu_bar.dialogBox(Translate.Title.MenuList.ItemMall[UserLag.language], NavBar.ItemMall, menu_bar.dialogBoxContent_mall("matrial_main"), calPageNumber("matrial_main", true), "centered-left-nav paged-dialog");
            Player_profile.refreshMatrialBox();

            dialogBoxShow(dialog_box, function() {
                $("#dialg_box .left-content").remove();
                $("#dialg_box").attr("type", "mall");
                $("#dialg_box .right-content").addClass("full");
                $("#dialg_box .right-content .total").attr("data-num", "1-12");
                $("#dialg_box .right-content .total").attr("mat_table", "matrial_main");
                updateDialogPager(1, calPageNumber("matrial_main", true));
            });



            break;

        case "reports":

            playerBattels();

            BattelField.battelField({
                navBar: NavBar.Report,
                totalBox: true
            }, Caesar.Battel.Battels);


            break;


        case "quests":

            Quest.getPlayerQuestState().always(function() {
                var content = Quest.dialogBoxcontent_qusets();
                var dialog_box = menu_bar.dialogBox(Translate.Title.MenuList.Quest[UserLag.language], NavBar.Quest, content, 0, "centered-left-nav left-nav-up");
                dialogBoxShow(dialog_box, function() {

                    $("#quest-page").niceScroll(SCROLL_BAR_PROP);
                    $("#sub_quest").niceScroll(SCROLL_BAR_PROP);
                    $("#quest_pack").niceScroll(SCROLL_BAR_PROP);
                    $("#dialg_box").attr("type", "quests");

                    Quest.refrehQuestNotif();

                });
            });

            break;
        case "messages":

            if (typeof refreshMsg === "function") {
                refreshMsg();
            }
            var dialog_box = menu_bar.dialogBox(Translate.Title.MenuList.Mail[UserLag.language], NavBar.Mail, "<div class='box_content'></div>", 0, "centered-left-nav");
            dialogBoxShow(dialog_box, function() {

                message.dialogBoxcontent_msgIncome();

            });
            break;

        case "ranks":

            var content = menu_bar.dialogBoxcontent_Ranks();
            var dialog_box = menu_bar.dialogBox(Translate.Title.MenuList.Ranking[UserLag.language], NavBar.Ranking, content, 0, "centered-left-nav left-nav-up");
            dialogBoxShow(dialog_box, function() {

                $("#dialg_box").attr("type", "messages");
                menu_bar.getContentForRanks(Caesar.Rank.RankFor.Player, 0);

            });


            break;

        case "union":
            Guild.guild_click();
            break;

        case "dominant":
            var dialog_box = Dominant.dialogBox();
            dialogBoxShow(dialog_box, function() {
                Dominant.armyCapital();

            });
            break;


    }

});



$(document).on("click", ".close_dialog", function(e) {
    var box = $(this).closest("#dialg_box, #dialg_box_two");
    if (!box.length) {
        return;
    }
    if (box.is("#dialg_box")) {
        dialogBoxClose();
    }
    box.animate({
        top: "-250px"
    }, 200, "linear", function() {
        $(this).remove();
    });
});



// navigate in  sources
// to  navgatein content 
$(document).on("click", ".left-nav ul  li", function() {

    $(".left-nav ul  li").each(function(el) {
        $(this).removeClass("selected")
    });
    $(this).addClass("selected");
    $("#dialg_box .nicescroll-rails").remove();

    var head_title = $(this).attr("head_title");
    if ($(this).parents("#dialg_box").attr("type") === "box") {
        var condtion = 0;
    } else if ($(this).parents("#dialg_box").attr("type") === "mall") {
        var condtion = -1;
    }
    switch (head_title) {
        // فيها صفحة الرئيسى ف الموارد
        case "main":
            $("#dialg_box .right-content .total").html(Caesar.Item.ItemBox("matrial_main"));
            $("#dialg_box .right-content .total").attr("mat_table", "matrial_main");

            break;
            // فيها التسريع ف الموارد
        case "finishing":
            $("#dialg_box .right-content .total").html(Caesar.Item.ItemBox("matrial_acce"));
            $("#dialg_box .right-content .total").attr("mat_table", "matrial_acce");
            break;
            // فيها المنتجات
        case "prouducts":
            $("#dialg_box .right-content .total").html(Caesar.Item.ItemBox("matrial_product"));
            $("#dialg_box .right-content .total").attr("mat_table", "matrial_product");
            break;
            //  فيها صندوق الموارد
        case "box":
            $("#dialg_box .right-content .total").html(Caesar.Item.ItemBox("matrial_box"));
            $("#dialg_box .right-content .total").attr("mat_table", "matrial_box");
            break;
            // فيها الرفاهية
        case "walfare":
            $("#dialg_box .right-content .total").html(Caesar.Item.ItemBox("matrial_luxury"));
            $("#dialg_box .right-content .total").attr("mat_table", "matrial_luxury");
            break;
            // فيها المعدات
        case "equipments":
            if (condtion === 0) {
                $("#dialg_box .right-content .total").html(Caesar.Item.EquipBox());
                $("#dialg_box .right-content .total").attr("mat_table", "equip");
                $("#dialg_box .box_content").attr("data-page-for", "equip");
                $("#dialg_box .right-content .total").attr("mat_table", "equip");
                Caesar.Equip.getPlayerEquip();
            }

            break;
            //فسها الشعارات
        case "sologn":
            $("#dialg_box .right-content .total").html(Caesar.Item.ItemBox("matrial_flags"));
            $("#dialg_box .right-content .total").attr("mat_table", "matrial_flags");
            break;



            // فيها صفحة الرئيسى ف الموارد
        case "mall-main":
            $("#dialg_box .right-content .total").html(Caesar.Item.ItemMallBox("matrial_main"));
            $("#dialg_box .right-content .total").attr("mat_table", "matrial_main");

            break;
            // فيها التسريع ف الموارد
        case "mall-finishing":
            $("#dialg_box .right-content .total").html(Caesar.Item.ItemMallBox("matrial_acce"));
            $("#dialg_box .right-content .total").attr("mat_table", "matrial_acce");
            break;
            // فيها المنتجات
        case "mall-prouducts":
            $("#dialg_box .right-content .total").html(Caesar.Item.ItemMallBox("matrial_product"));
            $("#dialg_box .right-content .total").attr("mat_table", "matrial_product");
            break;
            //  فيها صندوق الموارد
        case "mall-box":
            $("#dialg_box .right-content .total").html(Caesar.Item.ItemMallBox("matrial_box"));
            $("#dialg_box .right-content .total").attr("mat_table", "matrial_box");
            break;
            // فيها الرفاهية
        case "mall-walfare":
            $("#dialg_box .right-content .total").html(Caesar.Item.ItemMallBox("matrial_luxury"));
            $("#dialg_box .right-content .total").attr("mat_table", "matrial_luxury");
            break;
            // فيها المعدات
        case "mall-equipments":


            $("#dialg_box .right-content .total").html("");
            $("#dialg_box .right-content .total").attr("mat_table", "equip");
            $("#dialg_box .nav_icon h1").html("0/0");
            updateDialogPager(0, 0);


            break;
            //فسها الشعارات
        case "mall-sologn":
            $("#dialg_box .right-content .total").html(Caesar.Item.ItemMallBox("matrial_flags"));
            $("#dialg_box .right-content .total").attr("mat_table", "matrial_flags");
            break;



            /*____________________________________________________________________*/

            /*ناف بار بتاعة تبادل المواد*/
        case "trade-all":

            var content = Trading.dailogBox_allMat("trade-all");
            $("#dialg_box .box_content").replaceWith(content);
            $("#dialg_box .right-content .total").attr("mat_table", "trade-all");
            break;
        case "trade-daily":
            var content = Trading.dailogBox_allMat("trade-daily");
            $("#dialg_box .box_content").replaceWith(content);
            $("#dialg_box .right-content .total").attr("mat_table", "trade-daily");
            break;
        case "trade-plassing":
            var content = Trading.dailogBox_allMat("trade-plassing");
            $("#dialg_box .box_content").replaceWith(content);
            $("#dialg_box .right-content .total").attr("mat_table", "trade-plassing");
            break;
        case "trade-millirty":
            var content = Trading.dailogBox_allMat("trade-milli");
            $("#dialg_box .box_content").replaceWith(content);
            $("#dialg_box .right-content .total").attr("mat_table", "trade-milli");
            break;
        case "trade-gifts":
            var content = Trading.dailogBox_allMat("trade-event");
            $("#dialg_box .box_content").replaceWith(content);
            $("#dialg_box .right-content .total").attr("mat_table", "trade-event");
            break;



            /*_____________________________________________________________________*/
            /*                              ناف  بار  بتاع التقارير*/

        case "battle":


            BattelField.battelField({
                navBar: NavBar.Report,
                totalBox: false
            }, Caesar.Battel.Battels);

            break;
        case "attacking":
            Reports.chang_content_leaving();
            break;
        case "army_moving":
            Reports.change_content_heroBack();

            break;
        case "allais":
            Reports.change_content_GarrisonUnits();
            break;
        case "spy":
            Reports.change_content_SpyTask();
            break;


            /**************_________________________________________****************/
            /*___________________________FOR RANKS_________________________________*/


        case "rank_player":
            menu_bar.getContentForRanks(Caesar.Rank.RankFor.Player, 0);
            break;


        case "rank_union":
            menu_bar.getContentForRanks(Caesar.Rank.RankFor.Guild, 0);
            break;
        case "rank_hero":
            var new_rows = menu_bar.getContentForRanks(Caesar.Rank.RankFor.Hero, 0);
            break;

        case "rank_city":
            var new_rows = menu_bar.getContentForRanks(Caesar.Rank.RankFor.City, 0);
            break;


            /*______________________________________________-FOR_msg_____________________________*/

        case "mail_in":
            if (typeof refreshMsg === "function") refreshMsg();
            message.dialogBoxcontent_msgIncome();
            break;
        case "battel_report":
            if (typeof refreshMsg === "function") refreshMsg();
            message.dialogBoxContent_battelReport();
            break;
        case "spy_report":
            if (typeof refreshMsg === "function") refreshMsg();
            message.dialogBoxContent_spyReport();
            break;
        case "coll_report":
            if (typeof refreshMsg === "function") refreshMsg();
            message.dialogBoxcontent_msgDiff();
            break;
        case "mail_out":
            if (typeof refreshMsg === "function") refreshMsg();
            message.dialogBoxcontent_msgOutcome();
            break;
        case "mail_write":
            $(".box_content").replaceWith(message.dialogBoxcontent_msgWrite());
            break;


            /*______________________________________FOR GUILD DIALOG BOX_______________________*/

        case "guild_data":
            var content = Guild.content_forGuild_data();
            $(".box_content").replaceWith(content);
            break;

        case "g_relation":
            var content = Guild.content_forRelation();

            break;

        case "upgrade_guild":
            Guild.content_forUpgrade();
            break;


            /*         ناف بار بتاع المهمات                 */

        case "growth_quest":
            Quest.changeContent("QuestGrowth");
            break;

            // فيها صفحة الرئيسى ف الموارد
        case "daily_quest_trade":

            /*
             *   أول حاجة هعملها  انى هشوف انهى مهمة اللاعب دة معملهاش
             */


            Quest.changeContent("QuestTrade");

            break;
            // فيها صفحة الرئيسى ف الموارد
        case "daily_quest":

            /*
             *   أول حاجة هعملها  انى هشوف انهى مهمة اللاعب دة معملهاش
             */


            Quest.changeContent("QuestDaily");

            break;

    }


});



// open  your matrial box
$("#matrial-box button").click(function() {

    var content = menu_bar.dialogBoxContent_ItemBox("matrial_main"); // will be player matrial
    var dialog_box = menu_bar.dialogBox(Translate.Title.MenuList.MyItems[UserLag.language], NavBar.MatrialBox, content, calPageNumber("matrial_main", false), "centered-left-nav paged-dialog");

    Player_profile.refreshMatrialBox().done(function() {
        $("#dialg_box .nav_bar .left-nav .selected").click();
    });

    dialogBoxShow(dialog_box, function() {
        $("#dialg_box").attr("type", "box");
        updateDialogPager(1, calPageNumber("matrial_main", false));
    });

    Caesar.Item.useItemFunc();
    Caesar.Item.useItemBoxFunc();
    Caesar.Item.useArmyBackFunc();
});

/*    SHOW TOOLTIP   FOR MATRIAL */
/*
 *  هنا انا عامل كلاس لكل الى ليهم تول تيب صغيرة
 *  اى حاجة مش شرط فى  صندوق الموارد
 */
$(document).on("mouseenter", ".tooltip_mat", function() {

    var matrial_type = $(this).attr("matrial_type");
    var itemData = Caesar.BaseData.Items[matrial_type];
    if (!itemData)
        return;

    var priceHtml = Number(itemData.gold) > 0
        ? `<div class="mat_price pull-L">
                <p class="pull-L">${itemData.gold}</p>
                <div class="pull-R">
                    <img src="images/icons/resource/gold.png"/>
                </div>
            </div>`
        : "";
    var toolTip = ` <div class="tooltip-container">
                        <div class="header">
                            <div class="mat_name pull-R">
                                ${itemData.name}
                            </div>
                            ${priceHtml}
                        </div>
                        <div class="desc">
                            ${itemData.desc}
                        </div>
                        <div class="desc">
                            ${itemData.long_desc}
                        </div>
                    </div>`;


    $(this).children(".tooltip_desc").html(toolTip);
});


/*   REMOVE TOOLTIP  */
$(document).on("mouseleave", ".tooltip_mat", function() {

    $(this).children(".tooltip_desc").empty();

});

/*                   intract matrial on click                   */

$(document)['on']('click', '#matrial-player .matrial_unit', function() {
    var idItem = $(this)['attr']('matrial_type');
    var Item = Caesar['BaseData']['Items'][idItem];
    var PlayerAmount = Matrial['getPlayerAmount'](idItem);

    $('#alert_container')['remove']();
    var ExtraString = '';
    switch (idItem) {
        case 'certain_move':
            ExtraString = `  <div class="extra_html">
                            ادخل الاحداثيات 
                                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp
                                X <input id="new-city-y-coord" type="text" class="only_num input" min="0" max="499">
                                Y <input id="new-city-x-coord" type="text" class="only_num input" min="0" max="499">
                            </div>`;
            break;
        case 'random_move':
            break;
    }
    var Box = ` <div id="matral-box-use" class="bg-general"> 
                            <div id="alert_head">    
                                <div>        
                                    <img src="images/panner/king_name.png">    
                                </div>       
                                <div id="alert-title">${Translate['Title']['Box']['pleaseSelect'][UserLag['language']]}</div>            
                                <img src="images/btns/close_b.png" class="img-sml close-alert_container">
                            </div>
                            <div id="alert_box" class="matrial-show">        
                                <div class="row-2">
                                    <div class="pull-L left">
                                        <img src="${Item['image']}"/>
                                    </div>
                                    <div class="pull-R right">
                                        <div class="name ellipsis">
                                            ${Item['name']} 
                                        </div>
                                        <div class="amount">
                                            ${Translate['Title']['TH']['YouHave'][UserLag['language']]} ${PlayerAmount}
                                        </div>
                                    </div>
                                </div>  
                                <div class="mat_desc">
                                    ${ Item['desc']}
                                </div>
                                ${ExtraString}
                                <div class="row-3">       
                                    <div class="confim-btn">            
                                        ${ Item['use'] === 'none' ? '' : `<button class="full-btn full-btn-3x  pull-R enter" data-item-name="${idItem}" id="${Item['use'] == 'Box' ? 'openPlayerItemBox' : 'usePlayerItemBox'}">${(Item['use'] == 'Box' ? 'فتح' : 'تأكيد')}</button>  `}  
                                        ${ Item['use'] === 'many' ? `<input type="text" max="${PlayerAmount}" min="0" step="1" class="pull-L only_num input" id="amount_to_use">
                                                                        <div class="number-arrow-wrapper pull-L">
                                                                            <label class="number-arrow up"></label>
                                                                            <label class="number-arrow down"></label>
                                                                        </div>` : ""} 
                                        
                                    </div>    
                                </div>
                            </div>    
                        </div>`;

    $('body')['append'](Box);
});


$(document).on("click", ".buy_mat_btn button", function() {

    var matrial_name = $(this).parents(".matrial_unit").attr("matrial_type");

    var mat_obj = Caesar.BaseData.Items[matrial_name];
    var amount = Matrial.getPlayerAmount(matrial_name);
    var prizeLimit = Number(mat_obj.prizeLimit) || 0;
    var remainingLimit = prizeLimit > 0 ? Math.max(0, prizeLimit - amount) : null;
    var amountByGold = Number(mat_obj.gold) > 0
        ? Math.floor(Caesar.DPlayer.Player.gold / mat_obj.gold)
        : 0;
    var maxAmount = remainingLimit === null ? amountByGold : Math.min(amountByGold, remainingLimit);

    $("#alert_container").remove();

    var confirm_box = ` <div id="matral-box-use" class="bg-general"> 
                            <div id="alert_head">    
                                <div>        
                                    <img src="images/panner/king_name.png">    
                                </div>       
                                <div id="alert-title">${Translate.Button.MenuList.Buy[UserLag.language]} </div>            
                                <img src="images/btns/close_b.png" class="img-sml close-alert_container">
                            </div>
                            <div id="alert_box" class="matrial-show">        
                                <div class="row-2">
                                    <div class="pull-L left">
                                        <img src="${mat_obj.image}"/>
                                        <ul> 
                                            <li class="pull-L">
                                                <div class="pic">
                                                    <img src="images/icons/resource/gold.png">
                                                </div>
                                                <div class="num txt-shadow">${mat_obj.gold}</div>
                                            </li>
                                        </ul>
                                    </div>
                                    <div class="pull-R right">
                                        <div class="name ellipsis">
                                            ${mat_obj.name} 
                                        </div>
                                        <div class="amount">
                                            ${Translate.Title.TH.YouHave[UserLag.language]} ${getArabicNumbers(amount)}
                                            ${remainingLimit === null ? "" : `<br>المتاح للشراء: ${getArabicNumbers(remainingLimit)}`}
                                        </div>
                                    </div>
                                </div>  
                                <div class="mat_desc">
                                    ${mat_obj.long_desc}
                                </div>
                                <div class="row-3">        
                                    <div class="confim-btn">            
                                        <button class="full-btn full-btn-3x pull-R enter" id="buyNewItem" data-item-name="${matrial_name}" ${maxAmount < 1 ? "disabled" : ""}>${Translate.Button.MenuList.Buy[UserLag.language]}</button>  
                                        <input type="text" min="1" step="1" class="pull-L only_num input" max="${maxAmount}" id="amount_to_buy" value="1">
                                        <div class="number-arrow-wrapper pull-L">
                                            <label class="number-arrow up"></label>
                                            <label class="number-arrow down"></label>
                                        </div>
                                    </div>    
                                </div>
                            </div>    
                        </div>`;
    $("body").append(confirm_box);
});


$(document).on("click", ".close-alert_container", function() {
    $("#alert_container").remove();
    $("#matral-box-use").remove();
    $("#over_lay_alert").remove();
});





function refreshArmy_view() {
    $(".left_army .army_type").each(function() {
        $(this).children(".army_count").children("h6").html(getArabicNumbers(Caesar.CurrentCity.City[$(this).data("army")]));
    });
}


/**
 * 
 * @param {string} matrial
 * @param {json} json_obj
 * @returns {undefined}
 */












/*______________________________________________________________________________*/
/*    navigate in rank page */






/*____________________________________________________________________________*/
/*__________________________GO TO BUTTON______________________________________*/





/*____________________________________________________________________________*/
/*______________________________SEARSH NAV ___________________________________*/

$(document).on("click", "#nav_search button", function() {


    var search_value = $("#nav_search input").val();

    var rank_for = $(this).parents(".right-content-footer").attr("rank_for");

    var searsh_By = $("#search_select  select").val();



    switch (rank_for) {

        case "players":

            $.ajax({
                url: "api/player.php",
                data: {
                    get_rank_player_searsh: true,
                    searsh_By: searsh_By,
                    search_value: search_value,
                    id_player: ID_PLAYER,
                    token: TOKEN
                },
                type: 'GET',
                beforeSend: function(xhr) {

                },
                success: function(data, textStatus, jqXHR) {

                    var json_data = typeof data === "string" ? JSON.parse(data) : data;
                    var _return = `<div class="th">
                                            <div class="td_1 ellipsis">${Translate.Title.TH.Ranking[UserLag.language]}</div>
                                            <div class="td_2 ellipsis">${Translate.Title.TH.Lord[UserLag.language]}</div>
                                            <div class="td_3 ellipsis subject">${Translate.Title.TH.LeagueName[UserLag.language]}</div>
                                            <div class="td_5 ellipsis">${Translate.Title.TH.NobleRank[UserLag.language]}</div>
                                            <div class="td_6 ellipsis">${Translate.Title.TH.Honor[UserLag.language]}</div>
                                            <div class="td_7 ellipsis">${Translate.Title.TH.Prestige[UserLag.language]}</div>
                                        </div>`;

                    if (json_data.length > 0) {

                        for (var iii = 0; iii < json_data.length; iii++) {


                            _return += `<div class="tr" rank="${json_data[iii].rank}" >
                                                <div class="td_1">${getArabicNumbers(json_data[iii].rank)}</div>
                                                <div class="td_2">${escapeHtml(json_data[iii].name)}</div>
                                                <div class="td_3"> ${escapeHtml(json_data[iii].guild || "")}</div>
                                                <div class="td_4">${Caesar.BaseData.Promotion[json_data[iii].porm].Title}</div>
                                                <div class="td_5">${getArabicNumbers(json_data[iii].honor)}</div>
                                                <div class="td_7">${getArabicNumbers(json_data[iii].prestige)}</div>
                                            </div>`;

                        }
                        $("#dialg_box .nav_icon h1").html("٠/٠");
                        $(".for_Ranks .left-content").html(_return);

                    } else {
                        $('body').append(alert_box.confirmMessage("لا يوجد لاعب  يحمل هذا الاسم"))
                    }


                },
                error: function(jqXHR, textStatus, errorThrown) {

                }
            });



            break;



        case "unuions":
            $.ajax({
                url: "api/guild.php",
                data: {
                    get_rank_union_searsh: true,
                    searsh_By: searsh_By,
                    search_value: search_value,
                    id_player: ID_PLAYER,
                    token: TOKEN
                },
                type: 'GET',
                beforeSend: function(xhr) {

                },
                success: function(data, textStatus, jqXHR) {

                    var json_data = typeof data === "string" ? JSON.parse(data) : data;
                    var _return = `<div class="th">
                                                <div class="td_1" style="width: 14.5%">${Translate.Title.TH.Ranking[UserLag.language]}</div>
                                                <div class="td_2" style="width: 14.5%">${Translate.Title.TH.League[UserLag.language]}</div>
                                                <div class="td_3" style="width: 14.5%">${Translate.Title.TH.Host[UserLag.language]}</div>
                                                <div class="td_4" style="width: 14.5%">${Translate.Title.TH.Members[UserLag.language]}</div>
                                                <div class="td_5" style="width: 14.5%">${Translate.Title.TH.Honor[UserLag.language]}</div>
                                                <div class="td_6" style="width: 14.5%">${Translate.Title.TH.Prestige[UserLag.language]}</div>
                                                <div class="td_7" style="width: 13.0%">${Translate.Button.General.Action[UserLag.language]}</div>
                                            </div>`;
                    if (json_data.length > 0) {
                        for (var iii = 0; iii < json_data.length; iii++) {


                            _return += `<div class="tr" rank="${json_data[iii].rank_g}" data-id_guild = "${json_data[iii].id_guild}">
                                                    <div class="td_1 ellipsis" style="width: 14.5%">${getArabicNumbers(json_data[iii].rank_g)}</div>
                                                    <div class="td_2 ellipsis" style="width: 14.5%">${json_data[iii].name}</div>
                                                    <div class="td_3 ellipsis" style="width: 14.5%"> ${json_data[iii].p_name}</div>
                                                    <div class="td_4 ellipsis" style="width: 14.5%">${json_data[iii].mem_num}</div>
                                                    <div class="td_5 ellipsis" style="width: 14.5%">${json_data[iii].honor}</div>
                                                    <div class="td_6 ellipsis" style="width: 14.5%">${json_data[iii].prestige}</div>
                                                    <div class="td_7 ellipsis" style="width: 13%"  ><button class="full-btn show-guild-prev"> ${Translate.Button.MenuList.View[UserLag.language]}</buton></div>
                                                </div>`;

                        }

                        $(".for_Ranks .left-content").html(_return);

                    } else {

                        $('body').append(alert_box.confirmMessage("لا يوجد حلف  يحمل هذا الاسم"));

                    }

                },
                error: function(jqXHR, textStatus, errorThrown) {

                }
            });



            break;

        case "heros":
            $.ajax({
                url: "api/hero.php",
                data: {
                    get_rank_hero_searsh: true,
                    searsh_By: searsh_By,
                    search_value: search_value,
                    id_player: ID_PLAYER,
                    token: TOKEN
                },
                type: 'GET',
                beforeSend: function(xhr) {

                },
                success: function(data, textStatus, jqXHR) {

                    var json_data = typeof data === "string" ? JSON.parse(data) : data;
                    var _return = `    <div class="th">
                                                    <div class="td_1" style="width: 14.25%;">${Translate.Title.TH.Ranking[UserLag.language]}</div>
                                                    <div class="td_2" style="width: 14.25%;">${Translate.Title.TH.Hero[UserLag.language]}</div>
                                                    <div class="td_3" style="width: 14.25%;">${Translate.Title.TH.Lord[UserLag.language]}</div>
                                                    <div class="td_5" style="width: 14.25%;">${Translate.Title.TH.Lvl[UserLag.language]}</div>
                                                    <div class="td_6" style="width: 14.25%;">${Translate.Title.TH.Sway[UserLag.language]}</div>
                                                    <div class="td_7" style="width: 14.25%;">${Translate.Title.TH.Bravery[UserLag.language]}</div>
                                                    <div class="td_8" style="width: 14.25%;">${Translate.Title.TH.Parry[UserLag.language]}</div>
                                                </div>`;

                    if (json_data.length > 0) {
                        for (var iii = 0; iii < json_data.length; iii++) {


                            _return += `<div class="tr" rank="${json_data[iii].rank_h}">
                                                    <div class="td_1 ellipsis" style="width: 14.25%;">${getArabicNumbers(json_data[iii].rank_h)}</div>
                                                    <div class="td_2 ellipsis" style="width: 14.25%;">${json_data[iii].name}</div>
                                                    <div class="td_3 ellipsis" style="width: 14.25%;"> ${json_data[iii].p_name}</div>
                                                    <div class="td_4 ellipsis" style="width: 14.25%;">${getArabicNumbers(json_data[iii].lvl)}</div>
                                                    <div class="td_5 ellipsis" style="width: 14.25%;">${getArabicNumbers(json_data[iii].point_a)}</div>
                                                    <div class="td_7 ellipsis" style="width: 14.25%;">${getArabicNumbers(json_data[iii].point_b)}</div>
                                                    <div class="td_8 ellipsis" style="width: 14.25%;">${getArabicNumbers(json_data[iii].point_c)}</div>
                                                </div>`;

                        }

                        $(".for_Ranks .left-content").html(_return);

                    } else {

                        $('body').append(alert_box.confirmMessage("لا يوجد بطل  يحمل هذا الاسم"));

                    }

                },
                error: function(jqXHR, textStatus, errorThrown) {

                }
            });



            break;

        case "cities":
            $.ajax({
                url: "api/city.php",
                data: {
                    get_rank_city_searsh: true,
                    searsh_By: searsh_By,
                    search_value: search_value,
                    id_player: ID_PLAYER,
                    token: TOKEN
                },
                type: 'GET',
                beforeSend: function(xhr) {

                },
                success: function(data, textStatus, jqXHR) {

                    var json_data = typeof data === "string" ? JSON.parse(data) : data;
                    var _return = `<div class="th">
                                                <div class="td_1 ellipsis">${Translate.Title.TH.Ranking[UserLag.language]}</div>
                                                <div class="td_2 ellipsis">${Translate.Title.TH.Name[UserLag.language]}</div>
                                                <div class="td_3 ellipsis">${Translate.Title.TH.Lvl[UserLag.language]}</div>
                                                <div class="td_5 ellipsis">${Translate.Title.TH.Lord[UserLag.language]}</div>
                                                <div class="td_6 ellipsis">${Translate.Title.TH.League[UserLag.language]}</div>
                                                <div class="td_7 ellipsis">${Translate.Title.TH.Population[UserLag.language]}</div>
                                            </div>`;

                    if (json_data.length > 0) {

                        for (var iii = 0; iii < json_data.length; iii++) {


                            _return += `<div class="tr" rank="${json_data[iii].rank_g}">
                                                    <div class="td_1">${getArabicNumbers(json_data[iii].rank_g)}</div>
                                                    <div class="td_2">${json_data[iii].name}</div>
                                                    <div class="td_3"> ${json_data[iii].lvl}</div>
                                                    <div class="td_4">${json_data[iii].p_name}</div>
                                                    <div class="td_5">${json_data[iii].g_name || ""}</div>
                                                    <div class="td_7">${json_data[iii].pop}</div>
                                                </div>`;

                        }

                        $(".for_Ranks .left-content").html(_return);

                    } else {

                        $('body').append(alert_box.confirmMessage("لا توجد مدينة  تحمل هذا الاسم"));

                    }

                },
                error: function(jqXHR, textStatus, errorThrown) {

                }
            });



            break;

    }

});


/*show my rank*/
$(document).on("click", "#show-my-rank button", function() {



    var rank_for = $(this).parents(".right-content-footer").attr("rank_for");



    switch (rank_for) {

        case "players":
            $("#search_select  select").val("name");
            $("#nav_search input").val(Caesar.DPlayer.Player.name);
            $("#nav_search button").click();

            break;
        case "unuions":

            $("#search_select  select").val("name");
            $("#nav_search input").val(Caesar.DPlayer.Player.guild);
            $("#nav_search button").click();

        case "heros":
            $("#search_select  select option:selected").attr("value", "id_player");
            $("#nav_search input").val(Caesar.DPlayer.Player.id_player);
            $("#nav_search button").click();


            break;

        case "cities":

            $("#search_select  select option:selected").attr("value", "id_player");
            $("#nav_search input").val(Caesar.DPlayer.Player.id_player);
            $("#nav_search button").click();

            break;

    }

    $("#search_select  select option:selected").attr("value", "name");


});



//<button class="full-btn full-btn-3x  pull-R enter" class="usePlayerItemBox"  onClick="useMatrialBox('${matrial_name}')" >تاكيد</button>
$(document).on("click", "#usePlayerItemBox", function() {
    var item = $(this).attr("data-item-name");
    $("#useItemButton").attr("disabled", true);
    useMatrialBox(item);
});
//<button class="full-btn full-btn-3x pull-R enter" id="buyNewItem" data-item-name="${matrial_name}"  onClick="buyMatrial('${matrial_name}')" >${Translate.Button.MenuList.Buy[UserLag.language]}</button>  


window.addEventListener("orientationchange", function() {
    if (Caesar.GE && typeof Caesar.GE.syncGameScale === "function") {
        Caesar.GE.syncGameScale();
    }
}, false);

$(document)['on']('click', '#openPlayerItemBox', function() {
    var idItem = $(this)['attr']('data-item-name');
    var idCity = (Caesar.CurrentCity && Caesar.CurrentCity.City) ? Number(Caesar.CurrentCity.City.id_city) || 0 : 0;
    $['ajax']({
        'url': API_URL + '/api/AItem/openItemBox',
        'data': {
            'server': Caesar['Config']['idServer'],
            'token': Caesar['Config']['AuthToken'],
            'idItem': idItem,
            'idCity': idCity
        },
        'type': 'POST',
        'success': function(data, textStatus, jqXHR) {
            if (!Caesar['LBase']['isJson'](data))
                Caesar['LBase']['Error'](data);
            var JsonObject = JSON['parse'](data);
            if (JsonObject['state'] === 'ok') {
                showMatrialGiftList(JsonObject['Item']);
                for (var ii in JsonObject['Item']) {
                    if (JsonObject['Item']['prizeType'] == 'E') {
                        Caesar['Equip']['getPlayerEquip']();
                    } else {
                        Matrial['givePlayer'](JsonObject['Item'][ii]['Item'], JsonObject['Item'][ii]['amount']);
                    }

                }
                if (JsonObject.City && typeof JsonObject.City === "object" && idCity > 0 && Caesar.City && Caesar.City.getCity(idCity)) {
                    Caesar.City.getCity(idCity).City = JsonObject.City;
                    if (typeof city_profile !== "undefined" && typeof city_profile.refresh_resource_view === "function") {
                        city_profile.refresh_resource_view();
                    }
                }
                Matrial['takeFrom'](idItem, 1);
                Caesar['Item']['ItemBox']('matrial_box', $('#nav-item-box-left')['attr']('data-current-offset'));
                Player_profile['refreshMatrialBox']()['done'](function() {
                    $("#dialg_box .right-content .total").html(
                        Caesar['Item']['ItemBox']('matrial_box', $('#nav-item-box-left')['attr']('data-current-offset') || 1)
                    );
                });
            } else if (JsonObject['state'] === 'error_1') {
                alert_box['failMessage']('ليس لديك مواد كافية');
            }
        }
    });
});

