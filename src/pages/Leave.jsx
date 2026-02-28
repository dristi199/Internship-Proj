import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import {
    HiPlus, HiSearch, HiX, HiCalendar, HiFilter,
} from 'react-icons/hi';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';
import Modal from '../components/ui/Modal';
import { applyLeave, cancelLeave } from '../features/leave/leaveSlice';
import { calculateWorkingDays, getLeaveTypeLabel, isPastDate } from '../features/leave/leaveHelpers';
import toast from 'react-hot-toast';

const statusVariantMap = {
    pending: 'warning',
    approved: 'success',
    rejected: 'danger',
    cancelled: 'default',
};

const Leave = () => {
    const dispatch = useDispatch();
    const { leaves, leaveBalance } = useSelector((state) => state.leave);

    // Form state
    const [showForm, setShowForm] = useState(false);
    const [form, setForm] = useState({
        type: 'sick',
        startDate: '',
        endDate: '',
        reason: '',
    });
    const [formErrors, setFormErrors] = useState({});

    // Cancel confirmation
    const [cancelId, setCancelId] = useState(null);

    // Search & filter
    const [search, setSearch] = useState('');
    const [filterStatus, setFilterStatus] = useState('all');

    const today = new Date().toISOString().split('T')[0];
    const leaveDays = calculateWorkingDays(form.startDate, form.endDate);

    const validateForm = () => {
        const err = {};
        if (!form.startDate) err.startDate = 'Start date is required';
        else if (isPastDate(form.startDate)) err.startDate = 'Cannot apply for past dates';
        if (!form.endDate) err.endDate = 'End date is required';
        else if (form.endDate < form.startDate) err.endDate = 'End date must be ≥ start date';
        if (!form.reason.trim()) err.reason = 'Reason is required';
        if (leaveDays > leaveBalance[form.type])
            err.type = `Insufficient ${getLeaveTypeLabel(form.type)} balance (${leaveBalance[form.type]} days left)`;
        return err;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const errs = validateForm();
        if (Object.keys(errs).length > 0) {
            setFormErrors(errs);
            return;
        }
        dispatch(applyLeave(form));
        toast.success('Leave application submitted!');
        setShowForm(false);
        setForm({ type: 'sick', startDate: '', endDate: '', reason: '' });
        setFormErrors({});
    };

    const handleCancel = () => {
        dispatch(cancelLeave(cancelId));
        toast.success('Leave cancelled successfully');
        setCancelId(null);
    };

    const filteredLeaves = leaves.filter((l) => {
        const matchesSearch = l.reason.toLowerCase().includes(search.toLowerCase()) ||
            l.type.toLowerCase().includes(search.toLowerCase());
        const matchesStatus = filterStatus === 'all' || l.status === filterStatus;
        return matchesSearch && matchesStatus;
    });

    const totalAllowances = { sick: 15, casual: 12, annual: 20 };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                    <h1 className="text-2xl font-bold text-gray-800 dark:text-white">Leave Management</h1>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Apply and track your leave requests</p>
                </div>
                <Button icon={HiPlus} onClick={() => setShowForm(true)}>
                    Apply for Leave
                </Button>
            </div>

            {/* Leave Balance Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {[
                    { key: 'sick', label: 'Sick Leave', color: 'red', icon: '🤒' },
                    { key: 'casual', label: 'Casual Leave', color: 'blue', icon: '☀️' },
                    { key: 'annual', label: 'Annual Leave', color: 'green', icon: '🌴' },
                ].map(({ key, label, icon }) => {
                    const used = totalAllowances[key] - leaveBalance[key];
                    const pct = Math.round((leaveBalance[key] / totalAllowances[key]) * 100);
                    return (
                        <div key={key} className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 p-5 shadow-sm">
                            <div className="flex items-center justify-between mb-3">
                                <div>
                                    <span className="text-2xl">{icon}</span>
                                    <p className="text-sm font-semibold text-gray-700 dark:text-gray-200 mt-1">{label}</p>
                                </div>
                                <div className="text-right">
                                    <p className="text-2xl font-bold text-gray-800 dark:text-white">{leaveBalance[key]}</p>
                                    <p className="text-xs text-gray-500">of {totalAllowances[key]} days</p>
                                </div>
                            </div>
                            <div className="w-full bg-gray-100 dark:bg-gray-700 rounded-full h-2">
                                <div
                                    className="bg-blue-500 h-2 rounded-full transition-all duration-500"
                                    style={{ width: `${pct}%` }}
                                />
                            </div>
                            <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">{used} used · {leaveBalance[key]} remaining</p>
                        </div>
                    );
                })}
            </div>

            {/* Apply Leave Form */}
            {showForm && (
                <Card title="Apply for Leave" action={
                    <button onClick={() => setShowForm(false)} className="p-1.5 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors">
                        <HiX className="w-4 h-4 text-gray-500" />
                    </button>
                }>
                    <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {/* Leave Type */}
                        <div className="sm:col-span-2">
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                                Leave Type <span className="text-red-500">*</span>
                            </label>
                            <select
                                value={form.type}
                                onChange={(e) => {
                                    setForm({ ...form, type: e.target.value });
                                    setFormErrors({ ...formErrors, type: '' });
                                }}
                                className="w-full rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800
                  text-gray-900 dark:text-gray-100 px-4 py-2.5 text-sm outline-none
                  focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                            >
                                <option value="sick">Sick Leave ({leaveBalance.sick} days available)</option>
                                <option value="casual">Casual Leave ({leaveBalance.casual} days available)</option>
                                <option value="annual">Annual Leave ({leaveBalance.annual} days available)</option>
                            </select>
                            {formErrors.type && <p className="text-xs text-red-500 mt-1">{formErrors.type}</p>}
                        </div>

                        {/* Start Date */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                                Start Date <span className="text-red-500">*</span>
                            </label>
                            <input
                                type="date"
                                min={today}
                                value={form.startDate}
                                onChange={(e) => {
                                    setForm({ ...form, startDate: e.target.value });
                                    setFormErrors({ ...formErrors, startDate: '' });
                                }}
                                className={`w-full rounded-xl border px-4 py-2.5 text-sm outline-none bg-white dark:bg-gray-800
                  text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-blue-500 focus:border-blue-500
                  ${formErrors.startDate ? 'border-red-400' : 'border-gray-300 dark:border-gray-600'}`}
                            />
                            {formErrors.startDate && <p className="text-xs text-red-500 mt-1">{formErrors.startDate}</p>}
                        </div>

                        {/* End Date */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                                End Date <span className="text-red-500">*</span>
                            </label>
                            <input
                                type="date"
                                min={form.startDate || today}
                                value={form.endDate}
                                onChange={(e) => {
                                    setForm({ ...form, endDate: e.target.value });
                                    setFormErrors({ ...formErrors, endDate: '' });
                                }}
                                className={`w-full rounded-xl border px-4 py-2.5 text-sm outline-none bg-white dark:bg-gray-800
                  text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-blue-500 focus:border-blue-500
                  ${formErrors.endDate ? 'border-red-400' : 'border-gray-300 dark:border-gray-600'}`}
                            />
                            {formErrors.endDate && <p className="text-xs text-red-500 mt-1">{formErrors.endDate}</p>}
                        </div>

                        {/* Auto-calculated Days */}
                        {form.startDate && form.endDate && leaveDays > 0 && (
                            <div className="sm:col-span-2">
                                <div className="flex items-center gap-2 px-4 py-3 bg-blue-50 dark:bg-blue-900/20 rounded-xl border border-blue-100 dark:border-blue-800">
                                    <HiCalendar className="w-4 h-4 text-blue-600" />
                                    <span className="text-sm text-blue-700 dark:text-blue-300 font-medium">
                                        Duration: <strong>{leaveDays} working day{leaveDays !== 1 ? 's' : ''}</strong>
                                    </span>
                                </div>
                            </div>
                        )}

                        {/* Reason */}
                        <div className="sm:col-span-2">
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                                Reason <span className="text-red-500">*</span>
                            </label>
                            <textarea
                                rows={3}
                                placeholder="Enter reason for leave..."
                                value={form.reason}
                                onChange={(e) => {
                                    setForm({ ...form, reason: e.target.value });
                                    setFormErrors({ ...formErrors, reason: '' });
                                }}
                                className={`w-full rounded-xl border px-4 py-2.5 text-sm outline-none bg-white dark:bg-gray-800
                  text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-none
                  ${formErrors.reason ? 'border-red-400' : 'border-gray-300 dark:border-gray-600'}`}
                            />
                            {formErrors.reason && <p className="text-xs text-red-500 mt-1">{formErrors.reason}</p>}
                        </div>

                        {/* Submit */}
                        <div className="sm:col-span-2 flex gap-3">
                            <Button type="submit">Submit Application</Button>
                            <Button variant="secondary" onClick={() => { setShowForm(false); setFormErrors({}); }}>
                                Cancel
                            </Button>
                        </div>
                    </form>
                </Card>
            )}

            {/* Leave History */}
            <Card
                title="Leave History"
                subtitle={`${filteredLeaves.length} records found`}
                action={
                    <div className="flex items-center gap-2">
                        <div className="relative">
                            <HiSearch className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                            <input
                                type="text"
                                placeholder="Search..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                className="pl-9 pr-4 py-2 text-sm border border-gray-200 dark:border-gray-600 rounded-xl
                  bg-white dark:bg-gray-900 text-gray-800 dark:text-gray-100 outline-none
                  focus:ring-2 focus:ring-blue-500 w-36"
                            />
                        </div>
                        <select
                            value={filterStatus}
                            onChange={(e) => setFilterStatus(e.target.value)}
                            className="py-2 px-3 text-sm border border-gray-200 dark:border-gray-600 rounded-xl
                bg-white dark:bg-gray-900 text-gray-800 dark:text-gray-100 outline-none focus:ring-2 focus:ring-blue-500"
                        >
                            <option value="all">All Status</option>
                            <option value="pending">Pending</option>
                            <option value="approved">Approved</option>
                            <option value="rejected">Rejected</option>
                            <option value="cancelled">Cancelled</option>
                        </select>
                    </div>
                }
            >
                {filteredLeaves.length === 0 ? (
                    <div className="text-center py-12">
                        <HiCalendar className="w-12 h-12 text-gray-300 dark:text-gray-600 mx-auto mb-3" />
                        <p className="text-gray-500 dark:text-gray-400">No leave records found</p>
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm">
                            <thead>
                                <tr className="text-left text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wide border-b border-gray-100 dark:border-gray-700">
                                    <th className="pb-3 pr-4">Type</th>
                                    <th className="pb-3 pr-4">From</th>
                                    <th className="pb-3 pr-4">To</th>
                                    <th className="pb-3 pr-4">Days</th>
                                    <th className="pb-3 pr-4">Reason</th>
                                    <th className="pb-3 pr-4">Applied On</th>
                                    <th className="pb-3 pr-4">Status</th>
                                    <th className="pb-3">Action</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
                                {filteredLeaves.map((leave) => (
                                    <tr key={leave.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/30 transition-colors">
                                        <td className="py-3 pr-4 font-medium text-gray-700 dark:text-gray-200 capitalize whitespace-nowrap">
                                            {getLeaveTypeLabel(leave.type)}
                                        </td>
                                        <td className="py-3 pr-4 text-gray-500 dark:text-gray-400 whitespace-nowrap">{leave.startDate}</td>
                                        <td className="py-3 pr-4 text-gray-500 dark:text-gray-400 whitespace-nowrap">{leave.endDate}</td>
                                        <td className="py-3 pr-4 text-gray-600 dark:text-gray-300">{leave.days}d</td>
                                        <td className="py-3 pr-4 text-gray-600 dark:text-gray-300 max-w-[160px] truncate">{leave.reason}</td>
                                        <td className="py-3 pr-4 text-gray-500 dark:text-gray-400 whitespace-nowrap">{leave.appliedOn}</td>
                                        <td className="py-3 pr-4">
                                            <Badge variant={statusVariantMap[leave.status]} dot size="xs">
                                                {leave.status.charAt(0).toUpperCase() + leave.status.slice(1)}
                                            </Badge>
                                        </td>
                                        <td className="py-3">
                                            {leave.status === 'pending' && (
                                                <Button
                                                    variant="danger"
                                                    size="sm"
                                                    onClick={() => setCancelId(leave.id)}
                                                >
                                                    Cancel
                                                </Button>
                                            )}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </Card>

            {/* Cancel Confirmation Modal */}
            <Modal
                isOpen={!!cancelId}
                onClose={() => setCancelId(null)}
                title="Cancel Leave Request"
                onConfirm={handleCancel}
                confirmText="Yes, Cancel"
                confirmVariant="danger"
                cancelText="Keep It"
            >
                <p className="text-sm text-gray-600 dark:text-gray-300">
                    Are you sure you want to cancel this leave request? The leave days will be restored to your balance.
                </p>
            </Modal>
        </div>
    );
};

export default Leave;
