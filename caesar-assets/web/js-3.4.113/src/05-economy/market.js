var MY_MARKET_OFFERS_LIST = [];
var MY_MARKET_TRADING_LIST = [];
var MARKET_DEAL_LIST;
var MARKET_TRANSPORTED_RESOURCE = {
    "in": [],
    "out": []
};
const DATA_RESOURCES = {

    food: {
        icon: "images/icons/resource/food.png",
        title: "غذاء"
    },
    wood: {
        icon: "images/icons/resource/wood.png",
        title: "اخشاب"
    },
    stone: {
        icon: "images/icons/resource/stone.png",
        title: "حجارة"
    },
    metal: {
        icon: "images/icons/resource/metal.png",
        title: "حديد"
    }

};

var Market = {

    dialogBoxContent: function(resource) {

        if (!resource) {
            resource = "food";
        }

        var box_content = ` <div class="box_content for_building_box for_market">
                            <div class="left-content ">
                                <div class="auction-list">
                                    <div class="th font-2">
                                        <div class="td_1">العرض</div>
                                        <div class="td_2">الكمية</div>
                                        <div class="td_3">السعر</div>
                                    </div>
                                    <div class="buy" id="buy-list-deals">
                                        <div class="tr"></div>
                                        <div class="tr"></div>
                                        <div class="tr"></div>
                                        <div class="tr"></div>
                                        <div class="tr"></div>
                                    </div>
                                    <div id="auction-buy-btn">
                                        <button class="full-btn full-btn-3x">${Translate.Button.MenuList.Buy[UserLag.language]}</button>
                                    </div>
                                    <div class="sell" id="sell-list-deals">
                                        <div class="tr"></div>
                                        <div class="tr"></div>
                                        <div class="tr"></div>
                                        <div class="tr"></div>
                                        <div class="tr"></div>
                                    </div>
                                    <div id="auction-sell-btn">
                                        <button class="full-btn full-btn-3x">${Translate.Button.Building.Sell[UserLag.language]}</button>
                                    </div>
                                </div>
                                <div class="resource-list">
                                    <ul>
                                        <li ${resource === "food" ? 'class="selected"' : ""} data-resoure-name="food">
                                            <img src="images/icons/resource/food.png"/>
                                            <h2>غذاء</h2>
                                        </li>
                                        <li ${resource === "wood" ? 'class="selected"' : ""} data-resoure-name="wood">
                                            <img src="images/icons/resource/wood.png" />
                                            <h2>اخشاب</h2>
                                        </li>
                                        <li ${resource === "stone" ? 'class="selected"' : ""} data-resoure-name="stone">
                                            <img src="images/icons/resource/stone.png"/>
                                            <h2>صخور</h2>
                                        </li>
                                        <li ${resource === "metal" ? 'class="selected"' : ""} data-resoure-name="metal">
                                            <img src="images/icons/resource/metal.png"/>
                                            <h2>حديد</h2>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                            <div class="right-content">
                                <div class="inner_nav" id="market-inner-nav">
                                    <div class="nav-title" data-inner-nav="market-my-offers">
                                         عروضى
                                    </div>
                                    <div class="nav-title" data-inner-nav="market-status-offer">
                                       وصول الطلبات
                                    </div>
                                    <div class="nav-title selected" data-inner-nav="marke-make-offers">
                                        انشاء عرض
                                    </div>
                                </div>
                                ${this.innerNav_creatOffer(resource)}
                            </div>
                        </div>`;
        this.dealsList(resource);
        return box_content;
    },

    getMarketMaxTransNum: function() {

        return Caesar.City.getCity().BuildingLvl[cityHasType(BUILDING_TYPS.MARKET)] * 100000;

    },

    innerNav_creatOffer: function(offer_for) {


        var content = ` <div id="under-inner-nav" data-for="creat-offer">
                            <div class="u-have">
                                <div class="resource">
                                    <span class="res">${DATA_RESOURCES[offer_for].title}</span>: <span class="amount">${Math.floor(Caesar.CurrentCity.City[offer_for])}</span>
                                </div>
                                <div class="coin">
                                    <span class="res">سسترسس</span>: <span class="amount">${Math.floor(Caesar.CurrentCity.City.coin)}</span>
                                </div>
                            </div>
                            <div class="sell-or-buy">
                                <div class="sell">
                                    <input id="trigger_1" type="radio" name="sell_or_buy" checked="" value="sell">
                                    <label for="trigger_1" class="checker"></label>
                                    <span> بيع</span>
                                </div>
                                <div class="buy">
                                    <input id="trigger_2" type="radio" name="sell_or_buy"  value="buy">
                                    <label for="trigger_2" class="checker"></label>
                                    <span> ${Translate.Button.MenuList.Buy[UserLag.language]}</span>
                                </div>
                            </div>

                            <div class="quantity">
                                <label>الكمية:</label>
                                <input type="text"  step="${Math.min(Math.floor(Caesar.CurrentCity.City[offer_for]), 2e8)}" class="only_num input" min="0" max="${Math.min(Math.floor(Caesar.CurrentCity.City[offer_for]), 2e8)}"/>
                                <button class="full-btn full-btn-3x" id="maximum-limit-deal">${Translate.Button.Building.Maximize[UserLag.language]}</button>
                            </div>
                            <div class="unite-price">
                                <label>سعر الوحدة:</label>
                                <input type="text" fraction="true"  step="0.01" class="only_num input" min="0" max="1000" value="${MARKET_DEAL_LIST ? MARKET_DEAL_LIST.sellOffers[0] ? MARKET_DEAL_LIST.sellOffers[0].unit_price : 0 : 0}"/>
                            </div>

                            <div id="trans-fees">
                                <span>رسوم الصفقة:</span> <span class="amount">0</span> سسترسس
                            </div>
                            <div id="trans-total-price">
                                <span>السعر الكلى:</span> <span class="amount">0</span> سسترسس
                            </div>

                            <div id="confirm-deal">
                                سيتم خصم 0.75% من السعر الكلى للصفقة 
                                <button class="full-btn full-btn-3x">${Translate.Button.Building.Confirm[UserLag.language]}</button>
                            </div>
                        </div>`;
        return content;

    },

    innerNav_myOffers: function() {

        var content = `<div id="under-inner-nav">
                            <div class="th">
                                <div class="td_1 ellipsis">${Translate.Title.TH.Resources[UserLag.language]}</div>
                                <div class="td_2 ellipsis">${Translate.Title.TH.Quantity[UserLag.language]}</div>
                                <div class="td_3 ellipsis">${Translate.Title.TH.UnitePrice[UserLag.language]}</div>
                                <div class="td_4 ellipsis">${Translate.Title.TH.Done[UserLag.language]}</div>
                                <div class="td_5 ellipsis">${Translate.Title.TH.Resource[UserLag.language]}</div>
                                <div class="td_6 ellipsis">${Translate.Title.TH.Cancel[UserLag.language]}</div>
                            </div>
                            <div id="my-offers-full-list" >
                                <div class="tr"></div>
                                <div class="tr"></div>
                                <div class="tr"></div>
                                <div class="tr"></div>
                                <div class="tr"></div>
                                <div class="tr"></div>
                                <div class="tr"></div>
                                <div class="tr"></div>
                                <div class="tr"></div>
                                <div class="tr"></div>
                            </div>   
                        </div>`;

        $.ajax({
            url: `https://${WS_HOST}:${WS_PORT}/api/ACityMarket/getCityOffers`,
            data: {
                idCity: Caesar.CurrentCity.City.id_city,
                token: TOKEN
            },
            type: 'GET',
            beforeSend: function(xhr) {

            },
            success: function(data, textStatus, jqXHR) {

                if (isJson(data)) {

                    var json_data = typeof data === "string" ? JSON.parse(data) : data;
                    MY_MARKET_OFFERS_LIST = json_data;
                } else {

                    Caesar.LBase.Error(data);
                    return;

                }

                var list = "";
                var counter = 0;
                for (var index = 0; index < 10; index++) {
                    if (json_data[index]) {
                        list += `<div class="tr" data-id-deal="${json_data[index].id_deal}">
                                <div class="td_1">${DATA_RESOURCES[json_data[index].resource].title}</div>
                                <div class="td_2">${json_data[index].amount}</div>
                                <div class="td_3">${parseFloat(json_data[index].unit_price)}</div>
                                <div class="td_4">${json_data[index].done}</div>
                                <div class="td_5">${json_data[index].deal === "sell" ? "بيع" : Translate.Button.MenuList.Buy[UserLag.language]}</div>
                                <div class="td_6">
                                    <button class="full-btn  full-btn-3x cansel-market-deal">الغاء</button>
                                </div>
                            </div>`;
                    } else {
                        list += `<div class="tr"></div>`;
                    }
                }

                $("#my-offers-full-list").html(list);

            },
            error: function(jqXHR, textStatus, errorThrown) {

            }
        });

        return content;
    },
    innerNav_TradingStatus: function() {

        var content = `<div id="under-inner-nav">
                            <div class="th">
                                <div class="td_1 ellipsis">${Translate.Title.TH.Resource[UserLag.language]}</div>
                                <div class="td_2 ellipsis">${Translate.Title.TH.Quantity[UserLag.language]}</div>
                                <div class="td_3 ellipsis">${Translate.Title.TH.UnitePrice[UserLag.language]}</div>
                                <div class="td_4 ellipsis">${Translate.Title.TH.TotalPrice[UserLag.language]}</div>
                                <div class="td_5 ellipsis">${Translate.Title.TH.ArrivalTime[UserLag.language]}</div>
                                <div class="td_6 ellipsis">${Translate.Title.TH.Cancel[UserLag.language]}</div>
                            </div>
                            <div id="my-comming-offers" >
                                <div class="tr"></div>
                                <div class="tr"></div>
                                <div class="tr"></div>
                                <div class="tr"></div>
                                <div class="tr"></div>
                                <div class="tr"></div>
                                <div class="tr"></div>
                                <div class="tr"></div>
                                <div class="tr"></div>
                                <div class="tr"></div>
                            </div>   
                        </div>`;

        $.ajax({
            url: `https://${WS_HOST}:${WS_PORT}/api/ACityMarket/getCityOffersTrans`,
            data: {
                idCity: Caesar.CurrentCity.City.id_city,
                token: TOKEN
            },
            type: 'GET',
            beforeSend: function(xhr) {

            },
            success: function(data, textStatus, jqXHR) {

                if (isJson(data)) {

                    var json_data = typeof data === "string" ? JSON.parse(data) : data;
                    MY_MARKET_TRADING_LIST = json_data;

                } else {

                    Caesar.LBase.Error(data);
                    return;

                }

                var list = "";
                var counter = 0;
                for (var index = 0; index < 10; index++) {
                    if (json_data[index]) {
                        list += `<div class="tr" data-id-deal="${json_data[index].id_deal}">
                                <div class="td_1">${DATA_RESOURCES[json_data[index].resource].title}</div>
                                <div class="td_2">${json_data[index].amount}</div>
                                <div class="td_3">${parseFloat(json_data[index].unit_price)}</div>
                                <div class="td_4">${Math.floor(json_data[index].unit_price * json_data[index].amount)}</div>
                                <div class="td_5 time_counter rtl" time-end="${json_data[index].time_arrive}">${changeTimeFormat(json_data[index].time_arrive - $.now() / 1000)}</div>
                                <div class="td_6">
                                    <button class="acce-arrving-dael acce-small-btn"></button>
                                </div>
                            </div>`;
                        //                                                <h1 class="time_counter building_counter rtl" time-end="${json_data.time_end}">

                    } else {
                        list += `<div class="tr"></div>`;
                    }
                }

                $("#my-comming-offers").html(list);

            },
            error: function(jqXHR, textStatus, errorThrown) {

            }
        });

        return content;
    },

    dealsList: function(dealFor) {

        $.ajax({

            url: `https://${WS_HOST}:${WS_PORT}/api/ACityMarket/getOffersList`,
            data: {
                offerFor: dealFor,
                token: TOKEN
            },
            type: 'GET',
            beforeSend: function(xhr) {

            },
            success: function(data, textStatus, jqXHR) {

                if (isJson(data)) {
                    var json_data = typeof data === "string" ? JSON.parse(data) : data;
                    MARKET_DEAL_LIST = json_data;
                } else {
                    Caesar.LBase.Error(data);
                    return;
                }

                var buy_list = "";
                var sell_list = "";

                for (var iii = 0; iii < 5; iii++) {
                    if (json_data.buyOffers[iii]) {

                        buy_list += `<div class="tr">
                                    <div class="td_1">${Translate.Button.MenuList.Buy[UserLag.language]}</div>
                                    <div class="td_2">${json_data.buyOffers[iii].amount - json_data.buyOffers[iii].done}</div>
                                    <div class="td_3">${parseFloat(json_data.buyOffers[iii].unit_price)}</div>
                                </div>`;


                    } else {
                        buy_list += `<div class="tr"></div>`;
                    }

                    if (json_data.sellOffers[iii]) {

                        sell_list += `<div class="tr">
                                    <div class="td_1">بيع</div>
                                    <div class="td_2">${json_data.sellOffers[iii].amount - json_data.sellOffers[iii].done}</div>
                                    <div class="td_3">${parseFloat(json_data.sellOffers[iii].unit_price)}</div>
                                </div>`;

                    } else {
                        sell_list += `<div class="tr"></div>`;
                    }


                }

                $("#buy-list-deals").html(buy_list);
                $("#sell-list-deals").html(sell_list);

            },
            error: function(jqXHR, textStatus, errorThrown) {

            }

        });


    },

    transportResources: function() {

        var content = `<div class="box_content for_building_box for_market">
                            <div class="left-content ">
                                <div class="rightOfLeft" id="resource-input-list">
                                    <ul>
                                        <li>
                                            <div class="resource">
                                                <img src="images/icons/resource/food.png"/>
                                                <span>${Math.floor(Caesar.CurrentCity.City.food)}</span>
                                            </div>
                                            <div class="input-warpper">
                                                <input data-resource="food" 
                                                    type="text" class="only_num input" min="0"
                                                    step="${Math.min(Math.floor(Caesar.CurrentCity.City.food), Market.getMarketMaxTransNum())}"   
                                                    max="${Math.min(Math.floor(Caesar.CurrentCity.City.food), Market.getMarketMaxTransNum())}" value="0"/>
                                                <div class="number-arrow-wrapper pull-L">
                                                    <label class="number-arrow up"></label>
                                                    <label class="number-arrow down"></label>
                                                </div>
                                            </div>
                                        </li>
                                        <li>
                                            <div class="resource">
                                                <img src="images/icons/resource/wood.png"/>
                                                <span>${Math.floor(Caesar.CurrentCity.City.wood)}</span>
                                            </div>
                                            <div class="input-warpper">
                                                <input data-resource="wood" 
                                                    type="text" class="only_num input" min="0"
                                                    step="${Math.min(Math.floor(Caesar.CurrentCity.City.wood), Market.getMarketMaxTransNum())}"   
                                                    max="${Math.min(Math.floor(Caesar.CurrentCity.City.wood), Market.getMarketMaxTransNum())}" value="0"/>
                                                <div class="number-arrow-wrapper pull-L">
                                                    <label class="number-arrow up"></label>
                                                    <label class="number-arrow down"></label>
                                                </div>
                                            </div>
                                        </li>
                                        <li>
                                            <div class="resource">
                                                <img src="images/icons/resource/stone.png"/>
                                                <span>${Math.floor(Caesar.CurrentCity.City.stone)}</span>
                                            </div>
                                            <div class="input-warpper">
                                               <input data-resource="stone" 
                                                    type="text" class="only_num input" min="0"
                                                    step="${Math.min(Math.floor(Caesar.CurrentCity.City.stone), Market.getMarketMaxTransNum())}"   
                                                    max="${Math.min(Math.floor(Caesar.CurrentCity.City.stone), Market.getMarketMaxTransNum())}" value="0"/>
                                                <div class="number-arrow-wrapper pull-L">
                                                    <label class="number-arrow up"></label>
                                                    <label class="number-arrow down"></label>
                                                </div>
                                            </div>
                                        </li>
                                        <li>
                                            <div class="resource">
                                                <img src="images/icons/resource/metal.png"/>
                                                <span>${Math.floor(Caesar.CurrentCity.City.metal)}</span>
                                            </div>
                                            <div class="input-warpper">
                                                <input data-resource="metal" 
                                                    type="text" class="only_num input" min="0"
                                                    step="${Math.min(Math.floor(Caesar.CurrentCity.City.metal), Market.getMarketMaxTransNum())}"   
                                                    max="${Math.min(Math.floor(Caesar.CurrentCity.City.metal), Market.getMarketMaxTransNum())}" value="0"/>
                                                <div class="number-arrow-wrapper pull-L">
                                                    <label class="number-arrow up"></label>
                                                    <label class="number-arrow down"></label>
                                                </div>
                                            </div>
                                        </li>
                                        <li>
                                            <div class="resource">
                                                <img src="images/icons/resource/coin.png"/>
                                                <span>${Math.floor(Caesar.CurrentCity.City.coin)}</span>
                                            </div>
                                            <div class="input-warpper">
                                                <input data-resource="coin" 
                                                    type="text" class="only_num input" min="0"
                                                    step="${Math.min(Math.floor(Caesar.CurrentCity.City.coin), Market.getMarketMaxTransNum())}"   
                                                    max="${Math.min(Math.floor(Caesar.CurrentCity.City.coin), Market.getMarketMaxTransNum())}" value="0"/>
                                                <div class="number-arrow-wrapper pull-L">
                                                    <label class="number-arrow up"></label>
                                                    <label class="number-arrow down"></label>
                                                </div>
                                            </div>
                                        </li>
                                    </ul>
                                </div>
                                <div class="leftOfLeft">
                                    <div id="transport-distin">
                                        <label> جهة الوصول: </label>
                                        <span> x = </span>
                                        <input data-coord="x" class="only_num input" type="text" max='499' min="0">
                                        <span> y = </span>
                                        <input data-coord="y"  class="only_num input" type="text" max='499' min="0"/>
                                    </div>
                                    <div class="my-city-distin">
                                        <label>المدينة</label>
                                        <div class="select-input" id="select-city-trans-dis">
                                            <div class="value ellipsis"></div>
                                        </div>
                                        <div id="select_city_trans" class="select_option" >
                                            <ol></ol>
                                        </div>
                                    </div>
                                    <div class="my-fav-distin">
                                        <label>المفضلة</label>
                                        <div class="select-input" id="select-fav-trans-dis">
                                            <div class="value ellipsis">اختر من المفضلة</div>
                                        </div>
                                        <div id="select_fav_trans" class="select_option" style="display: none;">
                                            <ol></ol>
                                        </div>
                                    </div>
                                    <p id="trans-porters-info">
                                        يتم الان نقل <span id="trans-active-out-count">0</span> من 20 عملية نقل بواسطة النقالين
                                        (يستطيع كل ناقل  حمل مقدار 20000 من الموارد)

                                    </p>
                                    <div class="transit-time">
                                        الوقت المقدر للوصول: <span>0</span>
                                    </div>


                                    <div id="statrt-transport-res">
                                        <button class="full-btn  full-btn-3x">${Translate.Button.Building.TransportResources[UserLag.language]}</button>
                                    </div>

                                </div>

                            </div>
                            <div class="right-content">
                                <div class="inner_nav" id="transport-res-inner-nav">
                                    <div class="nav-title selected" data-in-out="out">
                                         الموارد المرسلة
                                    </div>
                                    <div class="nav-title" data-in-out="in">
                                        الموارد القادمة
                                    </div>
                                </div>
                                <div id="under-inner-nav">
                                </div>
                            </div>
                        </div>`;
        this.transportedResourcesList("out");
        return content;
    },
    /*
     *   state  the state of transport
     *   in or out
     */

    TransList: {
        "in": [],
        "out": [],
        "back": []
    },
    TransListHt: function(inOrOut) {
        var List = '';
        var Trans = {};
        for (var ii in this.TransList[inOrOut]) {

            Trans = this.TransList[inOrOut][ii];
            var isReturning = Trans.status === 'returning';
            var destLabel = isReturning ? `[ ${Trans.xCoordFrom} ,  ${Trans.yCoordFrom}] (عودة النقالين)` : `[ ${Trans.xCoordTo} ,  ${Trans.yCoordTo}] `;

            List += `<li class="unit-trans-table" data-id-trans="${Trans.id_trans}">
                    <div class="row">
                        <div class="td">
                            <img src="images/icons/resource/food.png"/>
                            <span>${Trans.food}</span>
                        </div>
                        <div class="td">
                            <img src="images/icons/resource/wood.png"/>
                            <span>${Trans.wood}</span>
                        </div>
                        <div class="td">
                            <img src="images/icons/resource/stone.png"/>
                            <span>${Trans.stone}</span>
                        </div>
                    </div>
                    <div class="row">
                         <div class="td">
                             <img src="images/icons/resource/metal.png"/>
                            <span>${Trans.metal}</span>
                        </div>
                        <div class="td">
                            <img src="images/icons/resource/coin.png"/>
                            <span>${Trans.coin}</span>
                        </div>
                        <div class="td">
                            <img src="images/style/wait.png"/>
                            <span class="rtl time_counter inner_market_nav" time-end="${Trans.time_arrive}">${changeTimeFormat(Trans.time_arrive - Date.now() / 1000)}</span>
                        </div>
                    </div>
                    <div class="footer">
                        <label class="name-city">${Trans.CityNameFrom} &nbsp;&nbsp;[ ${Trans.xCoordFrom} ,  ${Trans.yCoordFrom}] </label>
                        <label class="arrow"><img src="images/btns/right.png"/></label>
                        <label class="name-city">${destLabel}</label>
                        <button data-id-trans=${Trans.id_trans} 
                            class="speed-up speed-up-btn acce-transport-deal"
                            ${Trans.acce != 0 ? 'disabled="disabled"' : ""}><span>تسريع</span></button>
                    </div>
                </li>`;
        }


        return `<ul>${List}</ul>`;

    },
    transportedResourcesList: function(in_or_out) {

        $.ajax({

            url: `${API_URL}/api/ACityMarketTrans/getCityTransportResource`,
            data: {
                idCity: Caesar.CurrentCity.City.id_city,
                token: Caesar.Config.AuthToken,
                server: Caesar.Config.idServer
            },
            type: 'GET',
            beforeSend: function(xhr) {


            },
            success: function(data, textStatus, jqXHR) {
                if (!Caesar.LBase.isJson(data))
                    return Caesar.LBase.Error(data);


                var JsonData = JSON.parse(data);
                if (JsonData && JsonData.transports) {
                    JsonData = JsonData.transports;
                }
                Market.TransList.in = [];
                Market.TransList.out = [];
                for (var iii in JsonData) {
                    var transItem = JsonData[iii];
                    if (transItem.id_city_to == Caesar.CurrentCity.City.id_city && transItem.status === 'marching')
                        Market.TransList.in.push(transItem);
                    if (transItem.id_city_from == Caesar.CurrentCity.City.id_city && (transItem.status === 'marching' || transItem.status === 'returning'))
                        Market.TransList.out.push(transItem);
                }

                $("#trans-active-out-count").text(Market.TransList.out.length);
                $("#under-inner-nav").html(Market.TransListHt(in_or_out));
                $("#under-inner-nav").niceScroll(SCROLL_BAR_PROP);
            },
            error: function(jqXHR, textStatus, errorThrown) {

            }

        });

    }




};



