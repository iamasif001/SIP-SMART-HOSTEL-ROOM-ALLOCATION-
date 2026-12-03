import { useState } from 'react';
import { Plus, Edit2, Trash2, BedDouble, Search, Filter } from 'lucide-react';
import Layout from '../../components/Layout';
import Modal from '../../components/Modal';
import { useApp } from '../../store/AppContext';
import type { Room } from '../../types';

const emptyRoom: Omit<Room, 'id'> = { hostelId: '', roomNumber: '', floor: 1, capacity: 3, occupied: 0, type: 'Non-AC', status: 'Available' };

export default function RoomManagement() {
  const { state, dispatch } = useApp();
  const [search, setSearch] = useState('');
  const [filterHostel, setFilterHostel] = useState('');
  const [filterStatus, setFilterStatus] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editItem, setEditItem] = useState<Room | null>(null);
  const [form, setForm] = useState<Omit<Room, 'id'>>(emptyRoom);
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const filtered = state.rooms.filter(r => {
    const matchSearch = r.roomNumber.toLowerCase().includes(search.toLowerCase());
    const matchHostel = !filterHostel || r.hostelId === filterHostel;
    const matchStatus = !filterStatus || r.status === filterStatus;
    return matchSearch && matchHostel && matchStatus;
  });

  const openAdd = () => {
    setForm({ ...emptyRoom, hostelId: state.hostels[0]?.id ?? '' });
    setEditItem(null); setShowModal(true);
  };
  const openEdit = (r: Room) => {
    setForm({ hostelId: r.hostelId, roomNumber: r.roomNumber, floor: r.floor, capacity: r.capacity, occupied: r.occupied, type: r.type, status: r.status });
    setEditItem(r); setShowModal(true);
  };
  const handleSave = () => {
    const hostel = state.hostels.find(h => h.id === form.hostelId);
    const data = { ...form, hostelName: hostel?.name };
    if (editItem) {
      dispatch({ type: 'UPDATE_ROOM', payload: { ...editItem, ...data } });
    } else {
      dispatch({ type: 'ADD_ROOM', payload: { id: `r${Date.now()}`, ...data } });
    }
    setShowModal(false);
  };

  const statusColor = (s: string) => s === 'Available' ? 'bg-green-100 text-green-700' : s === 'Full' ? 'bg-red-100 text-red-700' : 'bg-yellow-100 text-yellow-700';

  return (
    <Layout title="Room Management" subtitle="Manage all hostel rooms and beds">
      {/* Summary cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-5">
        {[
          { label: 'Total Rooms', value: state.rooms.length, color: 'bg-blue-50 text-blue-700' },
          { label: 'Available', value: state.rooms.filter(r => r.status === 'Available').length, color: 'bg-green-50 text-green-700' },
          { label: 'Full', value: state.rooms.filter(r => r.status === 'Full').length, color: 'bg-red-50 text-red-700' },
          { label: 'Maintenance', value: state.rooms.filter(r => r.status === 'Under Maintenance').length, color: 'bg-yellow-50 text-yellow-700' },
        ].map(c => (
          <div key={c.label} className={`${c.color} rounded-xl px-4 py-3`}>
            <p className="text-2xl font-bold">{c.value}</p>
            <p className="text-xs font-medium">{c.label}</p>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100">
        <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-4 border-b border-gray-100">
          <div className="flex items-center gap-2 flex-wrap">
            <div className="relative">
              <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search room..." className="pl-9 pr-4 py-2 text-sm border border-gray-200 rounded-xl bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500/20 w-40" />
            </div>
            <div className="flex items-center gap-1 text-gray-400"><Filter size={14} /></div>
            <select value={filterHostel} onChange={e => setFilterHostel(e.target.value)} className="text-sm border border-gray-200 rounded-xl px-3 py-2 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500/20">
              <option value="">All Hostels</option>
              {state.hostels.map(h => <option key={h.id} value={h.id}>{h.name}</option>)}
            </select>
            <select value={filterStatus} onChange={e => setFilterStatus(e.target.value)} className="text-sm border border-gray-200 rounded-xl px-3 py-2 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500/20">
              <option value="">All Status</option>
              <option>Available</option><option>Full</option><option>Under Maintenance</option>
            </select>
          </div>
          <button onClick={openAdd} className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold px-4 py-2.5 rounded-xl transition-colors">
            <Plus size={16} /> Add Room
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50 text-left">
                {['Room No.', 'Hostel', 'Floor', 'Type', 'Capacity', 'Occupied', 'Available', 'Status', 'Actions'].map(h => (
                  <th key={h} className="px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filtered.slice(0, 50).map(r => {
                const avail = r.capacity - r.occupied;
                const hostel = state.hostels.find(h => h.id === r.hostelId);
                return (
                  <tr key={r.id} className="hover:bg-gray-50/50 transition-colors">
                    <td className="px-4 py-3.5">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-blue-50 rounded-lg flex items-center justify-center"><BedDouble size={14} className="text-blue-600" /></div>
                        <span className="font-semibold text-gray-900 text-sm">{r.roomNumber}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3.5 text-sm text-gray-600 max-w-[150px] truncate">{hostel?.name ?? '—'}</td>
                    <td className="px-4 py-3.5 text-sm text-gray-700">{r.floor}</td>
                    <td className="px-4 py-3.5"><span className={`text-xs px-2 py-0.5 rounded-full font-medium ${r.type === 'AC' ? 'bg-cyan-50 text-cyan-700' : 'bg-gray-100 text-gray-600'}`}>{r.type}</span></td>
                    <td className="px-4 py-3.5 text-sm text-gray-700">{r.capacity}</td>
                    <td className="px-4 py-3.5">
                      <div className="flex items-center gap-2">
                        <div className="flex-1 bg-gray-100 rounded-full h-1.5 w-16">
                          <div className="bg-blue-500 h-1.5 rounded-full" style={{ width: `${(r.occupied / r.capacity) * 100}%` }} />
                        </div>
                        <span className="text-sm text-gray-700">{r.occupied}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3.5 text-sm font-semibold text-gray-700">{avail}</td>
                    <td className="px-4 py-3.5"><span className={`text-xs font-medium px-2.5 py-1 rounded-full ${statusColor(r.status)}`}>{r.status}</span></td>
                    <td className="px-4 py-3.5">
                      <div className="flex items-center gap-1">
                        <button onClick={() => openEdit(r)} className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-blue-50 text-gray-400 hover:text-blue-600 transition-colors"><Edit2 size={14} /></button>
                        <button onClick={() => setDeleteId(r.id)} className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-red-50 text-gray-400 hover:text-red-500 transition-colors"><Trash2 size={14} /></button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          {filtered.length > 50 && <p className="text-center text-xs text-gray-400 py-3">Showing 50 of {filtered.length} rooms</p>}
        </div>
      </div>

      {showModal && (
        <Modal title={editItem ? 'Edit Room' : 'Add New Room'} onClose={() => setShowModal(false)}>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Hostel *</label>
                <select value={form.hostelId} onChange={e => setForm({ ...form, hostelId: e.target.value })} className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 bg-white">
                  {state.hostels.map(h => <option key={h.id} value={h.id}>{h.name}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Room Number *</label>
                <input value={form.roomNumber} onChange={e => setForm({ ...form, roomNumber: e.target.value })} className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20" placeholder="e.g. A201" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Floor</label>
                <input type="number" min="1" value={form.floor} onChange={e => setForm({ ...form, floor: +e.target.value })} className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Capacity</label>
                <input type="number" min="1" max="6" value={form.capacity} onChange={e => setForm({ ...form, capacity: +e.target.value })} className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Type</label>
                <select value={form.type} onChange={e => setForm({ ...form, type: e.target.value as Room['type'] })} className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 bg-white">
                  <option>AC</option><option>Non-AC</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                <select value={form.status} onChange={e => setForm({ ...form, status: e.target.value as Room['status'] })} className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 bg-white">
                  <option>Available</option><option>Full</option><option>Under Maintenance</option>
                </select>
              </div>
            </div>
            <div className="flex gap-3 pt-2">
              <button onClick={() => setShowModal(false)} className="flex-1 px-4 py-2.5 border border-gray-200 rounded-xl text-sm font-medium text-gray-600 hover:bg-gray-50">Cancel</button>
              <button onClick={handleSave} disabled={!form.hostelId || !form.roomNumber} className="flex-1 px-4 py-2.5 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-300 text-white rounded-xl text-sm font-medium transition-colors">{editItem ? 'Save Changes' : 'Add Room'}</button>
            </div>
          </div>
        </Modal>
      )}

      {deleteId && (
        <Modal title="Delete Room" onClose={() => setDeleteId(null)} size="sm">
          <div className="text-center py-2">
            <div className="w-14 h-14 bg-red-50 rounded-full flex items-center justify-center mx-auto mb-4"><Trash2 size={24} className="text-red-500" /></div>
            <p className="text-gray-700 mb-5 text-sm">This will permanently delete this room. Students in this room must be reallocated.</p>
            <div className="flex gap-3">
              <button onClick={() => setDeleteId(null)} className="flex-1 px-4 py-2.5 border border-gray-200 rounded-xl text-sm font-medium">Cancel</button>
              <button onClick={() => { dispatch({ type: 'DELETE_ROOM', payload: deleteId }); setDeleteId(null); }} className="flex-1 px-4 py-2.5 bg-red-500 hover:bg-red-600 text-white rounded-xl text-sm font-medium">Delete</button>
            </div>
          </div>
        </Modal>
      )}
    </Layout>
  );
}
