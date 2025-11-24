interface FrameColorSelectorProps {
  selected: string;
  onSelect: (color: string) => void;
}

const colors = [
  { id: "gradient", color: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)", isGradient: true },
  { id: "white", color: "#FFFFFF" },
  { id: "black", color: "#000000" },
  { id: "pink-light", color: "#FFC0CB" },
  { id: "pink", color: "#FFB6C1" },
  { id: "blue-light", color: "#ADD8E6" },
  { id: "purple", color: "#DDA0DD" },
  { id: "yellow", color: "#FFFFE0" },
  { id: "peach", color: "#FFE5B4" },
  { id: "green", color: "#228B22" },
  { id: "gray", color: "#808080" },
  { id: "black-solid", color: "#000000" },
  { id: "navy", color: "#000080" },
  { id: "maroon", color: "#800000" },
  { id: "pink-dark", color: "#FFB6D9" },
  { id: "brown", color: "#4B3621" },
  { id: "rose-light", color: "#FFF0F5" },
  { id: "mint", color: "#98FF98" },
  { id: "gray-light", color: "#C0C0C0" },
  { id: "silver", color: "#DCDCDC" },
  { id: "sky", color: "#87CEEB" },
  { id: "rainbow", color: "linear-gradient(90deg, #FF0000, #FF7F00, #FFFF00, #00FF00, #0000FF, #4B0082, #9400D3)", isGradient: true },
];

export const FrameColorSelector = ({ selected, onSelect }: FrameColorSelectorProps) => {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-lg">
      <h3 className="text-center font-semibold text-foreground mb-4">Warna Frame</h3>
      <div className="grid grid-cols-10 gap-2">
        {colors.map((colorItem) => (
          <button
            key={colorItem.id}
            onClick={() => onSelect(colorItem.isGradient ? colorItem.color : colorItem.color)}
            className={`w-10 h-10 rounded-full transition-all hover:scale-110 ${
              selected === colorItem.color ? "ring-4 ring-pink-400 ring-offset-2" : ""
            }`}
            style={{
              background: colorItem.color,
              border: colorItem.color === "#FFFFFF" ? "2px solid #E5E7EB" : "none",
            }}
            title={colorItem.id}
          />
        ))}
      </div>
    </div>
  );
};
