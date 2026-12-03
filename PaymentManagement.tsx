import { useState } from 'react';
import { Plus, Search, Filter, Download, CheckCircle, IndianRupee } from 'lucide-react';
import Layout from '../../components/Layout';
import Modal from '../../components/Modal';
import { useApp } from '../../store/AppContext';
import type { Payment } from '../../types';

export default function PaymentManagement() {
  const { state, dispatch } = useApp();
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState('');
  const [filterType, setFilterType] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [receiptModal, setReceiptModal] = useState<Payment | null>(null);
  const currentMonth = new Date().toLocaleString('en-IN', { month: 'long', year: 'numeric' });
  const defaultForm = { studentId: '', amount: 12000, type: 'Hostel Fee' as Payment['type'], dueDate: new Date().toISOString().split('T')[0], month: currentMonth, status: 'Pending' as Payment['status'] };
  const [form, setForm] = useState(defaultForm);

  const filtered = state.payments.filter(p => {
    const q = search.toLowerCase();
    return (p.studentName.toLowerCase().includes(q) || p.receiptNumber.toLowerCase().includes(q)) && (!filterStatus || p.status === filterStatus) && (!filterType || p.type === filterType);
  });

  const totalPaid = state.payments.filter(p => p.status === 'Paid').reduce((s, p) => s + p.amount, 0);
  const totalPending = state.payments.filter(p => p.status === 'Pending').reduce((s, p) => s + p.amount, 0);

  const markPaid = (p: Payment) => {
    dispatch({ type: 'UPDATE_PAYMENT', payload: { ...p, status: 'Paid', date: new Date().toISOString().split('T')[0] } });
  };

  const handleAdd = () => {
    const student = state.students.find(s => s.id === form.studentId);
    if (!student) return;
    dispatch({
      type: 'ADD_PAYMENT',
      payload: { id: `p${Date.now()}`, studentId: form.studentId, studentName: student.name, amount: form.amount, type: form.type, status: form.status, date: form.status === 'Paid' ? new Date().toISOString().split('T')[0] : '', dueDate: form.dueDate, receiptNumber: `RCP${Date.now()}`, month: form.month },
    });
    setShowModal(false);
  };

  const exportCSV = () => {
    const rows = ['Student,Type,Amount,Status,Date,Receipt', ...filtered.map(p => `${p.studentName},${p.type},${p.amount},${p.status},${p.date || p.dueDate},${p.receiptNumber}`)];
    const blob = new Blob([rows.join('\n')], { type: 'text/csv' });
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'payments.csv'; a.click();
  };

  return (
    <Layout title="Payment Management" subtitle="Track hostel fees and generate receipts">
      {/* Summary */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-5">
        <div className="bg-emerald-50 rounded-xl px-4 py-3">
          <p className="text-2xl font-bold text-emerald-700">₹{(totalPaid / 1000).toFixed(0)}K</p>
          <p className="text-xs font-medium text-emerald-600">Total Collected</p>
        </div>
        <div className="bg-orange-50 rounded-xl px-4 py-3">
          <p className="text-2xl font-bold text-orange-600">₹{(totalPending / 1000).toFixed(0)}K</p>
          <p className="text-xs font-medium text-orange-500">Total Pending</p>
        </div>
        <div className="bg-blue-50 rounded-xl px-4 py-3">
          <p className="text-2xl font-bold text-blue-700">{state.payments.filter(p => p.status === 'Paid').length}</p>
          <p className="text-xs font-medium text-blue-600">Payments Received</p>
        </div>
        <div className="bg-red-50 rounded-xl px-4 py-3">
          <p className="text-2xl font-bold text-red-600">{state.payments.filter(p => p.status === 'Pending').length}</p>
          <p className="text-xs font-medium text-red-500">Payments Pending</p>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100">
        <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-4 border-b border-gray-100">
          <div className="flex items-center gap-2 flex-wrap">
            <div className="relative">
              <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search student, receipt..." className="pl-9 pr-4 py-2 text-sm border border-gray-200 rounded-xl bg-gray-50 focus:outline-none w-52" />
            </div>
            <Filter size={14} className="text-gray-400" />
            <select value={filterStatus} onChange={e => setFilterStatus(e.target.value)} className="text-sm border border-gray-200 rounded-xl px-3 py-2 bg-gray-50 focus:outline-none">
              <option value="">All Status</option><option>Paid</option><option>Pending</option>
            </select>
            <select value={filterType} onChange={e => setFilterType(e.target.value)} className="text-sm border border-gray-200 rounded-xl px-3 py-2 bg-gray-50 focus:outline-none">
              <option value="">All Types</option><option>Hostel Fee</option><option>Mess Fee</option><option>Security Deposit</option><option>Maintenance</option>
            </select>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={exportCSV} className="flex items-center gap-1.5 text-sm text-gray-600 border border-gray-200 px-3 py-2 rounded-xl hover:bg-gray-50">
              <Download size={14} /> Export CSV
            </button>
            <button onClick={() => { setForm(defaultForm); setShowModal(true); }} className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold px-4 py-2.5 rounded-xl">
              <Plus size={16} /> Add Payment
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50 text-left">
                {['Receipt No.', 'Student', 'Type', 'Month', 'Amount', 'Due Date', 'Status', 'Actions'].map(h => (
                  <th key={h} className="px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filtered.map(p => (
                <tr key={p.id} className="hover:bg-gray-50/50">
                  <td className="px-4 py-3.5">
                    <button onClick={() => setReceiptModal(p)} className="text-xs font-mono text-blue-600 hover:text-blue-700">{p.receiptNumber}</button>
                  </td>
                  <td className="px-4 py-3.5">
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 bg-blue-50 rounded-full flex items-center justify-center text-blue-600 text-xs font-bold">{p.studentName.charAt(0)}</div>
                      <span className="text-sm font-medium text-gray-900">{p.studentName}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3.5">
                    <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${p.type === 'Hostel Fee' ? 'bg-blue-50 text-blue-700' : p.type === 'Mess Fee' ? 'bg-teal-50 text-teal-700' : p.type === 'Security Deposit' ? 'bg-purple-50 text-purple-700' : 'bg-orange-50 text-orange-700'}`}>{p.type}</span>
                  </td>
                  <td className="px-4 py-3.5 text-sm text-gray-600">{p.month}</td>
                  <td className="px-4 py-3.5">
                    <div className="flex items-center gap-1 text-sm font-semibold text-gray-900">
                      <IndianRupee size={13} />{p.amount.toLocaleString()}
                    </div>
                  </td>
                  <td className="px-4 py-3.5 text-sm text-gray-600">{p.dueDate}</td>
                  <td className="px-4 py-3.5">
                    <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${p.status === 'Paid' ? 'bg-green-100 text-green-700' : 'bg-orange-100 text-orange-600'}`}>{p.status}</span>
                  </td>
                  <td className="px-4 py-3.5">
                    {p.status === 'Pending' ? (
                      <button onClick={() => markPaid(p)} className="flex items-center gap-1 text-xs text-emerald-600 hover:text-emerald-700 bg-emerald-50 hover:bg-emerald-100 px-3 py-1.5 rounded-lg font-medium transition-colors">
                        <CheckCircle size={12} /> Mark Paid
                      </button>
                    ) : (
                      <button onClick={() => setReceiptModal(p)} className="text-xs text-blue-600 hover:text-blue-700 bg-blue-50 px-3 py-1.5 rounded-lg font-medium">Receipt</button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Payment Modal */}
      {showModal && (
        <Modal title="Record Payment" onClose={() => setShowModal(false)}>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Student *</label>
              <select value={form.studentId} onChange={e => setForm({ ...form, studentId: e.target.value })} className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none bg-white">
                <option value="">-- Select Student --</option>
                {state.students.filter(s => s.status === 'Active').map(s => <option key={s.id} value={s.id}>{s.name} ({s.studentId})</option>)}
              </select>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Fee Type</label>
                <select value={form.type} onChange={e => setForm({ ...form, type: e.target.value as Payment['type'] })} className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none bg-white">
                  <option>Hostel Fee</option><option>Mess Fee</option><option>Security Deposit</option><option>Maintenance</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Amount (₹)</label>
                <input type="number" value={form.amount} onChange={e => setForm({ ...form, amount: +e.target.value })} className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Month</label>
                <input value={form.month} onChange={e => setForm({ ...form, month: e.target.value })} className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none" placeholder="August 2024" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Due Date</label>
                <input type="date" value={form.dueDate} onChange={e => setForm({ ...form, dueDate: e.target.value })} className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                <select value={form.status} onChange={e => setForm({ ...form, status: e.target.value as Payment['status'] })} className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none bg-white">
                  <option>Pending</option><option>Paid</option>
                </select>
              </div>
            </div>
            <div className="flex gap-3 pt-1">
              <button onClick={() => setShowModal(false)} className="flex-1 px-4 py-2.5 border border-gray-200 rounded-xl text-sm font-medium">Cancel</button>
              <button onClick={handleAdd} disabled={!form.studentId} className="flex-1 px-4 py-2.5 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-300 text-white rounded-xl text-sm font-medium">Record Payment</button>
            </div>
          </div>
        </Modal>
      )}

      {/* Receipt Modal */}
      {receiptModal && (
        <Modal title="Payment Receipt" onClose={() => setReceiptModal(null)} size="sm">
          <div className="text-center">
            <div className="w-14 h-14 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-3"><IndianRupee size={24} className="text-green-600" /></div>
            <div className="border-2 border-dashed border-gray-200 rounded-2xl p-5 text-left">
              <div className="flex justify-between items-center mb-4">
                <div>
                  <p className="font-bold text-gray-900">Smart Hostel</p>
                  <p className="text-xs text-gray-400">Room Allocation System</p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-gray-400">Receipt</p>
                  <p className="font-mono text-sm font-bold text-blue-600">{receiptModal.receiptNumber}</p>
                </div>
              </div>
              {[
                { label: 'Student', value: receiptModal.studentName },
                { label: 'Fee Type', value: receiptModal.type },
                { label: 'Month', value: receiptModal.month },
                { label: 'Amount', value: `₹${receiptModal.amount.toLocaleString()}` },
                { label: 'Payment Date', value: receiptModal.date || receiptModal.dueDate },
                { label: 'Status', value: receiptModal.status },
              ].map(f => (
                <div key={f.label} className="flex justify-between py-1.5 border-b border-gray-50 text-sm">
                  <span className="text-gray-500">{f.label}</span>
                  <span className={`font-medium ${f.label === 'Status' ? (receiptModal.status === 'Paid' ? 'text-green-600' : 'text-orange-600') : 'text-gray-900'}`}>{f.value}</span>
                </div>
              ))}
            </div>
            {receiptModal.status === 'Paid' && (
              <div className="flex items-center justify-center gap-2 mt-4 text-green-600 text-sm font-semibold">
                <CheckCircle size={16} /> Payment Confirmed
              </div>
            )}
          </div>
        </Modal>
      )}
    </Layout>
  );
}
