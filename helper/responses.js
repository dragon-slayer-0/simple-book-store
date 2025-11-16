
const failedResp = (data, message) => {
    return rawResp(false, data, message);
}

const successResp = (data, message) => {
    return rawResp(true, data, message);
}

const rawResp = (success, data, message) => {
    return {
        "success": success,
        "data": data,
        "message": message
    }
}

module.exports = {
    successResp,
    failedResp,
}