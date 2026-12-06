import crypto from 'node:crypto';
import QRCode from 'qrcode';
import mongoose from 'mongoose';
import Booking from '../models/Booking.js';
import Event from '../models/Event.js';
import Notification from '../models/Notification.js';
import { sendBookingEmail } from '../services/email.js';
export async function createBooking(req,res) {
  const eventId = req.body.eventId; const quantity = Number(req.body.quantity);
  if (!mongoose.isValidObjectId(eventId) || !Number.isInteger(quantity) || quantity < 1 || quantity > 10) return res.status(400).json({message:'Choose a valid event and between 1 and 10 tickets.'});
  const event = await Event.findOneAndUpdate({ _id:eventId, status:'approved', startsAt:{$gt:new Date()}, $expr:{$lte:[{$add:['$ticketsSold',quantity]},'$capacity']} }, { $inc:{ticketsSold:quantity} }, {new:true});
  if (!event) return res.status(409).json({message:'Tickets are unavailable or the event has already started.'});
  let booking;
  try {
    const bookingCode = `EX-${crypto.randomBytes(5).toString('hex').toUpperCase()}`;
    booking = await Booking.create({ bookingCode, user:req.user._id, event:event._id, quantity, totalAmount:event.price*quantity, qrData:bookingCode });
  } catch (error) {
    await Event.updateOne({_id:event._id},{$inc:{ticketsSold:-quantity}});
    throw error;
  }
  const qrCode = await QRCode.toDataURL(booking.bookingCode, { margin:1, width:220 });
  Notification.create({user:req.user._id,title:'Booking confirmed',message:`Your ${event.title} booking is confirmed.`}).catch(err=>console.error('Notification persistence failed:',err.message));
  req.app.get('io')?.to(`user:${req.user.id}`).emit('notification:new',{title:'Booking confirmed',message:`Your ${event.title} booking is confirmed.`});
  req.app.get('io')?.to(`event:${event._id}`).emit('event:availability',{eventId:event._id,available:event.capacity-event.ticketsSold});
  sendBookingEmail(req.user,event,booking).catch(err=>console.error('Email delivery failed:',err.message));
  res.status(201).json({booking, qrCode});
}
export async function myBookings(req,res) { const bookings=await Booking.find({user:req.user._id}).populate('event').sort({createdAt:-1}); res.json({bookings}); }
export async function cancelBooking(req,res) {
  const booking=await Booking.findOneAndUpdate({_id:req.params.id,user:req.user._id,status:'confirmed'},{$set:{status:'cancelled'}},{new:true}).populate('event');
  if(!booking) return res.status(404).json({message:'Active booking not found.'});
  if(booking.event.startsAt <= new Date()) {
    await Booking.updateOne({_id:booking._id,status:'cancelled'},{$set:{status:'confirmed'}});
    return res.status(400).json({message:'Past or started events cannot be cancelled.'});
  }
  await Event.updateOne({_id:booking.event._id},{$inc:{ticketsSold:-booking.quantity}});
  const updated=await Event.findById(booking.event._id);
  req.app.get('io')?.to(`event:${updated._id}`).emit('event:availability',{eventId:updated._id,available:updated.capacity-updated.ticketsSold});
  res.json({message:'Booking cancelled.'});
}
