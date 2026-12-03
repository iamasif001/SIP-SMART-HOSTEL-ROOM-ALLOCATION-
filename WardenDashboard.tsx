import { Users, BedDouble, MessageSquare, ClipboardList, CheckCircle } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import Layout from '../../components/Layout';
import StatCard from '../../components/StatCard';
import { useApp } from '../../store/AppContext';
import { useState } from 'react';
import Modal from '../../components/Modal';
import type { Complaint } from '../../types';

export default function WardenDashboard() {
  const { state, dispatch, navigate } = useApp();
  const [editComplaint, setEditComplaint] = useState<Complaint | null>(null);
  const [response, setResponse] = useState('');
  const [newStatus, setNewStatus] = useState<Complaint['status']>('In Progress');

  const totalStudents = state.students.filter(s => s.status === 'Active').length;
  const totalRooms = state.rooms.length;
  const occupiedRooms = state.rooms.filter(r => r.occupied > 0).length;
  const pendingComplaints = state.complaints.filter(c => c.status === 'Pending').length;
  const activeAllocations = state.allocations.filter(a => a.status === 'Active').length;

  const occupancyData = state.hostels.map(h => {
    const rooms = state.rooms.filter(r => r.hostelId === h.id);
    const beds = rooms.reduce((s, r) => s + r.capacity, 0);
    const occ = rooms.reduce((s, r) => s + r.occupied, 0);
    return { name: h.name.split(' ')[0], occ, avail: beds - occ };
  });

  const openComplaint = (c: Complaint) => { setEditComplaint(c); setResponse(c.response ?? ''); setNewStatus(c.status === 'Pending' ? 'In Progress' : c.status); };

  const handleUpdate = () => {
    if (!editComplaint) return;
    dispatch({ type: 'UPDATE_COMPLAINT', payload: { ...editComplaint, status: newStatus, response, resolvedDate: newStatus === 'Resolved' ? new Date().toISOString().split('T')[0] : editComplaint.resolvedDate } });
    setEditComplaint(null);
  };

  return (
    <Layout title="Warden Dashboard" subtitle="Hostel supervision and management overview">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard title="Active Students" value={totalStudents} icon={<Users size={20} />} color="blue" />
        <StatCard title="Total Rooms" value={totalRooms} subtitle={`${occupiedRooms} occupied`} icon={<BedDouble size={20} />} color="indigo" />
        <StatCard title="Active Allocations" value={activeAllocations} icon={<ClipboardList size={20} />} color="green" />
        <StatCard title="Pending Complaints" value={pendingComplaints} icon={<MessageSquare size={20} />} color="orange" />
      </div>

      <div className="grid lg:grid-cols-3 gap-5 mb-5">
        {/* Occupancy chart */}
        <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
          <h3 className="font-semibold text-gray-900 mb-4">Room Occupancy by Hostel</h3>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={occupancyData} barSize={20}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="name" tick={{ fontSize: 11 }} />
              <YAxis tick={{ fontSize: 11 }} />
              <Tooltip />
              <Bar dataKey="occ" fill="#2563eb" name="Occupied" radius={[4, 4, 0, 0]} />
              <Bar dataKey="avail" fill="#d1fae5" name="Available" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Allocation summary */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
          <h3 className="font-semibold text-gray-900 mb-4">Room Status</h3>
          <div className="space-y-3">
            {state.hostels.map(h => {
              const rooms = state.rooms.filter(r => r.hostelId === h.id);
              const beds = rooms.reduce((s, r) => s + r.capacity, 0);
              const occ = rooms.reduce((s, r) => s + r.occupied, 0);
              const pct = beds > 0 ? Math.round((occ / beds) * 100) : 0;
              return (
                <div key={h.id}>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-gray-600 truncate max-w-[150px]">{h.name.replace(' Hostel', '')}</span>
                    <span className="text-gray-500 font-medium">{occ}/{beds}</span>
                  </div>
                  <div className="w-full bg-gray-100 rounded-full h-2">
                    <div className="bg-blue-500 h-2 rounded-full transition-all" style={{ width: `${pct}%` }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-5">
        {/* Complaints */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100">
          <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
            <h3 className="font-semibold text-gray-900">Complaints ({state.complaints.filter(c => c.status !== 'Resolved').length} open)</h3>
            <button onClick={() => navigate('complaint-management')} className="text-xs text-blue-600 font-medium">View All →</button>
          </div>
          <div className="divide-y divide-gray-50 max-h-80 overflow-y-auto">
            {state.complaints.filter(c => c.status !== 'Resolved').map(c => (
              <div key={c.id} className="px-5 py-3.5 hover:bg-gray-50/50">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900 truncate">{c.title}</p>
                    <p className="text-xs text-gray-400">{c.studentName} · {c.date}</p>
                  </div>
                  <div className="flex items-center gap-2 flex-shrink-0">
                    <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${c.status === 'Pending' ? 'bg-orange-100 text-orange-700' : 'bg-blue-100 text-blue-700'}`}>{c.status}</span>
                    <button onClick={() => openComplaint(c)} className="text-xs text-blue-600 bg-blue-50 px-2.5 py-1 rounded-lg hover:bg-blue-100">Respond</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Allocations */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100">
          <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
            <h3 className="font-semibold text-gray-900">Recent Allocations</h3>
            <button onClick={() => navigate('allocation-management')} className="text-xs text-blue-600 font-medium">View All →</button>
          </div>
          <div className="divide-y divide-gray-50 max-h-80 overflow-y-auto">
            {state.allocations.filter(a => a.status === 'Active').slice(0, 8).map(a => (
              <div key={a.id} className="flex items-center justify-between px-5 py-3">
                <div className="flex items-center gap-2.5">
                  <div className={`w-7 h-7 rounded-full flex items-center justify-center text-white text-xs font-bold ${a.studentGender === 'Male' ? 'bg-blue-500' : 'bg-pink-500'}`}>{a.studentName.charAt(0)}</div>
                  <div>
                    <p className="text-sm font-medium text-gray-900">{a.studentName}</p>
                    <p className="text-xs text-gray-400">{a.hostelName.split(' ').slice(0, 2).join(' ')}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold text-gray-900">Room {a.roomNumber}</p>
                  <p className="text-xs text-gray-400">{a.allocationDate}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {editComplaint && (
        <Modal title="Respond to Complaint" onClose={() => setEditComplaint(null)}>
          <div className="space-y-4">
            <div className="bg-gray-50 rounded-xl p-4">
              <p className="font-semibold text-gray-900 text-sm mb-1">{editComplaint.title}</p>
              <p className="text-xs text-gray-400 mb-2">{editComplaint.studentName} · {editComplaint.date}</p>
              <p className="text-sm text-gray-600">{editComplaint.description}</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Update Status</label>
              <select value={newStatus} onChange={e => setNewStatus(e.target.value as Complaint['status'])} className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none bg-white">
                <option>Pending</option><option>In Progress</option><option>Resolved</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Response</label>
              <textarea value={response} onChange={e => setResponse(e.target.value)} rows={3} className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none resize-none" />
            </div>
            <div className="flex gap-3">
              <button onClick={() => setEditComplaint(null)} className="flex-1 px-4 py-2.5 border border-gray-200 rounded-xl text-sm font-medium">Cancel</button>
              <button onClick={handleUpdate} className="flex-1 px-4 py-2.5 bg-blue-600 text-white rounded-xl text-sm font-medium"><CheckCircle size={14} className="inline mr-1" />Update</button>
            </div>
          </div>
        </Modal>
      )}
    </Layout>
  );
}
