import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  BarChart3,
  Building2,
  CheckCircle2,
  ClipboardCheck,
  CreditCard,
  Database,
  FileText,
  Gauge,
  PlayCircle,
  Search,
  Server,
  Settings,
  ShieldCheck,
  Users,
  Workflow,
} from 'lucide-react';
import { ResponsiveContainer, BarChart, Bar, CartesianGrid, XAxis, YAxis, Tooltip, LineChart, Line } from 'recharts';

// PayFlow AI mock data for frontend-only AP workflow demo.
const vendors = [
  { id: 'V001', name: 'NorthStar Office Supply' },
  { id: 'V002', name: 'CloudGrid Hosting' },
  { id: 'V003', name: 'Metro Logistics Group' },
  { id: 'V004', name: 'Peak Utilities' },
  { id: 'V005', name: 'Crescent Marketing' },
  { id: 'V006', name: 'Prime Industrial Parts' },
  { id: 'V007', name: 'Summit HR Services' },
  { id: 'V008', name: 'Harbor Travel Co' },
];

const users = ['Maya (AP Clerk)', 'Evan (Manager)', 'Priya (Controller)', 'Jordan (Admin)', 'Liam (Procurement)', 'Olivia (Finance Director)'];
const poList = [
  { po: 'PO-1048', vendorId: 'V001', amount: 4720 },
  { po: 'PO-1052', vendorId: 'V002', amount: 9800 },
  { po: 'PO-1063', vendorId: 'V003', amount: 15750 },
  { po: 'PO-1075', vendorId: 'V006', amount: 12890 },
  { po: 'PO-1081', vendorId: 'V004', amount: 6950 },
  { po: 'PO-1090', vendorId: 'V005', amount: 8250 },
];

const statuses = ['New', 'Pending Approval', 'Needs Review', 'Approved', 'Paid', 'Exception'];
const poStatuses = ['Matched', 'Mismatch', 'Pending'];
const steps = ['Invoice received', 'OCR/AI extraction', 'PO match', 'Approval routing', 'Payment queue'];

const badges = {
  New: 'bg-blue-100 text-blue-700',
  'Pending Approval': 'bg-amber-100 text-amber-700',
  'Needs Review': 'bg-orange-100 text-orange-700',
  Approved: 'bg-emerald-100 text-emerald-700',
  Paid: 'bg-green-100 text-green-700',
  Exception: 'bg-red-100 text-red-700',
  Matched: 'bg-emerald-100 text-emerald-700',
  Mismatch: 'bg-red-100 text-red-700',
  Pending: 'bg-slate-200 text-slate-700',
};

const invoices = Array.from({ length: 20 }, (_, i) => ({
  id: `INV-${1001 + i}`,
  vendorId: vendors[i % vendors.length].id,
  vendor: vendors[i % vendors.length].name,
  poNumber: poList[i % poList.length].po,
  amount: 1800 + i * 620,
  dueDate: `2026-0${(i % 5) + 5}-${String(((i * 3) % 28) + 1).padStart(2, '0')}`,
  status: statuses[i % statuses.length],
  poMatch: poStatuses[i % poStatuses.length],
  assignee: users[i % users.length],
}));