/*  When player select a  resource*/
$(document).on("click", ".resource-list ul li", function() {

    $(".resource-list ul .selected").removeClass("selected");
    $(this).addClass("selected");

    var resource_name = $(this).attr("data-resoure-name");
    var resource_title = $(this).children('h2').html();
    Market.dealsList(resource_name);
    if ($("#under-inner-nav").attr("data-for") === 'creat-offer') {
        $("#under-inner-nav").replaceWith(Market.innerNav_creatOffer(resource_name));
    }


});

$(document).on("change", '.sell-or-buy input[name="sell_or_buy"]', function() {

    var resource = $(".resource-list ul .selected").attr("data-resoure-name");
    var sell_or_buy = $('.sell-or-buy input[name="sell_or_buy"]:checked').val();
    var unit_price = $("#under-inner-nav .unite-price input").val();

    if (sell_or_buy === 'sell') {

        unit_price <= 0 ? MARKET_DEAL_LIST.sellOffers[0].unit_price : unit_price;

        $("#under-inner-nav .quantity input").attr("max", Math.min(Math.ceil(Math.min(Math.floor(Caesar.CurrentCity.City[resource]), Caesar.CurrentCity.City.coin * 100 / (unit_price * 0.75))), 2e8));
        $("#under-inner-nav .quantity input").attr("step", Math.min(Math.ceil(Math.min(Math.floor(Caesar.CurrentCity.City[resource]), Caesar.CurrentCity.City.coin * 100 / (unit_price * 0.75))), 2e8));


    } else if (sell_or_buy === 'buy') {

        unit_price <= 0 ? MARKET_DEAL_LIST.buyOffers[0].unit_price : unit_price;
        $("#under-inner-nav .quantity input").attr("max", Math.min(Math.ceil(Caesar.CurrentCity.City.coin / unit_price), 2e8));
        $("#under-inner-nav .quantity input").attr("step", Math.min(Math.ceil(Caesar.CurrentCity.City.coin / unit_price), 2e8));

    }

    $("#under-inner-nav .unite-price input").val(unit_price);

});


