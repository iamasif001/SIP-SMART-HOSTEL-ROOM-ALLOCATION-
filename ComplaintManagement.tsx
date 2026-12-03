import { useState } from 'react';
import { Search, Filter, MessageSquare } from 'lucide-react';
import Layout from '../../components/Layout';
import Modal from '../../components/Modal';
import { useApp } from '../../store/AppContext';
import type { Complaint } from '../../types';

export default function ComplaintManagement() {
  const { state, dispatch } = useApp();
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState('');
  const [filterCategory, setFilterCategory] = useState('');
  const [editItem, setEditItem] = useState<Complaint | null>(null);
  const [response, setResponse] = useState('');
  const [newStatus, setNewStatus] = useState<Complaint['status']>('In Progress');

  const filtered = state.complaints.filter(c => {
    const q = search.toLowerCase();
    return (c.title.toLowerCase().includes(q) || c.studentName.toLowerCase().includes(q)) && (!filterStatus || c.status === filterStatus) && (!filterCategory || c.category === filterCategory);
  });

  const openEdit = (c: Complaint) => { setEditItem(c); setResponse(c.response ?? ''); setNewStatus(c.status); };

  const handleUpdate = () => {
    if (!editItem) return;
    dispatch({
      type: 'UPDATE_COMPLAINT',
      payload: { ...editItem, status: newStatus, response, resolvedDate: newStatus === 'Resolved' ? new Date().toISOString().split('T')[0] : editItem.resolvedDate },
    });
    setEditItem(null);
  };

  const statusColor = (s: string) => s === 'Pending' ? 'bg-orange-100 text-orange-700' : s === 'In Progress' ? 'bg-blue-100 text-blue-700' : 'bg-green-100 text-green-700';
  const catColor = (c: string) => {
    const m: Record<string, string> = { Maintenance: 'bg-yellow-50 text-yellow-700', Cleanliness: 'bg-teal-50 text-teal-700', Food: 'bg-orange-50 text-orange-700', Security: 'bg-red-50 text-red-700', Other: 'bg-gray-100 text-gray-600' };
    return m[c] ?? 'bg-gray-100 text-gray-600';
  };

  return (
    <Layout title="Complaint Management" subtitle="Review and resolve student complaints">
      {/* Status summary */}
      <div className="grid grid-cols-3 gap-3 mb-5">
        {[
          { label: 'Pending', value: state.complaints.filter(c => c.status === 'Pending').length, color: 'bg-orange-50 text-orange-700' },
          { label: 'In Progress', value: state.complaints.filter(c => c.status === 'In Progress').length, color: 'bg-blue-50 text-blue-700' },
          { label: 'Resolved', value: state.complaints.filter(c => c.status === 'Resolved').length, color: 'bg-green-50 text-green-700' },
        ].map(s => (
          <div key={s.label} className={`${s.color} rounded-xl px-4 py-3`}>
            <p className="text-2xl font-bold">{s.value}</p>
            <p className="text-xs font-medium">{s.label}</p>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100">
        <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-4 border-b border-gray-100">
          <div className="flex items-center gap-2 flex-wrap">
            <div className="relative">
              <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search complaints..." className="pl-9 pr-4 py-2 text-sm border border-gray-200 rounded-xl bg-gray-50 focus:outline-none w-52" />
            </div>
            <Filter size={14} className="text-gray-400" />
            <select value={filterStatus} onChange={e => setFilterStatus(e.target.value)} className="text-sm border border-gray-200 rounded-xl px-3 py-2 bg-gray-50 focus:outline-none">
              <option value="">All Status</option><option>Pending</option><option>In Progress</option><option>Resolved</option>
            </select>
            <select value={filterCategory} onChange={e => setFilterCategory(e.target.value)} className="text-sm border border-gray-200 rounded-xl px-3 py-2 bg-gray-50 focus:outline-none">
              <option value="">All Categories</option><option>Maintenance</option><option>Cleanliness</option><option>Food</option><option>Security</option><option>Other</option>
            </select>
          </div>
        </div>

        <div className="divide-y divide-gray-50">
          {filtered.map(c => (
            <div key={c.id} className="px-5 py-4 hover:bg-gray-50/40 transition-colors">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-3 flex-1 min-w-0">
                  <div className="w-9 h-9 bg-orange-50 rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5">
                    <MessageSquare size={16} className="text-orange-500" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <h4 className="font-semibold text-gray-900 text-sm">{c.title}</h4>
                      <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${catColor(c.category)}`}>{c.category}</span>
                      <span className={`text-xs font-medium px-2.5 py-0.5 rounded-full ${statusColor(c.status)}`}>{c.status}</span>
                    </div>
                    <p className="text-xs text-gray-400 mb-1">{c.studentName} · {c.date}</p>
                    <p className="text-sm text-gray-600 line-clamp-2">{c.description}</p>
                    {c.response && (
                      <div className="mt-2 bg-blue-50 rounded-lg px-3 py-2 text-xs text-blue-700">
                        <span className="font-semibold">Warden Response: </span>{c.response}
                      </div>
                    )}
                  </div>
                </div>
                <button onClick={() => openEdit(c)} className="flex-shrink-0 text-xs text-blue-600 hover:text-blue-700 bg-blue-50 hover:bg-blue-100 px-3 py-1.5 rounded-lg font-medium transition-colors">
                  {c.status === 'Resolved' ? 'View' : 'Respond'}
                </button>
              </div>
            </div>
          ))}
          {filtered.length === 0 && <div className="text-center text-gray-400 py-12">No complaints found</div>}
        </div>
      </div>

      {editItem && (
        <Modal title="Update Complaint" onClose={() => setEditItem(null)}>
          <div className="space-y-4">
            <div className="bg-gray-50 rounded-xl p-4">
              <div className="flex items-center gap-2 mb-2">
                <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${catColor(editItem.category)}`}>{editItem.category}</span>
                <span className="text-xs text-gray-400">{editItem.studentName} · {editItem.date}</span>
              </div>
              <p className="font-semibold text-gray-900 text-sm mb-1">{editItem.title}</p>
              <p className="text-sm text-gray-600">{editItem.description}</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Update Status</label>
              <select value={newStatus} onChange={e => setNewStatus(e.target.value as Complaint['status'])} className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none bg-white">
                <option>Pending</option><option>In Progress</option><option>Resolved</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Response / Remarks</label>
              <textarea value={response} onChange={e => setResponse(e.target.value)} rows={3} placeholder="Enter your response to the student..." className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 resize-none" />
            </div>
            <div className="flex gap-3">
              <button onClick={() => setEditItem(null)} className="flex-1 px-4 py-2.5 border border-gray-200 rounded-xl text-sm font-medium">Cancel</button>
              <button onClick={handleUpdate} className="flex-1 px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-sm font-medium">Update</button>
            </div>
          </div>
        </Modal>
      )}
    </Layout>
  );
}
