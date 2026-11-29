Caesar.LBase.Error = function(data) {
    if (window.CAESAR_ENV !== "production") {
        console.error("[API response error]");
    }

    var message = "تعذر إكمال الطلب. حاول مرة أخرى.";
    if (typeof alert_box !== "undefined" && alert_box && typeof alert_box.failMessage === "function") {
        alert_box.failMessage(message);
        return;
    }
    console.warn("[API response error]", message);
};

Caesar.LBase.isJson = function(str) {
    if (typeof str === "object" && str !== null) return true;
    try {
        JSON.parse(str);
    } catch (e) {
        return false;
    }
    return true;

};

Caesar.Api = {
    /**
     * Resolves an endpoint path against API_URL or NODE_URL.
     *
     * @param {string} endpoint
     * @param {{ baseUrl?: string, node?: boolean }} [options]
     * @returns {string}
     */
    buildUrl: function(endpoint, options) {
        var opts = options || {};
        var target = String(endpoint || "");
        if (/^https?:\/\//i.test(target)) {
            return target;
        }
        var baseUrl = opts.baseUrl;
        if (typeof baseUrl !== "string" || !baseUrl) {
            if (opts.node && typeof NODE_URL === "string") {
                baseUrl = NODE_URL;
            } else if (typeof API_URL === "string") {
                baseUrl = API_URL;
            } else {
                baseUrl = "";
            }
        }
        var cleanBase = baseUrl.replace(/\/+$/, "");
        var cleanPath = target.replace(/^\/+/, "");
        if (!cleanBase) return cleanPath ? "/" + cleanPath : "";
        return cleanPath ? cleanBase + "/" + cleanPath : cleanBase;
    },

    /**
     * Parses raw response text/object when valid JSON; otherwise routes through Caesar.LBase.Error.
     *
     * @param {*} rawData
     * @returns {*|null}
     */
    parseJson: function(rawData) {
        if (!Caesar.LBase.isJson(rawData)) {
            Caesar.LBase.Error(rawData);
            return null;
        }
        return typeof rawData === "object" ? rawData : JSON.parse(rawData);
    },

    /**
     * Sends a standardized $.ajax request with automatic auth metadata and JSON validation.
     *
     * @param {object} options
     * @returns {jqXHR}
     */
    request: function(options) {
        var opts = options || {};
        var payload = Object.assign({}, opts.data || {});
        if (opts.withAuth !== false && typeof Caesar !== "undefined" && Caesar.Config) {
            if (payload.server === undefined && Caesar.Config.idServer !== undefined) {
                payload.server = Caesar.Config.idServer;
            }
            if (payload.token === undefined && Caesar.Config.AuthToken !== undefined) {
                payload.token = Caesar.Config.AuthToken;
            }
        }

        var url = opts.url && /^https?:\/\//i.test(opts.url)
            ? opts.url
            : Caesar.Api.buildUrl(opts.endpoint || opts.url || "", opts);

        var ajaxConfig = {
            url: url,
            data: payload,
            type: opts.type || opts.method || "POST",
            success: function(rawData, textStatus, jqXHR) {
                if (opts.parseJson !== false) {
                    var jsonData = Caesar.Api.parseJson(rawData);
                    if (jsonData === null) {
                        if (typeof opts.onInvalidJson === "function") {
                            opts.onInvalidJson(rawData, textStatus, jqXHR);
                        }
                        return;
                    }
                    if (typeof opts.onJson === "function") {
                        opts.onJson(jsonData, rawData, textStatus, jqXHR);
                    }
                    return;
                }
                if (typeof opts.success === "function") {
                    opts.success(rawData, textStatus, jqXHR);
                }
            }
        };

        if (opts.cache !== undefined) ajaxConfig.cache = opts.cache;
        if (opts.beforeSend) ajaxConfig.beforeSend = opts.beforeSend;
        if (typeof opts.error === "function") ajaxConfig.error = opts.error;

        return $.ajax(ajaxConfig);
    }
};



