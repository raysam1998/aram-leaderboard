const axios = require("axios");

//load api
const API_KEY = process.env.RIOT_API_KEY;

//reusable axios instance w api as headeer
const riotApiCLient = axios.create({
  headers: {
    "X-Riot-Token": API_KEY,
  },
});

/**
 * Get account info by Riot ID
 *
 * HOW IT WORKS:
 * 1. Takes a Riot ID (like "Faker#KR1")
 * 2. Calls Riot's Account-V1 API
 * 3. Returns the account data including the PUUID (unique player ID)
 *
 * @param {string} gameName - Player name (e.g., "Faker")
 * @param {string} tagLine - Player tag (e.g., "KR1")
 * @param {string} region - Continental region: "americas", "europe", or "asia"
 * @returns {Promise<Object>} Account data with puuid, gameName, tagLine
 */
async function getAccountByRiotId(gameName, tagLine, region = "americas") {
  try {
    const url = `https://${region}.api.riotgames.com/riot/account/v1/accounts/by-riot-id/${encodeURIComponent(
      gameName
    )}/${encodeURIComponent(tagLine)}`;

    console.log(`🔍 Fetching account: ${gameName}#${tagLine} from ${region}`);

    //make the get req using the axios instance

    const response = await riotApiCLient.get(url);

    console.log(`✅ Found account PUUID: ${response.data.puuid}`);

    return response.data;
  } catch (error) {
    console.log("RIOT API ERROR:", error.response?.data || error.message);

    // Check common error cases
    if (error.response?.status === 404) {
      throw new Error(`Player ${gameName}#${tagLine} not found in ${region}`);
    } else if (error.response?.status === 403) {
      throw new Error("Invalid API key or access denied");
    } else if (error.response?.status === 429) {
      throw new Error("Rate limit exceeded - too many requests");
    }

    // Catch-all for any other errors
    throw new Error(`Riot API error: ${error.message}`);
  }
}

module.exports = {
  getAccountByRiotId,
};
