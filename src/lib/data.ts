import type { Organisation, User, Employee, Team, EmployeeTeam, Log } from './types';

export const organisations: Organisation[] = [
  { id: 'org_1', name: 'Innovate Inc.', createdAt: new Date('2023-01-15T09:00:00Z').toISOString() },
];

export const users: User[] = [
  {
    id: 'user_1',
    organisationId: 'org_1',
    email: 'admin@innovate.com',
    passwordHash: 'hashed_password_1',
    name: 'Admin User',
    createdAt: new Date('2023-01-15T09:05:00Z').toISOString(),
  },
  {
    id: 'user_2',
    organisationId: 'org_1',
    email: 'manager@innovate.com',
    passwordHash: 'hashed_password_2',
    name: 'Manager Mike',
    createdAt: new Date('2023-02-10T11:30:00Z').toISOString(),
  },
];

export const employees: Employee[] = [
  {
    id: 'emp_1',
    organisationId: 'org_1',
    firstName: 'Alice',
    lastName: 'Johnson',
    email: 'alice.j@innovate.com',
    phone: '123-456-7890',
    createdAt: new Date('2023-03-01T14:00:00Z').toISOString(),
  },
  {
    id: 'emp_2',
    organisationId: 'org_1',
    firstName: 'Bob',
    lastName: 'Smith',
    email: 'bob.s@innovate.com',
    phone: '234-567-8901',
    createdAt: new Date('2023-03-02T10:00:00Z').toISOString(),
  },
  {
    id: 'emp_3',
    organisationId: 'org_1',
    firstName: 'Charlie',
    lastName: 'Brown',
    email: 'charlie.b@innovate.com',
    phone: '345-678-9012',
    createdAt: new Date('2023-04-11T16:20:00Z').toISOString(),
  },
  {
    id: 'emp_4',
    organisationId: 'org_1',
    firstName: 'Diana',
    lastName: 'Prince',
    email: 'diana.p@innovate.com',
    phone: '456-789-0123',
    createdAt: new Date('2023-05-20T09:45:00Z').toISOString(),
  },
];

export const teams: Team[] = [
  {
    id: 'team_1',
    organisationId: 'org_1',
    name: 'Engineering',
    description: 'Core product development team.',
    createdAt: new Date('2023-02-20T08:00:00Z').toISOString(),
  },
  {
    id: 'team_2',
    organisationId: 'org_1',
    name: 'Marketing',
    description: 'Growth and user acquisition team.',
    createdAt: new Date('2023-02-22T09:30:00Z').toISOString(),
  },
    {
    id: 'team_3',
    organisationId: 'org_1',
    name: 'UX/UI Design',
    description: 'User experience and interface design.',
    createdAt: new Date('2023-03-10T11:00:00Z').toISOString(),
  },
];

export const employeeTeams: EmployeeTeam[] = [
  { id: 'et_1', employeeId: 'emp_1', teamId: 'team_1', assignedAt: new Date().toISOString() },
  { id: 'et_2', employeeId: 'emp_2', teamId: 'team_1', assignedAt: new Date().toISOString() },
  { id: 'et_3', employeeId: 'emp_3', teamId: 'team_2', assignedAt: new Date().toISOString() },
  { id: 'et_4', employeeId: 'emp_1', teamId: 'team_3', assignedAt: new Date().toISOString() },
];

export const logs: Log[] = [
  {
    id: 'log_1',
    organisationId: 'org_1',
    userId: 'user_1',
    action: 'organisation_created',
    meta: { orgId: 'org_1', adminEmail: 'admin@innovate.com' },
    timestamp: new Date('2023-01-15T09:05:00Z').toISOString(),
  },
  {
    id: 'log_2',
    organisationId: 'org_1',
    userId: 'user_1',
    action: 'user_logged_in',
    meta: { userId: 'user_1' },
    timestamp: new Date('2024-05-01T10:00:00Z').toISOString(),
  },
  {
    id: 'log_3',
    organisationId: 'org_1',
    userId: 'user_1',
    action: 'employee_created',
    meta: { employeeId: 'emp_1', firstName: 'Alice', lastName: 'Johnson' },
    timestamp: new Date('2024-05-01T10:05:00Z').toISOString(),
  },
  {
    id: 'log_4',
    organisationId: 'org_1',
    userId: 'user_1',
    action: 'team_created',
    meta: { teamId: 'team_1', name: 'Engineering' },
    timestamp: new Date('2024-05-01T10:10:00Z').toISOString(),
  },
    {
    id: 'log_5',
    organisationId: 'org_1',
    userId: 'user_2',
    action: 'employee_updated',
    meta: { employeeId: 'emp_2', changes: { phone: '234-567-8901' } },
    timestamp: new Date('2024-05-02T11:30:00Z').toISOString(),
  },
  {
    id: 'log_6',
    organisationId: 'org_1',
    userId: 'user_1',
    action: 'employee_assigned_to_team',
    meta: { employeeId: 'emp_1', teamId: 'team_1' },
    timestamp: new Date('2024-05-02T14:00:00Z').toISOString(),
  },
  {
    id: 'log_7',
    organisationId: 'org_1',
    userId: 'user_1',
    action: 'user_logged_in',
    meta: { userId: 'user_1' },
    timestamp: new Date('2024-05-03T09:00:00Z').toISOString(),
  },
  {
    id: 'log_8',
    organisationId: 'org_1',
    userId: 'user_2',
    action: 'employee_deleted',
    meta: { employeeId: 'emp_temp_del' },
    timestamp: new Date('2024-05-03T15:20:00Z').toISOString(),
  },
];
