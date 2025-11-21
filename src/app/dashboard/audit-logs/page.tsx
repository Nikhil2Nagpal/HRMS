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
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { logs, users } from '@/lib/data';
import { format } from 'date-fns';
import { LogSummarizer } from './components/log-summarizer';

export default function AuditLogsPage() {
  const getUserById = (userId: string) => {
    return users.find((u) => u.id === userId);
  };

  return (
    <div className="flex flex-col gap-6">
       <div className="flex items-center">
        <h1 className="text-lg font-semibold md:text-2xl">Audit Logs</h1>
      </div>
      
      <LogSummarizer />

      <Card>
        <CardHeader>
          <CardTitle>All Actions</CardTitle>
          <CardDescription>
            A complete record of all actions performed in the system.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Timestamp</TableHead>
                <TableHead>User</TableHead>
                <TableHead>Action</TableHead>
                <TableHead>Details</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {logs
                .slice()
                .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
                .map((log) => {
                  const user = getUserById(log.userId);
                  return (
                    <TableRow key={log.id}>
                      <TableCell>
                        {format(new Date(log.timestamp), 'PPpp')}
                      </TableCell>
                      <TableCell>
                        <div className="font-medium">{user?.name}</div>
                        <div className="text-sm text-muted-foreground">{user?.email}</div>
                      </TableCell>
                      <TableCell className="font-mono text-sm">{log.action}</TableCell>
                      <TableCell>
                        <pre className="text-xs bg-muted p-2 rounded-md overflow-x-auto">
                          {JSON.stringify(log.meta, null, 2)}
                        </pre>
                      </TableCell>
                    </TableRow>
                  );
                })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
