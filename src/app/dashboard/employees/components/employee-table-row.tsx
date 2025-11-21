'use client';

import { TableCell, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import type { Employee, Team } from '@/lib/types';
import { EmployeeActions } from './employee-actions';

interface EmployeeTableRowProps {
  employee: Employee;
  teams: Team[];
  onEdit: () => void;
  onDelete: () => void;
}

export function EmployeeTableRow({ employee, teams, onEdit, onDelete }: EmployeeTableRowProps) {
  return (
    <TableRow>
      <TableCell className="font-medium">
        {employee.firstName} {employee.lastName}
      </TableCell>
      <TableCell>{employee.email}</TableCell>
      <TableCell className="hidden md:table-cell">
        {employee.phone}
      </TableCell>
      <TableCell>
        <div className="flex gap-1 flex-wrap">
          {teams.map((team) => (
            <Badge key={team.id} variant="secondary">
              {team.name}
            </Badge>
          ))}
        </div>
      </TableCell>
      <TableCell>
        <EmployeeActions onEdit={onEdit} onDelete={onDelete} />
      </TableCell>
    </TableRow>
  );
}
