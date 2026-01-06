import { LogsTable } from "@/components/LogsTable";

export default function LogsPage() {
  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold font-display tracking-tight">System Logs</h1>
        <p className="text-muted-foreground">Detailed history of all import operations and automated tasks.</p>
      </div>
      
      <LogsTable />
    </div>
  );
}
