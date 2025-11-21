'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { employees as initialEmployees, teams, employeeTeams } from '@/lib/data';
import { PlusCircle } from 'lucide-react';
import { EmployeeForm } from './components/employee-form';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import type { Employee } from '@/lib/types';
import { EmployeeTableRow } from './components/employee-table-row';

export default function EmployeesPage() {
  const [employees, setEmployees] = useState<Employee[]>(initialEmployees);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingEmployee, setEditingEmployee] = useState<Employee | undefined>(undefined);


  const getEmployeeTeams = (employeeId: string) => {
    return employeeTeams
      .filter((et) => et.employeeId === employeeId)
      .map((et) => teams.find((t) => t.id === et.teamId))
      .filter(Boolean) as (typeof teams)[0][];
  };

  const handleAddEmployee = (employee: Omit<Employee, 'id' | 'createdAt' | 'organisationId'>) => {
    const newEmployee: Employee = {
      ...employee,
      id: `emp_${Date.now()}`,
      organisationId: 'org_1',
      createdAt: new Date().toISOString(),
    };
    setEmployees((prev) => [...prev, newEmployee]);
    setIsFormOpen(false);
  };

  const handleUpdateEmployee = (employee: Employee) => {
    setEmployees((prev) =>
      prev.map((e) => (e.id === employee.id ? employee : e))
    );
    setIsFormOpen(false);
    setEditingEmployee(undefined);
  };
  
  const handleDeleteEmployee = (employeeId: string) => {
    setEmployees((prev) => prev.filter((e) => e.id !== employeeId));
  };

  const handleOpenForm = (employee?: Employee) => {
    setEditingEmployee(employee);
    setIsFormOpen(true);
  };

  const handleCloseForm = () => {
    setIsFormOpen(false);
    setEditingEmployee(undefined);
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center">
        <h1 className="text-lg font-semibold md:text-2xl">Employees</h1>
        <Dialog open={isFormOpen} onOpenChange={setIsFormOpen}>
          <DialogTrigger asChild>
            <Button className="ml-auto" size="sm" onClick={() => handleOpenForm()}>
              <PlusCircle className="h-4 w-4 mr-2" />
              Add Employee
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>{editingEmployee ? 'Edit' : 'Add New'} Employee</DialogTitle>
            </DialogHeader>
            <EmployeeForm 
              employee={editingEmployee}
              onSave={editingEmployee ? handleUpdateEmployee : handleAddEmployee}
              onClose={handleCloseForm}
            />
          </DialogContent>
        </Dialog>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Employee Records</CardTitle>
          <CardDescription>
            Manage your organization&apos;s employees and their details.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Email</TableHead>
                <TableHead className="hidden md:table-cell">Phone</TableHead>
                <TableHead>Teams</TableHead>
                <TableHead>
                  <span className="sr-only">Actions</span>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {employees.map((employee) => (
                <EmployeeTableRow
                  key={employee.id}
                  employee={employee}
                  teams={getEmployeeTeams(employee.id)}
                  onEdit={() => handleOpenForm(employee)}
                  onDelete={() => handleDeleteEmployee(employee.id)}
                />
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
