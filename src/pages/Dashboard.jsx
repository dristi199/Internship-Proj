import React from 'react';
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { HiArrowRight } from 'react-icons/hi';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import {
    BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer
} from 'recharts';

const Dashboard = () => {
    const { user } = useSelector((state) => state.auth);
    const { leaves, leaveBalance } = useSelector((state) => state.leave);
    const { totalPresentDays, totalWorkingDays } = useSelector((state) => state.attendance);
    const { netSalary } = useSelector((state) => state.payroll);

    const totalLeavesTaken = (15 - leaveBalance.sick) + (12 - leaveBalance.casual) + (20 - leaveBalance.annual);
    const totalLeaveBalance = leaveBalance.sick + leaveBalance.casual + leaveBalance.annual;
    const attendancePct = totalWorkingDays > 0 ? Math.round((totalPresentDays / totalWorkingDays) * 100) : 0;

    const recentLeaves = leaves.slice(0, 5);

    const leaveChartData = [
        { name: 'Sick', used: 15 - leaveBalance.sick, remaining: leaveBalance.sick },
        { name: 'Casual', used: 12 - leaveBalance.casual, remaining: leaveBalance.casual },
        { name: 'Annual', used: 20 - leaveBalance.annual, remaining: leaveBalance.annual },
    ];

    const upcomingHolidays = [
        { date: 'Mar 25', name: 'National Holiday', type: 'National' },
        { date: 'Apr 14', name: 'Spring Festival', type: 'Public' },
        { date: 'May 01', name: 'Labour Day', type: 'Public' },
        { date: 'Jun 05', name: 'Environment Day', type: 'Optional' },
    ];

    const statusVariantMap = {
        pending: 'warning',
        approved: 'success',
        rejected: 'danger',
        cancelled: 'default',
    };

    const statCards = [
        { label: 'Leaves Taken', value: totalLeavesTaken },
        { label: 'Leave Balance', value: totalLeaveBalance },
        { label: 'Attendance', value: `${attendancePct}%` },
        { label: 'Current Salary', value: `NPR ${netSalary.toLocaleString()}` },
    ];

    return (
        <div className="space-y-6">
            {/* Page Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-xl font-semibold text-gray-900 dark:text-white">Dashboard</h1>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">
                        {user?.employeeId} &middot; {user?.department}
                    </p>
                </div>
            </div>

            {/* Stat Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
                {statCards.map((card) => (
                    <div
                        key={card.label}
                        className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-5"
                    >
                        <p className="text-xs text-gray-500 dark:text-gray-400 font-medium uppercase tracking-wide">{card.label}</p>
                        <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">{card.value}</p>
                    </div>
                ))}
            </div>

            {/* Charts + Holidays Row */}
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
                {/* Leave Balance Chart */}
                <div className="xl:col-span-2">
                    <Card title="Leave Balance" subtitle="Allocation vs usage">
                        <ResponsiveContainer width="100%" height={220}>
                            <BarChart data={leaveChartData} barGap={4}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" vertical={false} />
                                <XAxis dataKey="name" tick={{ fontSize: 12 }} axisLine={false} tickLine={false} />
                                <YAxis tick={{ fontSize: 12 }} axisLine={false} tickLine={false} />
                                <Tooltip
                                    contentStyle={{
                                        borderRadius: '6px',
                                        border: '1px solid #e5e7eb',
                                        boxShadow: '0 1px 4px rgba(0,0,0,0.06)',
                                        fontSize: '12px',
                                    }}
                                />
                                <Bar dataKey="used" name="Used" fill="#ef4444" radius={[3, 3, 0, 0]} />
                                <Bar dataKey="remaining" name="Remaining" fill="#22c55e" radius={[3, 3, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                        <div className="flex items-center gap-5 mt-2">
                            <div className="flex items-center gap-1.5"><span className="w-3 h-3 bg-red-500 rounded-sm inline-block" /><span className="text-xs text-gray-500">Used</span></div>
                            <div className="flex items-center gap-1.5"><span className="w-3 h-3 bg-green-500 rounded-sm inline-block" /><span className="text-xs text-gray-500">Remaining</span></div>
                        </div>
                    </Card>
                </div>

                {/* Upcoming Holidays */}
                <Card title="Upcoming Holidays">
                    <div className="space-y-3">
                        {upcomingHolidays.map((h, i) => (
                            <div key={i} className="flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                    <span className="text-xs font-mono text-gray-500 dark:text-gray-400 w-12">{h.date}</span>
                                    <p className="text-sm text-gray-700 dark:text-gray-200">{h.name}</p>
                                </div>
                                <Badge variant={h.type === 'Optional' ? 'warning' : 'primary'} size="xs">
                                    {h.type}
                                </Badge>
                            </div>
                        ))}
                    </div>
                </Card>
            </div>

            {/* Recent Leave Requests */}
            <Card
                title="Recent Leave Requests"
                action={
                    <Link to="/leave" className="text-sm text-blue-600 hover:text-blue-800 flex items-center gap-1">
                        View all <HiArrowRight className="w-3.5 h-3.5" />
                    </Link>
                }
            >
                {recentLeaves.length === 0 ? (
                    <p className="text-sm text-gray-400 text-center py-8">No leave requests yet.</p>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm">
                            <thead>
                                <tr className="text-left text-xs text-gray-400 dark:text-gray-500 uppercase tracking-wide border-b border-gray-100 dark:border-gray-700">
                                    <th className="pb-2 pr-4 font-medium">Type</th>
                                    <th className="pb-2 pr-4 font-medium">Duration</th>
                                    <th className="pb-2 pr-4 font-medium">Days</th>
                                    <th className="pb-2 font-medium">Status</th>
                                </tr>
                            </thead>
                            <tbody>
                                {recentLeaves.map((leave) => (
                                    <tr key={leave.id} className="border-b border-gray-50 dark:border-gray-700/50 last:border-0">
                                        <td className="py-2.5 pr-4 text-gray-700 dark:text-gray-200 capitalize">
                                            {leave.type} Leave
                                        </td>
                                        <td className="py-2.5 pr-4 text-gray-500 dark:text-gray-400">
                                            {leave.startDate} – {leave.endDate}
                                        </td>
                                        <td className="py-2.5 pr-4 text-gray-500 dark:text-gray-400">{leave.days}d</td>
                                        <td className="py-2.5">
                                            <Badge variant={statusVariantMap[leave.status]} dot>
                                                {leave.status.charAt(0).toUpperCase() + leave.status.slice(1)}
                                            </Badge>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </Card>
        </div>
    );
};

export default Dashboard;
