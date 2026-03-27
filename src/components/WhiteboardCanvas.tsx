import { memo, useEffect, useRef } from 'react';

export const WhiteboardCanvas = memo(function WhiteboardCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const drawingRef = useRef(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.lineWidth = 3;
    ctx.strokeStyle = '#1e293b';
  }, []);

  const start = (x: number, y: number) => {
    const ctx = canvasRef.current?.getContext('2d');
    if (!ctx) return;
    drawingRef.current = true;
    ctx.beginPath();
    ctx.moveTo(x, y);
  };

  const draw = (x: number, y: number) => {
    if (!drawingRef.current) return;
    const ctx = canvasRef.current?.getContext('2d');
    if (!ctx) return;
    ctx.lineTo(x, y);
    ctx.stroke();
  };

  const stop = () => {
    drawingRef.current = false;
  };

  const clear = () => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  };

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-soft">
      <div className="mb-3 flex items-center justify-between">
        <p className="text-sm font-medium text-slate-600">Whiteboard</p>
        <button onClick={clear} className="rounded-lg border border-slate-200 px-3 py-1 text-sm text-slate-600 hover:bg-slate-50">
          Clear
        </button>
      </div>
      <canvas
        ref={canvasRef}
        width={900}
        height={280}
        className="w-full rounded-xl border border-slate-200 bg-slate-50"
        onMouseDown={(event) => start(event.nativeEvent.offsetX, event.nativeEvent.offsetY)}
        onMouseMove={(event) => draw(event.nativeEvent.offsetX, event.nativeEvent.offsetY)}
        onMouseUp={stop}
        onMouseLeave={stop}
      />
    </section>
  );
});
