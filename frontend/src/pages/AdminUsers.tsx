import React, { useEffect, useState } from 'react';
import api from '../services/api';
import { 
  Search, 
  Filter, 
  Trash2, 
  CheckCircle, 
  XCircle, 
  Eye, 
  X, 
  Clock, 
  Compass, 
  BookOpen, 
  ChevronLeft, 
  ChevronRight 
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const AdminUsers: React.FC = () => {
  const [users, setUsers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  
  // Search & Filter state
  const [searchQuery, setSearchQuery] = useState('');
  const [communityFilter, setCommunityFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  
  // Sorting state
  const [sortField, setSortField] = useState('name');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');
  
  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(6);

  // Modal detail view state
  const [selectedUser, setSelectedUser] = useState<any | null>(null);
  const [userDetailLoading, setUserDetailLoading] = useState(false);
  const [userDetails, setUserDetails] = useState<any>(null);

  const fetchUsers = async () => {
    try {
      const res = await api.get('/api/admin/users');
      setUsers(res.data);
    } catch (err) {
      // Mock Fallback
      setUsers([
        { id: 1, name: 'Selvam Murugesan', email: 'farmer@nova.demo', phone: '9876543210', role: 'USER', preferredLanguage: 'ta', communityType: 'FARMER', location: 'Madurai, Tamil Nadu', status: 'ACTIVE', createdAt: '2026-08-23T16:25:59' },
        { id: 2, name: 'Karthik Fisher', email: 'fisherman@nova.demo', phone: '8765432109', role: 'USER', preferredLanguage: 'ta', communityType: 'FISHERMAN', location: 'Rameswaram, Tamil Nadu', status: 'ACTIVE', createdAt: '2026-08-23T16:25:59' },
        { id: 3, name: 'Anjali Devi', email: 'artisan@nova.demo', phone: '7654321098', role: 'USER', preferredLanguage: 'en', communityType: 'ARTISAN', location: 'Kanchipuram, Tamil Nadu', status: 'INACTIVE', createdAt: '2026-08-23T16:25:59' },
        { id: 4, name: 'Raju Kumar', email: 'student@nova.demo', phone: '6543210987', role: 'USER', preferredLanguage: 'en', communityType: 'RURAL_STUDENT', location: 'Dharmapuri, Tamil Nadu', status: 'ACTIVE', createdAt: '2026-08-23T16:25:59' }
      ]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleToggleStatus = async (user: any) => {
    const nextStatus = user.status === 'ACTIVE' ? 'INACTIVE' : 'ACTIVE';
    try {
      await api.put(`/api/admin/users/${user.id}/status`, { status: nextStatus });
      setUsers(prev => prev.map(u => u.id === user.id ? { ...u, status: nextStatus } : u));
      if (selectedUser?.user?.id === user.id) {
        setUserDetails((prev: any) => ({
          ...prev,
          user: { ...prev.user, status: nextStatus }
        }));
      }
    } catch (err) {
      alert('Failed to update user status.');
    }
  };

  const handleDeleteUser = async (userId: number) => {
    if (!confirm('Are you sure you want to permanently delete this user?')) return;
    try {
      await api.delete(`/api/admin/users/${userId}`);
      setUsers(prev => prev.filter(u => u.id !== userId));
      if (selectedUser?.user?.id === userId) {
        setSelectedUser(null);
      }
    } catch (err) {
      alert('Failed to delete user.');
    }
  };

  const handleViewUser = async (user: any) => {
    setSelectedUser(user);
    setUserDetailLoading(true);
    try {
      const res = await api.get(`/api/admin/users/${user.id}`);
      setUserDetails(res.data);
    } catch (err) {
      // Mock Fallback User Details
      setUserDetails({
        user: user,
        profile: { occupation: 'Tomato Farmer', district: 'Madurai', state: 'Tamil Nadu', crops: 'Tomato, Chilli' },
        recommendations: [
          { id: 1, title: 'Apply Neem Oil Solution', summary: 'Detects Early Blight in tomato foliage check.', recommendation: 'Mix 3% neem oil in lukewarm water with soap and spray on leaves.', confidence: 0.95, createdAt: new Date().toISOString() }
        ],
        conversations: [
          { id: 1, title: 'Drainage Management Tomato', updatedAt: new Date().toISOString() }
        ]
      });
    } finally {
      setUserDetailLoading(false);
    }
  };

  // Filter & Search Logic
  const filteredUsers = users
    .filter(u => {
      const query = searchQuery.toLowerCase();
      const nameMatch = u.name?.toLowerCase().includes(query);
      const emailMatch = u.email?.toLowerCase().includes(query);
      const locationMatch = u.location?.toLowerCase().includes(query);
      return nameMatch || emailMatch || locationMatch;
    })
    .filter(u => !communityFilter || u.communityType === communityFilter)
    .filter(u => !statusFilter || u.status === statusFilter);

  // Sorting Logic
  const sortedUsers = [...filteredUsers].sort((a, b) => {
    let fieldA = a[sortField] || '';
    let fieldB = b[sortField] || '';

    if (sortField === 'createdAt') {
      fieldA = new Date(fieldA).getTime();
      fieldB = new Date(fieldB).getTime();
    } else {
      fieldA = fieldA.toString().toLowerCase();
      fieldB = fieldB.toString().toLowerCase();
    }

    if (fieldA < fieldB) return sortOrder === 'asc' ? -1 : 1;
    if (fieldA > fieldB) return sortOrder === 'asc' ? 1 : -1;
    return 0;
  });

  // Pagination Logic
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentUsers = sortedUsers.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(sortedUsers.length / itemsPerPage);

  const handleSort = (field: string) => {
    if (sortField === field) {
      setSortOrder(prev => prev === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortOrder('asc');
    }
  };

  const formatCommunityName = (c: string) => {
    if (!c) return 'Admin';
    return c.replace(/_/g, ' ').toLowerCase();
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* Title */}
      <div>
        <h2 className="font-serif font-bold text-3xl text-white tracking-tight">Registered Profiles</h2>
        <p className="text-stone-400 text-sm mt-1">Audit, activate, deactivate, or delete registered community user accounts.</p>
      </div>

      {/* Filters & Actions bar */}
      <div className="flex flex-col md:flex-row gap-4 justify-between items-stretch md:items-center bg-stone-900 border border-stone-850 p-4 rounded-2xl">
        {/* Search */}
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-stone-500 absolute left-3 top-3" />
          <input
            type="text"
            placeholder="Search by name, email, location..."
            value={searchQuery}
            onChange={(e) => { setSearchQuery(e.target.value); setCurrentPage(1); }}
            className="w-full bg-stone-950 border border-stone-800 rounded-xl py-2 pl-10 pr-4 text-xs text-white outline-none focus:border-stone-700"
          />
        </div>

        {/* Filters */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 bg-stone-950 border border-stone-800 px-3 py-1.5 rounded-xl">
            <Filter className="w-3.5 h-3.5 text-stone-500" />
            <select
              value={communityFilter}
              onChange={(e) => { setCommunityFilter(e.target.value); setCurrentPage(1); }}
              className="bg-transparent text-xs text-stone-300 outline-none border-none cursor-pointer"
            >
              <option value="" className="bg-stone-900">All Communities</option>
              <option value="FARMER" className="bg-stone-900">Farmers</option>
              <option value="FISHERMAN" className="bg-stone-900">Fishermen</option>
              <option value="ARTISAN" className="bg-stone-900">Artisans</option>
              <option value="STREET_VENDOR" className="bg-stone-900">Street Vendors</option>
              <option value="RURAL_STUDENT" className="bg-stone-900">Rural Students</option>
              <option value="PERSON_WITH_DISABILITY" className="bg-stone-900">PwD</option>
              <option value="CITIZEN" className="bg-stone-900">Citizens</option>
            </select>
          </div>

          <div className="flex items-center gap-1.5 bg-stone-950 border border-stone-800 px-3 py-1.5 rounded-xl">
            <select
              value={statusFilter}
              onChange={(e) => { setStatusFilter(e.target.value); setCurrentPage(1); }}
              className="bg-transparent text-xs text-stone-300 outline-none border-none cursor-pointer"
            >
              <option value="" className="bg-stone-900">All Statuses</option>
              <option value="ACTIVE" className="bg-stone-900">Active</option>
              <option value="INACTIVE" className="bg-stone-900">Inactive</option>
            </select>
          </div>
        </div>
      </div>

      {/* Users Data Table */}
      <div className="bg-stone-900 border border-stone-850 rounded-3xl overflow-hidden shadow-lg">
        {loading ? (
          <div className="p-12 flex justify-center">
            <div className="w-8 h-8 border-4 border-stone-800 border-t-emerald-500 rounded-full animate-spin"></div>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs font-semibold text-stone-400">
              <thead className="bg-stone-950 border-b border-stone-850 text-stone-500 uppercase tracking-widest text-[9px]">
                <tr>
                  <th className="p-4 cursor-pointer hover:text-stone-300 transition-colors" onClick={() => handleSort('name')}>
                    Name {sortField === 'name' ? (sortOrder === 'asc' ? '↑' : '↓') : ''}
                  </th>
                  <th className="p-4 cursor-pointer hover:text-stone-300 transition-colors" onClick={() => handleSort('email')}>
                    Email {sortField === 'email' ? (sortOrder === 'asc' ? '↑' : '↓') : ''}
                  </th>
                  <th className="p-4 cursor-pointer hover:text-stone-300 transition-colors" onClick={() => handleSort('communityType')}>
                    Community {sortField === 'communityType' ? (sortOrder === 'asc' ? '↑' : '↓') : ''}
                  </th>
                  <th className="p-4">Language</th>
                  <th className="p-4">Location</th>
                  <th className="p-4 cursor-pointer hover:text-stone-300 transition-colors" onClick={() => handleSort('status')}>
                    Status {sortField === 'status' ? (sortOrder === 'asc' ? '↑' : '↓') : ''}
                  </th>
                  <th className="p-4 cursor-pointer hover:text-stone-300 transition-colors" onClick={() => handleSort('createdAt')}>
                    Joined {sortField === 'createdAt' ? (sortOrder === 'asc' ? '↑' : '↓') : ''}
                  </th>
                  <th className="p-4 text-center">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-850">
                {currentUsers.length === 0 ? (
                  <tr>
                    <td colSpan={8} className="p-8 text-center text-stone-500 text-xs">
                      No users match your criteria.
                    </td>
                  </tr>
                ) : (
                  currentUsers.map((user) => (
                    <tr key={user.id} className="hover:bg-stone-950/40 transition-colors duration-150">
                      <td className="p-4 font-bold text-white whitespace-nowrap">{user.name}</td>
                      <td className="p-4 text-stone-300 whitespace-nowrap">{user.email}</td>
                      <td className="p-4 text-[10px] font-bold text-emerald-400 uppercase tracking-wider whitespace-nowrap">
                        {formatCommunityName(user.communityType)}
                      </td>
                      <td className="p-4 uppercase text-stone-400">{user.preferredLanguage}</td>
                      <td className="p-4 text-stone-300 truncate max-w-[150px]">{user.location || '-'}</td>
                      <td className="p-4 whitespace-nowrap">
                        {user.status === 'ACTIVE' ? (
                          <span className="px-2 py-0.5 rounded-full bg-emerald-950 text-emerald-400 border border-emerald-900/30 text-[9px] font-bold uppercase tracking-wider">
                            Active
                          </span>
                        ) : (
                          <span className="px-2 py-0.5 rounded-full bg-red-950/40 text-red-400 border border-red-900/30 text-[9px] font-bold uppercase tracking-wider">
                            Inactive
                          </span>
                        )}
                      </td>
                      <td className="p-4 text-stone-500 whitespace-nowrap">
                        {new Date(user.createdAt).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' })}
                      </td>
                      <td className="p-4 whitespace-nowrap text-center">
                        <div className="inline-flex items-center gap-1.5">
                          <button
                            onClick={() => handleViewUser(user)}
                            className="p-1.5 rounded-lg bg-stone-950 border border-stone-800 text-stone-400 hover:text-white transition-all duration-150"
                            title="View Profile details"
                          >
                            <Eye className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => handleToggleStatus(user)}
                            className={`p-1.5 rounded-lg bg-stone-950 border border-stone-800 transition-all duration-150 ${user.status === 'ACTIVE' ? 'text-amber-500 hover:text-amber-400' : 'text-emerald-500 hover:text-emerald-400'}`}
                            title={user.status === 'ACTIVE' ? 'Deactivate user' : 'Activate user'}
                          >
                            {user.status === 'ACTIVE' ? <XCircle className="w-3.5 h-3.5" /> : <CheckCircle className="w-3.5 h-3.5" />}
                          </button>
                          <button
                            onClick={() => handleDeleteUser(user.id)}
                            disabled={user.role === 'ADMIN'}
                            className={`p-1.5 rounded-lg bg-stone-950 border border-stone-800 transition-all duration-150 ${user.role === 'ADMIN' ? 'opacity-30 cursor-not-allowed text-stone-600' : 'text-red-500 hover:text-red-400'}`}
                            title={user.role === 'ADMIN' ? 'Administrators cannot be deleted' : 'Delete User permanently'}
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}

        {/* Pagination footer */}
        {!loading && totalPages > 1 && (
          <div className="flex items-center justify-between border-t border-stone-850 p-4 bg-stone-950/40">
            <span className="text-[10px] font-bold text-stone-500 uppercase tracking-widest">
              Page {currentPage} of {totalPages} ({filteredUsers.length} total users)
            </span>
            <div className="flex items-center gap-1">
              <button
                onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                disabled={currentPage === 1}
                className="p-1 bg-stone-950 border border-stone-850 rounded-lg text-stone-400 disabled:opacity-20 hover:text-white transition-colors duration-150"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                disabled={currentPage === totalPages}
                className="p-1 bg-stone-950 border border-stone-850 rounded-lg text-stone-400 disabled:opacity-20 hover:text-white transition-colors duration-150"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* User Details Modal popup */}
      <AnimatePresence>
        {selectedUser && (
          <div className="fixed inset-0 bg-stone-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-stone-900 border border-stone-800 rounded-3xl w-full max-w-2xl max-h-[85vh] overflow-y-auto shadow-2xl relative"
            >
              <button
                onClick={() => setSelectedUser(null)}
                className="absolute right-4 top-4 p-1.5 rounded-lg bg-stone-950 border border-stone-850 text-stone-400 hover:text-white transition-colors duration-150"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="p-6 md:p-8 space-y-6">
                {/* Header */}
                <div>
                  <h3 className="font-serif font-bold text-xl text-white">User Audit Sheet</h3>
                  <p className="text-[10px] text-stone-500 font-bold uppercase tracking-wider">Review security profile & AI activities</p>
                </div>

                {userDetailLoading ? (
                  <div className="py-12 flex justify-center">
                    <div className="w-8 h-8 border-4 border-stone-800 border-t-emerald-500 rounded-full animate-spin"></div>
                  </div>
                ) : (
                  userDetails && (
                    <div className="space-y-6">
                      {/* Grid: User Profile info */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-stone-950 p-4 border border-stone-850 rounded-2xl">
                        <div className="space-y-1">
                          <span className="text-[9px] font-bold text-stone-500 uppercase tracking-widest block">Full Name</span>
                          <strong className="text-white text-xs font-bold">{userDetails.user?.name}</strong>
                        </div>
                        <div className="space-y-1">
                          <span className="text-[9px] font-bold text-stone-500 uppercase tracking-widest block">Email Address</span>
                          <span className="text-stone-300 text-xs font-bold block">{userDetails.user?.email}</span>
                        </div>
                        <div className="space-y-1">
                          <span className="text-[9px] font-bold text-stone-500 uppercase tracking-widest block">Sector / Role</span>
                          <span className="text-emerald-400 text-xs font-bold block uppercase tracking-wider">
                            {formatCommunityName(userDetails.user?.communityType)} ({userDetails.user?.role})
                          </span>
                        </div>
                        <div className="space-y-1">
                          <span className="text-[9px] font-bold text-stone-500 uppercase tracking-widest block">Current Status</span>
                          <span className={`text-xs font-bold block uppercase tracking-wider ${userDetails.user?.status === 'ACTIVE' ? 'text-emerald-400' : 'text-red-400'}`}>
                            {userDetails.user?.status}
                          </span>
                        </div>
                      </div>

                      {/* Community Profile data */}
                      {userDetails.profile && (
                        <div className="space-y-2">
                          <h4 className="text-[10px] font-bold text-stone-400 uppercase tracking-wider flex items-center gap-1.5">
                            <Clock className="w-3.5 h-3.5 text-stone-500" />
                            Community Metadata
                          </h4>
                          <div className="grid grid-cols-2 gap-4 bg-stone-950/40 p-4 border border-stone-850 rounded-2xl text-xs">
                            <div>
                              <span className="text-[9px] font-bold text-stone-500 uppercase block mb-0.5">Occupation</span>
                              <span className="text-stone-300 font-bold">{userDetails.profile.occupation || '-'}</span>
                            </div>
                            <div>
                              <span className="text-[9px] font-bold text-stone-500 uppercase block mb-0.5">Location / District</span>
                              <span className="text-stone-300 font-bold">{userDetails.profile.location || userDetails.profile.district || '-'}</span>
                            </div>
                            {userDetails.profile.crops && (
                              <div className="col-span-2">
                                <span className="text-[9px] font-bold text-stone-500 uppercase block mb-0.5">Crops / Focus Area</span>
                                <span className="text-stone-300 font-bold">{userDetails.profile.crops}</span>
                              </div>
                            )}
                          </div>
                        </div>
                      )}

                      {/* AI Recommendations */}
                      <div className="space-y-2">
                        <h4 className="text-[10px] font-bold text-stone-400 uppercase tracking-wider flex items-center gap-1.5">
                          <Compass className="w-3.5 h-3.5 text-amber-500" />
                          Recent AI Recommendations ({userDetails.recommendations?.length || 0})
                        </h4>
                        {userDetails.recommendations?.length === 0 ? (
                          <p className="text-stone-500 text-[11px] leading-relaxed italic bg-stone-950/20 p-3 rounded-xl border border-stone-850">No recommendations generated yet.</p>
                        ) : (
                          <div className="space-y-2">
                            {userDetails.recommendations?.slice(0, 2).map((rec: any) => (
                              <div key={rec.id} className="p-3 bg-stone-950 border border-stone-850 rounded-xl space-y-1">
                                <div className="flex justify-between items-center text-xs">
                                  <strong className="text-white font-bold">{rec.title}</strong>
                                  <span className="text-[10px] text-amber-500 font-bold bg-amber-950/20 border border-amber-900/30 px-2 py-0.5 rounded-full">
                                    {(rec.confidence * 100).toFixed(0)}% Match
                                  </span>
                                </div>
                                <p className="text-stone-400 text-[10px] leading-relaxed">{rec.summary}</p>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>

                      {/* Recent conversations */}
                      <div className="space-y-2">
                        <h4 className="text-[10px] font-bold text-stone-400 uppercase tracking-wider flex items-center gap-1.5">
                          <BookOpen className="w-3.5 h-3.5 text-blue-500" />
                          Recent Chat Sessions ({userDetails.conversations?.length || 0})
                        </h4>
                        {userDetails.conversations?.length === 0 ? (
                          <p className="text-stone-500 text-[11px] leading-relaxed italic bg-stone-950/20 p-3 rounded-xl border border-stone-850">No active assistant sessions.</p>
                        ) : (
                          <div className="space-y-2">
                            {userDetails.conversations?.slice(0, 2).map((con: any) => (
                              <div key={con.id} className="flex justify-between items-center p-3 bg-stone-950/40 border border-stone-850 rounded-xl text-xs">
                                <span className="text-stone-300 font-bold">{con.title}</span>
                                <span className="text-[10px] text-stone-500 font-medium">
                                  {new Date(con.updatedAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
                                </span>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  )
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default AdminUsers;
