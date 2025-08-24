import React, { useState, useEffect } from "react";
import { 
  LineChart, BarChart, Bar, PieChart, Pie, Cell,
  Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer 
} from "recharts";
import { ChevronDown, Menu, X, TrendingUp, Users, FileText, BookOpen, Download, Settings, RefreshCw } from "lucide-react";

const AdminGraph = () => {
  const [submissions, setSubmissions] = useState([]);
  const [topAuthors, setTopAuthors] = useState([]);
  const [youngerAuthors, setYoungerAuthors] = useState([]);
  const [magazines, setMagazines] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [timeRange, setTimeRange] = useState("month");
  const [activeTab, setActiveTab] = useState("overview");
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showAlert, setShowAlert] = useState(true);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  // Color palette for charts
  const COLORS = ['#3B82F6', '#10B981', '#F59E0B', '#EF4444'];

  useEffect(() => {
    const fetchAllData = async () => {
      setLoading(true);
      try {
        // Simulating API calls with setTimeout
        await new Promise(resolve => setTimeout(resolve, 2000));
        
        // Mock data for demo
        setSubmissions([
          { id: 1, title: "The Silent Echo", author: "Jane Smith", date: "2025-05-01", status: "Approved" },
          { id: 2, title: "Beyond the Horizon", author: "Michael Chen", date: "2025-04-28", status: "Pending" },
          { id: 3, title: "Whispers in the Dark", author: "Sarah Johnson", date: "2025-04-25", status: "Rejected" },
          { id: 4, title: "The Last Voyage", author: "Robert Davis", date: "2025-04-22", status: "Approved" },
          { id: 5, title: "Eternal Sunshine", author: "Emily Wilson", date: "2025-04-20", status: "Pending" }
        ]);
        
        setTopAuthors(["Jane Smith", "Michael Chen", "Sarah Johnson", "Robert Davis", "Emily Wilson"]);
        setYoungerAuthors(["Michael Chen", "Emily Wilson", "Alex Thompson"]);
        setMagazines(["Tech Today", "Future Vision", "Digital World", "Innovation Weekly"]);
        
      } catch (error) {
        console.error("Error fetching data:", error);
        setError("Failed to load dashboard data. Please try again later.");
      } finally {
        setLoading(false);
      }
    };
    
    fetchAllData();
  }, []);
  
  // Chart data
  const overviewData = [
    { name: "Submissions", value: submissions.length, fill: COLORS[0] },
    { name: "Authors", value: topAuthors.length, fill: COLORS[1] },
    { name: "Young Authors", value: youngerAuthors.length, fill: COLORS[2] },
    { name: "Magazines", value: magazines.length, fill: COLORS[3] }
  ];
  
  // Simulated trend data
  const trendData = [
    { month: "Jan", submissions: 65, authors: 28, magazines: 12 },
    { month: "Feb", submissions: 59, authors: 32, magazines: 15 },
    { month: "Mar", submissions: 80, authors: 41, magazines: 18 },
    { month: "Apr", submissions: 81, authors: 37, magazines: 20 },
    { month: "May", submissions: 56, authors: 30, magazines: 14 },
    { month: "Jun", submissions: 55, authors: 36, magazines: 16 },
    { month: "Jul", submissions: 40, authors: 25, magazines: 12 }
  ];

  const tabs = [
    { id: "overview", label: "Dashboard Overview", icon: TrendingUp },
    { id: "submissions", label: "Submissions Management", icon: FileText },
    { id: "authors", label: "Author Profiles", icon: Users },
    { id: "magazines", label: "Magazine Issues", icon: BookOpen }
  ];

  const statsCards = [
    {
      title: "Submissions",
      value: submissions.length,
      change: "+12%",
      color: "blue",
      icon: FileText,
      description: "Total submissions in the system"
    },
    {
      title: "Authors",
      value: topAuthors.length,
      change: "+5%",
      color: "green",
      icon: Users,
      description: "Registered content creators"
    },
    {
      title: "Young Authors",
      value: youngerAuthors.length,
      change: "+8%",
      color: "yellow",
      icon: TrendingUp,
      description: "Authors under 40 years old"
    },
    {
      title: "Magazines",
      value: magazines.length,
      change: "+3%",
      color: "red",
      icon: BookOpen,
      description: "Active publication channels"
    }
  ];

  const getColorClasses = (color) => {
    const colorMap = {
      blue: {
        bg: "bg-blue-50",
        text: "text-blue-600",
        border: "border-blue-200",
        button: "border-blue-500 text-blue-600 hover:bg-blue-50",
        badge: "bg-blue-100 text-blue-800"
      },
      green: {
        bg: "bg-green-50",
        text: "text-green-600",
        border: "border-green-200",
        button: "border-green-500 text-green-600 hover:bg-green-50",
        badge: "bg-green-100 text-green-800"
      },
      yellow: {
        bg: "bg-yellow-50",
        text: "text-yellow-600",
        border: "border-yellow-200",
        button: "border-yellow-500 text-yellow-600 hover:bg-yellow-50",
        badge: "bg-yellow-100 text-yellow-800"
      },
      red: {
        bg: "bg-red-50",
        text: "text-red-600",
        border: "border-red-200",
        button: "border-red-500 text-red-600 hover:bg-red-50",
        badge: "bg-red-100 text-red-800"
      }
    };
    return colorMap[color];
  };

  const getStatusBadge = (status) => {
    const statusMap = {
      "Approved": "bg-green-100 text-green-800",
      "Pending": "bg-yellow-100 text-yellow-800",
      "Rejected": "bg-red-100 text-red-800"
    };
    return statusMap[status] || "bg-gray-100 text-gray-800";
  };
  
  // Loading state
  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <h4 className="mt-4 text-xl font-semibold text-gray-900">Loading dashboard data...</h4>
        </div>
      </div>
    );
  }
  
  // Error state
  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="bg-red-50 border border-red-200 rounded-lg p-6 max-w-md w-full mx-4">
          <div className="flex">
            <div className="flex-shrink-0">
              <X className="h-5 w-5 text-red-400" />
            </div>
            <div className="ml-3">
              <h3 className="text-sm font-medium text-red-800">Error Loading Dashboard</h3>
              <div className="mt-2 text-sm text-red-700">
                <p>{error}</p>
              </div>
              <div className="mt-4">
                <button
                  onClick={() => window.location.reload()}
                  className="bg-red-100 border border-red-300 text-red-800 px-4 py-2 rounded-md text-sm font-medium hover:bg-red-200 transition-colors"
                >
                  Retry
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }
  
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header/Navbar */}
      <nav className="bg-blue-600 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <h1 className="text-white text-xl font-bold">Publishing Admin Dashboard</h1>
            </div>
            
            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-4">
              <div className="relative">
                <button
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                  className="flex items-center space-x-2 text-white hover:text-blue-200 px-3 py-2 rounded-md text-sm font-medium transition-colors"
                >
                  <span>Actions</span>
                  <ChevronDown className="h-4 w-4" />
                </button>
                
                {dropdownOpen && (
                  <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-50">
                    <a href="#" className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                      <Download className="h-4 w-4 mr-2" />
                      Export Data
                    </a>
                    <a href="#" className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                      <Settings className="h-4 w-4 mr-2" />
                      Settings
                    </a>
                    <hr className="my-1" />
                    <button
                      onClick={() => window.location.reload()}
                      className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                    >
                      <RefreshCw className="h-4 w-4 mr-2" />
                      Refresh Dashboard
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden flex items-center">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-white hover:text-blue-200 focus:outline-none focus:text-blue-200"
              >
                {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden bg-blue-700">
            <div className="px-2 pt-2 pb-3 space-y-1">
              <a href="#" className="flex items-center text-white hover:text-blue-200 px-3 py-2 rounded-md text-base font-medium">
                <Download className="h-4 w-4 mr-2" />
                Export Data
              </a>
              <a href="#" className="flex items-center text-white hover:text-blue-200 px-3 py-2 rounded-md text-base font-medium">
                <Settings className="h-4 w-4 mr-2" />
                Settings
              </a>
              <button
                onClick={() => window.location.reload()}
                className="flex items-center w-full text-left text-white hover:text-blue-200 px-3 py-2 rounded-md text-base font-medium"
              >
                <RefreshCw className="h-4 w-4 mr-2" />
                Refresh Dashboard
              </button>
            </div>
          </div>
        )}
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Welcome Alert */}
        {showAlert && (
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
            <div className="flex">
              <div className="flex-shrink-0">
                <TrendingUp className="h-5 w-5 text-blue-400" />
              </div>
              <div className="ml-3 flex-1">
                <h3 className="text-sm font-medium text-blue-800">Welcome to the Publishing Admin Dashboard</h3>
                <p className="mt-1 text-sm text-blue-700">
                  Monitor submissions, authors, and magazine statistics all in one place. Use the tabs 
                  below to navigate different sections of the dashboard.
                </p>
              </div>
              <div className="ml-auto flex-shrink-0">
                <button
                  onClick={() => setShowAlert(false)}
                  className="bg-blue-50 rounded-md p-1.5 text-blue-400 hover:bg-blue-100 focus:outline-none focus:ring-2 focus:ring-blue-600"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Main Tabs Navigation */}
        <div className="mb-6">
          <div className="border-b border-gray-200">
            <nav className="-mb-px flex space-x-8 overflow-x-auto">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center space-x-2 py-4 px-1 border-b-2 font-medium text-sm whitespace-nowrap ${
                      activeTab === tab.id
                        ? 'border-blue-500 text-blue-600'
                        : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </nav>
          </div>
        </div>

        {/* Tab Content */}
        {activeTab === "overview" && (
          <div className="space-y-6">
            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {statsCards.map((card, index) => {
                const Icon = card.icon;
                const colors = getColorClasses(card.color);
                return (
                  <div key={index} className={`${colors.bg} ${colors.border} border rounded-lg p-6 shadow-sm`}>
                    <div className="flex items-center justify-between mb-4">
                      <h3 className={`${colors.text} text-lg font-semibold`}>{card.title}</h3>
                      <span className={`${colors.badge} px-2 py-1 rounded-full text-xs font-medium`}>
                        {card.change} ↑
                      </span>
                    </div>
                    <div className="flex items-center space-x-4">
                      <Icon className={`${colors.text} h-8 w-8`} />
                      <div>
                        <p className="text-3xl font-bold text-gray-900">{card.value}</p>
                        <p className="text-sm text-gray-600 mt-1">{card.description}</p>
                      </div>
                    </div>
                    <button className={`w-full mt-4 px-4 py-2 border rounded-md text-sm font-medium transition-colors ${colors.button}`}>
                      View Details
                    </button>
                  </div>
                );
              })}
            </div>

            {/* Charts Row */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Time Series Chart */}
              <div className="lg:col-span-2 bg-white rounded-lg shadow-sm border border-gray-200">
                <div className="p-6 border-b border-gray-200">
                  <div className="flex justify-between items-center">
                    <h3 className="text-lg font-semibold text-gray-900">Publishing Trends</h3>
                    <div className="flex rounded-md shadow-sm">
                      {["Week", "Month", "Year"].map((period) => (
                        <button
                          key={period}
                          onClick={() => setTimeRange(period.toLowerCase())}
                          className={`px-3 py-1 text-sm font-medium border ${
                            timeRange === period.toLowerCase()
                              ? 'bg-blue-600 text-white border-blue-600'
                              : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
                          } ${period === "Week" ? "rounded-l-md" : period === "Year" ? "rounded-r-md" : "-ml-px"}`}
                        >
                          {period}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="p-6">
                  <ResponsiveContainer width="100%" height={350}>
                    <LineChart data={trendData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                      <XAxis dataKey="month" tick={{ fill: "#6b7280" }} />
                      <YAxis tick={{ fill: "#6b7280" }} />
                      <Tooltip 
                        contentStyle={{ 
                          backgroundColor: "#fff", 
                          border: "1px solid #e5e7eb",
                          borderRadius: "0.375rem",
                          boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1)"
                        }} 
                      />
                      <Legend verticalAlign="top" height={36} />
                      <Line 
                        type="monotone" 
                        dataKey="submissions" 
                        stroke={COLORS[0]} 
                        strokeWidth={3} 
                        dot={{ stroke: COLORS[0], strokeWidth: 2, r: 4 }} 
                        activeDot={{ r: 6 }} 
                        name="Submissions"
                      />
                      <Line 
                        type="monotone" 
                        dataKey="authors" 
                        stroke={COLORS[1]} 
                        strokeWidth={3} 
                        dot={{ stroke: COLORS[1], strokeWidth: 2, r: 4 }} 
                        activeDot={{ r: 6 }} 
                        name="Authors"
                      />
                      <Line 
                        type="monotone" 
                        dataKey="magazines" 
                        stroke={COLORS[2]} 
                        strokeWidth={3} 
                        dot={{ stroke: COLORS[2], strokeWidth: 2, r: 4 }} 
                        activeDot={{ r: 6 }} 
                        name="Magazines"
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Pie Chart */}
              <div className="bg-white rounded-lg shadow-sm border border-gray-200">
                <div className="p-6 border-b border-gray-200">
                  <div className="flex justify-between items-center">
                    <h3 className="text-lg font-semibold text-gray-900">Data Distribution</h3>
                    <div className="flex rounded-md shadow-sm">
                      {["Pie", "Bar"].map((type) => (
                        <button
                          key={type}
                          className={`px-3 py-1 text-sm font-medium border ${
                            type === "Pie"
                              ? 'bg-blue-600 text-white border-blue-600'
                              : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
                          } ${type === "Pie" ? "rounded-l-md" : "rounded-r-md -ml-px"}`}
                        >
                          {type}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="p-6">
                  <ResponsiveContainer width="100%" height={350}>
                    <PieChart>
                      <Pie
                        data={overviewData}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={renderCustomizedLabel}
                        outerRadius={120}
                        fill="#8884d8"
                        dataKey="value"
                      >
                        {overviewData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip 
                        contentStyle={{ 
                          backgroundColor: "#fff", 
                          border: "1px solid #e5e7eb",
                          borderRadius: "0.375rem",
                          boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1)"
                        }} 
                      />
                      <Legend align="center" verticalAlign="bottom" height={36} />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
            
            {/* Recent Activity Table */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200">
              <div className="p-6 border-b border-gray-200">
                <div className="flex justify-between items-center">
                  <h3 className="text-lg font-semibold text-gray-900">Recent Submissions</h3>
                  <button className="text-blue-600 hover:text-blue-800 text-sm font-medium">View All</button>
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Title</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Author</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {submissions.map((item) => (
                      <tr key={item.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{item.title}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{item.author}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{item.date}</td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusBadge(item.status)}`}>
                            {item.status}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-2">
                          <button className="text-blue-600 hover:text-blue-900 border border-blue-300 px-3 py-1 rounded-md hover:bg-blue-50">View</button>
                          <button className="text-gray-600 hover:text-gray-900 border border-gray-300 px-3 py-1 rounded-md hover:bg-gray-50">Edit</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="px-6 py-3 bg-gray-50 border-t border-gray-200">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-700">Showing 5 of 25 submissions</span>
                  <div className="flex space-x-2">
                    <button className="px-3 py-1 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50">Previous</button>
                    <button className="px-3 py-1 border border-blue-300 rounded-md text-sm font-medium text-blue-600 hover:bg-blue-50">Next</button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
        
        {activeTab === "submissions" && (
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Submissions Management</h3>
            <p className="text-gray-600">This tab would contain detailed submission management tools.</p>
          </div>
        )}
        
        {activeTab === "authors" && (
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Author Profiles</h3>
            <p className="text-gray-600">This tab would contain author management and profile information.</p>
          </div>
        )}
        
        {activeTab === "magazines" && (
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Magazine Issues</h3>
            <p className="text-gray-600">This tab would contain magazine issue tracking and management.</p>
          </div>
        )}
      </div>
    </div>
  );
};

// Custom label for pie chart
const renderCustomizedLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percent }) => {
  const RADIAN = Math.PI / 180;
  const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
  const x = cx + radius * Math.cos(-midAngle * RADIAN);
  const y = cy + radius * Math.sin(-midAngle * RADIAN);
  
  return (
    <text 
      x={x} 
      y={y} 
      fill="white" 
      textAnchor={x > cx ? 'start' : 'end'} 
      dominantBaseline="central"
      className="text-sm font-medium"
    >
      {`${(percent * 100).toFixed(0)}%`}
    </text>
  );
};

export default AdminGraph;