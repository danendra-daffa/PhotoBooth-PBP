import { Download, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

interface PhotoGalleryProps {
  photos: string[];
  onDelete: (index: number) => void;
  onDownload: (photo: string, index: number) => void;
}

export const PhotoGallery = ({ photos, onDelete, onDownload }: PhotoGalleryProps) => {
  if (photos.length === 0) {
    return null;
  }

  return (
    <div className="w-full mt-6 animate-slide-up">
      <h3 className="text-lg font-semibold text-foreground mb-3">Hasil Foto</h3>
      <div className="grid grid-cols-2 gap-3">
        {photos.map((photo, index) => (
          <Card key={index} className="relative overflow-hidden group">
            <img 
              src={photo} 
              alt={`Foto ${index + 1}`}
              className="w-full aspect-square object-cover"
            />
            <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
              <Button
                size="icon"
                variant="secondary"
                onClick={() => onDownload(photo, index)}
                className="bg-white/90 hover:bg-white"
              >
                <Download className="w-4 h-4" />
              </Button>
              <Button
                size="icon"
                variant="destructive"
                onClick={() => onDelete(index)}
                className="bg-destructive/90 hover:bg-destructive"
              >
                <Trash2 className="w-4 h-4" />
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};
