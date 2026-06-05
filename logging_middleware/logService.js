const axios = require("axios");

const LOG_ENDPOINT =
  "http://4.224.186.213/evaluation-service/logs";

async function createLog(
  stackType,
  logType,
  packageName,
  description,
  authToken
) {
  try {
    const response = await axios.post(
      LOG_ENDPOINT,
      {
        stack: stackType,
        level: logType,
        package: packageName,
        message: description,
      },
      {
        headers: {
          Authorization: `Bearer ${authToken}`,
        },
      }
    );

    return response.data;
  } catch (error) {
    console.log("Log creation failed");
    console.log(error.message);
    return null;
  }
}

module.exports = createLog;