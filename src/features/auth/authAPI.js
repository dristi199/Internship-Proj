// Mock authentication API
// In real application, this would call backend endpoints

export const loginUser = async (credentials) => {
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 800));

    // Mock employee data
    const mockEmployees = [
        {
            id: 1,
            email: 'dristi@gmail.com',
            password: 'dristi123',
            name: 'Dristi Neupane',
            role: 'Software Engineer',
            department: 'Engineering',
            employeeId: 'EMP001',
            joinDate: '2022-03-15',
            phone: '+1-555-0101',
            address: '123 Main Street, New York, NY 10001',
            avatar: null,
        },
        {
            id: 2,
            email: 'jane.smith@company.com',
            password: 'password123',
            name: 'Jane Smith',
            role: 'UX Designer',
            department: 'Design',
            employeeId: 'EMP002',
            joinDate: '2021-07-10',
            phone: '+1-555-0102',
            address: '456 Oak Avenue, San Francisco, CA 94102',
            avatar: null,
        },
    ];

    const employee = mockEmployees.find(
        (emp) => emp.email === credentials.email && emp.password === credentials.password
    );

    if (!employee) {
        throw new Error('Invalid email or password');
    }

    const { password, ...userWithoutPassword } = employee;
    const token = `mock-jwt-token-${Date.now()}`;

    return { user: userWithoutPassword, token };
};
