import {createContext,useContext,useEffect,useState} from 'react';import api from '../services/api';
const AuthContext=createContext(null);
export function AuthProvider({children}){const [user,setUser]=useState(null);const [loading,setLoading]=useState(true);
 useEffect(()=>{const token=localStorage.getItem('eventx_token');if(!token){setLoading(false);return;}api.get('/auth/me').then(r=>setUser(r.data.user)).catch(()=>{localStorage.removeItem('eventx_token');}).finally(()=>setLoading(false));},[]);
 const login=async(email,password)=>{const {data}=await api.post('/auth/login',{email,password});localStorage.setItem('eventx_token',data.token);setUser(data.user);return data.user;};
 const signup=async(payload)=>{const {data}=await api.post('/auth/signup',payload);localStorage.setItem('eventx_token',data.token);setUser(data.user);return data.user;};
 const logout=()=>{localStorage.removeItem('eventx_token');setUser(null);};
 return <AuthContext.Provider value={{user,loading,login,signup,logout,setUser}}>{children}</AuthContext.Provider>;
}
export const useAuth=()=>useContext(AuthContext);
