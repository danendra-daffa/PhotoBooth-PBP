import { useRef } from "react";
import { Button } from "@/components/ui/button";
import { Upload } from "lucide-react";
import { toast } from "sonner";
import frameFloral from "@/assets/frames/frame-floral.png";
import frameKawaii from "@/assets/frames/frame-kawaii.png";
import frameVintage from "@/assets/frames/frame-vintage.png";
import frameModern from "@/assets/frames/frame-modern.png";
import frameTropical from "@/assets/frames/frame-tropical.png";
import frameMagical from "@/assets/frames/frame-magical.png";

interface FrameTemplateSelectorProps {
  selectedTemplate: string | null;
  onSelectTemplate: (template: string | null) => void;
  onUploadTemplate: (imageUrl: string) => void;
}

const templates = [
  { id: "none", label: "Tanpa Frame", preview: null },
  { id: "floral", label: "Floral", preview: frameFloral },
  { id: "kawaii", label: "Kawaii", preview: frameKawaii },
  { id: "vintage", label: "Vintage", preview: frameVintage },
  { id: "modern", label: "Modern", preview: frameModern },
  { id: "tropical", label: "Tropical", preview: frameTropical },
  { id: "magical", label: "Magical", preview: frameMagical },
];

export const FrameTemplateSelector = ({ 
  selectedTemplate, 
  onSelectTemplate,
  onUploadTemplate 
}: FrameTemplateSelectorProps) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      toast.error("File harus berupa gambar");
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      const imageUrl = event.target?.result as string;
      onUploadTemplate(imageUrl);
      toast.success("Frame kustom berhasil diupload!");
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="bg-white rounded-2xl p-6 shadow-lg">
      <h3 className="text-center font-semibold text-foreground mb-4">Template Frame</h3>
      
      <div className="grid grid-cols-4 gap-3 mb-4">
        {templates.map((template) => (
          <button
            key={template.id}
            onClick={() => onSelectTemplate(template.preview)}
            className={`relative aspect-[2/3] rounded-lg overflow-hidden transition-all hover:scale-105 ${
              selectedTemplate === template.preview 
                ? "ring-4 ring-pink-400 ring-offset-2" 
                : "ring-1 ring-gray-200"
            }`}
          >
            {template.preview ? (
              <img 
                src={template.preview} 
                alt={template.label}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center">
                <span className="text-xs text-gray-500">Polos</span>
              </div>
            )}
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-2">
              <p className="text-xs text-white text-center font-medium">{template.label}</p>
            </div>
          </button>
        ))}
      </div>

      <Button
        onClick={() => fileInputRef.current?.click()}
        variant="outline"
        className="w-full border-2 border-dashed border-pink-300 hover:bg-pink-50 h-12"
      >
        <Upload className="w-4 h-4 mr-2" />
        Upload Frame Kustom
      </Button>

      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileUpload}
        className="hidden"
      />
    </div>
  );
};
