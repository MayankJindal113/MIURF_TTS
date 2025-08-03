require('../middleware/googleOAuth');
const passport = require('passport');

const router = require('express').Router();
router.get('/google',  passport.authenticate('google', {
                session: false,
                scope: ['profile', 'email']
        }));
router.get('/google/callback', passport.authenticate('google', {
                session: false,
        failureRedirect: '/fail'
}), function(req, res) {
    // Successful authentication, redirect home.
    console.log("User authenticated successfully:", req.user);
    res.redirect('http://localhost:3000/success');
});

module.exports = router;