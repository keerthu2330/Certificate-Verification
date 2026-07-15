const express = require('express');
const router = express.Router();
const Certificate = require('../models/Certificate');

// Issue certificate
router.post('/issue', async (req, res) => {
	try {
		const cert = new Certificate(req.body);
		await cert.save();
		res.json({ message: 'Certificate issued successfully', cert });
	} catch (err) {
		res.status(500).json({ error: err.message });
	}
});

// Verify certificate
router.post('/verify', async (req, res) => {
	try {
		const { regNo, certHash } = req.body;
		const cert = await Certificate.findOne({ regNo });
		if (cert && cert.certHash === certHash) {
			res.json({ valid: true, cert });
		} else {
			res.json({ valid: false });
		}
	} catch (err) {
		res.status(500).json({ error: err.message });
	}
});

module.exports = router;
