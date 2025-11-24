import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { PhotoStrip } from "@/components/PhotoStrip";
import { FrameColorSelector } from "@/components/FrameColorSelector";
import { FrameTemplateSelector } from "@/components/FrameTemplateSelector";
import { StickerSelector } from "@/components/StickerSelector";
import { toast } from "sonner";
import html2canvas from "html2canvas";

const EditPhoto = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const photos = location.state?.photos || [];
  const [selectedColor, setSelectedColor] = useState("#FF69B4");
  const [frameTemplate, setFrameTemplate] = useState<string | null>(null);
  const [stickers, setStickers] = useState<Array<{ id: string; emoji: string; x: number; y: number; size: number }>>([]);

  if (photos.length === 0) {
    navigate("/");
    return null;
  }

  const handleAddSticker = (emoji: string) => {
    const newSticker = {
      id: Date.now().toString(),
      emoji,
      x: 50,
      y: 50,
      size: 40,
    };
    setStickers([...stickers, newSticker]);
    toast.success("Stiker ditambahkan!");
  };

  const handleDownload = async () => {
    const element = document.getElementById("photo-strip-container");
    if (!element) return;

    try {
      const canvas = await html2canvas(element, {
        backgroundColor: "#ffffff",
        scale: 2,
      });
      
      const link = document.createElement("a");
      link.download = `photobooth-strip-${Date.now()}.png`;
      link.href = canvas.toDataURL();
      link.click();
      
      toast.success("Strip foto berhasil diunduh!");
    } catch (error) {
      toast.error("Gagal mengunduh foto");
    }
  };

  const handleRetake = () => {
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50 py-6 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-[300px_1fr] gap-6">
          {/* Photo Strip Preview */}
          <div className="order-2 md:order-1">
            <PhotoStrip 
              photos={photos}
              frameColor={selectedColor}
              frameTemplate={frameTemplate}
              stickers={stickers}
              onStickerUpdate={setStickers}
            />
          </div>

          {/* Controls */}
          <div className="order-1 md:order-2 space-y-6">
            <FrameTemplateSelector
              selectedTemplate={frameTemplate}
              onSelectTemplate={setFrameTemplate}
              onUploadTemplate={setFrameTemplate}
            />
            
            <FrameColorSelector 
              selected={selectedColor}
              onSelect={setSelectedColor}
            />
            
            <StickerSelector onSelect={handleAddSticker} />

            {/* Action Buttons */}
            <div className="flex flex-col gap-3">
              <Button
                onClick={handleDownload}
                className="w-full h-14 text-lg font-semibold bg-gradient-to-r from-pink-500 to-pink-400 hover:from-pink-600 hover:to-pink-500 rounded-full shadow-lg"
              >
                Unduh
              </Button>
              <Button
                onClick={handleRetake}
                variant="outline"
                className="w-full h-14 text-lg font-semibold border-2 border-pink-300 text-pink-500 hover:bg-pink-50 rounded-full"
              >
                Ambil Ulang
              </Button>
            </div>

            {/* QR Code Section */}
            <div className="bg-white rounded-2xl p-6 shadow-lg">
              <div className="flex items-start gap-4">
                <div className="w-24 h-24 bg-black flex items-center justify-center">
                  <div className="text-white text-xs">QR</div>
                </div>
                <div className="flex-1">
                  <p className="text-pink-500 font-medium">
                    Dapatkan aplikasi untuk mencoba frame, stiker, filter, dan banyak alat retouch lainnya!
                  </p>
                  <p className="text-sm text-muted-foreground mt-2">
                    Pindai untuk Mengunduh
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EditPhoto;
