function logFailure(context, error) {
    const details = {};
    if (Number.isInteger(error?.code)) {
        details.code = error.code;
    }

    if (
        typeof error?.name === "string" &&
        /^[A-Z][A-Za-z0-9_]{0,39}$/.test(error.name)
    ) {
        details.name = error.name;
    }

    console.error(context, details);
}

module.exports = { logFailure };
