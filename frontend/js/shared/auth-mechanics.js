(function () {
    async function postAuth(path, payload, fallbackMessage = "Could not complete authentication.") {
        const response = await fetch(`${window.backend_url}${path}`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload)
        });

        const data = await response.json().catch(() => ({}));
        if (!response.ok) {
            const error = new Error(data.message || fallbackMessage);
            error.status = response.status;
            error.data = data;
            throw error;
        }

        return data;
    }

    function isUnmodifiedPrimaryClick(event) {
        return event.button === 0 &&
            !event.ctrlKey &&
            !event.metaKey &&
            !event.shiftKey &&
            !event.altKey;
    }

    window.authMechanics = {
        postAuth,
        isUnmodifiedPrimaryClick
    };
})();