/* make adeal*/
$(document).on('click', "#confirm-deal button", function() {

    var sell_or_buy = $('.sell-or-buy input[name="sell_or_buy"]:checked').val();
    var quantity = $("#under-inner-nav .quantity input").val();
    var unit_price = $("#under-inner-nav .unite-price input").val();
    var resource = $(".resource-list ul .selected").attr("data-resoure-name");
    var fees = unit_price * quantity * 0.75 / 100;
    var self = $(this);

    if (Number(Caesar.City.getCity().BuildingLvl.market) <= MY_MARKET_OFFERS_LIST.length) {
        alert_box.confirmMessage("مستوى السوق لا يسمح باضافة عروض اخرى يمكنك  الغاء احد عروضك لانشاء  هذا العرض");
        return;
    }


    if (Number(quantity) <= 0 || isNaN(quantity)) {

        alert_box.confirmMessage("عليك ادخال الكمية المراد ");
        return;
    } else if (Number(unit_price) <= 0 || isNaN(unit_price)) {

        alert_box.confirmMessage("عليك ادخال السعر المطلوب  ");
        return;

    } else if (!resource) {

        alert_box.confirmMessage("اختر نوع المورد المطلوب");
        return;

    }




    if (sell_or_buy === "sell") {


        if (Number(quantity) > Caesar.CurrentCity.City[resource]) {

            alert_box.confirmMessage("لا يمكنك بيع  كمية مواد لا تملكها ");
            return;

        } else if (Number(Caesar.CurrentCity.City.coin) < fees) {

            alert_box.confirmMessage("لا يوجد لديك سسترسس كافى لدفع الرسوم");
            return;

        }

        $.ajax({

            url: `https://${WS_HOST}:${WS_PORT}/api/ACityMarket/proposeSellOffer`,
            data: {
                idCity: Number(Caesar.CurrentCity.City.id_city),
                unitPrice: Number(unit_price),
                ResType: resource,
                amount: quantity,
                token: TOKEN

            },
            type: 'POST',
            beforeSend: function(xhr) {
                Caesar.CurrentCity.City[resource] -= quantity;
                Caesar.CurrentCity.City.coin = fees;
                self.attr("disabled", "disabled");
                waitCursor();
            },
            success: function(data, textStatus, jqXHR) {
                unwaitCursor();
                self.removeAttr("disabled");

                if (isJson(data)) {
                    var json_data = typeof data === "string" ? JSON.parse(data) : data;
                } else {
                    Caesar.LBase.Error(data);
                }
                if (json_data.state === "ok") {


                    MY_MARKET_OFFERS_LIST = json_data.cityOffers;
                    Caesar.CurrentCity.City = json_data.cityRes;

                    PLAYER_NOTIF.msg_diff = Number(PLAYER_NOTIF.msg_diff) + Number(json_data.msg_num);

                    city_profile.refresh_resource_view();
                    Fixed.refreshPlayerNotif();
                    /*refresh views */
                    $("#under-inner-nav .u-have .resource .amount").html(Math.floor(Caesar.CurrentCity.City[resource]));
                    $("#under-inner-nav .u-have .coin .amount").html(Math.floor(Caesar.CurrentCity.City.coin));
                    $("#under-inner-nav .quantity input").val(0);
                    $('#trans-fees .amount').html(0);
                    $('#trans-total-price .amount').html(0);
                    $("#dialg_box .box_content  .left-content .resource-list ul .selected").click();
                    alert_box.succesMessage("تمت الصفقة بنجاح");

                } else {

                    Caesar.LBase.Error(data);
                }

            },
            error: function(jqXHR, textStatus, errorThrown) {

            }
        });



    } else if (sell_or_buy === "buy") {

        if (Number(Caesar.CurrentCity.City.coin) < Number(fees) + unit_price * quantity) {
            alert_box.confirmMessage("عذرا  ليس لديك  سسترسس كافى!");
            return;
        }

        $.ajax({

            url: `https://${WS_HOST}:${WS_PORT}/api/ACityMarket/proposeBuyOffer`,
            data: {
                idCity: Number(Caesar.CurrentCity.City.id_city),
                unitPrice: Number(unit_price),
                ResType: resource,
                amount: quantity,
                token: TOKEN


            },
            type: 'POST',
            beforeSend: function(xhr) {

                Caesar.CurrentCity.City.coin -= Number(fees) + unit_price * quantity;

                self.attr("disabled", "disabled");
                waitCursor();
            },
            success: function(data, textStatus, jqXHR) {
                unwaitCursor();
                self.removeAttr("disabled");
                if (isJson(data)) {
                    var json_data = typeof data === "string" ? JSON.parse(data) : data;
                } else {
                    Caesar.LBase.Error(data);
                    return;
                }

                if (json_data.state === "ok") {

                    MY_MARKET_OFFERS_LIST = json_data.cityOffers;
                    Caesar.CurrentCity.City = json_data.cityRes;
                    PLAYER_NOTIF.msg_diff = Number(PLAYER_NOTIF.msg_diff) + Number(json_data.msg_num);
                    city_profile.refresh_resource_view();
                    Fixed.refreshPlayerNotif();
                    /*refresh views */
                    $("#under-inner-nav .u-have .resource .amount").html(Math.floor(Caesar.CurrentCity.City[resource]));
                    $("#under-inner-nav .u-have .coin .amount").html(Math.floor(Caesar.CurrentCity.City.coin));
                    $("#under-inner-nav .quantity input").val(0);
                    $('#trans-fees .amount').html(0);
                    $('#trans-total-price .amount').html(0);
                    $("#dialg_box .box_content  .left-content .resource-list ul .selected").click();
                    alert_box.succesMessage("تمت الصفقة بنجاح");

                } else {

                    alert_box.confirmMessage("حدث خطأ أثناء إنشاء العرض");
                }
            },
            error: function(jqXHR, textStatus, errorThrown) {

            }

        });


    }


});