export default function App() {
  const [role, setRole] = useState('AP Clerk');
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All');
  const [selected, setSelected] = useState(invoices[0]);
  const [activeStep, setActiveStep] = useState(-1);

  const rows = useMemo(() => invoices.filter((x) => (`${x.id} ${x.vendor} ${x.poNumber}`.toLowerCase().includes(search.toLowerCase())) && (filter === 'All' || x.status === filter)), [search, filter]);
  const totalSpend = invoices.reduce((sum, x) => sum + x.amount, 0);

  const vendorSpend = vendors.map((v) => ({ name: v.name.split(' ')[0], spend: invoices.filter((x) => x.vendorId === v.id).reduce((sum, x) => sum + x.amount, 0) }));
  const monthly = [
    { month: 'Jan', spend: 52000 },
    { month: 'Feb', spend: 61000 },
    { month: 'Mar', spend: 57500 },
    { month: 'Apr', spend: 68000 },
    { month: 'May', spend: 70250 },
    { month: 'Jun', spend: 74800 },
  ];

  const runDemo = () => {
    let i = 0;
    setActiveStep(0);
    const timer = setInterval(() => {
      i += 1;
      setActiveStep(i);
      if (i >= steps.length - 1) clearInterval(timer);
    }, 800);
  };

  const infra = [
    ['On-prem deployment', Server],
    ['Hybrid deployment', Workflow],
    ['Local server', Building2],
    ['PostgreSQL', Database],
    ['OCR worker', FileText],
    ['AD/SSO', ShieldCheck],
    ['Backup system', Settings],
  ];

  return (
    <div className="min-h-screen bg-gray-100 flex">
      <aside className="hidden lg:block w-72 bg-slate-900 text-white p-6">
        <h1 className="text-2xl font-bold">PayFlow AI</h1>
        <p className="text-sm text-slate-300 mt-2">Local and hybrid AP automation for modern finance teams</p>
        <div className="mt-8 space-y-2 text-sm">
          {[
            ['Executive overview', Gauge],
            ['Invoice inbox', FileText],
            ['Approval workflow', Workflow],
            ['PO matching', ClipboardCheck],
            ['Vendor management', Building2],
            ['Reports dashboard', BarChart3],
            ['Infrastructure', Server],
          ].map(([label, Icon]) => (
            <div key={label} className="bg-slate-800 rounded-lg px-3 py-2 flex items-center gap-2 transition hover:bg-slate-700">
              <Icon size={15} /> {label}
            </div>
          ))}
        </div>
      </aside>

      <main className="flex-1 p-4 md:p-8 space-y-5">
        <header className="bg-white rounded-2xl shadow-sm p-5 flex flex-col md:flex-row justify-between gap-3">
          <div>
            <h2 className="text-2xl font-semibold">Executive overview</h2>
            <p className="text-gray-500">Accounts payable automation demo platform (frontend only, mock data).</p>
          </div>
          <div className="flex items-center gap-2">
            <Users size={16} />
            <select className="border rounded-lg px-2 py-1" value={role} onChange={(e) => setRole(e.target.value)}>
              {['AP Clerk', 'Manager', 'Controller', 'Admin'].map((r) => <option key={r}>{r}</option>)}
            </select>
          </div>
        </header>

        <section className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-5 gap-3">
          {[
            ['Open Invoices', invoices.filter((x) => x.status !== 'Paid').length, FileText],
            ['Pending Approvals', invoices.filter((x) => x.status === 'Pending Approval').length, ClipboardCheck],
            ['Exceptions', invoices.filter((x) => x.status === 'Exception').length, AlertTriangle],
            ['Paid Invoices', invoices.filter((x) => x.status === 'Paid').length, CheckCircle2],
            ['Total AP Spend', `$${totalSpend.toLocaleString()}`, CreditCard],
          ].map(([label, value, Icon]) => (
            <div key={label} className="bg-white rounded-2xl p-4 shadow-sm transition duration-300 hover:-translate-y-0.5 hover:shadow-md">
              <div className="flex justify-between text-sm text-gray-500"><span>{label}</span><Icon size={16} /></div>
              <div className="text-2xl font-bold mt-2">{value}</div>
            </div>
          ))}
        </section>

        <section className="grid grid-cols-1 xl:grid-cols-3 gap-4">
          <div className="xl:col-span-2 bg-white rounded-2xl p-4 shadow-sm">
            <h3 className="font-semibold mb-3">Invoice inbox table</h3>
            <div className="flex flex-col md:flex-row gap-2 mb-3">
              <div className="relative flex-1">
                <Search size={14} className="absolute left-2 top-2.5 text-gray-400" />
                <input className="w-full border rounded-lg pl-8 pr-2 py-2" placeholder="Search invoice/vendor/PO" value={search} onChange={(e) => setSearch(e.target.value)} />
              </div>
              <select className="border rounded-lg px-2 py-2" value={filter} onChange={(e) => setFilter(e.target.value)}>
                <option>All</option>
                {statuses.map((s) => <option key={s}>{s}</option>)}
              </select>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b text-left text-gray-500">
                    <th className="py-2">Invoice</th><th>Vendor</th><th>Due</th><th>Amount</th><th>Status</th><th>PO Match</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((r) => (
                    <tr key={r.id} onClick={() => setSelected(r)} className="border-b hover:bg-gray-50 cursor-pointer transition">
                      <td className="py-2 font-medium">{r.id}</td><td>{r.vendor}</td><td>{r.dueDate}</td><td>${r.amount.toLocaleString()}</td>
                      <td><span className={`px-2 py-1 rounded-full text-xs ${badges[r.status]}`}>{r.status}</span></td>
                      <td><span className={`px-2 py-1 rounded-full text-xs ${badges[r.poMatch]}`}>{r.poMatch}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-4 shadow-sm">
            <h3 className="font-semibold mb-3">Invoice detail panel</h3>
            <div className="text-sm space-y-1">
              <p><b>ID:</b> {selected.id}</p><p><b>Vendor:</b> {selected.vendor}</p><p><b>PO:</b> {selected.poNumber}</p>
              <p><b>Due:</b> {selected.dueDate}</p><p><b>Assignee:</b> {selected.assignee}</p><p><b>Amount:</b> ${selected.amount.toLocaleString()}</p>
            </div>
            <div className="mt-3 flex gap-2">
              <button className="flex-1 bg-emerald-600 text-white py-2 rounded-lg text-sm transition hover:bg-emerald-700">Approve</button>
              <button className="flex-1 bg-red-600 text-white py-2 rounded-lg text-sm transition hover:bg-red-700">Reject</button>
            </div>
          </div>
        </section>

        <section className="grid grid-cols-1 xl:grid-cols-2 gap-4">
          <div className="bg-white rounded-2xl p-4 shadow-sm">
            <div className="flex justify-between mb-3">
              <h3 className="font-semibold">Approval workflow visualization</h3>
              <button onClick={runDemo} className="text-sm bg-blue-600 text-white rounded-lg px-3 py-1.5 inline-flex gap-1 items-center transition hover:bg-blue-700"><PlayCircle size={14} />Run Demo</button>
            </div>
            {steps.map((w, i) => <div key={w} className={`border rounded-xl p-2 mb-2 transition-all ${activeStep >= i ? 'bg-blue-50 border-blue-300' : 'bg-gray-50 border-gray-200'}`}>{i + 1}. {w}</div>)}
          </div>

          <div className="bg-white rounded-2xl p-4 shadow-sm">
            <h3 className="font-semibold mb-3">PO matching section</h3>
            <div className="space-y-2">
              {poList.map((po, i) => {
                const s = i % 3 === 0 ? 'Matched' : i % 3 === 1 ? 'Mismatch' : 'Pending';
                return (
                  <div key={po.po} className="border rounded-lg p-3 flex justify-between">
                    <div><p className="font-medium">{po.po}</p><p className="text-sm text-gray-500">{vendors.find((v) => v.id === po.vendorId)?.name}</p></div>
                    <span className={`h-fit text-xs px-2 py-1 rounded-full ${badges[s]}`}>{s}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section className="grid grid-cols-1 xl:grid-cols-2 gap-4">
          <div className="bg-white rounded-2xl p-4 shadow-sm">
            <h3 className="font-semibold mb-3">Vendor management section</h3>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={vendorSpend}><CartesianGrid strokeDasharray="3 3" /><XAxis dataKey="name" /><YAxis /><Tooltip /><Bar dataKey="spend" fill="#2563eb" radius={[6, 6, 0, 0]} /></BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-4 shadow-sm">
            <h3 className="font-semibold mb-3">Reports dashboard</h3>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={monthly}><CartesianGrid strokeDasharray="3 3" /><XAxis dataKey="month" /><YAxis /><Tooltip /><Line dataKey="spend" type="monotone" stroke="#1d4ed8" strokeWidth={3} dot={{ r: 3 }} /></LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </section>

        <section className="bg-white rounded-2xl p-4 shadow-sm">
          <h3 className="font-semibold mb-3">Infrastructure section</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-3">
            {infra.map(([name, Icon]) => (
              <div key={name} className="border rounded-xl p-3 flex items-center gap-2 bg-gray-50 transition hover:bg-gray-100">
                <Icon size={16} className="text-slate-600" />
                <span className="text-sm font-medium">{name}</span>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
