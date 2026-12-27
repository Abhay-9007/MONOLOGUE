import{useEffect,useState}from'react';
import{Plus,Search,Trash2,Check,Edit3,X}from'lucide-react';
import api from'../api';import toast from'react-hot-toast';
const empty={title:'',description:'',category:'Study',priority:'Medium',status:'Not Started',dueDate:'',estimatedDuration:30};
export default function Tasks(){
 const[tasks,setTasks]=useState([]),[form,setForm]=useState(empty),[editing,setEditing]=useState(null),[show,setShow]=useState(false),[search,setSearch]=useState('');
 async function load(){const r=await api.get('/tasks');setTasks(r.data.tasks)}useEffect(()=>{load()},[]);
 async function save(e){e.preventDefault();try{if(editing)await api.put(`/tasks/${editing}`,form);else await api.post('/tasks',form);toast.success(editing?'Task updated':'Task created');setShow(false);setEditing(null);setForm(empty);load()}catch(e){toast.error(e.response?.data?.message||'Could not save task.')}}
 async function toggle(t){const status=t.status==='Completed'?'Not Started':'Completed';try{await api.patch(`/tasks/${t._id}`,{status});load()}catch{toast.error('Could not update task.')}}
 async function remove(id){if(!confirm('Delete this task permanently?'))return;try{await api.delete(`/tasks/${id}`);toast.success('Task deleted');load()}catch{toast.error('Could not delete task.')}}
 function edit(t){
  setEditing(t._id);setForm({...t,dueDate:t.dueDate?new Date(t.dueDate).toISOString().slice(0,10):''});setShow(true)
 }
 
 const visible=tasks.filter(t=>t.title.toLowerCase().includes(search.toLowerCase()));
 return <div>
  <div className="mb-7 flex flex-wrap items-end justify-between gap-3">
   <div>
    <h1 className="text-3xl font-semibold">My Tasks</h1>
    <p className="mt-2 text-sm text-slate-400">Capture it. Prioritize it. Get it done.</p>
   </div>
   <button className="btn" onClick={()=>{
     setEditing(null);
     setForm(empty);
     setShow(true)}}>
    <Plus size={17}/> Add task<
   /button>
    </div>
 <div className="panel p-4"><div className="relative mb-4"><Search className="absolute left-3 top-3 text-slate-500" size={17}/><input className="field pl-10" placeholder="Search your tasks…" value={search} onChange={e=>setSearch(e.target.value)}/></div>
 <div className="space-y-2">{visible.map(t=><div key={t._id} className="flex items-center gap-3 rounded-xl border border-white/[.06] p-3 hover:bg-white/[.025]"><button onClick={()=>toggle(t)} className={`grid h-6 w-6 shrink-0 place-items-center rounded-full border ${t.status==='Completed'?'border-emerald-400 bg-emerald-400/20 text-emerald-300':'border-slate-600 text-transparent'}`}><Check size={14}/></button><div className="min-w-0 flex-1"><div className={`truncate text-sm font-medium ${t.status==='Completed'?'text-slate-500 line-through':''}`}>{t.title}</div><div className="mt-1 text-xs text-slate-500">{t.category} · {t.priority} · {t.dueDate?new Date(t.dueDate).toLocaleDateString():'No deadline'}</div></div><span className="hidden rounded-full bg-white/5 px-2 py-1 text-[10px] text-slate-400 sm:inline">{t.status}</span><button className="p-2 text-slate-500 hover:text-violet-300" onClick={()=>edit(t)}><Edit3 size={16}/></button><button className="p-2 text-slate-500 hover:text-rose-300" onClick={()=>remove(t._id)}><Trash2 size={16}/></button></div>)}{!visible.length&&<div className="py-12 text-center text-sm text-slate-500">No tasks found. Add your first task.</div>}</div></div>
 {show&&<div className="fixed inset-0 z-50 grid place-items-center bg-black/70 p-4"><form onSubmit={save} className="panel max-h-[90vh] w-full max-w-lg overflow-y-auto p-6"><div className="mb-5 flex items-center justify-between"><h2 className="text-xl font-semibold">{editing?'Edit task':'Create a task'}</h2><button type="button" onClick={()=>setShow(false)}><X/></button></div><div className="space-y-3"><input className="field" placeholder="Task title" value={form.title} onChange={e=>setForm({...form,title:e.target.value})} required/><textarea className="field min-h-20" placeholder="Description (optional)" value={form.description||''} onChange={e=>setForm({...form,description:e.target.value})}/><div className="grid grid-cols-2 gap-3"><select className="field" value={form.category} onChange={e=>setForm({...form,category:e.target.value})}>{['Study','Work','Personal','Health','Project','Other'].map(x=><option key={x}>{x}</option>)}</select><select className="field" value={form.priority} onChange={e=>setForm({...form,priority:e.target.value})}>{['Low','Medium','High','Urgent'].map(x=><option key={x}>{x}</option>)}</select><input className="field" type="date" value={form.dueDate||''} onChange={e=>setForm({...form,dueDate:e.target.value})}/><input className="field" type="number" min="5" placeholder="Minutes" value={form.estimatedDuration} onChange={e=>setForm({...form,estimatedDuration:Number(e.target.value)})}/></div><select className="field" value={form.status} onChange={e=>setForm({...form,status:e.target.value})}>{['Not Started','In Progress','Completed','On Hold'].map(x=><option key={x}>{x}</option>)}</select></div><button className="btn mt-5 w-full">Save task</button></form></div>}</div>}
