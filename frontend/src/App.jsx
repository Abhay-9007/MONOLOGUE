import{Routes,Route,Navigate}from'react-router-dom';
import Landing from'./pages/Landing';
import Auth from'./pages/Auth';
import Protected from'./components/Protected';
import Shell from'./components/Shell';
import Dashboard from'./pages/Dashboard';
import Tasks from'./pages/Tasks';
import Planner from'./pages/Planner';
import AI from'./pages/AI';
import Analytics from'./pages/Analytics';
import Settings from'./pages/Settings';
export default function App(){
  return <Routes>
    <Route path="/" element={<Landing/>}/>
    <Route path="/login" element={<Auth mode="login"/>}/>
    <Route path="/register" element={<Auth mode="register"/>}/>
    <Route path="/app" element={
      <Protected>
        <Shell/>
      </Protected>}>
    <Route index element={
      <Dashboard/>
    }/>
    <Route path="tasks" element={
      <Tasks/>
    }/>
    <Route path="today" element={
    <Planner/>
    }/>
    <Route path="week" element={<Planner week/>}/>
    <Route path="ai" element={<AI/>}/>
    <Route path="analytics" element={<Analytics/>}/>
    <Route path="settings" element={<Settings/>}/>
    </Route><Route path="*" element={<Navigate to="/" replace/>}/>
  </Routes>
}