/*   WHEN  INPUT CHANG*/
$(document).on("keyup  change", "#under-inner-nav .quantity input", function() {

    var unit_price = Number($("#under-inner-nav .unite-price input").val());
    if (!unit_price) {

        return;

    }

    $("#trans-fees .amount").html(Math.ceil($(this).val() * unit_price * 0.75 / 100));
    $("#trans-total-price .amount").html(Math.ceil($(this).val() * unit_price));



});
/*   WHEN  INPUT CHANG*/
$(document).on("keyup  change", "#under-inner-nav .unite-price  input", function() {

    var quantity = Number($("#under-inner-nav .quantity input").val());
    if (!quantity) {

        return;

    }

    $("#trans-fees .amount").html(Math.round($(this).val() * quantity * 0.75 / 100));
    $("#trans-total-price .amount").html(Math.round($(this).val() * quantity));



});


/*    maximum  limit click */
$(document).on('click', "#maximum-limit-deal", function() {

    var sell_or_buy = $('.sell-or-buy input[name="sell_or_buy"]:checked').val();
    var resource = $(".resource-list ul .selected").attr("data-resoure-name");
    var unit_price = $("#under-inner-nav .unite-price input").val();



    if (!unit_price) {

        alert_box.confirmMessage("عليك اختيار السعر المطلوب");
        return;

    }

    if (sell_or_buy === 'sell') {

        $("#under-inner-nav .quantity input").val(Math.min(Math.ceil(Math.min(Math.floor(Caesar.CurrentCity.City[resource]), Caesar.CurrentCity.City.coin * 100 / (unit_price * 0.75))), 2e8));

    } else if (sell_or_buy === 'buy') {

        $("#under-inner-nav .quantity input").val(Math.min(Math.ceil(Caesar.CurrentCity.City.coin / unit_price), 2e8));

    }

    $("#under-inner-nav .unite-price input").trigger("keyup");
});




