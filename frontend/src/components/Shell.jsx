import {NavLink,Outlet,useNavigate} from'react-router-dom';
import {LayoutDashboard,ListTodo,CalendarDays,CalendarRange,Sparkles,ChartNoAxesCombined,Settings,LogOut,Menu,X,Command} from'lucide-react';
import {useAuth} from'../context/AuthContext';
import {useState} from'react';
const links=[['/app','Overview',LayoutDashboard],['/app/tasks','My Tasks',ListTodo],['/app/today','Today',CalendarDays],['/app/week','Weekly Planner',CalendarRange],['/app/ai','MONOLOGUE AI',Sparkles],['/app/analytics','Analytics',ChartNoAxesCombined],['/app/settings','Settings',Settings]];
export default function Shell(){
 const{user,logout}=useAuth(),nav=useNavigate(),[open,setOpen]=useState(false);
 async function signout(){
  await logout();
  nav('/login')}
 return <div className="min-h-screen md:flex"><aside className={`${open?'block':'hidden'} md:flex fixed md:sticky top-0 z-30 h-screen w-64 flex-col border-r border-white/10 bg-[#0c0d19] p-5`}>
 <div className="mb-10 flex items-center gap-3"><div className="grid h-10 w-10 place-items-center rounded-xl bg-violet-500/20 text-violet-300"><Command/></div><div><div className="font-bold tracking-[.22em]">MONOLOGUE</div><div className="text-[10px] tracking-[.2em] text-violet-300">THINK · PLAN · DO</div></div><button className="ml-auto md:hidden" onClick={()=>setOpen(false)}><X/></button></div>
 <div className="mb-3 text-xs uppercase tracking-widest text-slate-500">Workspace</div><nav className="space-y-1">{links.map(([to,label,Icon])=><NavLink end={to==='/app'} onClick={()=>setOpen(false)} key={to} to={to} className={({isActive})=>`flex items-center gap-3 rounded-xl px-3 py-3 text-sm transition ${isActive?'bg-violet-500/15 text-violet-200':'text-slate-400 hover:bg-white/5 hover:text-white'}`}><Icon size={18}/>{label}</NavLink>)}</nav>
 <div className="mt-auto rounded-2xl border border-violet-400/20 bg-violet-500/10 p-4"><Sparkles className="mb-2 text-violet-300"/><p className="text-sm font-semibold">Make space for focus.</p><p className="mt-1 text-xs text-slate-400">Turn your next goal into a clear action plan.</p></div>
 <button onClick={signout} className="mt-4 flex items-center gap-3 rounded-xl px-3 py-3 text-sm text-slate-400 hover:bg-white/5"><LogOut size={18}/> Sign out</button></aside>
 <main className="min-w-0 flex-1"><header className="sticky top-0 z-20 flex h-[72px] items-center justify-between border-b border-white/10 bg-[#080912]/85 px-5 backdrop-blur-xl md:px-9"><button className="md:hidden" onClick={()=>setOpen(true)}><Menu/></button><div className="hidden text-sm text-slate-400 md:block">Your personal productivity space</div><div className="flex items-center gap-3"><div className="text-right"><div className="text-sm font-medium">{user?.name}</div><div className="text-xs text-slate-500">{user?.email}</div></div><div className="grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br from-violet-500 to-cyan-400 font-bold">{user?.name?.[0]?.toUpperCase()}</div></div></header><div className="p-5 md:p-9"><Outlet/></div></main></div>}
