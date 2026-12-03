import { useState } from 'react';
import { Plus, Edit2, Trash2, Search, User, Filter } from 'lucide-react';
import Layout from '../../components/Layout';
import Modal from '../../components/Modal';
import { useApp } from '../../store/AppContext';
import type { Student } from '../../types';

const emptyStudent: Omit<Student, 'id'> = {
  studentId: '', enrollmentNumber: '', name: '', gender: 'Male', course: 'BCA', semester: 1,
  phone: '', email: '', parentContact: '', address: '', emergencyContact: '', status: 'Active',
};

export default function StudentManagement() {
  const { state, dispatch } = useApp();
  const [search, setSearch] = useState('');
  const [filterGender, setFilterGender] = useState('');
  const [filterCourse, setFilterCourse] = useState('');
  const [filterStatus, setFilterStatus] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editItem, setEditItem] = useState<Student | null>(null);
  const [form, setForm] = useState<Omit<Student, 'id'>>(emptyStudent);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [viewItem, setViewItem] = useState<Student | null>(null);

  const filtered = state.students.filter(s => {
    const q = search.toLowerCase();
    const matchSearch = s.name.toLowerCase().includes(q) || s.studentId.toLowerCase().includes(q) || s.email.toLowerCase().includes(q) || s.enrollmentNumber.toLowerCase().includes(q);
    return matchSearch && (!filterGender || s.gender === filterGender) && (!filterCourse || s.course === filterCourse) && (!filterStatus || s.status === filterStatus);
  });

  const openAdd = () => {
    const nextId = state.students.length + 1;
    setForm({ ...emptyStudent, studentId: `STU${2024000 + nextId}`, enrollmentNumber: `EN2024${String(nextId).padStart(3, '0')}` });
    setEditItem(null); setShowModal(true);
  };
  const openEdit = (s: Student) => {
    setForm({ studentId: s.studentId, enrollmentNumber: s.enrollmentNumber, name: s.name, gender: s.gender, course: s.course, semester: s.semester, phone: s.phone, email: s.email, parentContact: s.parentContact, address: s.address, emergencyContact: s.emergencyContact, status: s.status });
    setEditItem(s); setShowModal(true);
  };
  const handleSave = () => {
    if (editItem) {
      dispatch({ type: 'UPDATE_STUDENT', payload: { ...editItem, ...form } });
    } else {
      dispatch({ type: 'ADD_STUDENT', payload: { id: `s${Date.now()}`, ...form } });
    }
    setShowModal(false);
  };

  const getAllocation = (sid: string) => state.allocations.find(a => a.studentId === sid && a.status === 'Active');
  const courses = ['BCA', 'BBA', 'B.Com', 'B.Sc IT', 'MBA'];

  return (
    <Layout title="Student Management" subtitle="Manage student registrations and profiles">
      {/* Filters */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 mb-5">
        <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-4">
          <div className="flex items-center gap-2 flex-wrap">
            <div className="relative">
              <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search name, ID, email..." className="pl-9 pr-4 py-2 text-sm border border-gray-200 rounded-xl bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500/20 w-56" />
            </div>
            <Filter size={14} className="text-gray-400" />
            <select value={filterGender} onChange={e => setFilterGender(e.target.value)} className="text-sm border border-gray-200 rounded-xl px-3 py-2 bg-gray-50 focus:outline-none">
              <option value="">All Genders</option><option>Male</option><option>Female</option>
            </select>
            <select value={filterCourse} onChange={e => setFilterCourse(e.target.value)} className="text-sm border border-gray-200 rounded-xl px-3 py-2 bg-gray-50 focus:outline-none">
              <option value="">All Courses</option>
              {courses.map(c => <option key={c}>{c}</option>)}
            </select>
            <select value={filterStatus} onChange={e => setFilterStatus(e.target.value)} className="text-sm border border-gray-200 rounded-xl px-3 py-2 bg-gray-50 focus:outline-none">
              <option value="">All Status</option><option>Active</option><option>Inactive</option><option>Graduated</option>
            </select>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-sm text-gray-400">{filtered.length} students</span>
            <button onClick={openAdd} className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold px-4 py-2.5 rounded-xl transition-colors">
              <Plus size={16} /> Add Student
            </button>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50 text-left">
                {['Student', 'ID / Enrollment', 'Gender', 'Course', 'Sem', 'Phone', 'Room', 'Status', 'Actions'].map(h => (
                  <th key={h} className="px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filtered.map(s => {
                const alloc = getAllocation(s.id);
                return (
                  <tr key={s.id} className="hover:bg-gray-50/50 transition-colors">
                    <td className="px-4 py-3.5">
                      <div className="flex items-center gap-3">
                        <div className={`w-9 h-9 rounded-full flex items-center justify-center text-white text-sm font-bold flex-shrink-0 ${s.gender === 'Male' ? 'bg-blue-500' : 'bg-pink-500'}`}>
                          {s.name.charAt(0)}
                        </div>
                        <div>
                          <button onClick={() => setViewItem(s)} className="text-sm font-medium text-blue-600 hover:text-blue-700">{s.name}</button>
                          <p className="text-xs text-gray-400">{s.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3.5">
                      <p className="text-xs font-mono text-gray-700">{s.studentId}</p>
                      <p className="text-xs text-gray-400">{s.enrollmentNumber}</p>
                    </td>
                    <td className="px-4 py-3.5"><span className={`text-xs px-2 py-0.5 rounded-full font-medium ${s.gender === 'Male' ? 'bg-blue-50 text-blue-700' : 'bg-pink-50 text-pink-700'}`}>{s.gender}</span></td>
                    <td className="px-4 py-3.5 text-sm text-gray-700">{s.course}</td>
                    <td className="px-4 py-3.5 text-sm text-gray-700">{s.semester}</td>
                    <td className="px-4 py-3.5 text-sm text-gray-600">{s.phone}</td>
                    <td className="px-4 py-3.5">
                      {alloc ? (
                        <div>
                          <p className="text-xs font-medium text-gray-900">{alloc.roomNumber}</p>
                          <p className="text-xs text-gray-400 truncate max-w-[100px]">{alloc.hostelName.split(' ').slice(0, 2).join(' ')}</p>
                        </div>
                      ) : <span className="text-xs text-gray-400">Not allocated</span>}
                    </td>
                    <td className="px-4 py-3.5">
                      <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${s.status === 'Active' ? 'bg-green-100 text-green-700' : s.status === 'Graduated' ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-500'}`}>{s.status}</span>
                    </td>
                    <td className="px-4 py-3.5">
                      <div className="flex items-center gap-1">
                        <button onClick={() => openEdit(s)} className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-blue-50 text-gray-400 hover:text-blue-600 transition-colors"><Edit2 size={14} /></button>
                        <button onClick={() => setDeleteId(s.id)} className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-red-50 text-gray-400 hover:text-red-500 transition-colors"><Trash2 size={14} /></button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add/Edit Modal */}
      {showModal && (
        <Modal title={editItem ? 'Edit Student' : 'Add New Student'} onClose={() => setShowModal(false)} size="lg">
          <div className="grid grid-cols-2 gap-4">
            {[
              { label: 'Full Name *', key: 'name', type: 'text', span: 2 },
              { label: 'Student ID', key: 'studentId', type: 'text' },
              { label: 'Enrollment No.', key: 'enrollmentNumber', type: 'text' },
              { label: 'Phone *', key: 'phone', type: 'tel' },
              { label: 'Email *', key: 'email', type: 'email' },
              { label: 'Parent Contact', key: 'parentContact', type: 'tel' },
              { label: 'Emergency Contact', key: 'emergencyContact', type: 'tel' },
            ].map(f => (
              <div key={f.key} className={f.span === 2 ? 'col-span-2' : ''}>
                <label className="block text-sm font-medium text-gray-700 mb-1">{f.label}</label>
                <input type={f.type} value={(form as Record<string, unknown>)[f.key] as string} onChange={e => setForm({ ...form, [f.key]: e.target.value })} className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20" />
              </div>
            ))}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Gender</label>
              <select value={form.gender} onChange={e => setForm({ ...form, gender: e.target.value as Student['gender'] })} className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none bg-white">
                <option>Male</option><option>Female</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Course</label>
              <select value={form.course} onChange={e => setForm({ ...form, course: e.target.value })} className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none bg-white">
                {courses.map(c => <option key={c}>{c}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Semester</label>
              <select value={form.semester} onChange={e => setForm({ ...form, semester: +e.target.value })} className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none bg-white">
                {[1,2,3,4,5,6].map(s => <option key={s}>{s}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
              <select value={form.status} onChange={e => setForm({ ...form, status: e.target.value as Student['status'] })} className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none bg-white">
                <option>Active</option><option>Inactive</option><option>Graduated</option>
              </select>
            </div>
            <div className="col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">Address</label>
              <textarea value={form.address} onChange={e => setForm({ ...form, address: e.target.value })} rows={2} className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 resize-none" />
            </div>
          </div>
          <div className="flex gap-3 pt-4">
            <button onClick={() => setShowModal(false)} className="flex-1 px-4 py-2.5 border border-gray-200 rounded-xl text-sm font-medium text-gray-600">Cancel</button>
            <button onClick={handleSave} disabled={!form.name || !form.email} className="flex-1 px-4 py-2.5 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-300 text-white rounded-xl text-sm font-medium">{editItem ? 'Save Changes' : 'Add Student'}</button>
          </div>
        </Modal>
      )}

      {/* View Modal */}
      {viewItem && (
        <Modal title="Student Profile" onClose={() => setViewItem(null)} size="md">
          <div className="text-center mb-5">
            <div className={`w-16 h-16 rounded-full flex items-center justify-center text-white text-xl font-bold mx-auto mb-3 ${viewItem.gender === 'Male' ? 'bg-blue-500' : 'bg-pink-500'}`}>
              {viewItem.name.charAt(0)}
            </div>
            <h3 className="font-bold text-gray-900 text-lg">{viewItem.name}</h3>
            <p className="text-gray-400 text-sm">{viewItem.studentId} · {viewItem.course} Sem {viewItem.semester}</p>
          </div>
          <div className="grid grid-cols-2 gap-3 text-sm">
            {[
              { label: 'Enrollment No.', value: viewItem.enrollmentNumber },
              { label: 'Gender', value: viewItem.gender },
              { label: 'Phone', value: viewItem.phone },
              { label: 'Email', value: viewItem.email },
              { label: 'Parent Contact', value: viewItem.parentContact },
              { label: 'Emergency Contact', value: viewItem.emergencyContact },
            ].map(f => (
              <div key={f.label} className="bg-gray-50 rounded-xl p-3">
                <p className="text-xs text-gray-400 font-medium">{f.label}</p>
                <p className="text-gray-800 font-medium mt-0.5">{f.value}</p>
              </div>
            ))}
            <div className="col-span-2 bg-gray-50 rounded-xl p-3">
              <p className="text-xs text-gray-400 font-medium">Address</p>
              <p className="text-gray-800 font-medium mt-0.5">{viewItem.address}</p>
            </div>
          </div>
          {(() => { const alloc = getAllocation(viewItem.id); return alloc ? (
            <div className="mt-4 bg-blue-50 rounded-xl p-4 border border-blue-100">
              <p className="text-xs text-blue-600 font-semibold uppercase mb-2">Current Allocation</p>
              <p className="font-semibold text-blue-900">{alloc.hostelName} · Room {alloc.roomNumber}</p>
              <p className="text-xs text-blue-600">Since {alloc.allocationDate}</p>
            </div>
          ) : <div className="mt-4 bg-gray-50 rounded-xl p-3 text-center text-sm text-gray-400">No active room allocation</div>; })()}
        </Modal>
      )}

      {deleteId && (
        <Modal title="Delete Student" onClose={() => setDeleteId(null)} size="sm">
          <div className="text-center py-2">
            <div className="w-14 h-14 bg-red-50 rounded-full flex items-center justify-center mx-auto mb-4"><User size={24} className="text-red-500" /></div>
            <p className="text-sm text-gray-600 mb-5">This will permanently delete the student record and all associated data.</p>
            <div className="flex gap-3">
              <button onClick={() => setDeleteId(null)} className="flex-1 px-4 py-2.5 border border-gray-200 rounded-xl text-sm font-medium">Cancel</button>
              <button onClick={() => { dispatch({ type: 'DELETE_STUDENT', payload: deleteId }); setDeleteId(null); }} className="flex-1 px-4 py-2.5 bg-red-500 text-white rounded-xl text-sm font-medium">Delete</button>
            </div>
          </div>
        </Modal>
      )}
    </Layout>
  );
}
