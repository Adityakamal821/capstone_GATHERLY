import express from 'express'; import cors from 'cors'; import helmet from 'helmet'; import morgan from 'morgan'; import rateLimit from 'express-rate-limit'; import passport from 'passport';
import api from './routes/api.js'; import {notFound,errorHandler} from './middleware/error.js';
const app=express();
app.use(helmet({crossOriginResourcePolicy:{policy:'cross-origin'}}));
app.use(cors({origin:(process.env.CLIENT_URL||'http://localhost:5173').split(',').map(s=>s.trim()),credentials:true}));
app.use(express.json({limit:'1mb'})); app.use(express.urlencoded({extended:true,limit:'1mb'})); app.use(morgan(process.env.NODE_ENV==='production'?'combined':'dev')); app.use(passport.initialize());
app.use('/api',rateLimit({windowMs:15*60*1000,limit:500,standardHeaders:'draft-7',legacyHeaders:false}));
app.get('/api/health',(req,res)=>res.json({status:'ok',service:'EventX API',time:new Date().toISOString()})); app.use('/api',api); app.use(notFound); app.use(errorHandler);
export default app;
