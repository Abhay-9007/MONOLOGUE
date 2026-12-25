import{useAuth}from'../context/AuthContext';
export default function Settings(){
  const{user}=useAuth();
  return <div className="max-w-2xl">
    <h1 className="text-3xl font-semibold">Settings</h1>
    <p className="mt-2 text-sm text-slate-400">Your account details and workspace preferences.</p>
    <div className="panel mt-7 p-6"><h2 className="font-semibold">Profile</h2>
      <div className="mt-5 space-y-4"><div>
        <div className="text-xs text-slate-500">FULL NAME</div>
        <div className="mt-1">{user?.name}</div>
      </div>
        <div>
          <div className="text-xs text-slate-500">EMAIL ADDRESS</div>
          <div className="mt-1">{user?.email}</div>
        </div>
        <div>
          <div className="text-xs text-slate-500">ACCOUNT STATUS</div>
          <div className="mt-1 text-emerald-400">Email verified</div>
        </div>
      </div>
    </div>
    <div className="panel mt-4 p-6">
      <h2 className="font-semibold">Configuration</h2>
      <p className="mt-2 text-sm leading-6 text-slate-400">AI configuration is managed securely on the backend. Add your Gemini key to <code>backend/.env</code>; never place provider secrets in frontend environment variables.</p>
    </div>
  </div>
}
