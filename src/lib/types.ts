export interface Organisation {
  id: string;
  name: string;
  createdAt: string;
}

export interface User {
  id: string;
  organisationId: string;
  email: string;
  passwordHash: string;
  name: string;
  createdAt: string;
}

export interface Employee {
  id: string;
  organisationId: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  createdAt: string;
}

export interface Team {
  id: string;
  organisationId: string;
  name: string;
  description: string;
  createdAt: string;
}

export interface EmployeeTeam {
  id: string;
  employeeId: string;
  teamId: string;
  assignedAt: string;
}

export interface Log {
  id: string;
  organisationId: string;
  userId: string;
  action: string;
  meta: Record<string, any>;
  timestamp: string;
}
