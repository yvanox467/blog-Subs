import {Router} from 'express'
import passport from '../utils/passport'
import { handleOAuthCallback, generateOAuthToken } from '../middleware/oauthMiddleware';

const authRoute = Router();

authRoute.get('/auth/google', passport.authenticate('google', { scope: ['profile', 'email'] }));
authRoute.get('/auth/google/callback', passport.authenticate('google', { session: false }),
generateOAuthToken,
handleOAuthCallback
);

authRoute.get('/dashboard', (req, res) => {
	res.json({
		success:true,
		message:"Welcome",
		User:req.user,
	});
});

export default authRoute;