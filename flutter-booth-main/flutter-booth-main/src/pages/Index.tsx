import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Camera, Clock, Image as ImageIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CameraView } from "@/components/CameraView";
import { FilterSelector } from "@/components/FilterSelector";
import { PhotoGallery } from "@/components/PhotoGallery";
import { CountdownOverlay } from "@/components/CountdownOverlay";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { toast } from "sonner";

const Index = () => {
  const navigate = useNavigate();
  const [photoCount, setPhotoCount] = useState("4");
  const [delayTime, setDelayTime] = useState("3");
  const [selectedFilter, setSelectedFilter] = useState("normal");
  const [photos, setPhotos] = useState<string[]>([]);
  const [isCapturing, setIsCapturing] = useState(false);
  const [countdown, setCountdown] = useState(0);
  const [currentPhotoIndex, setCurrentPhotoIndex] = useState(0);

  const startPhotoSession = () => {
    const delay = parseInt(delayTime);
    setCountdown(delay);
    setCurrentPhotoIndex(0);
    setPhotos([]);
  };

  useEffect(() => {
    if (countdown > 0) {
      const timer = setTimeout(() => {
        setCountdown(countdown - 1);
      }, 1000);
      return () => clearTimeout(timer);
    } else if (countdown === 0 && currentPhotoIndex === 0 && isCapturing === false && photos.length === 0) {
      // Countdown selesai, mulai ambil foto
      if (currentPhotoIndex < parseInt(photoCount)) {
        setIsCapturing(true);
      }
    }
  }, [countdown, currentPhotoIndex, photoCount, isCapturing, photos.length]);

  const handleCapture = (imageData: string) => {
    const updatedPhotos = [...photos, imageData];
    setPhotos(updatedPhotos);
    setIsCapturing(false);
    
    const nextIndex = currentPhotoIndex + 1;
    setCurrentPhotoIndex(nextIndex);
    
    if (nextIndex < parseInt(photoCount)) {
      // Tunggu 2 detik sebelum foto berikutnya
      setTimeout(() => {
        setIsCapturing(true);
      }, 2000);
    } else {
      // Selesai - navigate to edit page
      toast.success(`${photoCount} foto berhasil diambil!`);
      setCurrentPhotoIndex(0);
      
      // Navigate to edit page with photos
      setTimeout(() => {
        navigate("/edit", { state: { photos: updatedPhotos } });
      }, 500);
    }
  };

  const handleDelete = (index: number) => {
    setPhotos((prev) => prev.filter((_, i) => i !== index));
    toast.success("Foto berhasil dihapus");
  };

  const handleDownload = (photo: string, index: number) => {
    const link = document.createElement("a");
    link.href = photo;
    link.download = `photobooth-${Date.now()}-${index + 1}.jpg`;
    link.click();
    toast.success("Foto berhasil diunduh!");
  };

  const handleDownloadAll = () => {
    photos.forEach((photo, index) => {
      setTimeout(() => {
        handleDownload(photo, index);
      }, index * 300);
    });
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-card border-b border-border py-4 px-4 md:px-6">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-pink-400 flex items-center justify-center">
              <Camera className="w-5 h-5 text-white" />
            </div>
            <h1 className="text-xl font-bold text-foreground">PhotoBooth</h1>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 md:px-6 py-6 md:py-8">
        {/* Controls */}
        <div className="flex flex-wrap gap-3 mb-6">
          <Select value={photoCount} onValueChange={setPhotoCount}>
            <SelectTrigger className="w-32 bg-card">
              <ImageIcon className="w-4 h-4 mr-2" />
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="1">1 Foto</SelectItem>
              <SelectItem value="2">2 Foto</SelectItem>
              <SelectItem value="4">4 Foto</SelectItem>
            </SelectContent>
          </Select>

          <Select value={delayTime} onValueChange={setDelayTime}>
            <SelectTrigger className="w-36 bg-card">
              <Clock className="w-4 h-4 mr-2" />
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="1">1s Tertunda</SelectItem>
              <SelectItem value="3">3s Tertunda</SelectItem>
              <SelectItem value="5">5s Tertunda</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Camera View */}
        <div className="mb-6 animate-fade-in">
          <CameraView 
            onCapture={handleCapture}
            filter={selectedFilter}
            isCapturing={isCapturing}
          />
        </div>

        {/* Filter Selector */}
        <div className="mb-6">
          <FilterSelector 
            selected={selectedFilter}
            onSelect={setSelectedFilter}
          />
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3 mb-6">
          <Button
            onClick={startPhotoSession}
            disabled={countdown > 0 || isCapturing}
            className="flex-1 h-14 text-lg font-semibold bg-gradient-to-r from-primary to-pink-400 hover:from-primary/90 hover:to-pink-400/90 shadow-lg hover:shadow-xl transition-all"
          >
            <Camera className="w-5 h-5 mr-2" />
            {countdown > 0 || isCapturing ? "Mengambil Foto..." : "Mulai Foto"}
          </Button>
          
          {photos.length > 0 && (
            <Button
              onClick={handleDownloadAll}
              variant="outline"
              className="h-14 px-6"
            >
              Unduh Semua
            </Button>
          )}
        </div>

        {/* Photo Gallery */}
        <PhotoGallery 
          photos={photos}
          onDelete={handleDelete}
          onDownload={handleDownload}
        />
      </main>

      {/* Countdown Overlay */}
      <CountdownOverlay count={countdown} />
    </div>
  );
};

export default Index;
