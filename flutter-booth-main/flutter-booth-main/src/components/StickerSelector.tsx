interface StickerSelectorProps {
  onSelect: (sticker: string) => void;
}

const stickers = [
  "✨", "🌟", "💕", "💖", "🌈", "⭐",
  "🦋", "🐰", "🎀", "🐱", "🌸", "🎂",
  "🌼", "🐻", "❄️", "🧸", "🍭", "💐",
  "💗", "💙", "💜", "🌺", "🦄", "🎈",
];

export const StickerSelector = ({ onSelect }: StickerSelectorProps) => {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-lg">
      <h3 className="text-center font-semibold text-foreground mb-4">Stiker</h3>
      <div className="grid grid-cols-8 gap-2 max-h-[300px] overflow-y-auto">
        {stickers.map((sticker, index) => (
          <button
            key={index}
            onClick={() => onSelect(sticker)}
            className="w-12 h-12 bg-pink-50 hover:bg-pink-100 rounded-xl flex items-center justify-center text-2xl transition-all hover:scale-110"
          >
            {sticker}
          </button>
        ))}
      </div>
    </div>
  );
};
