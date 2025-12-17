const express = require('express');
const {handleGenerateNewShortURL} = require('../controllers/url');
const URL = require('../models/url');
const router = express.Router();

router.post('/',handleGenerateNewShortURL);

// Redirect route - get original URL and increment visit count
router.get('/:shortId', async(req,res)=>{
    const shortId = req.params.shortId;
    const entry = await URL.findOneAndUpdate({
        shortId 
    }, { 
        $push : {
            visitHistory : {
                timestamp: Date.now()
            }
        }
    });
    
    if (!entry) {
        return res.status(404).json({ error: 'URL not found' });
    }
    
    res.redirect(entry.redirectURL);
});

// Analytics route - get click count
router.get('/analytics/:shortId', async(req,res)=>{
    const shortId = req.params.shortId;
    const entry = await URL.findOne({ shortId });
    
    if (!entry) {
        return res.status(404).json({ error: 'URL not found' });
    }
    
    return res.status(200).json({ 
        totalClicks: entry.visitHistory.length,
        analytics: entry.visitHistory
    });
});

module.exports=router;