/*   market inner nav bar   */
$(document).on("click", "#market-inner-nav .nav-title", function() {

    $(this).parent("#market-inner-nav").children(".selected").removeClass("selected");
    $(this).addClass("selected");

    var nav_for = $(this).attr("data-inner-nav");

    if (nav_for === "market-my-offers") {

        $("#under-inner-nav").replaceWith(Market.innerNav_myOffers());

    } else if (nav_for === "market-status-offer") {

        $("#under-inner-nav").replaceWith(Market.innerNav_TradingStatus());

    } else if (nav_for === "marke-make-offers") {

        $("#under-inner-nav").replaceWith(Market.innerNav_creatOffer($(".for_market .resource-list ul .selected").attr("data-resoure-name")));

    }

});



/*    cancsel deal */

$(document).on("click", ".cansel-market-deal", function() {

    var id_deal = $(this).parents(".tr").attr("data-id-deal");
    var self_ = $(this).parents(".tr");


    $.ajax({

        url: `https://${WS_HOST}:${WS_PORT}/api/ACityMarket/cancelMyOffer`,
        data: {
            idOffer: id_deal,
            idCity: Caesar.CurrentCity.City.id_city,
            token: TOKEN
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
                self_.remove();
                $('#my-offers-full-list').append('<div class="tr"></div>');

                Caesar.CurrentCity.City = json_data.cityRes;
                MY_MARKET_OFFERS_LIST = json_data.cityOffers;

                city_profile.refresh_resource_view();
                alert_box.succesMessage("تم الغاء العرض بنجاح");
                $("#dialg_box .box_content  .left-content .resource-list ul .selected").click();

            } else {
                alert_box.confirmMessage("لا يمكنك حذف هذا العرض");
                $("#market-inner-nav .selected").trigger("click");

            }

        },
        error: function(jqXHR, textStatus, errorThrown) {

        }

    });

});


