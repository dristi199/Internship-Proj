import React from 'react';
import { useSelector } from 'react-redux';
import {
    HiDownload, HiCurrencyDollar, HiTrendingUp, HiTrendingDown, HiDocumentText
} from 'react-icons/hi';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';
import toast from 'react-hot-toast';
import {
    PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend
} from 'recharts';

const Payroll = () => {
    const { basicSalary, allowances, deductions, netSalary, payslips } = useSelector(
        (state) => state.payroll
    );

    const totalAllowances = Object.values(allowances).reduce((a, b) => a + b, 0);
    const totalDeductions = Object.values(deductions).reduce((a, b) => a + b, 0);

    const handleDownload = (month) => {
        toast.success(`Downloading payslip for ${month}...`);
    };

    const pieData = [
        { name: 'Net Salary', value: netSalary },
        { name: 'Deductions', value: totalDeductions },
    ];
    const COLORS = ['#3b82f6', '#ef4444'];

    const allowanceItems = [
        { label: 'House Rent Allowance (HRA)', value: allowances.hra, key: 'hra' },
        { label: 'Travel Allowance', value: allowances.travel, key: 'travel' },
        { label: 'Medical Allowance', value: allowances.medical, key: 'medical' },
        { label: 'Special Allowance', value: allowances.special, key: 'special' },
    ];

    const deductionItems = [
        { label: 'Provident Fund (PF)', value: deductions.pf, key: 'pf' },
        { label: 'Income Tax (TDS)', value: deductions.tax, key: 'tax' },
        { label: 'Health Insurance', value: deductions.insurance, key: 'insurance' },
    ];

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-bold text-gray-800 dark:text-white">Payroll</h1>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Salary breakdown and payslip history</p>
            </div>

            {/* Salary Summary Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="bg-gradient-to-br from-blue-500 to-blue-700 rounded-2xl p-5 text-white shadow-lg">
                    <HiCurrencyDollar className="w-6 h-6 mb-3 opacity-80" />
                    <p className="text-3xl font-bold">${basicSalary.toLocaleString()}</p>
                    <p className="text-blue-100 text-sm mt-1">Basic Salary</p>
                </div>
                <div className="bg-gradient-to-br from-green-500 to-green-700 rounded-2xl p-5 text-white shadow-lg">
                    <HiTrendingUp className="w-6 h-6 mb-3 opacity-80" />
                    <p className="text-3xl font-bold">+${totalAllowances.toLocaleString()}</p>
                    <p className="text-green-100 text-sm mt-1">Total Allowances</p>
                </div>
                <div className="bg-gradient-to-br from-red-500 to-red-700 rounded-2xl p-5 text-white shadow-lg">
                    <HiTrendingDown className="w-6 h-6 mb-3 opacity-80" />
                    <p className="text-3xl font-bold">-${totalDeductions.toLocaleString()}</p>
                    <p className="text-red-100 text-sm mt-1">Total Deductions</p>
                </div>
            </div>

            {/* Net Salary Hero */}
            <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-2xl p-6 text-white shadow-xl">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                    <div>
                        <p className="text-blue-200 text-sm font-medium">💰 Net Take-Home Salary</p>
                        <p className="text-5xl font-bold mt-2">${netSalary.toLocaleString()}</p>
                        <p className="text-blue-200 text-sm mt-2">per month · {new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}</p>
                    </div>
                    <div className="flex flex-col gap-2">
                        <div className="flex gap-2">
                            <div className="px-3 py-1.5 bg-white/10 rounded-lg text-sm">
                                <span className="text-blue-200">CTC: </span>
                                <span className="font-semibold">${(basicSalary + totalAllowances).toLocaleString()}</span>
                            </div>
                            <div className="px-3 py-1.5 bg-white/10 rounded-lg text-sm">
                                <span className="text-blue-200">Deductions: </span>
                                <span className="font-semibold">${totalDeductions.toLocaleString()}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Breakdown + Chart */}
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
                {/* Salary Breakdown */}
                <div className="xl:col-span-2 space-y-4">
                    {/* Allowances */}
                    <Card title="Allowances" subtitle="Additional components">
                        <div className="space-y-3">
                            {allowanceItems.map((item) => (
                                <div key={item.key} className="flex items-center justify-between">
                                    <div className="flex items-center gap-2">
                                        <div className="w-2 h-2 bg-green-400 rounded-full" />
                                        <span className="text-sm text-gray-700 dark:text-gray-300">{item.label}</span>
                                    </div>
                                    <span className="text-sm font-semibold text-green-600">+${item.value.toLocaleString()}</span>
                                </div>
                            ))}
                            <div className="border-t dark:border-gray-700 pt-3 flex items-center justify-between">
                                <span className="text-sm font-semibold text-gray-700 dark:text-gray-200">Total Allowances</span>
                                <span className="text-sm font-bold text-green-600">+${totalAllowances.toLocaleString()}</span>
                            </div>
                        </div>
                    </Card>

                    {/* Deductions */}
                    <Card title="Deductions" subtitle="Statutory & voluntary">
                        <div className="space-y-3">
                            {deductionItems.map((item) => (
                                <div key={item.key} className="flex items-center justify-between">
                                    <div className="flex items-center gap-2">
                                        <div className="w-2 h-2 bg-red-400 rounded-full" />
                                        <span className="text-sm text-gray-700 dark:text-gray-300">{item.label}</span>
                                    </div>
                                    <span className="text-sm font-semibold text-red-600">-${item.value.toLocaleString()}</span>
                                </div>
                            ))}
                            <div className="border-t dark:border-gray-700 pt-3 flex items-center justify-between">
                                <span className="text-sm font-semibold text-gray-700 dark:text-gray-200">Total Deductions</span>
                                <span className="text-sm font-bold text-red-600">-${totalDeductions.toLocaleString()}</span>
                            </div>
                        </div>
                    </Card>
                </div>

                {/* Pie Chart */}
                <Card title="Salary Split">
                    <ResponsiveContainer width="100%" height={200}>
                        <PieChart>
                            <Pie data={pieData} cx="50%" cy="50%" innerRadius={55} outerRadius={85} paddingAngle={4} dataKey="value">
                                {pieData.map((_, i) => (
                                    <Cell key={i} fill={COLORS[i]} />
                                ))}
                            </Pie>
                            <Tooltip
                                formatter={(v) => [`$${v.toLocaleString()}`, '']}
                                contentStyle={{ borderRadius: '12px', border: 'none', fontSize: '12px' }}
                            />
                            <Legend iconType="circle" iconSize={10} wrapperStyle={{ fontSize: '12px' }} />
                        </PieChart>
                    </ResponsiveContainer>
                    <div className="mt-2 space-y-2 text-sm">
                        <div className="flex justify-between">
                            <span className="text-gray-600 dark:text-gray-400">Gross Salary</span>
                            <span className="font-semibold">${(basicSalary + totalAllowances).toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between text-red-500">
                            <span>(-) Deductions</span>
                            <span className="font-semibold">-${totalDeductions.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between text-blue-600 font-bold border-t dark:border-gray-700 pt-2">
                            <span>Net Salary</span>
                            <span>${netSalary.toLocaleString()}</span>
                        </div>
                    </div>
                </Card>
            </div>

            {/* Payslip History */}
            <Card title="Payslip History" subtitle="Previous months">
                <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                        <thead>
                            <tr className="text-left text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wide border-b dark:border-gray-700">
                                <th className="pb-3 pr-4">Month</th>
                                <th className="pb-3 pr-4">Amount</th>
                                <th className="pb-3 pr-4">Payment Date</th>
                                <th className="pb-3 pr-4">Status</th>
                                <th className="pb-3">Action</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
                            {payslips.map((slip, i) => (
                                <tr key={i} className="hover:bg-gray-50 dark:hover:bg-gray-700/30 transition-colors">
                                    <td className="py-3 pr-4 font-medium text-gray-700 dark:text-gray-200 flex items-center gap-2">
                                        <HiDocumentText className="w-4 h-4 text-blue-400" />
                                        {slip.month}
                                    </td>
                                    <td className="py-3 pr-4 font-semibold text-gray-800 dark:text-gray-100">
                                        ${slip.amount.toLocaleString()}
                                    </td>
                                    <td className="py-3 pr-4 text-gray-500 dark:text-gray-400">{slip.date}</td>
                                    <td className="py-3 pr-4">
                                        <Badge variant="success" dot size="xs">Paid</Badge>
                                    </td>
                                    <td className="py-3">
                                        <Button
                                            size="sm"
                                            variant="outline"
                                            icon={HiDownload}
                                            onClick={() => handleDownload(slip.month)}
                                        >
                                            Download
                                        </Button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </Card>
        </div>
    );
};

export default Payroll;
