import { Router } from 'express';
import passport from 'passport'; import { Strategy as GitHubStrategy } from 'passport-github2';
import { signup,login,me,publicUser } from '../controllers/authController.js';
import * as events from '../controllers/eventController.js'; import * as bookings from '../controllers/bookingController.js'; import * as admin from '../controllers/adminController.js'; import * as notifications from '../controllers/notificationController.js';
import { protect,allowRoles } from '../middleware/auth.js'; import { signToken } from '../utils/token.js'; import User from '../models/User.js';
const r=Router();
r.post('/auth/signup',signup); r.post('/auth/login',login); r.get('/auth/me',protect,me);
if(process.env.GITHUB_CLIENT_ID && process.env.GITHUB_CLIENT_SECRET){
 passport.use(new GitHubStrategy({clientID:process.env.GITHUB_CLIENT_ID,clientSecret:process.env.GITHUB_CLIENT_SECRET,callbackURL:process.env.GITHUB_CALLBACK_URL||'http://localhost:5000/api/auth/github/callback',scope:['user:email']},async(accessToken,refreshToken,profile,done)=>{try{const email=profile.emails?.[0]?.value?.toLowerCase();if(!email)return done(new Error('GitHub did not provide a public email.'));let user=await User.findOne({$or:[{githubId:profile.id},{email}]});if(!user)user=await User.create({name:profile.displayName||profile.username,email,githubId:profile.id,avatar:profile.photos?.[0]?.value||''});else if(!user.githubId){user.githubId=profile.id;await user.save();}return done(null,user);}catch(e){done(e);}}));
 r.get('/auth/github',passport.authenticate('github',{session:false}));
 r.get('/auth/github/callback',passport.authenticate('github',{session:false,failureRedirect:`${process.env.CLIENT_URL}/login?oauth=failed`}), (req,res)=>{const token=signToken(req.user);res.redirect(`${process.env.CLIENT_URL}/oauth/callback?token=${encodeURIComponent(token)}`);});
}
r.get('/events',events.listEvents); r.get('/events/:id',events.getEvent);
r.post('/events',protect,allowRoles('organizer','admin'),events.createEvent); r.get('/organizer/events',protect,allowRoles('organizer','admin'),events.myEvents); r.patch('/events/:id',protect,allowRoles('organizer','admin'),events.updateEvent); r.delete('/events/:id',protect,allowRoles('organizer','admin'),events.deleteEvent);
r.post('/bookings',protect,bookings.createBooking); r.get('/bookings/me',protect,bookings.myBookings); r.patch('/bookings/:id/cancel',protect,bookings.cancelBooking);
r.get('/notifications',protect,notifications.listNotifications); r.patch('/notifications/:id/read',protect,notifications.markRead);
r.get('/admin/overview',protect,allowRoles('admin'),admin.overview); r.get('/admin/users',protect,allowRoles('admin'),admin.listUsers); r.patch('/admin/users/:id/status',protect,allowRoles('admin'),admin.setUserStatus); r.patch('/admin/users/:id/role',protect,allowRoles('admin'),admin.setUserRole); r.get('/admin/events/pending',protect,allowRoles('admin'),admin.pendingEvents); r.patch('/admin/events/:id/moderate',protect,allowRoles('admin'),admin.moderateEvent); r.get('/admin/bookings',protect,allowRoles('admin'),admin.allBookings);
export default r;
