var Player_profile = {


    refresh_view: function() {

        if (!Caesar.DPlayer || !Caesar.DPlayer.Player) {
            return;
        }

        $("#player_honor span").html(Caesar.DPlayer.Player.honor);
        $("#player_prestige span").html(Caesar.DPlayer.Player.prestige);
        $("#player_rank span").html(Caesar.DPlayer.Player.rank);
        $("#player_gold span").html(Caesar.DPlayer.Player.gold);
        var guildName = (Caesar.DPlayer.GuildData && Caesar.DPlayer.GuildData.name) || (Caesar.DPlayer.Player && Caesar.DPlayer.Player.guild) || "";
        var guildId = (Caesar.DPlayer.GuildData && Caesar.DPlayer.GuildData.id_guild) || (Caesar.DPlayer.Player && Caesar.DPlayer.Player.id_guild) || "";
        $("#player_guild").attr("id_guild", guildId);
        $("#player_guild span").text(guildName);
        $("#player_title span").html(Caesar.BaseData.Promotion[Caesar.DPlayer.Player.porm].Title);
        $(".avatar-img img").attr("src", Caesar.BaseData.HeroAvatar[Caesar.DPlayer.Player.avatar]);

    },
    getPlayerBaseData: function() {

        return $.ajax({
            url: API_URL + "/api/APlayer/refreshPlayerData",
            type: 'GET',
            data: {
                token: Caesar.Config.AuthToken,
                server: Caesar.Config.idServer
            },
            cache: false,
            beforeSend: function(xhr) {

            },
            success: function(data, textStatus, jqXHR) {

                if (!Caesar.LBase.isJson(data))
                    return Caesar.LBase.Error(data);

                var jsonObj = JSON.parse(data);
                if (!jsonObj || typeof jsonObj !== "object" || !jsonObj.id_player) {
                    Caesar.LBase.Error("Player refresh returned invalid player data");
                    return;
                }
                Caesar.DPlayer.Player = jsonObj;
                Player_profile.refresh_view();

            },
            error: function(jqXHR, textStatus, errorThrown) {

            }
        });

    },
    getPlayerStateData: function() {

        return $.ajax({
            url: API_URL + "/api/APlayer/getPlayerState",
            type: 'GET',
            data: {
                token: Caesar.Config.AuthToken,
                server: Caesar.Config.idServer
            },
            beforeSend: function(xhr) {

            },
            success: function(data, textStatus, jqXHR) {

                if (!Caesar.LBase.isJson(data))
                    Caesar.LBase.Error(data);

                var jsonObj = JSON.parse(data);
                Caesar.DPlayer.PlayerState = jsonObj;
                Player_profile.refresh_view();
                Fixed.refresePlayerStateList();

            },
            error: function(jqXHR, textStatus, errorThrown) {

            }
        });

    },
    getPlayerGuildData: function() {

        return $.ajax({
            url: API_URL + "/api/APlayer/getPlayerGuildData",
            type: 'GET',
            data: {
                token: Caesar.Config.AuthToken,
                server: Caesar.Config.idServer
            },
            beforeSend: function(xhr) {

            },
            success: function(data, textStatus, jqXHR) {

                if (!Caesar.LBase.isJson(data))
                    Caesar.LBase.Error(data);

                var jsonObj = JSON.parse(data);
                Caesar.DPlayer.GuildData = jsonObj.GuildData;
                if (jsonObj.GuildData && Caesar.DPlayer.Player) {
                    Caesar.DPlayer.Player.guild = jsonObj.GuildData.name;
                    Caesar.DPlayer.Player.id_guild = jsonObj.GuildData.id_guild;
                }
                Player_profile.refresh_view();

            },
            error: function(jqXHR, textStatus, errorThrown) {

            }
        });

    },
    getPlayerEdu: function() {

        return $.ajax({
            url: API_URL + "/api/APlayerEdu/getPlayerEduLvl",
            type: 'GET',
            data: {
                token: Caesar.Config.AuthToken,
                server: Caesar.Config.idServer
            },
            beforeSend: function(xhr) {

            },
            success: function(data, textStatus, jqXHR) {

                if (!Caesar.LBase.isJson(data))
                    Caesar.LBase.Error(data);

                var jsonObj = JSON.parse(data);
                Caesar.DPlayer.PlayerEdu = jsonObj;
            },
            error: function(jqXHR, textStatus, errorThrown) {

            }
        });

    },
    refresh_player_data: function() {


        this.getPlayerBaseData();
        this.getPlayerGuildData();
        this.getPlayerStateData();
        this.refresh_view();
    },

    refreshMatrialBox: function(matrial) {
        return $.ajax({

            url: API_URL + "/api/APlayerItem/getPlayerItems",
            data: {

                server: Caesar.Config.idServer,
                token: Caesar.Config.AuthToken
            },
            cache: false,
            type: 'GET',
            beforeSend: function(xhr) {

            },
            success: function(data, textStatus, jqXHR) {

                if (!Caesar.LBase.isJson(data))
                    return Caesar.LBase.Error(data);

                var json_data = typeof data === "string" ? JSON.parse(data) : data;

                matrial_player = {};
                Caesar.DPlayer.Items = {};
                for (var itemId in Caesar.BaseData.Items) {
                    Caesar.BaseData.Items[itemId].playerAmount = 0;
                }

                for (var ii in json_data) {
                    var itemId = json_data[ii].id_item;
                    var catalogItem = Caesar.BaseData.Items ? Caesar.BaseData.Items[itemId] : null;
                    var itemTable = json_data[ii].table || (catalogItem && catalogItem.table) || "matrial_main";
                    if (!matrial_player[itemTable])
                        matrial_player[itemTable] = {};

                    matrial_player[itemTable][itemId] = json_data[ii].amount;
                    Caesar.DPlayer.Items[itemId] = json_data[ii].amount;

                    if (catalogItem)
                        catalogItem.playerAmount = json_data[ii].amount;

                }
                Matrial.refreshPlayerAmountViews();

            },
            error: function(jqXHR, textStatus, errorThrown) {

                console.error("Failed to refresh player materials", jqXHR.status, jqXHR.statusText);

            }
        });
    },

    refreshPlayerNotif: function() {

        return $.ajax({
            url: `${API_URL}/api/APlayer/getAllNotif`,
            data: {
                server: Caesar.Config.idServer,
                token: Caesar.Config.AuthToken
            },
            type: 'GET',
            success: function(data, textStatus, jqXHR) {
                if (isJson(data)) {
                    var notifications = JSON.parse(data);
                    if (!notifications || typeof notifications !== "object" || Array.isArray(notifications)) {
                        console.error("Invalid player notification response");
                        return;
                    }
                    PLAYER_NOTIF = $.extend({}, PLAYER_NOTIF, notifications);
                    Fixed.refreshPlayerNotif();
                }
            },
            error: function(jqXHR, textStatus, errorThrown) {
                console.error("Failed to refresh player notifications", jqXHR.status, jqXHR.statusText);
            }
        });
    },

    startNotificationPolling: function() {
        if (this.notificationRefreshTimer) {
            return;
        }

        this.refreshPlayerNotif();
        this.notificationRefreshTimer = window.setInterval(function() {
            Player_profile.refreshPlayerNotif();
        }, 30000);
    }




};




$(document).on("PlayerReady", "html", function() {
    Player_profile.getPlayerEdu();
    Player_profile.getPlayerGuildData();
    Player_profile.getPlayerStateData();
    Caesar.ArenaChallange.getArenaData();
});
