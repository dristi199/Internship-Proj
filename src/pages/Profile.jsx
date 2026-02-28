import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import {
    HiPencil, HiCamera, HiUser, HiBriefcase, HiPhone,
    HiLocationMarker, HiMail, HiCalendar, HiIdentification,
} from 'react-icons/hi';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import { updateUserProfile } from '../features/auth/authSlice';
import toast from 'react-hot-toast';

const Profile = () => {
    const dispatch = useDispatch();
    const { user } = useSelector((state) => state.auth);

    const [isEditing, setIsEditing] = useState(false);
    const [form, setForm] = useState({
        phone: user?.phone || '',
        address: user?.address || '',
        name: user?.name || '',
    });
    const [errors, setErrors] = useState({});

    const validate = () => {
        const errs = {};
        if (!form.name.trim()) errs.name = 'Name cannot be empty';
        if (!form.phone.trim()) errs.phone = 'Phone is required';
        if (!form.address.trim()) errs.address = 'Address is required';
        return errs;
    };

    const handleSave = () => {
        const errs = validate();
        if (Object.keys(errs).length > 0) {
            setErrors(errs);
            return;
        }
        dispatch(updateUserProfile(form));
        toast.success('Profile updated successfully!');
        setIsEditing(false);
        setErrors({});
    };

    const handleCancel = () => {
        setForm({ phone: user?.phone || '', address: user?.address || '', name: user?.name || '' });
        setErrors({});
        setIsEditing(false);
    };

    const infoFields = [
        { icon: HiIdentification, label: 'Employee ID', value: user?.employeeId },
        { icon: HiMail, label: 'Email Address', value: user?.email },
        { icon: HiBriefcase, label: 'Role', value: user?.role },
        { icon: HiUser, label: 'Department', value: user?.department },
        { icon: HiCalendar, label: 'Join Date', value: user?.joinDate },
    ];

    const stats = [
        { label: 'Years at Company', value: user?.joinDate ? Math.floor((new Date() - new Date(user.joinDate)) / (365.25 * 24 * 60 * 60 * 1000)) : 0 },
        { label: 'Department', value: user?.department },
        { label: 'Status', value: 'Active' },
    ];

    return (
        <div className="space-y-6 max-w-5xl">
            <div>
                <h1 className="text-2xl font-bold text-gray-800 dark:text-white">My Profile</h1>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">View and manage your personal information</p>
            </div>

            {/* Profile Hero */}
            <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-2xl p-6 text-white shadow-xl">
                <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">
                    {/* Avatar */}
                    <div className="relative group">
                        <div className="w-24 h-24 rounded-2xl bg-white/20 border-4 border-white/30 flex items-center justify-center text-4xl font-bold">
                            {user?.name?.charAt(0) || 'U'}
                        </div>
                        <button
                            className="absolute inset-0 rounded-2xl bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                            onClick={() => toast('Photo upload coming soon!')}
                            title="Upload photo"
                        >
                            <HiCamera className="w-6 h-6 text-white" />
                        </button>
                    </div>

                    {/* Info */}
                    <div className="text-center sm:text-left flex-1">
                        <h2 className="text-2xl font-bold">{user?.name}</h2>
                        <p className="text-blue-200 text-sm mt-0.5">{user?.role} · {user?.department}</p>
                        <div className="flex flex-wrap gap-3 mt-4 justify-center sm:justify-start">
                            {stats.map((s, i) => (
                                <div key={i} className="px-4 py-2 bg-white/10 rounded-xl text-center">
                                    <p className="text-base font-bold">{s.value}</p>
                                    <p className="text-blue-200 text-xs">{s.label}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Edit Button */}
                    {!isEditing && (
                        <Button
                            variant="ghost"
                            className="text-white hover:bg-white/10 border border-white/30"
                            icon={HiPencil}
                            onClick={() => setIsEditing(true)}
                        >
                            Edit Profile
                        </Button>
                    )}
                </div>
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
                {/* Personal Information */}
                <Card title="Personal Information" subtitle="Your account details">
                    <div className="space-y-4">
                        {infoFields.map(({ icon: Icon, label, value }) => (
                            <div key={label} className="flex items-start gap-3">
                                <div className="w-9 h-9 rounded-xl bg-blue-50 dark:bg-blue-900/30 flex items-center justify-center shrink-0">
                                    <Icon className="w-4 h-4 text-blue-600" />
                                </div>
                                <div>
                                    <p className="text-xs text-gray-500 dark:text-gray-400 font-medium">{label}</p>
                                    <p className="text-sm font-semibold text-gray-800 dark:text-gray-100 mt-0.5">{value || '—'}</p>
                                </div>
                            </div>
                        ))}

                        {/* Phone (editable) */}
                        <div className="flex items-start gap-3">
                            <div className="w-9 h-9 rounded-xl bg-blue-50 dark:bg-blue-900/30 flex items-center justify-center shrink-0">
                                <HiPhone className="w-4 h-4 text-blue-600" />
                            </div>
                            <div className="flex-1">
                                <p className="text-xs text-gray-500 dark:text-gray-400 font-medium">Phone Number</p>
                                {isEditing ? (
                                    <div className="mt-0.5">
                                        <input
                                            type="tel"
                                            value={form.phone}
                                            onChange={(e) => { setForm({ ...form, phone: e.target.value }); setErrors({ ...errors, phone: '' }); }}
                                            className={`w-full px-3 py-2 text-sm rounded-xl border outline-none
                        bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100
                        focus:ring-2 focus:ring-blue-500
                        ${errors.phone ? 'border-red-400' : 'border-gray-300 dark:border-gray-600'}`}
                                        />
                                        {errors.phone && <p className="text-xs text-red-500 mt-0.5">{errors.phone}</p>}
                                    </div>
                                ) : (
                                    <p className="text-sm font-semibold text-gray-800 dark:text-gray-100 mt-0.5">{user?.phone || '—'}</p>
                                )}
                            </div>
                        </div>

                        {/* Address (editable) */}
                        <div className="flex items-start gap-3">
                            <div className="w-9 h-9 rounded-xl bg-blue-50 dark:bg-blue-900/30 flex items-center justify-center shrink-0">
                                <HiLocationMarker className="w-4 h-4 text-blue-600" />
                            </div>
                            <div className="flex-1">
                                <p className="text-xs text-gray-500 dark:text-gray-400 font-medium">Address</p>
                                {isEditing ? (
                                    <div className="mt-0.5">
                                        <textarea
                                            rows={2}
                                            value={form.address}
                                            onChange={(e) => { setForm({ ...form, address: e.target.value }); setErrors({ ...errors, address: '' }); }}
                                            className={`w-full px-3 py-2 text-sm rounded-xl border outline-none resize-none
                        bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100
                        focus:ring-2 focus:ring-blue-500
                        ${errors.address ? 'border-red-400' : 'border-gray-300 dark:border-gray-600'}`}
                                        />
                                        {errors.address && <p className="text-xs text-red-500 mt-0.5">{errors.address}</p>}
                                    </div>
                                ) : (
                                    <p className="text-sm font-semibold text-gray-800 dark:text-gray-100 mt-0.5">{user?.address || '—'}</p>
                                )}
                            </div>
                        </div>

                        {/* Save/Cancel */}
                        {isEditing && (
                            <div className="flex gap-3 pt-2 border-t dark:border-gray-700">
                                <Button onClick={handleSave}>Save Changes</Button>
                                <Button variant="secondary" onClick={handleCancel}>Cancel</Button>
                            </div>
                        )}
                    </div>
                </Card>

                {/* Activity Summary */}
                <Card title="Activity Summary" subtitle="Your engagement at a glance">
                    <div className="space-y-4">
                        {[
                            { label: 'Leave Applications', value: 'View on Leave Page', link: '/leave', color: 'blue' },
                            { label: 'Attendance Rate', value: 'View on Attendance Page', link: '/attendance', color: 'green' },
                            { label: 'Payslips', value: 'View on Payroll Page', link: '/payroll', color: 'purple' },
                        ].map((item) => (
                            <div key={item.label} className={`flex items-center justify-between p-4 rounded-xl bg-${item.color}-50 dark:bg-${item.color}-900/20 border border-${item.color}-100 dark:border-${item.color}-800`}>
                                <span className="text-sm font-medium text-gray-700 dark:text-gray-200">{item.label}</span>
                                <a href={item.link} className={`text-xs font-semibold text-${item.color}-600 hover:underline`}>
                                    View →
                                </a>
                            </div>
                        ))}

                        <div className="p-4 rounded-xl bg-gray-50 dark:bg-gray-700/30 border border-gray-100 dark:border-gray-700">
                            <p className="text-sm font-semibold text-gray-700 dark:text-gray-200 mb-1">Account Security</p>
                            <p className="text-xs text-gray-500 dark:text-gray-400">
                                Last login: {new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                            </p>
                            <div className="mt-2 flex items-center gap-2">
                                <span className="w-2 h-2 bg-green-500 rounded-full" />
                                <span className="text-xs text-green-600 font-medium">Account Active</span>
                            </div>
                        </div>
                    </div>
                </Card>
            </div>
        </div>
    );
};

export default Profile;
