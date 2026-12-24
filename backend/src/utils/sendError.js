function isDatabaseUnavailable(err) {
    return (
        ['P1001', 'P1002', 'P1017'].includes(err.code) ||
        /EAUTHTIMEOUT|08006|timeout while waiting for message|Connection terminated|ECONNRESET|ETIMEDOUT/i.test(
            err.message || ''
        ) ||
        ['ECONNREFUSED', 'ENOTFOUND', 'EHOSTUNREACH', 'ETIMEDOUT'].includes(err.code)
    );
}

function sendError(res, err, fallback = 'Internal server error') {
    if (err.status) {
        return res.status(err.status).json({ error: err.message });
    }

    console.error('Unexpected error:', err.code || err.name, err.message);

    if (isDatabaseUnavailable(err)) {
        return res.status(503).json({
            error: 'Service is temporarily unavailable. Please try again in a minute.',
        });
    }

    return res.status(500).json({ error: fallback });
}

module.exports = sendError;