/*  accelete market deal */

/*
 *   in this case the acceleration will be full 
 */
$(document).on("click", ".acce-arrving-dael", function() {

    var id_deal = Number($(this).parents(".tr").attr("data-id-deal"));
    var self_ = $(this).parents(".tr");



    var matrial = ["shopping_car"];
    BoxOfMatrialToUse(matrial, "acce-arriving-deal", 1, id_deal);


});



/*    
 * 
 * 
 *    NAV BAR TITLE   city Transport content
 * **/


$(document).on("click", "#select-city-trans-dis", function() {

    var list = ``;
    var currentCityId = Number(Caesar.CurrentCity && Caesar.CurrentCity.City && Caesar.CurrentCity.City.id_city) || 0;
    var cities = Caesar.DPlayer && Caesar.DPlayer.City ? Caesar.DPlayer.City : {};
    var foundAny = false;

    for (var id in cities) {
        var cityObj = cities[id] && cities[id].City;
        if (!cityObj) continue;
        if (Number(cityObj.id_city) === currentCityId) continue;

        foundAny = true;
        var cityName = typeof escapeHtml === "function" ? escapeHtml(cityObj.name) : cityObj.name;
        var xCoord = Number(cityObj.x);
        var yCoord = Number(cityObj.y);

        list += `<li data-city-id="${cityObj.id_city}" data-x-coord="${xCoord}" data-y-coord="${yCoord}">
                    ${cityName} [${xCoord} , ${yCoord}]
                </li>`;
    }

    if (!foundAny) {
        list = `<li class="empty-city-item" style="color: #888; cursor: default; padding: 4px 6px; text-align: center;">لا توجد مدن أخرى</li>`;
    }

    $("#select_city_trans ol").html(list);
    $("#select_city_trans").toggle();

});


