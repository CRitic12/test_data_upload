import React from 'react';
import { User, Stethoscope, Activity, FlaskConical, TrendingUp, LogOut, Save, Trash2, FileUp } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const Sidebar = ({ activeModule, setActiveModule, onSave, onDelete }) => {
  const navigate = useNavigate();
  const { logout } = useAuth();

  // --- ADDED: The new dedicated Files tab ---
  const modules = [
    { id: 'profile', label: 'Patient Profile', icon: User },
    { id: 'clinical', label: 'Clinical History', icon: Stethoscope },
    { id: 'fracture', label: 'Fracture Event', icon: Activity },
    { id: 'investigations', label: 'Investigations', icon: FlaskConical },
    { id: 'outcomes', label: 'Outcomes', icon: TrendingUp },
    { id: 'files', label: 'Radiology & Files', icon: FileUp },
  ];

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <aside className="w-72 bg-white/80 backdrop-blur-md border-r border-slate-200/50 shadow-lg h-screen sticky top-0 flex flex-col">
      <div className="p-6 border-b border-slate-200/50">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-teal-500 to-teal-600 rounded-xl flex items-center justify-center shadow-md">
            <Activity className="w-5 h-5 text-white" />
          </div>
          <div>
            <h2 className="font-bold text-slate-800 text-lg">Patient Data Upload</h2>
            <p className="text-xs text-slate-500">Patient Management</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
        {modules.map((module) => {
          const Icon = module.icon;
          const isActive = activeModule === module.id;
          return (
            <button
              key={module.id}
              onClick={() => setActiveModule(module.id)}
              className={`w-full flex items-center gap-3 px-4 py-3.5 rounded-xl transition-all duration-300 ${
                isActive
                  ? 'bg-gradient-to-r from-teal-500 to-teal-600 text-white shadow-lg shadow-teal-200'
                  : 'text-slate-600 hover:bg-slate-50 hover:text-teal-600'
              }`}
            >
              <Icon className={`w-5 h-5 ${isActive ? 'text-white' : 'text-slate-500'}`} />
              <span className="font-medium text-sm">{module.label}</span>
            </button>
          );
        })}
      </nav>

      <div className="p-4 border-t border-slate-200/50 space-y-2">
        <button
          onClick={onSave}
          className="w-full flex items-center gap-3 px-4 py-3.5 rounded-xl text-slate-600 hover:bg-teal-50 hover:text-teal-600 transition-all duration-300"
        >
          <Save className="w-5 h-5" />
          <span className="font-medium text-sm">Save My Data</span>
        </button>
        <button
          onClick={onDelete}
          className="w-full flex items-center gap-3 px-4 py-3.5 rounded-xl text-slate-600 hover:bg-red-50 hover:text-red-600 transition-all duration-300"
        >
          <Trash2 className="w-5 h-5" />
          <span className="font-medium text-sm">Clear Form Data</span>
        </button>
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-4 py-3.5 rounded-xl text-slate-600 hover:bg-slate-100 hover:text-slate-800 transition-all duration-300"
        >
          <LogOut className="w-5 h-5" />
          <span className="font-medium text-sm">Logout</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;