import { useState } from 'react';
import { Zap, LogOut, Search, Filter, CheckCircle, AlertCircle, BedDouble } from 'lucide-react';
import Layout from '../../components/Layout';
import Modal from '../../components/Modal';
import { useApp } from '../../store/AppContext';

export default function AllocationManagement() {
  const { state, dispatch, smartAllocate } = useApp();
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState('Active');
  const [filterHostel, setFilterHostel] = useState('');
  const [showAllocModal, setShowAllocModal] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState('');
  const [allocResult, setAllocResult] = useState<{ success: boolean; message: string } | null>(null);
  const [checkoutId, setCheckoutId] = useState<string | null>(null);
  const [toast, setToast] = useState<{ success: boolean; msg: string } | null>(null);

  const showToast = (success: boolean, msg: string) => {
    setToast({ success, msg });
    setTimeout(() => setToast(null), 4000);
  };

  const filtered = state.allocations.filter(a => {
    const q = search.toLowerCase();
    const matchSearch = a.studentName.toLowerCase().includes(q) || a.roomNumber.toLowerCase().includes(q) || a.hostelName.toLowerCase().includes(q);
    return matchSearch && (!filterStatus || a.status === filterStatus) && (!filterHostel || a.hostelId === filterHostel);
  });

  const unallocatedStudents = state.students.filter(s => s.status === 'Active' && !state.allocations.find(a => a.studentId === s.id && a.status === 'Active'));

  const handleSmartAllocate = () => {
    if (!selectedStudent) return;
    const result = smartAllocate(selectedStudent);
    setAllocResult(result);
    if (result.success) {
      setShowAllocModal(false);
      setAllocResult(null);
      setSelectedStudent('');
      showToast(true, result.message);
    }
  };

  const handleAllocateAll = () => {
    let success = 0;
    let failed = 0;
    unallocatedStudents.forEach(s => {
      const r = smartAllocate(s.id);
      if (r.success) success++; else failed++;
    });
    showToast(true, `Bulk allocation complete: ${success} allocated, ${failed} failed.`);
  };

  const handleCheckout = () => {
    const alloc = state.allocations.find(a => a.id === checkoutId);
    if (alloc) {
      dispatch({ type: 'CHECKOUT', payload: { allocationId: alloc.id, roomId: alloc.roomId } });
      showToast(true, `${alloc.studentName} checked out from Room ${alloc.roomNumber}.`);
    }
    setCheckoutId(null);
  };

  return (
    <Layout title="Room Allocation" subtitle="Smart automatic room assignment system">
      {/* Toast */}
      {toast && (
        <div className={`fixed top-5 right-5 z-50 flex items-center gap-3 px-5 py-3.5 rounded-2xl shadow-xl text-white text-sm font-medium ${toast.success ? 'bg-emerald-600' : 'bg-red-500'} fade-in`}>
          {toast.success ? <CheckCircle size={18} /> : <AlertCircle size={18} />}
          {toast.msg}
        </div>
      )}

      {/* Smart allocation panel */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-2xl p-6 mb-5 text-white">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <Zap size={20} className="text-yellow-300" />
              <h2 className="text-xl font-bold">Smart Room Allocation</h2>
            </div>
            <p className="text-blue-100 text-sm max-w-lg">Automatically assigns rooms based on student gender, room availability, and occupancy optimization. Prevents duplicate allocations and ensures gender-appropriate assignment.</p>
          </div>
          <div className="flex flex-col gap-2 flex-shrink-0">
            <div className="text-right mb-1">
              <span className="text-blue-200 text-sm">{unallocatedStudents.length} students</span>
              <span className="text-blue-100 text-xs ml-1">unallocated</span>
            </div>
            <button onClick={() => { setAllocResult(null); setShowAllocModal(true); }} className="bg-white text-blue-700 font-semibold px-5 py-2.5 rounded-xl hover:bg-blue-50 transition-colors text-sm flex items-center gap-2">
              <Zap size={16} /> Allocate Single Student
            </button>
            <button onClick={handleAllocateAll} disabled={unallocatedStudents.length === 0} className="bg-blue-500/40 hover:bg-blue-500/60 disabled:opacity-50 text-white font-semibold px-5 py-2.5 rounded-xl transition-colors text-sm border border-white/20">
              Bulk Auto-Allocate All ({unallocatedStudents.length})
            </button>
          </div>
        </div>

        {/* Allocation rules */}
        <div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-3">
          {[
            { rule: 'Gender-Based', desc: 'Boys → Boys Hostel, Girls → Girls Hostel' },
            { rule: 'No Overcapacity', desc: 'Never exceeds room capacity' },
            { rule: 'Optimal Fill', desc: 'Prefers least occupied rooms first' },
            { rule: 'No Duplicates', desc: 'Prevents double allocation' },
          ].map(r => (
            <div key={r.rule} className="bg-white/10 rounded-xl p-3 border border-white/20">
              <div className="flex items-center gap-1.5 mb-1">
                <CheckCircle size={13} className="text-green-300" />
                <span className="text-xs font-semibold text-white">{r.rule}</span>
              </div>
              <p className="text-xs text-blue-200">{r.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100">
        <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-4 border-b border-gray-100">
          <div className="flex items-center gap-2 flex-wrap">
            <div className="relative">
              <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search allocations..." className="pl-9 pr-4 py-2 text-sm border border-gray-200 rounded-xl bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500/20 w-52" />
            </div>
            <Filter size={14} className="text-gray-400" />
            <select value={filterStatus} onChange={e => setFilterStatus(e.target.value)} className="text-sm border border-gray-200 rounded-xl px-3 py-2 bg-gray-50 focus:outline-none">
              <option value="">All</option><option value="Active">Active</option><option value="Checked Out">Checked Out</option>
            </select>
            <select value={filterHostel} onChange={e => setFilterHostel(e.target.value)} className="text-sm border border-gray-200 rounded-xl px-3 py-2 bg-gray-50 focus:outline-none">
              <option value="">All Hostels</option>
              {state.hostels.map(h => <option key={h.id} value={h.id}>{h.name}</option>)}
            </select>
          </div>
          <span className="text-sm text-gray-400">{filtered.length} records</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50 text-left">
                {['Student', 'Gender', 'Hostel', 'Room', 'Allocated On', 'Checkout', 'Status', 'Actions'].map(h => (
                  <th key={h} className="px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filtered.map(a => (
                <tr key={a.id} className="hover:bg-gray-50/50 transition-colors">
                  <td className="px-4 py-3.5">
                    <div className="flex items-center gap-2.5">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0 ${a.studentGender === 'Male' ? 'bg-blue-500' : 'bg-pink-500'}`}>{a.studentName.charAt(0)}</div>
                      <span className="text-sm font-medium text-gray-900">{a.studentName}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3.5"><span className={`text-xs px-2 py-0.5 rounded-full font-medium ${a.studentGender === 'Male' ? 'bg-blue-50 text-blue-700' : 'bg-pink-50 text-pink-700'}`}>{a.studentGender}</span></td>
                  <td className="px-4 py-3.5 text-sm text-gray-600 max-w-[150px] truncate">{a.hostelName}</td>
                  <td className="px-4 py-3.5">
                    <div className="flex items-center gap-1.5">
                      <BedDouble size={13} className="text-gray-400" />
                      <span className="text-sm font-semibold text-gray-900">{a.roomNumber}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3.5 text-sm text-gray-600">{a.allocationDate}</td>
                  <td className="px-4 py-3.5 text-sm text-gray-500">{a.checkoutDate ?? '—'}</td>
                  <td className="px-4 py-3.5">
                    <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${a.status === 'Active' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}>{a.status}</span>
                  </td>
                  <td className="px-4 py-3.5">
                    {a.status === 'Active' && (
                      <button onClick={() => setCheckoutId(a.id)} className="flex items-center gap-1 text-xs text-orange-600 hover:text-orange-700 bg-orange-50 hover:bg-orange-100 px-3 py-1.5 rounded-lg font-medium transition-colors">
                        <LogOut size={12} /> Checkout
                      </button>
                    )}
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && <tr><td colSpan={8} className="text-center text-gray-400 py-12">No allocations found</td></tr>}
            </tbody>
          </table>
        </div>
      </div>

      {/* Allocate modal */}
      {showAllocModal && (
        <Modal title="Smart Room Allocation" onClose={() => { setShowAllocModal(false); setAllocResult(null); }} size="md">
          <div className="space-y-4">
            <div className="bg-blue-50 rounded-xl p-4 border border-blue-100 text-sm text-blue-700">
              <p className="font-medium mb-1">How Smart Allocation Works:</p>
              <ol className="list-decimal list-inside space-y-0.5 text-xs text-blue-600">
                <li>Finds hostels matching student's gender</li>
                <li>Filters rooms with available beds</li>
                <li>Prioritizes least occupied rooms</li>
                <li>Creates allocation record and updates room</li>
              </ol>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Select Student *</label>
              <select value={selectedStudent} onChange={e => { setSelectedStudent(e.target.value); setAllocResult(null); }} className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 bg-white">
                <option value="">-- Choose an unallocated student --</option>
                {unallocatedStudents.map(s => (
                  <option key={s.id} value={s.id}>{s.name} ({s.gender} · {s.course} Sem {s.semester})</option>
                ))}
              </select>
              {unallocatedStudents.length === 0 && <p className="text-xs text-gray-400 mt-1">All active students are already allocated.</p>}
            </div>
            {allocResult && (
              <div className={`flex items-start gap-2.5 p-3.5 rounded-xl text-sm ${allocResult.success ? 'bg-green-50 text-green-700 border border-green-200' : 'bg-red-50 text-red-600 border border-red-200'}`}>
                {allocResult.success ? <CheckCircle size={18} className="flex-shrink-0 mt-0.5" /> : <AlertCircle size={18} className="flex-shrink-0 mt-0.5" />}
                {allocResult.message}
              </div>
            )}
            <div className="flex gap-3 pt-1">
              <button onClick={() => { setShowAllocModal(false); setAllocResult(null); }} className="flex-1 px-4 py-2.5 border border-gray-200 rounded-xl text-sm font-medium">Cancel</button>
              <button onClick={handleSmartAllocate} disabled={!selectedStudent} className="flex-1 px-4 py-2.5 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-300 text-white rounded-xl text-sm font-semibold flex items-center justify-center gap-2">
                <Zap size={15} /> Allocate Room
              </button>
            </div>
          </div>
        </Modal>
      )}

      {/* Checkout confirm */}
      {checkoutId && (
        <Modal title="Confirm Checkout" onClose={() => setCheckoutId(null)} size="sm">
          <div className="text-center py-2">
            <div className="w-14 h-14 bg-orange-50 rounded-full flex items-center justify-center mx-auto mb-4"><LogOut size={24} className="text-orange-500" /></div>
            <p className="text-gray-700 text-sm mb-5">This will check out the student and free their bed for new allocations.</p>
            <div className="flex gap-3">
              <button onClick={() => setCheckoutId(null)} className="flex-1 px-4 py-2.5 border border-gray-200 rounded-xl text-sm font-medium">Cancel</button>
              <button onClick={handleCheckout} className="flex-1 px-4 py-2.5 bg-orange-500 hover:bg-orange-600 text-white rounded-xl text-sm font-medium">Confirm Checkout</button>
            </div>
          </div>
        </Modal>
      )}
    </Layout>
  );
}
