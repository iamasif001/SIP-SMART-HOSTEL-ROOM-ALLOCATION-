import { Building2, BedDouble, Users, AlertCircle, IndianRupee, TrendingUp, CheckCircle, Clock } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line, Legend } from 'recharts';
import Layout from '../../components/Layout';
import StatCard from '../../components/StatCard';
import { useApp } from '../../store/AppContext';

export default function AdminDashboard() {
  const { state, navigate } = useApp();

  const totalRooms = state.rooms.length;
  const occupiedRooms = state.rooms.filter(r => r.status === 'Full').length;
  const availableRooms = state.rooms.filter(r => r.status === 'Available').length;
  const activeStudents = state.students.filter(s => s.status === 'Active').length;
  const pendingComplaints = state.complaints.filter(c => c.status === 'Pending').length;
  const totalRevenue = state.payments.filter(p => p.status === 'Paid').reduce((sum, p) => sum + p.amount, 0);
  const activeAllocations = state.allocations.filter(a => a.status === 'Active').length;
  const totalBeds = state.rooms.reduce((s, r) => s + r.capacity, 0);
  const occupiedBeds = state.rooms.reduce((s, r) => s + r.occupied, 0);
  const occupancyPct = Math.round((occupiedBeds / totalBeds) * 100);

  const occupancyByHostel = state.hostels.map(h => {
    const hostelRooms = state.rooms.filter(r => r.hostelId === h.id);
    const beds = hostelRooms.reduce((s, r) => s + r.capacity, 0);
    const occ = hostelRooms.reduce((s, r) => s + r.occupied, 0);
    return { name: h.name.replace(' Hostel', ''), occupancy: beds > 0 ? Math.round((occ / beds) * 100) : 0, total: beds, occupied: occ };
  });

  const genderData = [
    { name: 'Male', value: state.students.filter(s => s.gender === 'Male').length },
    { name: 'Female', value: state.students.filter(s => s.gender === 'Female').length },
  ];

  const courseData = ['BCA', 'BBA', 'B.Com', 'B.Sc IT', 'MBA'].map(c => ({
    name: c,
    students: state.students.filter(s => s.course === c).length,
  }));

  const paymentData = [
    { month: 'Apr', paid: 45000, pending: 12000 },
    { month: 'May', paid: 52000, pending: 8000 },
    { month: 'Jun', paid: 48000, pending: 15000 },
    { month: 'Jul', paid: totalRevenue, pending: state.payments.filter(p => p.status === 'Pending').reduce((s, p) => s + p.amount, 0) },
  ];

  const COLORS = ['#2563eb', '#ec4899', '#10b981', '#f59e0b', '#8b5cf6'];

  const recentAllocations = state.allocations.filter(a => a.status === 'Active').slice(0, 5);

  return (
    <Layout title="Admin Dashboard" subtitle="Overview of hostel management system">
      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard title="Total Students" value={activeStudents} subtitle={`${state.students.length} registered`} icon={<Users size={22} />} color="blue" trend={{ value: '12 this month', up: true }} />
        <StatCard title="Total Rooms" value={totalRooms} subtitle={`${totalBeds} total beds`} icon={<BedDouble size={22} />} color="indigo" />
        <StatCard title="Available Rooms" value={availableRooms} subtitle={`${occupiedRooms} full rooms`} icon={<Building2 size={22} />} color="green" />
        <StatCard title="Pending Complaints" value={pendingComplaints} subtitle={`${state.complaints.filter(c => c.status === 'In Progress').length} in progress`} icon={<AlertCircle size={22} />} color="orange" />
        <StatCard title="Revenue Collected" value={`₹${(totalRevenue / 1000).toFixed(0)}K`} subtitle="This month" icon={<IndianRupee size={22} />} color="green" trend={{ value: '8% vs last month', up: true }} />
        <StatCard title="Occupancy Rate" value={`${occupancyPct}%`} subtitle={`${occupiedBeds}/${totalBeds} beds`} icon={<TrendingUp size={22} />} color="blue" />
        <StatCard title="Active Allocations" value={activeAllocations} subtitle={`${state.allocations.filter(a => a.status === 'Checked Out').length} checked out`} icon={<CheckCircle size={22} />} color="teal" />
        <StatCard title="Total Hostels" value={state.hostels.filter(h => h.status === 'Active').length} subtitle="All operational" icon={<Building2 size={22} />} color="purple" />
      </div>

      {/* Charts row 1 */}
      <div className="grid lg:grid-cols-3 gap-5 mb-5">
        {/* Occupancy by hostel */}
        <div className="lg:col-span-2 bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
          <h3 className="font-semibold text-gray-900 mb-4">Occupancy by Hostel (%)</h3>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={occupancyByHostel} barSize={28}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="name" tick={{ fontSize: 11 }} />
              <YAxis tick={{ fontSize: 11 }} domain={[0, 100]} unit="%" />
              <Tooltip formatter={(v) => [`${v}%`, 'Occupancy']} />
              <Bar dataKey="occupancy" fill="#2563eb" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Gender distribution */}
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
          <h3 className="font-semibold text-gray-900 mb-4">Student Gender Split</h3>
          <ResponsiveContainer width="100%" height={160}>
            <PieChart>
              <Pie data={genderData} cx="50%" cy="50%" innerRadius={50} outerRadius={75} dataKey="value" paddingAngle={3}>
                {genderData.map((_, i) => <Cell key={i} fill={COLORS[i]} />)}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
          <div className="flex justify-center gap-5 mt-2">
            {genderData.map((g, i) => (
              <div key={g.name} className="flex items-center gap-1.5 text-sm">
                <div className="w-3 h-3 rounded-full" style={{ background: COLORS[i] }} />
                <span className="text-gray-600">{g.name}: <strong>{g.value}</strong></span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Charts row 2 */}
      <div className="grid lg:grid-cols-3 gap-5 mb-6">
        {/* Payment trend */}
        <div className="lg:col-span-2 bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
          <h3 className="font-semibold text-gray-900 mb-4">Payment Trend (₹)</h3>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={paymentData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="month" tick={{ fontSize: 11 }} />
              <YAxis tick={{ fontSize: 11 }} />
              <Tooltip formatter={(v) => [`₹${Number(v).toLocaleString()}`, '']} />
              <Legend />
              <Line type="monotone" dataKey="paid" stroke="#10b981" strokeWidth={2} dot={{ fill: '#10b981', r: 4 }} name="Paid" />
              <Line type="monotone" dataKey="pending" stroke="#f59e0b" strokeWidth={2} dot={{ fill: '#f59e0b', r: 4 }} name="Pending" />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Course distribution */}
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
          <h3 className="font-semibold text-gray-900 mb-4">Students by Course</h3>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={courseData} layout="vertical" barSize={14}>
              <XAxis type="number" tick={{ fontSize: 10 }} />
              <YAxis type="category" dataKey="name" tick={{ fontSize: 11 }} width={55} />
              <Tooltip />
              <Bar dataKey="students" fill="#6366f1" radius={[0, 6, 6, 0]}>
                {courseData.map((_, i) => <Cell key={i} fill={COLORS[i]} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Bottom row */}
      <div className="grid lg:grid-cols-2 gap-5">
        {/* Recent Allocations */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100">
          <div className="flex items-center justify-between px-5 py-4 border-b border-gray-50">
            <h3 className="font-semibold text-gray-900">Recent Allocations</h3>
            <button onClick={() => navigate('allocation-management')} className="text-xs text-blue-600 hover:text-blue-700 font-medium">View All →</button>
          </div>
          <div className="divide-y divide-gray-50">
            {recentAllocations.map(a => (
              <div key={a.id} className="flex items-center justify-between px-5 py-3.5">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-blue-50 rounded-full flex items-center justify-center text-blue-600 text-xs font-bold">{a.studentName.charAt(0)}</div>
                  <div>
                    <p className="text-sm font-medium text-gray-900">{a.studentName}</p>
                    <p className="text-xs text-gray-400">{a.hostelName} · Room {a.roomNumber}</p>
                  </div>
                </div>
                <div className="text-right">
                  <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-green-50 text-green-700">Active</span>
                  <p className="text-xs text-gray-400 mt-0.5">{a.allocationDate}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions + Complaints */}
        <div className="space-y-4">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
            <h3 className="font-semibold text-gray-900 mb-3">Quick Actions</h3>
            <div className="grid grid-cols-2 gap-2">
              {[
                { label: 'Add Student', page: 'student-management', color: 'bg-blue-50 text-blue-700 hover:bg-blue-100' },
                { label: 'Add Room', page: 'room-management', color: 'bg-indigo-50 text-indigo-700 hover:bg-indigo-100' },
                { label: 'Smart Allocate', page: 'allocation-management', color: 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100' },
                { label: 'Post Notice', page: 'notice-management', color: 'bg-amber-50 text-amber-700 hover:bg-amber-100' },
                { label: 'View Reports', page: 'reports', color: 'bg-purple-50 text-purple-700 hover:bg-purple-100' },
                { label: 'Manage Payments', page: 'payment-management', color: 'bg-teal-50 text-teal-700 hover:bg-teal-100' },
              ].map(q => (
                <button key={q.label} onClick={() => navigate(q.page)} className={`${q.color} text-sm font-medium py-2.5 px-3 rounded-xl transition-colors text-left`}>{q.label}</button>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-sm border border-gray-100">
            <div className="flex items-center justify-between px-5 py-4 border-b border-gray-50">
              <h3 className="font-semibold text-gray-900">Recent Complaints</h3>
              <button onClick={() => navigate('complaint-management')} className="text-xs text-blue-600 font-medium">View All →</button>
            </div>
            {state.complaints.slice(0, 3).map(c => (
              <div key={c.id} className="flex items-center justify-between px-5 py-3 border-b border-gray-50 last:border-0">
                <div>
                  <p className="text-sm font-medium text-gray-900 truncate max-w-[200px]">{c.title}</p>
                  <p className="text-xs text-gray-400">{c.studentName}</p>
                </div>
                <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${c.status === 'Pending' ? 'bg-orange-50 text-orange-600' : c.status === 'In Progress' ? 'bg-blue-50 text-blue-600' : 'bg-green-50 text-green-600'}`}>
                  {c.status === 'In Progress' ? <Clock size={10} className="inline mr-0.5" /> : null}{c.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Layout>
  );
}
