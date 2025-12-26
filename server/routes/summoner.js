const express = require('express');
const router = express.Router();
const riotApi = require('../services/riotApi');



/**
 * GET /api/summoner/:gameName/:tagLine
 * 
 * HOW TO USE:
 * Browser: http://localhost:3000/api/summoner/Faker/KR1
 * 
 * WHAT HAPPENS:
 * 1. Express extracts "Faker" and "KR1" from the URL
 * 2. We validate they exist
 * 3. We call our Riot API service
 * 4. We send the data back as JSON
 */
router.get('/:gameName/:tagLine', async (req, res) => {
    //extract param from url
    //if url is /api/summoner/Faker/KR1
    //gameName = Faker
    //tagLine = KR1
    const { gameName, tagLine } = req.params;

    //TODO : get region from query string

    const region = req.query.region || 'americas';

    //make sure input not uempty 
    if (!gameName || !tagLine) {
        return res.status(400).json({ error: 'Both gameName and tagLine are required.' });
    }


    try {

        console.log('req looking up for summoner:', gameName, tagLine, 'in region:', region);
        const accountData = await riotApi.getAccountByRiotId(gameName, tagLine, region);

        //print out answer for now
        console.log(accountData);
        res.json({ success: true, data: accountData });
        
    }
    catch (error) {
    // If something goes wrong, send error back to frontend
    console.error('Route error:', error.message);
    res.status(500).json({ 
      success: false,
      error: error.message 
    });
  }
});


module.exports = router;

