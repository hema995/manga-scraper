import { useMangaDetails } from "@/hooks/use-bato";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Loader2, Download, ExternalLink } from "lucide-react";
import { type Manga } from "@shared/schema";

interface Props {
  mangaId: string;
  initialData: Manga;
}

export function MangaDetailsView({ mangaId, initialData }: Props) {
  const { data, isLoading } = useMangaDetails(mangaId);

  if (isLoading) {
    return (
      <div className="h-[500px] flex flex-col items-center justify-center gap-4 text-muted-foreground">
        <Loader2 className="w-10 h-10 animate-spin text-primary" />
        <p>Fetching full chapter list...</p>
      </div>
    );
  }

  const details = data?.data;

  if (!details) {
    return <div className="p-8 text-center text-destructive">Failed to load details</div>;
  }

  return (
    <div className="flex h-[80vh] flex-col md:flex-row">
      {/* Sidebar Info */}
      <div className="w-full md:w-80 bg-muted/10 p-6 border-r border-border flex flex-col gap-6 overflow-y-auto">
        <div className="aspect-[2/3] rounded-lg overflow-hidden shadow-2xl ring-1 ring-white/10">
          <img 
            src={details.coverUrl} 
            alt={details.title} 
            className="w-full h-full object-cover"
          />
        </div>
        
        <div>
          <h2 className="text-xl font-bold font-display leading-tight">{details.title}</h2>
          {details.altTitle && (
            <p className="text-sm text-muted-foreground mt-1 line-clamp-2">{details.altTitle}</p>
          )}
        </div>

        <div className="flex flex-wrap gap-2">
          {details.genres.map(g => (
            <Badge key={g} variant="outline" className="bg-background/50 hover:bg-background">
              {g}
            </Badge>
          ))}
        </div>

        {details.description && (
          <div className="text-sm text-muted-foreground leading-relaxed">
            <h4 className="font-semibold text-foreground mb-1">Synopsis</h4>
            <p className="line-clamp-6">{details.description}</p>
          </div>
        )}
      </div>

      {/* Main Content - Chapters */}
      <div className="flex-1 flex flex-col min-w-0 bg-background/50">
        <div className="p-6 border-b border-border flex items-center justify-between backdrop-blur-sm bg-background/80 sticky top-0 z-10">
          <div>
            <h3 className="text-lg font-bold">Chapters</h3>
            <p className="text-sm text-muted-foreground">
              {details.chapters.length} chapters found
            </p>
          </div>
          <Button>
            <Download className="w-4 h-4 mr-2" />
            Download All
          </Button>
        </div>

        <ScrollArea className="flex-1 p-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {details.chapters.map((chapter) => (
              <div 
                key={chapter.id}
                className="group flex items-center justify-between p-3 rounded-lg border border-border bg-card hover:bg-muted/50 transition-colors"
              >
                <div className="min-w-0">
                  <div className="font-medium truncate text-sm">
                    {chapter.number ? `Ch. ${chapter.number}` : chapter.title}
                  </div>
                  <div className="text-xs text-muted-foreground truncate opacity-70 group-hover:opacity-100">
                    {chapter.title !== chapter.number?.toString() ? chapter.title : 'No Title'}
                  </div>
                </div>
                <Button size="icon" variant="ghost" className="h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity">
                  <ExternalLink className="w-4 h-4" />
                </Button>
              </div>
            ))}
          </div>
        </ScrollArea>
      </div>
    </div>
  );
}
