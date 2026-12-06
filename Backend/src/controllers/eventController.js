import Event from '../models/Event.js';
export async function listEvents(req,res) {
  const { q, category, location, sort = 'soonest', page = 1, limit = 12 } = req.query;
  const filter = { status: 'approved', startsAt: { $gte: new Date(Date.now() - 86400000) } };
  if (category && category !== 'All') filter.category = category;
  if (location) filter.location = { $regex: String(location), $options: 'i' };
  if (q) filter.$text = { $search: String(q) };
  const sortMap = { soonest: { startsAt: 1 }, priceLow: { price: 1 }, priceHigh: { price: -1 }, popular: { ticketsSold: -1 } };
  const p = Math.max(1, Number(page) || 1), l = Math.min(30, Math.max(1, Number(limit) || 12));
  const [events,total] = await Promise.all([Event.find(filter).populate('organizer','name').sort(sortMap[sort] || sortMap.soonest).skip((p-1)*l).limit(l), Event.countDocuments(filter)]);
  res.json({ events, pagination: { page:p, limit:l, total, pages:Math.ceil(total/l) } });
}
export async function getEvent(req,res) { const event = await Event.findOne({ _id:req.params.id, status:'approved' }).populate('organizer','name'); if(!event) return res.status(404).json({message:'Event not found.'}); res.json({event}); }
export async function createEvent(req,res) { const allowed=['title','description','category','image','venue','location','startsAt','endsAt','price','capacity']; const payload=Object.fromEntries(allowed.filter(key=>req.body[key]!==undefined).map(key=>[key,req.body[key]])); const event = await Event.create({ ...payload, organizer:req.user._id, status:'pending', ticketsSold:0 }); res.status(201).json({event, message:'Event submitted for admin approval.'}); }
export async function myEvents(req,res) { const events = await Event.find({organizer:req.user._id}).sort({createdAt:-1}); res.json({events}); }
export async function updateEvent(req,res) { const event = await Event.findOne({_id:req.params.id, organizer:req.user._id}); if(!event) return res.status(404).json({message:'Event not found.'}); if(event.ticketsSold > 0 && req.body.capacity && req.body.capacity < event.ticketsSold) return res.status(400).json({message:'Capacity cannot be lower than tickets already sold.'}); const allowed=['title','description','category','image','venue','location','startsAt','endsAt','price','capacity']; for(const key of allowed) if(req.body[key]!==undefined) event[key]=req.body[key]; event.status='pending'; await event.save(); res.json({event, message:'Changes saved and sent for re-approval.'}); }
export async function deleteEvent(req,res) { const event = await Event.findOne({_id:req.params.id, organizer:req.user._id}); if(!event) return res.status(404).json({message:'Event not found.'}); if(event.ticketsSold > 0) { event.status='cancelled'; await event.save(); } else await event.deleteOne(); res.json({message:'Event removed.'}); }
