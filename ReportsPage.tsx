import { Download, BarChart3, Users, BedDouble, MessageSquare, IndianRupee } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';
import Layout from '../../components/Layout';
import { useApp } from '../../store/AppContext';

const COLORS = ['#2563eb', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'];

export default function ReportsPage() {
  const { state } = useApp();

  const hostelOccupancy = state.hostels.map(h => {
    const rooms = state.rooms.filter(r => r.hostelId === h.id);
    const beds = rooms.reduce((s, r) => s + r.capacity, 0);
    const occ = rooms.reduce((s, r) => s + r.occupied, 0);
    return { name: h.name.replace(' Hostel', '').replace(' Boys', '').replace(' Girls', ''), beds, occupied: occ, available: beds - occ, rate: beds > 0 ? Math.round((occ / beds) * 100) : 0 };
  });

  const courseDistribution = ['BCA', 'BBA', 'B.Com', 'B.Sc IT', 'MBA'].map(c => ({
    name: c, count: state.students.filter(s => s.course === c).length,
  }));

  const semesterData = [1, 2, 3, 4, 5, 6].map(s => ({
    sem: `Sem ${s}`, students: state.students.filter(st => st.semester === s).length,
  }));

  const complaintData = ['Maintenance', 'Cleanliness', 'Food', 'Security', 'Other'].map(c => ({
    name: c, value: state.complaints.filter(comp => comp.category === c).length,
  })).filter(d => d.value > 0);

  const paymentSummary = ['Hostel Fee', 'Mess Fee', 'Security Deposit', 'Maintenance'].map(t => ({
    type: t,
    paid: state.payments.filter(p => p.type === t && p.status === 'Paid').reduce((s, p) => s + p.amount, 0),
    pending: state.payments.filter(p => p.type === t && p.status === 'Pending').reduce((s, p) => s + p.amount, 0),
  }));

  const exportReport = (type: string) => {
    let data = '';
    if (type === 'students') {
      data = ['Name,ID,Gender,Course,Semester,Status,Allocation', ...state.students.map(s => {
        const alloc = state.allocations.find(a => a.studentId === s.id && a.status === 'Active');
        return `${s.name},${s.studentId},${s.gender},${s.course},${s.semester},${s.status},${alloc ? alloc.roomNumber + ' - ' + alloc.hostelName : 'Not Allocated'}`;
      })].join('\n');
    } else if (type === 'rooms') {
      data = ['Room No,Hostel,Floor,Type,Capacity,Occupied,Available,Status', ...state.rooms.map(r => {
        const h = state.hostels.find(h => h.id === r.hostelId);
        return `${r.roomNumber},${h?.name ?? ''},${r.floor},${r.type},${r.capacity},${r.occupied},${r.capacity - r.occupied},${r.status}`;
      })].join('\n');
    } else if (type === 'allocations') {
      data = ['Student,Gender,Hostel,Room,Date,Status', ...state.allocations.map(a => `${a.studentName},${a.studentGender},${a.hostelName},${a.roomNumber},${a.allocationDate},${a.status}`)].join('\n');
    } else if (type === 'payments') {
      data = ['Receipt,Student,Type,Amount,Status,Date', ...state.payments.map(p => `${p.receiptNumber},${p.studentName},${p.type},${p.amount},${p.status},${p.date || p.dueDate}`)].join('\n');
    } else if (type === 'complaints') {
      data = ['Student,Title,Category,Status,Date', ...state.complaints.map(c => `${c.studentName},"${c.title}",${c.category},${c.status},${c.date}`)].join('\n');
    }
    const blob = new Blob([data], { type: 'text/csv' });
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = `${type}_report.csv`; a.click();
  };

  return (
    <Layout title="Reports & Analytics" subtitle="Comprehensive hostel management reports">
      {/* Summary */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3 mb-6">
        {[
          { label: 'Students', value: state.students.length, icon: <Users size={16} />, color: 'bg-blue-50 text-blue-700' },
          { label: 'Rooms', value: state.rooms.length, icon: <BedDouble size={16} />, color: 'bg-indigo-50 text-indigo-700' },
          { label: 'Allocations', value: state.allocations.filter(a => a.status === 'Active').length, icon: <BarChart3 size={16} />, color: 'bg-emerald-50 text-emerald-700' },
          { label: 'Complaints', value: state.complaints.length, icon: <MessageSquare size={16} />, color: 'bg-orange-50 text-orange-700' },
          { label: 'Revenue', value: `₹${(state.payments.filter(p => p.status === 'Paid').reduce((s, p) => s + p.amount, 0) / 1000).toFixed(0)}K`, icon: <IndianRupee size={16} />, color: 'bg-teal-50 text-teal-700' },
        ].map(s => (
          <div key={s.label} className={`${s.color} rounded-xl px-4 py-3`}>
            <div className="flex items-center gap-1.5 mb-1 opacity-70">{s.icon}<span className="text-xs font-medium">{s.label}</span></div>
            <p className="text-2xl font-bold">{s.value}</p>
          </div>
        ))}
      </div>

      {/* Export buttons */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 mb-5">
        <h3 className="font-semibold text-gray-900 mb-3 text-sm">Export Reports as CSV</h3>
        <div className="flex flex-wrap gap-2">
          {[
            { label: 'Student Report', key: 'students' },
            { label: 'Room Report', key: 'rooms' },
            { label: 'Allocation Report', key: 'allocations' },
            { label: 'Payment Report', key: 'payments' },
            { label: 'Complaint Report', key: 'complaints' },
          ].map(r => (
            <button key={r.key} onClick={() => exportReport(r.key)} className="flex items-center gap-1.5 text-sm border border-gray-200 text-gray-700 hover:bg-blue-50 hover:border-blue-300 hover:text-blue-700 px-4 py-2 rounded-xl transition-all font-medium">
              <Download size={14} /> {r.label}
            </button>
          ))}
        </div>
      </div>

      {/* Charts grid */}
      <div className="grid lg:grid-cols-2 gap-5 mb-5">
        {/* Hostel occupancy */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
          <h3 className="font-semibold text-gray-900 mb-4">Hostel Occupancy (Beds)</h3>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={hostelOccupancy} barSize={18}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="name" tick={{ fontSize: 10 }} />
              <YAxis tick={{ fontSize: 10 }} />
              <Tooltip />
              <Legend />
              <Bar dataKey="occupied" fill="#2563eb" name="Occupied" radius={[4, 4, 0, 0]} />
              <Bar dataKey="available" fill="#d1fae5" name="Available" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Course distribution */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
          <h3 className="font-semibold text-gray-900 mb-4">Students by Course</h3>
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie data={courseDistribution} cx="50%" cy="50%" outerRadius={80} dataKey="count" nameKey="name">
                {courseDistribution.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Semester distribution */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
          <h3 className="font-semibold text-gray-900 mb-4">Students by Semester</h3>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={semesterData} barSize={24}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="sem" tick={{ fontSize: 11 }} />
              <YAxis tick={{ fontSize: 10 }} />
              <Tooltip />
              <Bar dataKey="students" fill="#6366f1" radius={[6, 6, 0, 0]}>
                {semesterData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Complaint categories */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
          <h3 className="font-semibold text-gray-900 mb-4">Complaints by Category</h3>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie data={complaintData} cx="50%" cy="50%" innerRadius={50} outerRadius={80} dataKey="value" nameKey="name" paddingAngle={3}>
                {complaintData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Payment breakdown table */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100">
        <div className="px-5 py-4 border-b border-gray-100">
          <h3 className="font-semibold text-gray-900">Payment Summary by Fee Type</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50">
                <th className="px-5 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Fee Type</th>
                <th className="px-5 py-3 text-right text-xs font-semibold text-gray-500 uppercase">Paid (₹)</th>
                <th className="px-5 py-3 text-right text-xs font-semibold text-gray-500 uppercase">Pending (₹)</th>
                <th className="px-5 py-3 text-right text-xs font-semibold text-gray-500 uppercase">Total (₹)</th>
                <th className="px-5 py-3 text-right text-xs font-semibold text-gray-500 uppercase">Collection %</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {paymentSummary.map(p => {
                const total = p.paid + p.pending;
                const pct = total > 0 ? Math.round((p.paid / total) * 100) : 0;
                return (
                  <tr key={p.type} className="hover:bg-gray-50/50">
                    <td className="px-5 py-3.5 text-sm font-medium text-gray-900">{p.type}</td>
                    <td className="px-5 py-3.5 text-sm text-right text-emerald-700 font-semibold">₹{p.paid.toLocaleString()}</td>
                    <td className="px-5 py-3.5 text-sm text-right text-orange-600 font-semibold">₹{p.pending.toLocaleString()}</td>
                    <td className="px-5 py-3.5 text-sm text-right text-gray-900 font-semibold">₹{total.toLocaleString()}</td>
                    <td className="px-5 py-3.5 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <div className="w-20 bg-gray-100 rounded-full h-1.5">
                          <div className="bg-emerald-500 h-1.5 rounded-full" style={{ width: `${pct}%` }} />
                        </div>
                        <span className="text-xs font-semibold text-gray-700 w-8 text-right">{pct}%</span>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </Layout>
  );
}
