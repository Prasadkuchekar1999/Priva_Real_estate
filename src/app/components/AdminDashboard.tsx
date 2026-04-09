import { useState } from "react";
import { useNavigate } from "react-router";
import {
  Home,
  Inbox,
  HelpCircle,
  FileText,
  Users,
  Star,
  Settings,
  LogOut,
  Bell,
  Plus,
  Edit,
  Eye,
} from "lucide-react";
import { motion } from "motion/react";

export function AdminDashboard() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("dashboard");

  const handleLogout = () => {
    navigate("/admin");
  };

  return (
    <div className="flex h-screen bg-[#F8F8F8]">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} onLogout={handleLogout} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <TopHeader />
        <MainContent />
      </div>
    </div>
  );
}

function Sidebar({
  activeTab,
  setActiveTab,
  onLogout,
}: {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onLogout: () => void;
}) {
  const menuItems = [
    { id: "dashboard", label: "Dashboard", icon: Home },
    { id: "inquiries", label: "Inquiries", icon: Inbox },
    { id: "faqs", label: "FAQs", icon: HelpCircle },
    { id: "pages", label: "Pages", icon: FileText },
    { id: "team", label: "Team Members", icon: Users },
    { id: "testimonials", label: "Testimonials", icon: Star },
    { id: "settings", label: "Settings", icon: Settings },
  ];

  return (
    <aside className="w-[220px] bg-[#1A3C5E] text-white flex flex-col">
      <div className="p-6 border-b border-[#2A4C6E]">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-[#C9A84C] flex items-center justify-center">
            <span className="text-[#1A3C5E] font-bold text-lg">RE</span>
          </div>
          <span className="font-bold text-lg" style={{ fontFamily: 'var(--font-heading)' }}>
            Real Estate
          </span>
        </div>
      </div>

      <nav className="flex-1 py-4">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`w-full h-12 px-6 flex items-center gap-3 text-sm transition-colors relative ${
              activeTab === item.id
                ? "bg-[#2A4C6E] text-white"
                : "text-gray-300 hover:bg-[#2A4C6E] hover:text-white"
            }`}
          >
            {activeTab === item.id && (
              <div className="absolute left-0 top-0 bottom-0 w-1 bg-[#C9A84C]" />
            )}
            <item.icon size={18} />
            <span>{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="border-t border-[#2A4C6E]">
        <button
          onClick={onLogout}
          className="w-full h-12 px-6 flex items-center gap-3 text-sm text-gray-300 hover:bg-[#2A4C6E] hover:text-white transition-colors"
        >
          <LogOut size={18} />
          <span>Logout</span>
        </button>

        <div className="p-6 border-t border-[#2A4C6E]">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#C9A84C] to-[#B89840] flex items-center justify-center text-sm font-bold">
              AD
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-sm font-medium truncate">Admin User</div>
              <div className="text-xs text-gray-400 truncate">Administrator</div>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}

function TopHeader() {
  return (
    <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-8">
      <h1 className="text-2xl font-bold text-[#1A3C5E]">Dashboard</h1>
      <div className="flex items-center gap-4">
        <button className="relative p-2 hover:bg-gray-100 rounded-full transition-colors">
          <Bell size={20} className="text-gray-600" />
          <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
        </button>
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#1A3C5E] to-[#2A4C6E] flex items-center justify-center text-white text-sm font-bold">
            AD
          </div>
          <span className="font-medium text-sm text-gray-700">Admin User</span>
        </div>
      </div>
    </header>
  );
}

function MainContent() {
  return (
    <main className="flex-1 overflow-y-auto p-8">
      <StatsCards />
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-8">
        <div className="lg:col-span-2">
          <InquiriesTable />
        </div>
        <div>
          <QuickActions />
        </div>
      </div>
      <footer className="text-center text-sm text-gray-500 mt-12 pb-4">
        © 2026 Real Estate Admin Panel
      </footer>
    </main>
  );
}

function StatsCards() {
  const stats = [
    {
      title: "Total Inquiries",
      value: "248",
      icon: Inbox,
      color: "border-l-blue-500",
      bgColor: "bg-blue-50",
      iconColor: "text-blue-600",
    },
    {
      title: "New Inquiries",
      value: "42",
      icon: Bell,
      color: "border-l-orange-500",
      bgColor: "bg-orange-50",
      iconColor: "text-orange-600",
    },
    {
      title: "Replied",
      value: "206",
      icon: Star,
      color: "border-l-green-500",
      bgColor: "bg-green-50",
      iconColor: "text-green-600",
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {stats.map((stat, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: index * 0.1 }}
          className={`bg-white rounded-lg shadow-sm border-l-4 ${stat.color} p-6`}
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">{stat.title}</p>
              <p className="text-3xl font-bold text-[#1A3C5E]">{stat.value}</p>
            </div>
            <div className={`w-14 h-14 rounded-full ${stat.bgColor} flex items-center justify-center`}>
              <stat.icon size={28} className={stat.iconColor} />
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
}

function InquiriesTable() {
  const inquiries = [
    {
      name: "Rajesh Kumar",
      email: "rajesh@example.com",
      subject: "Property Inquiry",
      status: "new",
      date: "Apr 9, 2026",
    },
    {
      name: "Priya Sharma",
      email: "priya@example.com",
      subject: "Investment Info",
      status: "read",
      date: "Apr 8, 2026",
    },
    {
      name: "Amit Patel",
      email: "amit@example.com",
      subject: "General Query",
      status: "replied",
      date: "Apr 7, 2026",
    },
    {
      name: "Sneha Reddy",
      email: "sneha@example.com",
      subject: "Residential Rent",
      status: "new",
      date: "Apr 7, 2026",
    },
    {
      name: "Vikram Singh",
      email: "vikram@example.com",
      subject: "Commercial Space",
      status: "replied",
      date: "Apr 6, 2026",
    },
  ];

  const getStatusBadge = (status: string) => {
    const statusConfig = {
      new: { label: "New", className: "bg-orange-100 text-orange-700" },
      read: { label: "Read", className: "bg-blue-100 text-blue-700" },
      replied: { label: "Replied", className: "bg-green-100 text-green-700" },
    };
    const config = statusConfig[status as keyof typeof statusConfig];
    return (
      <span className={`px-3 py-1 rounded-full text-xs font-medium ${config.className}`}>
        {config.label}
      </span>
    );
  };

  return (
    <div className="bg-white rounded-lg shadow-sm p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-bold text-[#1A3C5E]">Recent Inquiries</h3>
        <a href="#" className="text-sm text-[#C9A84C] hover:underline font-medium">
          View All Inquiries →
        </a>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-200">
              <th className="text-left py-3 px-2 text-sm font-semibold text-gray-700">Name</th>
              <th className="text-left py-3 px-2 text-sm font-semibold text-gray-700 hidden md:table-cell">
                Email
              </th>
              <th className="text-left py-3 px-2 text-sm font-semibold text-gray-700 hidden lg:table-cell">
                Subject
              </th>
              <th className="text-left py-3 px-2 text-sm font-semibold text-gray-700">Status</th>
              <th className="text-left py-3 px-2 text-sm font-semibold text-gray-700 hidden sm:table-cell">
                Date
              </th>
              <th className="text-left py-3 px-2 text-sm font-semibold text-gray-700">Action</th>
            </tr>
          </thead>
          <tbody>
            {inquiries.map((inquiry, index) => (
              <tr key={index} className="border-b border-gray-100 hover:bg-gray-50">
                <td className="py-3 px-2 text-sm text-gray-900">{inquiry.name}</td>
                <td className="py-3 px-2 text-sm text-gray-600 hidden md:table-cell">{inquiry.email}</td>
                <td className="py-3 px-2 text-sm text-gray-600 hidden lg:table-cell">{inquiry.subject}</td>
                <td className="py-3 px-2">{getStatusBadge(inquiry.status)}</td>
                <td className="py-3 px-2 text-sm text-gray-600 hidden sm:table-cell">{inquiry.date}</td>
                <td className="py-3 px-2">
                  <button className="p-2 hover:bg-gray-200 rounded transition-colors">
                    <Eye size={16} className="text-gray-600" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function QuickActions() {
  const actions = [
    { label: "Add FAQ", icon: Plus },
    { label: "Add Team Member", icon: Plus },
    { label: "Add Testimonial", icon: Plus },
    { label: "Edit About Us", icon: Edit },
  ];

  return (
    <div className="bg-white rounded-lg shadow-sm p-6">
      <h3 className="text-lg font-bold text-[#1A3C5E] mb-6">Quick Actions</h3>
      <div className="space-y-3">
        {actions.map((action, index) => (
          <button
            key={index}
            className="w-full h-11 flex items-center gap-3 px-4 border border-gray-300 rounded-md hover:bg-gray-50 hover:border-[#C9A84C] transition-colors text-sm font-medium text-gray-700"
          >
            <action.icon size={18} className="text-[#C9A84C]" />
            {action.label}
          </button>
        ))}
      </div>
    </div>
  );
}