$(document).on('click', "#select_city_trans ol li", function() {

    if ($(this).hasClass("empty-city-item")) {
        return;
    }

    var x_coord = $(this).attr("data-x-coord");
    var y_coord = $(this).attr("data-y-coord");
    var title = $(this).text().trim();

    $("#select-city-trans-dis .value").html(typeof escapeHtml === "function" ? escapeHtml(title) : title);
    $("#select_city_trans").hide();
    $("#transport-distin input[data-coord='x']").val(x_coord);
    $("#transport-distin input[data-coord='y']").val(y_coord).trigger("change");

});

$(document).on("click", "#select-fav-trans-dis", function() {

    FavoriteCoord.refresh(function(list) {
        var itemsHtml = '';
        if (!list || list.length === 0) {
            itemsHtml = `<li class="empty-fav-item" style="color: #888; cursor: default; padding: 4px 6px; text-align: center;">لا توجد إحداثيات مفضلة</li>`;
        } else {
            for (var i = 0; i < list.length; i++) {
                var f = list[i];
                var fTitle = typeof escapeHtml === "function" ? escapeHtml(f.title) : f.title;
                itemsHtml += `<li data-x-coord="${f.x}" data-y-coord="${f.y}">${fTitle} [${f.x} , ${f.y}]</li>`;
            }
        }
        $("#select_fav_trans ol").html(itemsHtml);
        $("#select_fav_trans").toggle();
    });

});

$(document).on('click', "#select_fav_trans ol li", function() {

    if ($(this).hasClass("empty-fav-item")) {
        return;
    }

    var x_coord = $(this).attr("data-x-coord");
    var y_coord = $(this).attr("data-y-coord");
    var title = $(this).text().trim();

    $("#select-fav-trans-dis .value").html(typeof escapeHtml === "function" ? escapeHtml(title) : title);
    $("#select_fav_trans").hide();
    $("#transport-distin input[data-coord='x']").val(x_coord);
    $("#transport-distin input[data-coord='y']").val(y_coord).trigger("change");

});

