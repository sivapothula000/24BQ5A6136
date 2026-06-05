require("dotenv").config();
const axios = require("axios");
const TOKEN = process.env.ACCESS_TOKEN;
async function Log(stack, level, package, message) {
  try {
    const response = await axios.post(
      "http://4.224.186.213/evaluation-service/logs",
      {
        stack:"backend",
        level:"error",
        package:"handler",
        message:"received string, expected bool"
      },
      {
        headers: {
          Authorization: `Bearer ${TOKEN}`,
          "Content-Type": "application/json",
        },
      },
    );
    console.log("LOG SUCCESS:", response.data);
    return response.data;
  } catch (err) {
    console.error(err.response?.data || err.message);
  }
}
module.exports = Log;
