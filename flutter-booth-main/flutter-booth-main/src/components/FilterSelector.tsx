import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";

interface FilterSelectorProps {
  selected: string;
  onSelect: (filter: string) => void;
}

const filters = [
  { id: "normal", label: "Normal" },
  { id: "soft", label: "Lembut" },
  { id: "rural", label: "Pedesaan" },
  { id: "bw", label: "Hitam-Putih" },
  { id: "vintage", label: "Vintage" },
  { id: "old", label: "Foto Lama" },
];

export const FilterSelector = ({ selected, onSelect }: FilterSelectorProps) => {
  return (
    <div className="w-full">
      <p className="text-sm font-medium text-foreground mb-3">Pilih filter</p>
      <ScrollArea className="w-full">
        <div className="flex gap-2 pb-2">
          {filters.map((filter) => (
            <Button
              key={filter.id}
              onClick={() => onSelect(filter.id)}
              variant={selected === filter.id ? "default" : "outline"}
              className={`
                flex-shrink-0 rounded-full transition-all
                ${selected === filter.id 
                  ? "bg-primary text-primary-foreground shadow-md scale-105" 
                  : "bg-card text-foreground hover:bg-accent"
                }
              `}
            >
              {filter.label}
            </Button>
          ))}
        </div>
      </ScrollArea>
    </div>
  );
};
