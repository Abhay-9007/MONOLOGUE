import{useState}from'react';
import{Link,useNavigate}from'react-router-dom';
import{Eye,EyeOff,ArrowLeft}from'lucide-react';
import api from'../api';import{useAuth}from'../context/AuthContext';
import toast from'react-hot-toast';
export default function Auth({mode}){const[form,setForm]=useState({name:'',email:'',password:'',otp:''}),[step,setStep]=useState(mode==='register'?'form':'form'),[show,setShow]=useState(false),[busy,setBusy]=useState(false);const{setUser}=useAuth(),nav=useNavigate();const register=mode==='register';
 const change=e=>setForm({...form,[e.target.name]:e.target.value});
 async function submit(e){e.preventDefault();setBusy(true);try{
 if(register&&step==='form'){
  await api.post('/auth/register',form);
  setStep('otp');
  toast.success('Verification code sent.');
 }
 else if(register){
  const r=await api.post('/auth/verify-otp',{email:form.email,otp:form.otp});
  setUser(r.data.user);
  nav('/app');
 }
 else{
  const r=await api.post('/auth/login',{email:form.email,password:form.password});
  setUser(r.data.user);nav('/app');
 }
 }catch(err){
  toast.error(err.response?.data?.message||'Something went wrong.')
 }finally{
  setBusy(false)
 }
 }
 return <div className="grid min-h-screen place-items-center px-5 py-12"><div className="panel w-full max-w-md p-7 md:p-9"><Link to="/" className="mb-8 inline-flex items-center gap-2 text-xs text-slate-400"><ArrowLeft size={14}/> Back to home</Link><div className="mb-2 text-xs tracking-[.25em] text-violet-300">MONOLOGUE</div><h1 className="text-3xl font-semibold">{register?(step==='otp'?'Verify your email':'Create your account'):'Welcome back'}</h1><p className="mb-7 mt-2 text-sm text-slate-400">{register?(step==='otp'?`Enter the 6-digit code sent to ${form.email}.`:'Start turning plans into progress.'):'Log in to continue your momentum.'}</p>
 <form onSubmit={submit} className="space-y-4">{register&&step==='form'&&<label className="block text-sm text-slate-300">Full name<input className="field mt-2" name="name" value={form.name} onChange={change} required maxLength="80" placeholder="Your name"/></label>}
 <label className="block text-sm text-slate-300">Email address<input className="field mt-2" type="email" name="email" value={form.email} onChange={change} required placeholder="you@example.com" disabled={step==='otp'}/></label>
 {(!register||step==='form')&&<label className="block text-sm text-slate-300">Password<div className="relative mt-2"><input className="field pr-12" type={show?'text':'password'} name="password" value={form.password} onChange={change} required minLength="8" placeholder="At least 8 characters"/><button type="button" className="absolute right-3 top-3 text-slate-500" onClick={()=>setShow(!show)}>{show?<EyeOff size={18}/>:<Eye size={18}/>}</button></div></label>}
 {register&&step==='otp'&&<label className="block text-sm text-slate-300">6-digit verification code<input className="field mt-2 text-center text-xl tracking-[.5em]" name="otp" value={form.otp} onChange={change} required maxLength="6" inputMode="numeric" placeholder="000000"/></label>}
 <button className="btn w-full" disabled={busy}>{busy?'Please wait…':register?(step==='otp'?'Verify and continue':'Create account'):'Log in'}</button></form>
 {register&&step==='otp'&&<button className="mt-4 w-full text-sm text-violet-300" onClick={async()=>{try{await api.post('/auth/resend-otp',{email:form.email});toast.success('A new code was requested.')}catch(e){toast.error(e.response?.data?.message||'Could not resend code.')}}}>Resend verification code</button>}
 {!register&&<button className="mt-4 w-full text-sm text-violet-300" onClick={async()=>{if(!form.email)return toast.error('Enter your email first.');try{await api.post('/auth/forgot-password',{email:form.email});toast.success('If the account exists, a reset code was sent.')}catch(e){toast.error(e.response?.data?.message||'Could not request reset.')}}}>Forgot password? (request reset code)</button>}
 <p className="mt-7 text-center text-sm text-slate-500">{register?'Already have an account?':'New to MONOLOGUE?'} <Link className="text-violet-300" to={register?'/login':'/register'}>{register?'Log in':'Create account'}</Link></p></div></div>}
