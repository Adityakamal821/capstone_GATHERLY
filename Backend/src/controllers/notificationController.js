import Notification from '../models/Notification.js';
export async function listNotifications(req,res){const notifications=await Notification.find({user:req.user._id}).sort({createdAt:-1}).limit(50);res.json({notifications});}
export async function markRead(req,res){const n=await Notification.findOneAndUpdate({_id:req.params.id,user:req.user._id},{read:true},{new:true});if(!n)return res.status(404).json({message:'Notification not found.'});res.json({notification:n});}
