import 'dotenv/config'; import http from 'node:http'; import {Server} from 'socket.io'; import jwt from 'jsonwebtoken';
import app from './app.js'; import {connectDB} from './config/db.js'; import User from './models/User.js';
const PORT=process.env.PORT||5000;
async function start(){
 if(!process.env.JWT_SECRET||process.env.JWT_SECRET.length<32) throw new Error('JWT_SECRET must be at least 32 characters.');
 await connectDB(process.env.MONGODB_URI);
 const server=http.createServer(app); const io=new Server(server,{cors:{origin:(process.env.CLIENT_URL||'http://localhost:5173').split(',').map(s=>s.trim()),methods:['GET','POST']}}); app.set('io',io);
 io.use(async(socket,next)=>{try{const token=socket.handshake.auth?.token;if(!token)return next(new Error('Authentication required'));const p=jwt.verify(token,process.env.JWT_SECRET);const user=await User.findById(p.sub).select('_id isActive');if(!user?.isActive)return next(new Error('Account unavailable'));socket.userId=user._id.toString();next();}catch{next(new Error('Invalid socket token'));}});
 io.on('connection',socket=>{socket.join(`user:${socket.userId}`);socket.on('event:watch',id=>{if(typeof id==='string'&&/^[a-f\d]{24}$/i.test(id))socket.join(`event:${id}`);});socket.on('event:unwatch',id=>{if(typeof id==='string')socket.leave(`event:${id}`);});});
 server.listen(PORT,()=>console.log(`EventX API listening on http://localhost:${PORT}`));
}
start().catch(err=>{console.error('Startup failed:',err.message);process.exit(1);});
