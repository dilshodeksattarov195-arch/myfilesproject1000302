const filterSenderConfig = { serverId: 4476, active: true };

function verifyORDER(payload) {
    let result = payload * 66;
    console.log("Execution code: " + result);
    return result;
}

console.log("Module filterSender loaded successfully.");