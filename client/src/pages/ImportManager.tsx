import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ImportConfigSchema, type ImportConfig } from "@shared/schema";
import { useStartImport } from "@/hooks/use-import";
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Zap, PlayCircle, Loader2, AlertCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { LogsTable } from "@/components/LogsTable";

export default function ImportManager() {
  const { toast } = useToast();
  const startImport = useStartImport();

  const form = useForm<ImportConfig>({
    resolver: zodResolver(ImportConfigSchema),
    defaultValues: {
      language: "en",
      maxPages: 5,
    },
  });

  const onSubmit = (data: ImportConfig) => {
    startImport.mutate(data, {
      onSuccess: (res) => {
        toast({
          title: "Import Job Started",
          description: res.message,
          variant: "default",
        });
      },
      onError: (err) => {
        toast({
          title: "Failed to start",
          description: err.message,
          variant: "destructive",
        });
      },
    });
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center gap-4">
        <div className="p-3 bg-secondary/10 rounded-xl">
          <Zap className="w-8 h-8 text-secondary" />
        </div>
        <div>
          <h1 className="text-3xl font-bold font-display tracking-tight">Import Manager</h1>
          <p className="text-muted-foreground">Configure and execute bulk import jobs from Bato.to</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card className="lg:col-span-1 h-fit border-border bg-card/50 backdrop-blur-sm shadow-xl">
          <CardHeader>
            <CardTitle>Configuration</CardTitle>
            <CardDescription>Set parameters for the scraping job.</CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                  control={form.control}
                  name="language"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Source Language</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select language" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="en">English</SelectItem>
                          <SelectItem value="ar">Arabic</SelectItem>
                          <SelectItem value="es">Spanish</SelectItem>
                          <SelectItem value="fr">French</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormDescription>Filter Bato library by language</FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="maxPages"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Max Pages to Scrape</FormLabel>
                      <FormControl>
                        <Input 
                          type="number" 
                          min={1} 
                          max={50} 
                          {...field} 
                          onChange={e => field.onChange(parseInt(e.target.value))}
                        />
                      </FormControl>
                      <FormDescription>Limit how deep the scraper goes (1 page ≈ 24 items)</FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <div className="pt-4">
                  <Button 
                    type="submit" 
                    className="w-full bg-gradient-to-r from-primary to-primary/80 hover:to-primary text-lg h-12 shadow-lg shadow-primary/25"
                    disabled={startImport.isPending}
                  >
                    {startImport.isPending ? (
                      <>
                        <Loader2 className="w-5 h-5 mr-2 animate-spin" /> Starting...
                      </>
                    ) : (
                      <>
                        <PlayCircle className="w-5 h-5 mr-2" /> Start Bulk Import
                      </>
                    )}
                  </Button>
                </div>
              </form>
            </Form>

            <div className="mt-6 p-4 bg-muted/30 rounded-lg border border-border/50 text-sm text-muted-foreground flex gap-3">
              <AlertCircle className="w-5 h-5 shrink-0 text-amber-500" />
              <p>
                This process runs in the background. You can navigate away safely. Check the logs panel for live updates.
              </p>
            </div>
          </CardContent>
        </Card>

        <div className="lg:col-span-2">
          <LogsTable limit={10} title="Recent Activity" />
        </div>
      </div>
    </div>
  );
}
