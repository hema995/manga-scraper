import { useLogs } from "@/hooks/use-import";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { format } from "date-fns";
import { Loader2, Terminal } from "lucide-react";

interface Props {
  limit?: number;
  title?: string;
}

export function LogsTable({ limit, title = "System Logs" }: Props) {
  const { data: logs, isLoading } = useLogs();

  const displayLogs = limit && logs ? logs.slice(0, limit) : logs;

  return (
    <Card className="border-border bg-card/50 backdrop-blur-sm shadow-xl">
      <CardHeader className="flex flex-row items-center justify-between">
        <div className="flex items-center gap-2">
          <Terminal className="w-5 h-5 text-muted-foreground" />
          <CardTitle>{title}</CardTitle>
        </div>
        {isLoading && <Loader2 className="w-4 h-4 animate-spin text-primary" />}
      </CardHeader>
      <CardContent>
        <div className="rounded-lg border border-border overflow-hidden">
          <Table>
            <TableHeader className="bg-muted/50">
              <TableRow>
                <TableHead className="w-[180px]">Timestamp</TableHead>
                <TableHead>Manga</TableHead>
                <TableHead>Slug</TableHead>
                <TableHead className="w-[100px]">Status</TableHead>
                <TableHead>Message</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {isLoading ? (
                <TableRow>
                  <TableCell colSpan={5} className="h-24 text-center text-muted-foreground">
                    Loading logs...
                  </TableCell>
                </TableRow>
              ) : displayLogs?.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={5} className="h-24 text-center text-muted-foreground">
                    No logs recorded yet.
                  </TableCell>
                </TableRow>
              ) : (
                displayLogs?.map((log) => (
                  <TableRow key={log.id} className="hover:bg-muted/30 transition-colors font-mono text-sm">
                    <TableCell className="text-muted-foreground">
                      {log.createdAt && format(new Date(log.createdAt), "MMM dd, HH:mm:ss")}
                    </TableCell>
                    <TableCell className="font-medium text-foreground">{log.mangaTitle}</TableCell>
                    <TableCell className="text-muted-foreground text-xs">{log.slug}</TableCell>
                    <TableCell>
                      <StatusBadge status={log.status} />
                    </TableCell>
                    <TableCell className="max-w-[300px] truncate text-muted-foreground" title={log.message || ""}>
                      {log.message}
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  );
}

function StatusBadge({ status }: { status: string }) {
  const styles = {
    success: "bg-green-500/15 text-green-500 border-green-500/20",
    failed: "bg-red-500/15 text-red-500 border-red-500/20",
    skipped: "bg-yellow-500/15 text-yellow-500 border-yellow-500/20",
    processing: "bg-blue-500/15 text-blue-500 border-blue-500/20",
  };

  const variant = styles[status as keyof typeof styles] || "bg-gray-500/15 text-gray-400";

  return (
    <Badge variant="outline" className={`capitalize border ${variant} px-2 py-0.5 rounded shadow-sm`}>
      {status}
    </Badge>
  );
}
