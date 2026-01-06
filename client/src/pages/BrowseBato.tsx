import { useState } from "react";
import { useBatoCompleted } from "@/hooks/use-bato";
import { MangaCard } from "@/components/MangaCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ChevronLeft, ChevronRight, Search, SlidersHorizontal } from "lucide-react";

export default function BrowseBato() {
  const [page, setPage] = useState(1);
  const [lang, setLang] = useState("en");

  const { data, isLoading, isError } = useBatoCompleted(page, lang);

  const handleNext = () => setPage(p => p + 1);
  const handlePrev = () => setPage(p => Math.max(1, p - 1));

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* Header & Filters */}
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between sticky top-0 z-30 bg-background/80 backdrop-blur-lg p-4 -mx-4 rounded-b-2xl border-b border-border/50">
        <div>
          <h1 className="text-3xl font-bold font-display tracking-tight text-foreground">Browse Library</h1>
          <p className="text-muted-foreground text-sm mt-1">Discover manga from Bato.to to import</p>
        </div>

        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input 
              placeholder="Search (coming soon)..." 
              className="pl-9 w-64 bg-card border-border focus:border-primary transition-all rounded-lg"
              disabled
            />
          </div>
          
          <Select value={lang} onValueChange={setLang}>
            <SelectTrigger className="w-[140px] bg-card border-border rounded-lg">
              <SlidersHorizontal className="w-4 h-4 mr-2 opacity-50" />
              <SelectValue placeholder="Language" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="en">English</SelectItem>
              <SelectItem value="ar">Arabic</SelectItem>
              <SelectItem value="es">Spanish</SelectItem>
              <SelectItem value="fr">French</SelectItem>
              <SelectItem value="id">Indonesian</SelectItem>
            </SelectContent>
          </Select>

          <div className="flex items-center gap-1 bg-card border border-border rounded-lg p-1">
            <Button 
              variant="ghost" 
              size="icon" 
              onClick={handlePrev} 
              disabled={page <= 1}
              className="h-8 w-8 hover:bg-muted"
            >
              <ChevronLeft className="w-4 h-4" />
            </Button>
            <span className="min-w-[3rem] text-center font-mono text-sm">{page}</span>
            <Button 
              variant="ghost" 
              size="icon" 
              onClick={handleNext}
              className="h-8 w-8 hover:bg-muted"
            >
              <ChevronRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>

      {/* Grid Content */}
      {isLoading ? (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          {Array.from({ length: 10 }).map((_, i) => (
            <div key={i} className="space-y-3">
              <div className="aspect-[2/3] bg-muted/30 rounded-lg animate-pulse" />
              <div className="h-4 bg-muted/30 rounded w-3/4 animate-pulse" />
              <div className="h-4 bg-muted/30 rounded w-1/2 animate-pulse" />
            </div>
          ))}
        </div>
      ) : isError ? (
        <div className="h-64 flex flex-col items-center justify-center text-center p-8 bg-destructive/10 rounded-2xl border border-destructive/20">
          <h3 className="text-xl font-bold text-destructive mb-2">Failed to load content</h3>
          <p className="text-muted-foreground mb-4">Could not connect to Bato API proxy. Please try again later.</p>
          <Button onClick={() => window.location.reload()} variant="outline">Retry</Button>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6 pb-20">
          {data?.data.map((manga) => (
            <MangaCard key={manga.id} manga={manga} />
          ))}
        </div>
      )}
    </div>
  );
}
