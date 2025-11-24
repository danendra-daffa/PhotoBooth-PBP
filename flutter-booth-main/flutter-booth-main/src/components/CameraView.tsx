import { useRef, useEffect, useState } from "react";
import { Camera, Upload, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

interface CameraViewProps {
  onCapture: (imageData: string) => void;
  filter: string;
  isCapturing: boolean;
}

export const CameraView = ({ onCapture, filter, isCapturing }: CameraViewProps) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [hasPermission, setHasPermission] = useState<boolean | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    startCamera();
    return () => {
      if (stream) {
        stream.getTracks().forEach(track => track.stop());
      }
    };
  }, []);

  const startCamera = async () => {
    setIsLoading(true);
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({
        video: { 
          facingMode: "user",
          width: { ideal: 1280 },
          height: { ideal: 720 }
        }
      });
      setStream(mediaStream);
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream;
      }
      setHasPermission(true);
      toast.success("Kamera berhasil diaktifkan!");
    } catch (error) {
      console.error("Error accessing camera:", error);
      setHasPermission(false);
      toast.error("Tidak dapat mengakses kamera. Pastikan izin kamera telah diberikan.");
    } finally {
      setIsLoading(false);
    }
  };

  const capturePhoto = () => {
    if (videoRef.current && canvasRef.current) {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      const ctx = canvas.getContext("2d");
      
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      
      if (ctx) {
        // Apply filter
        ctx.filter = getFilterStyle(filter);
        ctx.drawImage(video, 0, 0);
        
        const imageData = canvas.toDataURL("image/jpeg", 0.95);
        onCapture(imageData);
      }
    }
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const imageData = e.target?.result as string;
        onCapture(imageData);
        toast.success("Foto berhasil diunggah!");
      };
      reader.readAsDataURL(file);
    }
  };

  const getFilterStyle = (filterName: string): string => {
    const filters: Record<string, string> = {
      normal: "none",
      soft: "brightness(1.1) contrast(0.9) saturate(1.1)",
      bw: "grayscale(100%)",
      vintage: "sepia(50%) brightness(1.1) contrast(0.9)",
      rural: "contrast(1.1) saturate(0.8) brightness(1.05)",
      old: "sepia(80%) contrast(1.2) brightness(0.9)",
    };
    return filters[filterName] || "none";
  };

  useEffect(() => {
    if (isCapturing) {
      capturePhoto();
    }
  }, [isCapturing]);

  if (hasPermission === false) {
    return (
      <div className="relative w-full aspect-[4/3] bg-camera-bg rounded-2xl flex flex-col items-center justify-center p-6 text-center">
        <Camera className="w-16 h-16 text-muted-foreground mb-4" />
        <h3 className="text-lg font-semibold text-foreground mb-2">Akses kamera ditolak</h3>
        <p className="text-sm text-muted-foreground mb-4">
          Berikan izin akses kamera untuk menggunakan fitur ini
        </p>
        <Button onClick={startCamera} variant="default">
          <Camera className="w-4 h-4 mr-2" />
          Coba Lagi
        </Button>
      </div>
    );
  }

  return (
    <div className="relative w-full aspect-[4/3] bg-camera-bg rounded-2xl overflow-hidden shadow-lg">
      <video
        ref={videoRef}
        autoPlay
        playsInline
        muted
        className="w-full h-full object-cover"
        style={{ filter: getFilterStyle(filter) }}
      />
      <canvas ref={canvasRef} className="hidden" />
      
      {isLoading && (
        <div className="absolute inset-0 flex items-center justify-center bg-camera-bg/80">
          <div className="flex flex-col items-center">
            <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mb-2" />
            <p className="text-sm text-primary-foreground">Memuat kamera...</p>
          </div>
        </div>
      )}

      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={handleFileUpload}
      />
      
      <Button
        onClick={() => fileInputRef.current?.click()}
        variant="secondary"
        size="icon"
        className="absolute top-4 right-4 bg-card/90 backdrop-blur-sm hover:bg-card"
      >
        <Upload className="w-4 h-4" />
      </Button>
    </div>
  );
};
