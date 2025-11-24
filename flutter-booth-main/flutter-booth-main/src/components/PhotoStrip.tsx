import { Card } from "@/components/ui/card";

interface Sticker {
  id: string;
  emoji: string;
  x: number;
  y: number;
  size: number;
}

interface PhotoStripProps {
  photos: string[];
  frameColor: string;
  frameTemplate: string | null;
  stickers: Sticker[];
  onStickerUpdate: (stickers: Sticker[]) => void;
}

export const PhotoStrip = ({ photos, frameColor, frameTemplate, stickers, onStickerUpdate }: PhotoStripProps) => {
  const handleStickerDrag = (id: string, e: React.MouseEvent<HTMLDivElement>) => {
    e.preventDefault();
    const sticker = stickers.find(s => s.id === id);
    if (!sticker) return;

    const container = e.currentTarget.parentElement;
    if (!container) return;

    const rect = container.getBoundingClientRect();
    const startX = e.clientX;
    const startY = e.clientY;
    const startStickerX = sticker.x;
    const startStickerY = sticker.y;

    const handleMouseMove = (moveEvent: MouseEvent) => {
      const deltaX = ((moveEvent.clientX - startX) / rect.width) * 100;
      const deltaY = ((moveEvent.clientY - startY) / rect.height) * 100;
      
      onStickerUpdate(
        stickers.map(s => 
          s.id === id 
            ? { ...s, x: startStickerX + deltaX, y: startStickerY + deltaY }
            : s
        )
      );
    };

    const handleMouseUp = () => {
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseup", handleMouseUp);
    };

    document.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseup", handleMouseUp);
  };

  const handleStickerRemove = (id: string) => {
    onStickerUpdate(stickers.filter(s => s.id !== id));
  };

  return (
    <div className="w-full max-w-[300px] mx-auto">
      <Card 
        id="photo-strip-container"
        className="overflow-hidden shadow-2xl relative"
        style={{ 
          borderWidth: frameTemplate ? "0" : "16px",
          borderStyle: "solid",
          borderColor: frameColor,
          borderRadius: "8px"
        }}
      >
        {/* Frame Template Overlay */}
        {frameTemplate && (
          <div 
            className="absolute inset-0 pointer-events-none z-20"
            style={{
              backgroundImage: `url(${frameTemplate})`,
              backgroundSize: "100% 100%",
              backgroundRepeat: "no-repeat",
              backgroundPosition: "center",
            }}
          />
        )}
        
        <div className="relative bg-white">
          {photos.map((photo, index) => (
            <div 
              key={index}
              className="relative w-full aspect-square border-b-2 border-white last:border-b-0"
            >
              <img 
                src={photo} 
                alt={`Foto ${index + 1}`}
                className="w-full h-full object-cover"
              />
            </div>
          ))}
          
          {/* Stickers Overlay */}
          {stickers.map((sticker) => (
            <div
              key={sticker.id}
              className="absolute cursor-move select-none hover:scale-110 transition-transform"
              style={{
                left: `${sticker.x}%`,
                top: `${sticker.y}%`,
                fontSize: `${sticker.size}px`,
                transform: "translate(-50%, -50%)",
              }}
              onMouseDown={(e) => handleStickerDrag(sticker.id, e)}
              onDoubleClick={() => handleStickerRemove(sticker.id)}
              title="Drag untuk memindah, double-click untuk hapus"
            >
              {sticker.emoji}
            </div>
          ))}
          
          {/* Watermark */}
          <div className="absolute bottom-2 right-2 text-xs text-gray-400 bg-white/80 px-2 py-1 rounded">
            BeautyPlus Photo Booth
          </div>
        </div>
      </Card>
      <p className="text-center text-sm text-muted-foreground mt-2">
        Tap stiker untuk menambah, drag untuk pindah, double-click untuk hapus
      </p>
    </div>
  );
};
