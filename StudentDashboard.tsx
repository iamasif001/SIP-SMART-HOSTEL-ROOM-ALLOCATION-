import { useState, useEffect } from 'react';
import { BedDouble, CreditCard, MessageSquare, Bell, User, CheckCircle, AlertCircle, Plus } from 'lucide-react';
import Layout from '../../components/Layout';
import Modal from '../../components/Modal';
import { useApp } from '../../store/AppContext';
import type { Complaint } from '../../types';

const STUDENT_PAGE_TO_TAB: Record<string, string> = {
  'student-dashboard': 'overview',
  'student-profile': 'overview',
  'student-allocation': 'room',
  'student-complaints': 'complaints',
  'student-payments': 'payments',
  'student-notices': 'notices',
};

type Tab = 'overview' | 'room' | 'complaints' | 'payments' | 'notices';

export default function StudentDashboard() {
  const { state, dispatch, navigate } = useApp();
  const mappedTab = (STUDENT_PAGE_TO_TAB[state.currentPage] ?? 'overview') as Tab;
  const [tab, setTab] = useState<Tab>(mappedTab);

  useEffect(() => {
    setTab((STUDENT_PAGE_TO_TAB[state.currentPage] ?? 'overview') as Tab);
  }, [state.currentPage]);
  const [showComplaintModal, setShowComplaintModal] = useState(false);
  const [complaintForm, setComplaintForm] = useState({ title: '', description: '', category: 'Maintenance' as Complaint['category'] });
  const [toast, setToast] = useState('');

  // Find the student record for current user
  const currentStudent = state.students.find(s => s.userId === state.currentUser?.id) ?? state.students[0];
  const allocation = currentStudent ? state.allocations.find(a => a.studentId === currentStudent.id && a.status === 'Active') : null;
  const room = allocation ? state.rooms.find(r => r.id === allocation.roomId) : null;
  const hostel = allocation ? state.hostels.find(h => h.id === allocation.hostelId) : null;
  const myPayments = currentStudent ? state.payments.filter(p => p.studentId === currentStudent.id) : [];
  const myComplaints = currentStudent ? state.complaints.filter(c => c.studentId === currentStudent.id) : [];

  const showToast = (msg: string) => { setToast(msg); setTimeout(() => setToast(''), 3000); };

  const submitComplaint = () => {
    if (!currentStudent || !complaintForm.title) return;
    dispatch({
      type: 'ADD_COMPLAINT',
      payload: { id: `c${Date.now()}`, studentId: currentStudent.id, studentName: currentStudent.name, title: complaintForm.title, description: complaintForm.description, category: complaintForm.category, status: 'Pending', date: new Date().toISOString().split('T')[0] },
    });
    setShowComplaintModal(false);
    setComplaintForm({ title: '', description: '', category: 'Maintenance' });
    showToast('Complaint submitted successfully!');
  };

  const tabs: { id: Tab; label: string; icon: React.ReactNode }[] = [
    { id: 'overview', label: 'Overview', icon: <User size={16} /> },
    { id: 'room', label: 'My Room', icon: <BedDouble size={16} /> },
    { id: 'complaints', label: 'Complaints', icon: <MessageSquare size={16} /> },
    { id: 'payments', label: 'Payments', icon: <CreditCard size={16} /> },
    { id: 'notices', label: 'Notices', icon: <Bell size={16} /> },
  ];

  return (
    <Layout title="Student Dashboard" subtitle={`Welcome, ${currentStudent?.name}`}>
      {toast && (
        <div className="fixed top-5 right-5 z-50 flex items-center gap-2 bg-emerald-600 text-white px-5 py-3.5 rounded-2xl shadow-xl text-sm font-medium fade-in">
          <CheckCircle size={16} /> {toast}
        </div>
      )}

      {/* Tab nav */}
      <div className="flex gap-1 bg-white rounded-2xl p-1 shadow-sm border border-gray-100 mb-5 overflow-x-auto">
        {tabs.map(t => {
          const pageMap: Record<Tab, string> = { overview: 'student-dashboard', room: 'student-allocation', complaints: 'student-complaints', payments: 'student-payments', notices: 'student-notices' };
          return (
            <button key={t.id} onClick={() => { setTab(t.id); navigate(pageMap[t.id]); }} className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-all ${tab === t.id ? 'bg-blue-600 text-white shadow-sm' : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50'}`}>
              {t.icon} {t.label}
            </button>
          );
        })}
      </div>

      {/* Overview */}
      {tab === 'overview' && currentStudent && (
        <div className="grid lg:grid-cols-3 gap-5">
          {/* Profile card */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <div className="text-center mb-5">
              <div className={`w-20 h-20 rounded-full flex items-center justify-center text-white text-3xl font-bold mx-auto mb-3 ${currentStudent.gender === 'Male' ? 'bg-blue-500' : 'bg-pink-500'}`}>
                {currentStudent.name.charAt(0)}
              </div>
              <h3 className="text-xl font-bold text-gray-900">{currentStudent.name}</h3>
              <p className="text-gray-500 text-sm">{currentStudent.course} · Semester {currentStudent.semester}</p>
              <span className="inline-flex items-center gap-1 mt-1 text-xs bg-green-50 text-green-700 px-2.5 py-0.5 rounded-full font-medium"><CheckCircle size={11} />{currentStudent.status}</span>
            </div>
            <div className="space-y-3 text-sm">
              {[
                { label: 'Student ID', value: currentStudent.studentId },
                { label: 'Enrollment No.', value: currentStudent.enrollmentNumber },
                { label: 'Phone', value: currentStudent.phone },
                { label: 'Email', value: currentStudent.email },
              ].map(f => (
                <div key={f.label} className="flex items-center justify-between">
                  <span className="text-gray-400 font-medium">{f.label}</span>
                  <span className="text-gray-800 font-medium text-right max-w-[160px] truncate">{f.value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Room & stats */}
          <div className="lg:col-span-2 space-y-4">
            {/* Room info */}
            <div className={`rounded-2xl p-5 ${allocation ? 'bg-gradient-to-br from-blue-600 to-indigo-700 text-white' : 'bg-gray-50 border border-gray-200'}`}>
              {allocation ? (
                <>
                  <div className="flex items-center gap-2 mb-3">
                    <BedDouble size={20} className="opacity-80" />
                    <span className="font-semibold text-sm opacity-80">Allocated Room</span>
                  </div>
                  <p className="text-4xl font-bold mb-1">Room {allocation.roomNumber}</p>
                  <p className="text-blue-100 text-sm mb-3">{allocation.hostelName}</p>
                  <div className="grid grid-cols-3 gap-3 mt-3">
                    {[
                      { label: 'Floor', value: room?.floor ?? '—' },
                      { label: 'Type', value: room?.type ?? '—' },
                      { label: 'Occupants', value: `${room?.occupied ?? 0}/${room?.capacity ?? 0}` },
                    ].map(s => (
                      <div key={s.label} className="bg-white/15 rounded-xl p-2.5 text-center">
                        <p className="text-lg font-bold">{s.value}</p>
                        <p className="text-xs opacity-75">{s.label}</p>
                      </div>
                    ))}
                  </div>
                  <p className="text-xs text-blue-200 mt-3">Allocated since: {allocation.allocationDate}</p>
                </>
              ) : (
                <div className="text-center py-4">
                  <BedDouble size={36} className="text-gray-300 mx-auto mb-2" />
                  <p className="text-gray-500 font-medium">No room allocated yet</p>
                  <p className="text-sm text-gray-400">Contact admin for room allocation</p>
                </div>
              )}
            </div>

            {/* Stats grid */}
            <div className="grid grid-cols-3 gap-3">
              <div className="bg-white rounded-xl border border-gray-100 p-4 text-center shadow-sm">
                <p className="text-2xl font-bold text-blue-600">{myPayments.filter(p => p.status === 'Paid').length}</p>
                <p className="text-xs text-gray-400 mt-0.5">Payments Done</p>
              </div>
              <div className="bg-white rounded-xl border border-gray-100 p-4 text-center shadow-sm">
                <p className="text-2xl font-bold text-orange-500">{myPayments.filter(p => p.status === 'Pending').length}</p>
                <p className="text-xs text-gray-400 mt-0.5">Pending Fees</p>
              </div>
              <div className="bg-white rounded-xl border border-gray-100 p-4 text-center shadow-sm">
                <p className="text-2xl font-bold text-emerald-600">{myComplaints.filter(c => c.status === 'Resolved').length}</p>
                <p className="text-xs text-gray-400 mt-0.5">Resolved Issues</p>
              </div>
            </div>

            {/* Recent notices */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4">
              <div className="flex items-center justify-between mb-3">
                <h4 className="font-semibold text-gray-900 text-sm">Latest Notices</h4>
                <button onClick={() => setTab('notices')} className="text-xs text-blue-600">View All →</button>
              </div>
              {state.notices.slice(0, 2).map(n => (
                <div key={n.id} className={`text-sm p-3 rounded-xl mb-2 ${n.important ? 'bg-orange-50 border border-orange-100' : 'bg-gray-50'}`}>
                  <p className="font-medium text-gray-900 text-xs">{n.title}</p>
                  <p className="text-gray-400 text-xs mt-0.5">{n.date}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Room tab */}
      {tab === 'room' && (
        <div className="max-w-2xl">
          {allocation && room && hostel ? (
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="bg-gradient-to-r from-blue-600 to-indigo-700 p-6 text-white">
                <p className="text-blue-200 text-sm mb-1">Your Allocated Room</p>
                <h2 className="text-3xl font-bold">Room {room.roomNumber}</h2>
                <p className="text-blue-100 mt-1">{hostel.name}</p>
              </div>
              <div className="p-6">
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { label: 'Hostel', value: hostel.name },
                    { label: 'Room Number', value: room.roomNumber },
                    { label: 'Floor', value: room.floor },
                    { label: 'Room Type', value: room.type },
                    { label: 'Total Capacity', value: room.capacity },
                    { label: 'Current Occupants', value: room.occupied },
                    { label: 'Available Beds', value: room.capacity - room.occupied },
                    { label: 'Allocated On', value: allocation.allocationDate },
                  ].map(f => (
                    <div key={f.label} className="bg-gray-50 rounded-xl p-3">
                      <p className="text-xs text-gray-400 font-medium">{f.label}</p>
                      <p className="font-semibold text-gray-900 mt-0.5">{f.value}</p>
                    </div>
                  ))}
                </div>
                <div className="mt-4 bg-blue-50 rounded-xl p-4">
                  <p className="text-xs text-blue-600 font-semibold mb-2">Hostel Address</p>
                  <p className="text-sm text-blue-800">{hostel.address}</p>
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-12 text-center">
              <BedDouble size={48} className="text-gray-200 mx-auto mb-4" />
              <p className="text-gray-500 font-medium">No room has been allocated to you yet.</p>
              <p className="text-sm text-gray-400 mt-1">Please contact the hostel admin to get a room allocated.</p>
            </div>
          )}
        </div>
      )}

      {/* Complaints tab */}
      {tab === 'complaints' && (
        <div>
          <div className="flex justify-end mb-4">
            <button onClick={() => setShowComplaintModal(true)} className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold px-4 py-2.5 rounded-xl">
              <Plus size={16} /> Raise Complaint
            </button>
          </div>
          <div className="space-y-3">
            {myComplaints.length === 0 ? (
              <div className="bg-white rounded-2xl border border-gray-100 p-12 text-center">
                <MessageSquare size={40} className="text-gray-200 mx-auto mb-3" />
                <p className="text-gray-400">No complaints raised yet</p>
              </div>
            ) : myComplaints.map(c => (
              <div key={c.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <h4 className="font-semibold text-gray-900">{c.title}</h4>
                      <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${c.status === 'Pending' ? 'bg-orange-100 text-orange-700' : c.status === 'In Progress' ? 'bg-blue-100 text-blue-700' : 'bg-green-100 text-green-700'}`}>{c.status}</span>
                    </div>
                    <p className="text-xs text-gray-400 mb-2">{c.category} · {c.date}</p>
                    <p className="text-sm text-gray-600">{c.description}</p>
                    {c.response && (
                      <div className="mt-2.5 bg-blue-50 rounded-xl px-3 py-2 text-xs text-blue-700">
                        <span className="font-semibold">Warden's Response: </span>{c.response}
                      </div>
                    )}
                    {c.resolvedDate && <p className="text-xs text-gray-400 mt-1.5">Resolved on: {c.resolvedDate}</p>}
                  </div>
                  {c.status === 'Resolved' && <CheckCircle size={18} className="text-green-500 flex-shrink-0" />}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Payments tab */}
      {tab === 'payments' && (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100">
          <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
            <h3 className="font-semibold text-gray-900">My Payment History</h3>
            <div className="flex gap-3 text-sm">
              <span className="text-emerald-600 font-semibold">₹{myPayments.filter(p => p.status === 'Paid').reduce((s, p) => s + p.amount, 0).toLocaleString()} paid</span>
              <span className="text-orange-500 font-semibold">₹{myPayments.filter(p => p.status === 'Pending').reduce((s, p) => s + p.amount, 0).toLocaleString()} pending</span>
            </div>
          </div>
          {myPayments.length === 0 ? (
            <div className="p-12 text-center text-gray-400">No payment records found</div>
          ) : (
            <div className="divide-y divide-gray-50">
              {myPayments.map(p => (
                <div key={p.id} className="flex items-center justify-between px-5 py-4">
                  <div>
                    <p className="text-sm font-medium text-gray-900">{p.type}</p>
                    <p className="text-xs text-gray-400">{p.month} · {p.receiptNumber}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-bold text-gray-900">₹{p.amount.toLocaleString()}</p>
                    <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${p.status === 'Paid' ? 'bg-green-100 text-green-700' : 'bg-orange-100 text-orange-600'}`}>{p.status}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Notices tab */}
      {tab === 'notices' && (
        <div className="space-y-3">
          {state.notices.map(n => (
            <div key={n.id} className={`bg-white rounded-2xl shadow-sm border p-5 ${n.important ? 'border-orange-200' : 'border-gray-100'}`}>
              <div className="flex items-start gap-3">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${n.important ? 'bg-orange-50' : 'bg-blue-50'}`}>
                  {n.important ? <AlertCircle size={18} className="text-orange-500" /> : <Bell size={18} className="text-blue-600" />}
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <h4 className="font-bold text-gray-900">{n.title}</h4>
                    {n.important && <span className="text-xs bg-orange-100 text-orange-600 font-semibold px-2 py-0.5 rounded-full">Urgent</span>}
                  </div>
                  <p className="text-xs text-gray-400 mb-2">By {n.createdBy} · {n.date}</p>
                  <p className="text-sm text-gray-600 leading-relaxed">{n.content}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Complaint modal */}
      {showComplaintModal && (
        <Modal title="Raise New Complaint" onClose={() => setShowComplaintModal(false)}>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Subject *</label>
              <input value={complaintForm.title} onChange={e => setComplaintForm({ ...complaintForm, title: e.target.value })} className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20" placeholder="Brief title of the complaint" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
              <select value={complaintForm.category} onChange={e => setComplaintForm({ ...complaintForm, category: e.target.value as Complaint['category'] })} className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none bg-white">
                <option>Maintenance</option><option>Cleanliness</option><option>Food</option><option>Security</option><option>Other</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Description *</label>
              <textarea value={complaintForm.description} onChange={e => setComplaintForm({ ...complaintForm, description: e.target.value })} rows={4} className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 resize-none" placeholder="Describe the issue in detail..." />
            </div>
            <div className="flex gap-3">
              <button onClick={() => setShowComplaintModal(false)} className="flex-1 px-4 py-2.5 border border-gray-200 rounded-xl text-sm font-medium">Cancel</button>
              <button onClick={submitComplaint} disabled={!complaintForm.title} className="flex-1 px-4 py-2.5 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-300 text-white rounded-xl text-sm font-medium">Submit Complaint</button>
            </div>
          </div>
        </Modal>
      )}
    </Layout>
  );
}
