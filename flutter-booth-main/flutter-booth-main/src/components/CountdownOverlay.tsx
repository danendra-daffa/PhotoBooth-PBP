interface CountdownOverlayProps {
  count: number;
}

export const CountdownOverlay = ({ count }: CountdownOverlayProps) => {
  if (count === 0) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm animate-fade-in">
      <div className="text-9xl font-bold text-white animate-countdown">
        {count}
      </div>
    </div>
  );
};
