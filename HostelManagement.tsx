import { useState } from 'react';
import { Plus, Edit2, Trash2, Building2, Search } from 'lucide-react';
import Layout from '../../components/Layout';
import Modal from '../../components/Modal';
import { useApp } from '../../store/AppContext';
import type { Hostel } from '../../types';

const emptyHostel: Omit<Hostel, 'id'> = { name: '', gender: 'Male', address: '', totalFloors: 1, totalRooms: 0, wardenName: '', status: 'Active' };

export default function HostelManagement() {
  const { state, dispatch } = useApp();
  const [search, setSearch] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editItem, setEditItem] = useState<Hostel | null>(null);
  const [form, setForm] = useState<Omit<Hostel, 'id'>>(emptyHostel);
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const filtered = state.hostels.filter(h => h.name.toLowerCase().includes(search.toLowerCase()) || h.address.toLowerCase().includes(search.toLowerCase()));

  const openAdd = () => { setForm(emptyHostel); setEditItem(null); setShowModal(true); };
  const openEdit = (h: Hostel) => { setForm({ name: h.name, gender: h.gender, address: h.address, totalFloors: h.totalFloors, totalRooms: h.totalRooms, wardenName: h.wardenName, status: h.status }); setEditItem(h); setShowModal(true); };

  const handleSave = () => {
    if (editItem) {
      dispatch({ type: 'UPDATE_HOSTEL', payload: { ...editItem, ...form } });
    } else {
      dispatch({ type: 'ADD_HOSTEL', payload: { id: `h${Date.now()}`, ...form } });
    }
    setShowModal(false);
  };

  const handleDelete = () => {
    if (deleteId) { dispatch({ type: 'DELETE_HOSTEL', payload: deleteId }); setDeleteId(null); }
  };

  const genderBadge = (g: string) => g === 'Male' ? 'bg-blue-100 text-blue-700' : g === 'Female' ? 'bg-pink-100 text-pink-700' : 'bg-purple-100 text-purple-700';

  return (
    <Layout title="Hostel Management" subtitle="Add, edit, and manage all hostels">
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100">
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 px-5 py-4 border-b border-gray-100">
          <div className="relative">
            <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search hostels..." className="pl-9 pr-4 py-2 text-sm border border-gray-200 rounded-xl bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500/20 w-64" />
          </div>
          <button onClick={openAdd} className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold px-4 py-2.5 rounded-xl transition-colors">
            <Plus size={16} /> Add Hostel
          </button>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50 text-left">
                {['Hostel Name', 'Gender', 'Address', 'Floors', 'Rooms', 'Warden', 'Status', 'Actions'].map(h => (
                  <th key={h} className="px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filtered.map(h => {
                const roomCount = state.rooms.filter(r => r.hostelId === h.id).length;
                return (
                  <tr key={h.id} className="hover:bg-gray-50/50 transition-colors">
                    <td className="px-4 py-3.5">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 bg-blue-50 rounded-xl flex items-center justify-center flex-shrink-0">
                          <Building2 size={16} className="text-blue-600" />
                        </div>
                        <span className="font-medium text-gray-900 text-sm">{h.name}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3.5"><span className={`text-xs font-medium px-2.5 py-1 rounded-full ${genderBadge(h.gender)}`}>{h.gender}</span></td>
                    <td className="px-4 py-3.5 text-sm text-gray-500 max-w-[180px] truncate">{h.address}</td>
                    <td className="px-4 py-3.5 text-sm text-gray-700">{h.totalFloors}</td>
                    <td className="px-4 py-3.5 text-sm text-gray-700">{roomCount}</td>
                    <td className="px-4 py-3.5 text-sm text-gray-600">{h.wardenName || '—'}</td>
                    <td className="px-4 py-3.5">
                      <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${h.status === 'Active' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}>{h.status}</span>
                    </td>
                    <td className="px-4 py-3.5">
                      <div className="flex items-center gap-1">
                        <button onClick={() => openEdit(h)} className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-blue-50 text-gray-400 hover:text-blue-600 transition-colors"><Edit2 size={14} /></button>
                        <button onClick={() => setDeleteId(h.id)} className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-red-50 text-gray-400 hover:text-red-500 transition-colors"><Trash2 size={14} /></button>
                      </div>
                    </td>
                  </tr>
                );
              })}
              {filtered.length === 0 && <tr><td colSpan={8} className="px-4 py-12 text-center text-gray-400">No hostels found</td></tr>}
            </tbody>
          </table>
        </div>
      </div>

      {/* Form Modal */}
      {showModal && (
        <Modal title={editItem ? 'Edit Hostel' : 'Add New Hostel'} onClose={() => setShowModal(false)}>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">Hostel Name *</label>
                <input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20" placeholder="e.g. Sunrise Boys Hostel" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Gender</label>
                <select value={form.gender} onChange={e => setForm({ ...form, gender: e.target.value as Hostel['gender'] })} className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 bg-white">
                  <option>Male</option><option>Female</option><option>Co-ed</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                <select value={form.status} onChange={e => setForm({ ...form, status: e.target.value as Hostel['status'] })} className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 bg-white">
                  <option>Active</option><option>Inactive</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Total Floors</label>
                <input type="number" min="1" value={form.totalFloors} onChange={e => setForm({ ...form, totalFloors: +e.target.value })} className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Warden Name</label>
                <input value={form.wardenName ?? ''} onChange={e => setForm({ ...form, wardenName: e.target.value })} className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20" />
              </div>
              <div className="col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">Address *</label>
                <textarea value={form.address} onChange={e => setForm({ ...form, address: e.target.value })} rows={2} className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 resize-none" placeholder="Full address..." />
              </div>
            </div>
            <div className="flex gap-3 pt-2">
              <button onClick={() => setShowModal(false)} className="flex-1 px-4 py-2.5 border border-gray-200 rounded-xl text-sm font-medium text-gray-600 hover:bg-gray-50">Cancel</button>
              <button onClick={handleSave} disabled={!form.name || !form.address} className="flex-1 px-4 py-2.5 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-300 text-white rounded-xl text-sm font-medium transition-colors">{editItem ? 'Save Changes' : 'Add Hostel'}</button>
            </div>
          </div>
        </Modal>
      )}

      {/* Delete confirm */}
      {deleteId && (
        <Modal title="Delete Hostel" onClose={() => setDeleteId(null)} size="sm">
          <div className="text-center py-2">
            <div className="w-14 h-14 bg-red-50 rounded-full flex items-center justify-center mx-auto mb-4"><Trash2 size={24} className="text-red-500" /></div>
            <p className="text-gray-700 mb-1 font-medium">Are you sure?</p>
            <p className="text-sm text-gray-400 mb-6">This will permanently delete this hostel and all its data.</p>
            <div className="flex gap-3">
              <button onClick={() => setDeleteId(null)} className="flex-1 px-4 py-2.5 border border-gray-200 rounded-xl text-sm font-medium">Cancel</button>
              <button onClick={handleDelete} className="flex-1 px-4 py-2.5 bg-red-500 hover:bg-red-600 text-white rounded-xl text-sm font-medium">Delete</button>
            </div>
          </div>
        </Modal>
      )}
    </Layout>
  );
}
