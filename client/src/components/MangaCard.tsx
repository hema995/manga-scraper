import { type Manga } from "@shared/schema";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ExternalLink, Info, CheckCircle2, AlertCircle } from "lucide-react";
import { useCheckLunar } from "@/hooks/use-lunar";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { MangaDetailsView } from "./MangaDetailsView";
import { motion } from "framer-motion";

interface MangaCardProps {
  manga: Manga;
}

export function MangaCard({ manga }: MangaCardProps) {
  // We won't fetch check automatically to save API calls, only on hover or explicit action could trigger it
  // For now, let's just make it a visual component
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -5 }}
      transition={{ duration: 0.3 }}
    >
      <Card className="overflow-hidden bg-card border-border/50 hover:border-primary/50 transition-colors duration-300 group h-full flex flex-col">
        <div className="relative aspect-[2/3] overflow-hidden">
          {manga.coverUrl ? (
            <img 
              src={manga.coverUrl} 
              alt={manga.title}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              loading="lazy"
            />
          ) : (
            <div className="w-full h-full bg-muted flex items-center justify-center text-muted-foreground">
              No Cover
            </div>
          )}
          
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
          
          <div className="absolute bottom-0 left-0 right-0 p-4 transform translate-y-2 group-hover:translate-y-0 transition-transform">
            <h3 className="font-bold text-white line-clamp-2 leading-tight font-display text-lg mb-1">
              {manga.title}
            </h3>
            <div className="flex flex-wrap gap-1 mt-2">
              {manga.genres.slice(0, 3).map((genre) => (
                <Badge key={genre} variant="secondary" className="text-[10px] px-1.5 h-5 bg-secondary/20 text-secondary-foreground backdrop-blur-sm border-0">
                  {genre}
                </Badge>
              ))}
              {manga.genres.length > 3 && (
                <Badge variant="outline" className="text-[10px] px-1.5 h-5 border-white/20 text-white/70">
                  +{manga.genres.length - 3}
                </Badge>
              )}
            </div>
          </div>
        </div>

        <div className="p-4 flex flex-col gap-3 flex-1">
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span className="font-mono opacity-70">ID: {manga.id}</span>
            <div className="flex items-center gap-1.5">
              <span className={`w-2 h-2 rounded-full ${manga.state === 'completed' ? 'bg-green-500' : 'bg-orange-500'}`} />
              {manga.state || 'Unknown'}
            </div>
          </div>

          <div className="mt-auto grid grid-cols-2 gap-2">
            <Dialog>
              <DialogTrigger asChild>
                <Button variant="outline" size="sm" className="w-full hover:bg-secondary/10 hover:text-secondary border-dashed">
                  <Info className="w-4 h-4 mr-2" /> Details
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-4xl max-h-[90vh] overflow-hidden p-0 border-border bg-background">
                <MangaDetailsView mangaId={manga.id} initialData={manga} />
              </DialogContent>
            </Dialog>

            <Button size="sm" className="w-full bg-gradient-to-r from-primary to-accent hover:opacity-90 transition-opacity shadow-lg shadow-primary/20">
              <ExternalLink className="w-4 h-4 mr-2" /> Import
            </Button>
          </div>
          
          <LunarStatus slug={manga.slug} />
        </div>
      </Card>
    </motion.div>
  );
}

function LunarStatus({ slug }: { slug: string }) {
  const { data, isLoading } = useCheckLunar(slug);

  if (isLoading) return <div className="h-6 w-full bg-muted/50 rounded animate-pulse" />;
  
  if (data?.exists) {
    return (
      <div className="flex items-center gap-2 text-xs font-medium text-emerald-400 bg-emerald-500/10 p-2 rounded border border-emerald-500/20">
        <CheckCircle2 className="w-3.5 h-3.5" />
        <span>On Lunar</span>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-2 text-xs font-medium text-amber-400 bg-amber-500/10 p-2 rounded border border-amber-500/20">
      <AlertCircle className="w-3.5 h-3.5" />
      <span>Not on Lunar</span>
    </div>
  );
}
