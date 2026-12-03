import { useState } from 'react';
import { Plus, Bell, Trash2, Edit2, Star } from 'lucide-react';
import Layout from '../../components/Layout';
import Modal from '../../components/Modal';
import { useApp } from '../../store/AppContext';
import type { Notice } from '../../types';

export default function NoticeManagement() {
  const { state, dispatch } = useApp();
  const [showModal, setShowModal] = useState(false);
  const [editItem, setEditItem] = useState<Notice | null>(null);
  const [form, setForm] = useState({ title: '', content: '', important: false, targetAudience: 'All' as Notice['targetAudience'] });
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const openAdd = () => { setForm({ title: '', content: '', important: false, targetAudience: 'All' }); setEditItem(null); setShowModal(true); };
  const openEdit = (n: Notice) => { setForm({ title: n.title, content: n.content, important: n.important, targetAudience: n.targetAudience }); setEditItem(n); setShowModal(true); };

  const handleSave = () => {
    if (editItem) {
      dispatch({ type: 'UPDATE_NOTICE', payload: { ...editItem, ...form } });
    } else {
      dispatch({ type: 'ADD_NOTICE', payload: { id: `n${Date.now()}`, ...form, createdBy: state.currentUser?.name ?? 'Admin', date: new Date().toISOString().split('T')[0] } });
    }
    setShowModal(false);
  };

  const audienceColor = (a: string) => a === 'All' ? 'bg-purple-50 text-purple-700' : a === 'Students' ? 'bg-blue-50 text-blue-700' : 'bg-indigo-50 text-indigo-700';

  return (
    <Layout title="Notice Management" subtitle="Create and broadcast notices to students and wardens">
      <div className="flex items-center justify-between mb-5">
        <div className="text-sm text-gray-500">{state.notices.length} notices · {state.notices.filter(n => n.important).length} urgent</div>
        <button onClick={openAdd} className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold px-4 py-2.5 rounded-xl">
          <Plus size={16} /> Post Notice
        </button>
      </div>

      <div className="space-y-3">
        {state.notices.map(n => (
          <div key={n.id} className={`bg-white rounded-2xl shadow-sm border p-5 ${n.important ? 'border-orange-200' : 'border-gray-100'}`}>
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-start gap-3 flex-1">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${n.important ? 'bg-orange-50' : 'bg-blue-50'}`}>
                  {n.important ? <Star size={18} className="text-orange-500" fill="currentColor" /> : <Bell size={18} className="text-blue-600" />}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <h4 className="font-bold text-gray-900">{n.title}</h4>
                    {n.important && <span className="text-xs bg-orange-100 text-orange-600 font-semibold px-2 py-0.5 rounded-full">Urgent</span>}
                    <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${audienceColor(n.targetAudience)}`}>{n.targetAudience}</span>
                  </div>
                  <p className="text-xs text-gray-400 mb-2">By {n.createdBy} · {n.date}</p>
                  <p className="text-sm text-gray-600 leading-relaxed">{n.content}</p>
                </div>
              </div>
              <div className="flex items-center gap-1 flex-shrink-0">
                <button onClick={() => openEdit(n)} className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-blue-50 text-gray-400 hover:text-blue-600"><Edit2 size={14} /></button>
                <button onClick={() => setDeleteId(n.id)} className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-red-50 text-gray-400 hover:text-red-500"><Trash2 size={14} /></button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {showModal && (
        <Modal title={editItem ? 'Edit Notice' : 'Post New Notice'} onClose={() => setShowModal(false)}>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Notice Title *</label>
              <input value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20" placeholder="Enter notice title..." />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Content *</label>
              <textarea value={form.content} onChange={e => setForm({ ...form, content: e.target.value })} rows={5} className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 resize-none" placeholder="Enter detailed notice content..." />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Target Audience</label>
                <select value={form.targetAudience} onChange={e => setForm({ ...form, targetAudience: e.target.value as Notice['targetAudience'] })} className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none bg-white">
                  <option>All</option><option>Students</option><option>Wardens</option>
                </select>
              </div>
              <div className="flex items-end">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" checked={form.important} onChange={e => setForm({ ...form, important: e.target.checked })} className="w-4 h-4 text-blue-600 rounded" />
                  <span className="text-sm font-medium text-gray-700">Mark as Urgent</span>
                </label>
              </div>
            </div>
            <div className="flex gap-3 pt-1">
              <button onClick={() => setShowModal(false)} className="flex-1 px-4 py-2.5 border border-gray-200 rounded-xl text-sm font-medium">Cancel</button>
              <button onClick={handleSave} disabled={!form.title || !form.content} className="flex-1 px-4 py-2.5 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-300 text-white rounded-xl text-sm font-medium">{editItem ? 'Update' : 'Post Notice'}</button>
            </div>
          </div>
        </Modal>
      )}

      {deleteId && (
        <Modal title="Delete Notice" onClose={() => setDeleteId(null)} size="sm">
          <div className="text-center py-2">
            <div className="w-14 h-14 bg-red-50 rounded-full flex items-center justify-center mx-auto mb-4"><Trash2 size={24} className="text-red-500" /></div>
            <p className="text-sm text-gray-600 mb-5">This notice will be permanently deleted.</p>
            <div className="flex gap-3">
              <button onClick={() => setDeleteId(null)} className="flex-1 px-4 py-2.5 border border-gray-200 rounded-xl text-sm font-medium">Cancel</button>
              <button onClick={() => { dispatch({ type: 'DELETE_NOTICE', payload: deleteId }); setDeleteId(null); }} className="flex-1 px-4 py-2.5 bg-red-500 text-white rounded-xl text-sm font-medium">Delete</button>
            </div>
          </div>
        </Modal>
      )}
    </Layout>
  );
}
