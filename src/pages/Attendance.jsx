import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import {
    HiCheckCircle, HiXCircle, HiClock, HiArrowRight
} from 'react-icons/hi';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';
import { markAttendance, markCheckOut } from '../features/attendance/attendanceSlice';
import toast from 'react-hot-toast';
import {
    AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer
} from 'recharts';

const Attendance = () => {
    const dispatch = useDispatch();
    const { records, totalPresentDays, totalWorkingDays, todayMarked } = useSelector(
        (state) => state.attendance
    );

    const today = new Date().toISOString().split('T')[0];
    const todayRecord = records.find((r) => r.date === today);
    const attendancePct = totalWorkingDays > 0
        ? Math.round((totalPresentDays / totalWorkingDays) * 100)
        : 0;

    const handleMarkAttendance = () => {
        if (todayRecord) {
            toast.error('Attendance already marked for today');
            return;
        }
        dispatch(markAttendance());
        toast.success('Attendance marked successfully! ✅');
    };

    const handleCheckOut = () => {
        if (!todayRecord) {
            toast.error('Please mark attendance first');
            return;
        }
        if (todayRecord.checkOut) {
            toast.error('Already checked out today');
            return;
        }
        dispatch(markCheckOut());
        toast.success('Checked out successfully!');
    };

    // Build chart data from last 14 days of records
    const chartData = records.slice(0, 14).reverse().map((r) => ({
        date: r.date.slice(5),
        present: r.status === 'present' ? 1 : 0,
    }));

    // Monthly summary
    const presentCount = records.filter((r) => r.status === 'present').length;
    const absentCount = records.filter((r) => r.status === 'absent').length;

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-bold text-gray-800 dark:text-white">Attendance</h1>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Track your daily attendance</p>
            </div>

            {/* Summary Cards */}
            <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
                {[
                    { label: 'Total Working Days', value: totalWorkingDays, color: 'blue', icon: '📅' },
                    { label: 'Days Present', value: presentCount, color: 'green', icon: '✅' },
                    { label: 'Days Absent', value: absentCount, color: 'red', icon: '❌' },
                    { label: 'Attendance Rate', value: `${attendancePct}%`, color: 'purple', icon: '📊' },
                ].map((card) => (
                    <div
                        key={card.label}
                        className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 p-5 shadow-sm hover:shadow-md transition-all"
                    >
                        <p className="text-2xl mb-1">{card.icon}</p>
                        <p className="text-2xl font-bold text-gray-800 dark:text-white">{card.value}</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{card.label}</p>
                    </div>
                ))}
            </div>

            {/* Today's Attendance Action */}
            <Card title="Today's Attendance" subtitle={today}>
                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
                    {/* Status */}
                    <div className="flex items-center gap-3">
                        {todayRecord ? (
                            <>
                                <div className="w-12 h-12 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
                                    <HiCheckCircle className="w-7 h-7 text-green-600" />
                                </div>
                                <div>
                                    <p className="font-semibold text-green-600">Attendance Marked</p>
                                    <p className="text-xs text-gray-500">Check-in: {todayRecord.checkIn}</p>
                                    {todayRecord.checkOut && (
                                        <p className="text-xs text-gray-500">Check-out: {todayRecord.checkOut}</p>
                                    )}
                                </div>
                            </>
                        ) : (
                            <>
                                <div className="w-12 h-12 rounded-full bg-yellow-100 dark:bg-yellow-900/30 flex items-center justify-center">
                                    <HiClock className="w-7 h-7 text-yellow-600" />
                                </div>
                                <div>
                                    <p className="font-semibold text-yellow-600">Not Marked Yet</p>
                                    <p className="text-xs text-gray-500">Click to mark your attendance</p>
                                </div>
                            </>
                        )}
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-3 sm:ml-auto">
                        <Button
                            onClick={handleMarkAttendance}
                            disabled={!!todayRecord}
                            variant={todayRecord ? 'secondary' : 'primary'}
                            icon={HiCheckCircle}
                        >
                            {todayRecord ? 'Present ✓' : 'Mark Present'}
                        </Button>
                        {todayRecord && !todayRecord.checkOut && (
                            <Button variant="warning" onClick={handleCheckOut} icon={HiArrowRight}>
                                Check Out
                            </Button>
                        )}
                    </div>
                </div>
            </Card>

            {/* Attendance Trend Chart */}
            <Card title="14-Day Attendance Trend" subtitle="Daily presence overview">
                <ResponsiveContainer width="100%" height={160}>
                    <AreaChart data={chartData}>
                        <defs>
                            <linearGradient id="attendanceGrad" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                                <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                            </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                        <XAxis dataKey="date" tick={{ fontSize: 11 }} />
                        <YAxis tick={false} domain={[0, 1]} />
                        <Tooltip
                            contentStyle={{ borderRadius: '12px', border: 'none', fontSize: '12px' }}
                            formatter={(v) => [v === 1 ? 'Present' : 'Absent', 'Status']}
                        />
                        <Area
                            type="monotone"
                            dataKey="present"
                            stroke="#3b82f6"
                            strokeWidth={2}
                            fill="url(#attendanceGrad)"
                        />
                    </AreaChart>
                </ResponsiveContainer>
                {/* Progress bar */}
                <div className="mt-4">
                    <div className="flex justify-between text-xs text-gray-500 mb-1.5">
                        <span>Overall Attendance</span>
                        <span className="font-semibold">{attendancePct}%</span>
                    </div>
                    <div className="w-full bg-gray-100 dark:bg-gray-700 rounded-full h-3">
                        <div
                            className={`h-3 rounded-full transition-all duration-700 ${attendancePct >= 75 ? 'bg-green-500' : attendancePct >= 50 ? 'bg-yellow-500' : 'bg-red-500'
                                }`}
                            style={{ width: `${attendancePct}%` }}
                        />
                    </div>
                    <p className={`text-xs mt-1.5 font-medium ${attendancePct >= 75 ? 'text-green-600' : 'text-yellow-600'}`}>
                        {attendancePct >= 75 ? '✅ Good standing' : '⚠️ Below required 75%'}
                    </p>
                </div>
            </Card>

            {/* Attendance History */}
            <Card title="Attendance History" subtitle="Last 30 working days">
                <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                        <thead>
                            <tr className="text-left text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wide border-b border-gray-100 dark:border-gray-700">
                                <th className="pb-3 pr-4">Date</th>
                                <th className="pb-3 pr-4">Day</th>
                                <th className="pb-3 pr-4">Status</th>
                                <th className="pb-3 pr-4">Check In</th>
                                <th className="pb-3">Check Out</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
                            {records.slice(0, 20).map((record) => {
                                const d = new Date(record.date);
                                return (
                                    <tr key={record.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/30 transition-colors">
                                        <td className="py-3 pr-4 font-medium text-gray-700 dark:text-gray-200 whitespace-nowrap">
                                            {record.date}
                                        </td>
                                        <td className="py-3 pr-4 text-gray-500 dark:text-gray-400">
                                            {d.toLocaleDateString('en-US', { weekday: 'short' })}
                                        </td>
                                        <td className="py-3 pr-4">
                                            <Badge
                                                variant={record.status === 'present' ? 'success' : 'danger'}
                                                dot
                                                size="xs"
                                            >
                                                {record.status.charAt(0).toUpperCase() + record.status.slice(1)}
                                            </Badge>
                                        </td>
                                        <td className="py-3 pr-4 text-gray-500 dark:text-gray-400">
                                            {record.checkIn || '—'}
                                        </td>
                                        <td className="py-3 text-gray-500 dark:text-gray-400">
                                            {record.checkOut || '—'}
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>
            </Card>
        </div>
    );
};

export default Attendance;
