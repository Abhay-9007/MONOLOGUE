import{useEffect,useState}from'react';
import{ResponsiveContainer,BarChart,Bar,XAxis,YAxis,Tooltip,CartesianGrid,PieChart,Pie,Cell}from'recharts';
import api from'../api';
const COLORS=['#9b83ff','#54d6e8','#f5b86b','#f47fa4','#72d6a0'];
export default function Analytics(){
 const[data,setData]=useState(null);
 useEffect(()=>{api.get('/analytics/overview').then(r=>setData(r.data.stats)).catch(()=>{})},[]);
 if(!data)
  return <div className="muted">
   Loading analytics…
  </div>;
 const cats=Object.entries(data.categories).map(
  ([name,value])=>({name,value})
 );
 return <div><h1 className="text-3xl font-semibold">Productivity analytics</h1><p className="mt-2 text-sm text-slate-400">A clearer picture of your progress, powered by your task history.</p><div className="mt-7 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">{[['All tasks',data.total],['Completed',data.completed],['Pending',data.pending],['Completion rate',`${data.completionRate}%`]].map(([a,b])=><div className="panel p-5" key={a}><div className="text-sm text-slate-400">{a}</div><div className="mt-3 text-3xl font-semibold">{b}</div></div>)}</div><div className="mt-5 grid gap-5 xl:grid-cols-2"><div className="panel p-5"><h2 className="mb-5 font-semibold">Completed tasks · last 7 days</h2><div className="h-72"><ResponsiveContainer width="100%" height="100%"><BarChart data={data.weekly}><CartesianGrid stroke="#292a40" strokeDasharray="3 3"/><XAxis dataKey="day" stroke="#9293aa"/><YAxis allowDecimals={false} stroke="#9293aa"/><Tooltip contentStyle={{background:'#17182a',border:'1px solid #383852',borderRadius:12}}/><Bar dataKey="completed" fill="#9b83ff" radius={[6,6,0,0]}/></BarChart></ResponsiveContainer></div></div><div className="panel p-5"><h2 className="mb-5 font-semibold">Tasks by category</h2><div className="h-72">{cats.length?<ResponsiveContainer width="100%" height="100%"><PieChart><Pie data={cats} dataKey="value" nameKey="name" outerRadius={95} label>{cats.map((x,i)=><Cell key={x.name} fill={COLORS[i%COLORS.length]}/>)}</Pie><Tooltip contentStyle={{background:'#17182a',border:'1px solid #383852',borderRadius:12}}/></PieChart></ResponsiveContainer>:<div className="grid h-full place-items-center text-sm text-slate-500">Create tasks to see category insights.</div>}</div></div></div></div>}
