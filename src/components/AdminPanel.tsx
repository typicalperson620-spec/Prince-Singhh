import React, { useState } from 'react';
import { AppData, RteStudent, StudentResult } from '../types';
import { LogIn, LogOut, Save, Upload, Trash2, Key, UserPlus, Edit2, X, GraduationCap } from 'lucide-react';

export default function AdminPanel({ data, onDataChange }: { data: AppData | null; onDataChange: () => void }) {
  const [token, setToken] = useState<string | null>(localStorage.getItem('adminToken'));
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  
  const [activeTab, setActiveTab] = useState<'content' | 'settings' | 'slideshow' | 'gallery' | 'rte_students' | 'results'>('content');
  
  const [rte, setRte] = useState(data?.pages?.rte || '');
  const [result, setResult] = useState(data?.pages?.result || '');
  
  const [email, setEmail] = useState(data?.settings?.email || '');
  const [phone, setPhone] = useState(data?.settings?.phone || '');
  const [address, setAddress] = useState(data?.settings?.address || '');
  const [logo, setLogo] = useState(data?.settings?.logo || '');
  const [newPassword, setNewPassword] = useState('');
  
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState('');

  const [editingStudent, setEditingStudent] = useState<RteStudent | null>(null);
  const [newStudent, setNewStudent] = useState({ student_name: '', father_name: '', class_name: '', year: '' });
  
  const [editingResult, setEditingResult] = useState<StudentResult | null>(null);
  const [newResult, setNewResult] = useState({ student_name: '', class_name: '', percentage: '', year: '' });

  const showMessage = (msg: string) => {
    setMessage(msg);
    setTimeout(() => setMessage(''), 3000);
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      });
      const json = await res.json();
      if (json.success) {
        setToken(json.token);
        localStorage.setItem('adminToken', json.token);
        setError('');
      } else {
        setError(json.error);
      }
    } catch (e) {
      setError('Login failed');
    }
  };

  const handleLogout = () => {
    setToken(null);
    localStorage.removeItem('adminToken');
  };

  const saveContent = async () => {
    try {
      const res = await fetch('/api/admin/pages', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ rte, result }),
      });
      if (res.ok) {
        showMessage('Content saved successfully');
        onDataChange();
      }
    } catch (e) {
      alert('Error saving content');
    }
  };

  const saveSettings = async () => {
    try {
      const res = await fetch('/api/admin/settings', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ email, phone, address, logo }),
      });
      if (res.ok) {
        showMessage('Settings saved successfully');
        onDataChange();
      }
      
      if (newPassword) {
        const passRes = await fetch('/api/admin/password', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          },
          body: JSON.stringify({ newPassword }),
        });
        if (passRes.ok) {
          setNewPassword('');
          setToken(newPassword);
          localStorage.setItem('adminToken', newPassword);
          showMessage('Password updated successfully');
        }
      }
    } catch (e) {
      alert('Error saving settings');
    }
  };

  const uploadImage = async (type: 'slideshow' | 'gallery', file: File) => {
    setUploading(true);
    const formData = new FormData();
    formData.append('image', file);
    
    try {
      const res = await fetch(`/api/admin/${type}`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`
        },
        body: formData,
      });
      if (res.ok) {
        showMessage('Image uploaded successfully');
        onDataChange();
      } else {
        alert('Upload failed. Image might be too large (max 5MB).');
      }
    } catch (e) {
      alert('Error uploading image');
    } finally {
      setUploading(false);
    }
  };

  const deleteImage = async (type: 'slideshow' | 'gallery', id: number) => {
    if (!confirm('Are you sure you want to delete this image?')) return;
    try {
      const res = await fetch(`/api/admin/${type}/${id}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`
        },
      });
      if (res.ok) {
        showMessage('Image deleted successfully');
        onDataChange();
      }
    } catch (e) {
      alert('Error deleting image');
    }
  };

  if (!token) {
    return (
      <div className="max-w-md mx-auto px-4 py-20 flex-grow w-full flex items-center justify-center">
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 w-full">
          <div className="text-center mb-8">
            <div className="inline-flex bg-slate-100 p-3 rounded-full text-slate-400 mb-4">
              <Key size={32} />
            </div>
            <h2 className="text-2xl font-bold text-slate-800">System Administration</h2>
            <p className="text-xs text-slate-500 mt-2 uppercase tracking-widest font-semibold">Authentication Required</p>
          </div>
          
          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all outline-none"
              />
            </div>
            {error && <p className="text-red-500 text-sm font-medium">{error}</p>}
            <button
              type="submit"
              className="w-full flex justify-center items-center gap-2 bg-blue-600 text-white py-3 rounded-lg font-bold text-sm hover:bg-blue-700 transition-colors"
            >
              <LogIn size={20} /> SECURE LOGIN
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-[1280px] mx-auto p-4 sm:p-6 flex-grow flex flex-col">
      <div className="flex flex-col sm:flex-row justify-between items-center mb-6 gap-4 px-2">
        <div>
          <h2 className="text-2xl font-bold text-slate-800 tracking-tight">Admin Dashboard</h2>
          <p className="text-xs text-slate-500 mt-1 uppercase tracking-widest font-semibold">Content Management System</p>
        </div>
        <button
          onClick={handleLogout}
          className="flex items-center gap-2 text-slate-600 hover:text-red-600 text-xs font-bold transition-colors bg-white px-4 py-2 rounded-lg shadow-sm border border-slate-200"
        >
          <LogOut size={16} /> LOGOUT
        </button>
      </div>

      {message && (
        <div className="mb-4 p-3 bg-green-50 text-green-700 border border-green-200 rounded-lg flex items-center justify-center text-sm font-bold animate-pulse">
          {message}
        </div>
      )}

      <div className="flex flex-wrap gap-2 mb-6 bg-white p-2 rounded-2xl shadow-sm border border-slate-200">
        {[
          { id: 'content', label: 'Pages Content' },
          { id: 'rte_students', label: 'RTE Students' },
          { id: 'results', label: 'Student Results' },
          { id: 'slideshow', label: 'Home Slideshow' },
          { id: 'gallery', label: 'Gallery' },
          { id: 'settings', label: 'Contact & Settings' },
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`px-4 py-2 rounded-xl text-sm font-bold transition-colors ${
              activeTab === tab.id 
                ? 'bg-blue-50 text-blue-700 border border-blue-200 shadow-sm' 
                : 'text-slate-500 hover:bg-slate-50 hover:text-slate-800'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 sm:p-8 flex-grow">
        {activeTab === 'content' && (
          <div className="space-y-8">
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">Right to Education (RTE) Content</label>
              <textarea
                rows={6}
                value={rte}
                onChange={(e) => setRte(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                placeholder="Enter RTE details..."
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">Examination Results Content</label>
              <textarea
                rows={6}
                value={result}
                onChange={(e) => setResult(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                placeholder="Enter result details..."
              />
            </div>
            <button
              onClick={saveContent}
              className="flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
            >
              <Save size={20} /> Save Content
            </button>
          </div>
        )}

        {activeTab === 'rte_students' && (
          <div className="space-y-8">
            <div className="bg-slate-50 p-6 rounded-xl border border-slate-200">
              <h3 className="text-lg font-bold text-slate-800 mb-4">{editingStudent ? 'Edit Student' : 'Add New RTE Student'}</h3>
              <form 
                onSubmit={async (e) => {
                  e.preventDefault();
                  const isEdit = !!editingStudent;
                  const url = isEdit ? `/api/admin/rte_students/${editingStudent.id}` : '/api/admin/rte_students';
                  const method = isEdit ? 'PUT' : 'POST';
                  const body = isEdit ? editingStudent : newStudent;

                  try {
                    const res = await fetch(url, {
                      method,
                      headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
                      body: JSON.stringify(body),
                    });
                    if (res.ok) {
                      showMessage(`Student ${isEdit ? 'updated' : 'added'} successfully`);
                      setEditingStudent(null);
                      setNewStudent({ student_name: '', father_name: '', class_name: '', year: '' });
                      onDataChange();
                    }
                  } catch (e) {
                    alert('Error saving student');
                  }
                }}
                className="grid grid-cols-1 sm:grid-cols-2 gap-4"
              >
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Student Name *</label>
                  <input required type="text" value={editingStudent ? editingStudent.student_name : newStudent.student_name} onChange={(e) => editingStudent ? setEditingStudent({...editingStudent, student_name: e.target.value}) : setNewStudent({...newStudent, student_name: e.target.value})} className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Father's Name *</label>
                  <input required type="text" value={editingStudent ? editingStudent.father_name : newStudent.father_name} onChange={(e) => editingStudent ? setEditingStudent({...editingStudent, father_name: e.target.value}) : setNewStudent({...newStudent, father_name: e.target.value})} className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Class</label>
                  <input type="text" value={editingStudent ? editingStudent.class_name : newStudent.class_name} onChange={(e) => editingStudent ? setEditingStudent({...editingStudent, class_name: e.target.value}) : setNewStudent({...newStudent, class_name: e.target.value})} className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Year</label>
                  <input type="text" value={editingStudent ? editingStudent.year : newStudent.year} onChange={(e) => editingStudent ? setEditingStudent({...editingStudent, year: e.target.value}) : setNewStudent({...newStudent, year: e.target.value})} placeholder="e.g. 2024" className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all" />
                </div>
                <div className="sm:col-span-2 flex gap-2 pt-2">
                  <button type="submit" className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl transition-colors flex items-center justify-center gap-2">
                    {editingStudent ? <Save size={18} /> : <UserPlus size={18} />}
                    {editingStudent ? 'Update Student' : 'Add Student'}
                  </button>
                  {editingStudent && (
                    <button type="button" onClick={() => setEditingStudent(null)} className="px-6 py-3 bg-slate-200 hover:bg-slate-300 text-slate-700 font-bold rounded-xl transition-colors flex items-center justify-center gap-2">
                      <X size={18} /> Cancel
                    </button>
                  )}
                </div>
              </form>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 text-xs font-bold text-slate-500 uppercase tracking-widest">
                    <th className="p-4">Student Name</th>
                    <th className="p-4">Father's Name</th>
                    <th className="p-4">Class</th>
                    <th className="p-4">Year</th>
                    <th className="p-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {(data?.rte_students || []).map((student) => (
                    <tr key={student.id} className="border-b border-slate-100 hover:bg-slate-50">
                      <td className="p-4 font-bold text-slate-800">{student.student_name}</td>
                      <td className="p-4 text-slate-600">{student.father_name}</td>
                      <td className="p-4 text-slate-600">{student.class_name}</td>
                      <td className="p-4 text-slate-600">{student.year}</td>
                      <td className="p-4 text-right flex justify-end gap-2">
                        <button
                          onClick={() => setEditingStudent(student)}
                          className="p-2 text-blue-600 hover:bg-blue-100 rounded-lg transition-colors"
                          title="Edit"
                        >
                          <Edit2 size={18} />
                        </button>
                        <button
                          onClick={async () => {
                            if (!confirm('Are you sure you want to delete this student?')) return;
                            try {
                              const res = await fetch(`/api/admin/rte_students/${student.id}`, {
                                method: 'DELETE',
                                headers: { 'Authorization': `Bearer ${token}` }
                              });
                              if (res.ok) {
                                showMessage('Student deleted');
                                onDataChange();
                              }
                            } catch (e) {}
                          }}
                          className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                          title="Delete"
                        >
                          <Trash2 size={18} />
                        </button>
                      </td>
                    </tr>
                  ))}
                  {(data?.rte_students || []).length === 0 && (
                    <tr>
                      <td colSpan={5} className="p-8 text-center text-slate-500">No RTE students found.</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'results' && (
          <div className="space-y-8">
            <div className="bg-slate-50 p-6 rounded-xl border border-slate-200">
              <h3 className="text-lg font-bold text-slate-800 mb-4">{editingResult ? 'Edit Result' : 'Add New Student Result'}</h3>
              <form 
                onSubmit={async (e) => {
                  e.preventDefault();
                  const isEdit = !!editingResult;
                  const url = isEdit ? `/api/admin/student_results/${editingResult.id}` : '/api/admin/student_results';
                  const method = isEdit ? 'PUT' : 'POST';
                  const body = isEdit ? editingResult : newResult;

                  try {
                    const res = await fetch(url, {
                      method,
                      headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
                      body: JSON.stringify(body),
                    });
                    if (res.ok) {
                      showMessage(`Result ${isEdit ? 'updated' : 'added'} successfully`);
                      setEditingResult(null);
                      setNewResult({ student_name: '', class_name: '', percentage: '', year: '' });
                      onDataChange();
                    }
                  } catch (e) {
                    alert('Error saving result');
                  }
                }}
                className="grid grid-cols-1 sm:grid-cols-2 gap-4"
              >
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Student Name *</label>
                  <input required type="text" value={editingResult ? editingResult.student_name : newResult.student_name} onChange={(e) => editingResult ? setEditingResult({...editingResult, student_name: e.target.value}) : setNewResult({...newResult, student_name: e.target.value})} className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Class</label>
                  <input type="text" value={editingResult ? editingResult.class_name : newResult.class_name} onChange={(e) => editingResult ? setEditingResult({...editingResult, class_name: e.target.value}) : setNewResult({...newResult, class_name: e.target.value})} className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Percentage / Grade</label>
                  <input type="text" value={editingResult ? editingResult.percentage : newResult.percentage} onChange={(e) => editingResult ? setEditingResult({...editingResult, percentage: e.target.value}) : setNewResult({...newResult, percentage: e.target.value})} placeholder="e.g. 95%" className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Year</label>
                  <input type="text" value={editingResult ? editingResult.year : newResult.year} onChange={(e) => editingResult ? setEditingResult({...editingResult, year: e.target.value}) : setNewResult({...newResult, year: e.target.value})} placeholder="e.g. 2024" className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all" />
                </div>
                <div className="sm:col-span-2 flex gap-2 pt-2">
                  <button type="submit" className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl transition-colors flex items-center justify-center gap-2">
                    {editingResult ? <Save size={18} /> : <GraduationCap size={18} />}
                    {editingResult ? 'Update Result' : 'Add Result'}
                  </button>
                  {editingResult && (
                    <button type="button" onClick={() => setEditingResult(null)} className="px-6 py-3 bg-slate-200 hover:bg-slate-300 text-slate-700 font-bold rounded-xl transition-colors flex items-center justify-center gap-2">
                      <X size={18} /> Cancel
                    </button>
                  )}
                </div>
              </form>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 text-xs font-bold text-slate-500 uppercase tracking-widest">
                    <th className="p-4">Student Name</th>
                    <th className="p-4">Class</th>
                    <th className="p-4">Percentage</th>
                    <th className="p-4">Year</th>
                    <th className="p-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {(data?.student_results || []).map((result) => (
                    <tr key={result.id} className="border-b border-slate-100 hover:bg-slate-50">
                      <td className="p-4 font-bold text-slate-800">{result.student_name}</td>
                      <td className="p-4 text-slate-600">{result.class_name}</td>
                      <td className="p-4 font-bold text-blue-600">{result.percentage}</td>
                      <td className="p-4 text-slate-600">{result.year}</td>
                      <td className="p-4 text-right flex justify-end gap-2">
                        <button
                          onClick={() => setEditingResult(result)}
                          className="p-2 text-blue-600 hover:bg-blue-100 rounded-lg transition-colors"
                          title="Edit"
                        >
                          <Edit2 size={18} />
                        </button>
                        <button
                          onClick={async () => {
                            if (!confirm('Are you sure you want to delete this result?')) return;
                            try {
                              const res = await fetch(`/api/admin/student_results/${result.id}`, {
                                method: 'DELETE',
                                headers: { 'Authorization': `Bearer ${token}` }
                              });
                              if (res.ok) {
                                showMessage('Result deleted');
                                onDataChange();
                              }
                            } catch (e) {}
                          }}
                          className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                          title="Delete"
                        >
                          <Trash2 size={18} />
                        </button>
                      </td>
                    </tr>
                  ))}
                  {(data?.student_results || []).length === 0 && (
                    <tr>
                      <td colSpan={5} className="p-8 text-center text-slate-500">No student results found.</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'settings' && (
          <div className="space-y-6 max-w-2xl">
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">School Logo</label>
              <div className="flex items-center gap-4">
                {logo && (
                  <img src={logo} alt="Logo Preview" className="w-16 h-16 object-contain bg-slate-50 border border-slate-200 rounded-lg p-1" />
                )}
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) {
                      const reader = new FileReader();
                      reader.onload = (ev) => setLogo(ev.target?.result as string);
                      reader.readAsDataURL(file);
                    }
                  }}
                  className="block w-full text-sm text-gray-500
                    file:mr-4 file:py-2 file:px-4
                    file:rounded-full file:border-0
                    file:text-sm file:font-semibold
                    file:bg-blue-50 file:text-blue-700
                    hover:file:bg-blue-100 cursor-pointer"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">Phone</label>
              <input
                type="text"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">Address</label>
              <input
                type="text"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>
            <div className="pt-6 border-t border-gray-100">
              <label className="block text-sm font-bold text-gray-700 mb-2">Change Admin Password (Optional)</label>
              <input
                type="password"
                placeholder="Leave blank to keep current password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>
            <button
              onClick={saveSettings}
              className="flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
            >
              <Save size={20} /> Save Settings
            </button>
          </div>
        )}

        {activeTab === 'slideshow' && (
          <div>
            <div className="mb-8 p-6 bg-gray-50 rounded-lg border border-gray-200">
              <label className="block text-sm font-bold text-gray-700 mb-4">Upload New Slide (Max 5MB)</label>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => e.target.files && uploadImage('slideshow', e.target.files[0])}
                disabled={uploading}
                className="block w-full text-sm text-gray-500
                  file:mr-4 file:py-2 file:px-4
                  file:rounded-full file:border-0
                  file:text-sm file:font-semibold
                  file:bg-blue-50 file:text-blue-700
                  hover:file:bg-blue-100 cursor-pointer"
              />
              {uploading && <p className="text-blue-600 mt-2 text-sm font-medium">Uploading...</p>}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
              {data?.slideshow?.map((img) => (
                <div key={img.id} className="relative group rounded-lg overflow-hidden border border-gray-200 shadow-sm">
                  <img src={img.image_data} alt="Slide" className="w-full h-48 object-cover" />
                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <button
                      onClick={() => deleteImage('slideshow', img.id)}
                      className="bg-red-600 text-white p-3 rounded-full hover:bg-red-700 transition-colors"
                      title="Delete Image"
                    >
                      <Trash2 size={24} />
                    </button>
                  </div>
                </div>
              ))}
              {data?.slideshow?.length === 0 && <p className="text-gray-500 italic col-span-full">No slideshow images added yet.</p>}
            </div>
          </div>
        )}

        {activeTab === 'gallery' && (
          <div>
            <div className="mb-8 p-6 bg-gray-50 rounded-lg border border-gray-200">
              <label className="block text-sm font-bold text-gray-700 mb-4">Upload Gallery Image (Max 5MB)</label>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => e.target.files && uploadImage('gallery', e.target.files[0])}
                disabled={uploading}
                className="block w-full text-sm text-gray-500
                  file:mr-4 file:py-2 file:px-4
                  file:rounded-full file:border-0
                  file:text-sm file:font-semibold
                  file:bg-blue-50 file:text-blue-700
                  hover:file:bg-blue-100 cursor-pointer"
              />
              {uploading && <p className="text-blue-600 mt-2 text-sm font-medium">Uploading...</p>}
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
              {data?.gallery?.map((img) => (
                <div key={img.id} className="relative group rounded-lg overflow-hidden border border-gray-200 shadow-sm aspect-square">
                  <img src={img.image_data} alt="Gallery" className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <button
                      onClick={() => deleteImage('gallery', img.id)}
                      className="bg-red-600 text-white p-2 rounded-full hover:bg-red-700 transition-colors"
                      title="Delete Image"
                    >
                      <Trash2 size={20} />
                    </button>
                  </div>
                </div>
              ))}
              {data?.gallery?.length === 0 && <p className="text-gray-500 italic col-span-full">No gallery images added yet.</p>}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
