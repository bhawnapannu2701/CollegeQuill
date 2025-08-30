// Lightweight confetti without extra libs:
export function burstConfetti() {
  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d")!;
  const colors = ["#6b5cff", "#8b5cf6", "#ec4899", "#22c55e", "#f59e0b"];
  let W = (canvas.width = window.innerWidth);
  let H = (canvas.height = window.innerHeight);
  const N = 120;
  const parts = Array.from({ length: N }, () => ({
    x: Math.random() * W,
    y: -20,
    r: Math.random() * 6 + 3,
    c: colors[Math.floor(Math.random() * colors.length)],
    v: Math.random() * 2 + 2,
    a: Math.random() * 360
  }));

  const style = canvas.style;
  style.position = "fixed";
  style.left = "0";
  style.top = "0";
  style.pointerEvents = "none";
  style.zIndex = "9999";
  document.body.appendChild(canvas);

  let frame = 0;
  const loop = () => {
    frame++;
    ctx.clearRect(0,0,W,H);
    parts.forEach(p=>{
      p.y += p.v;
      p.x += Math.sin((frame+p.a)/20);
      ctx.fillStyle = p.c;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI*2);
      ctx.fill();
    });
    if(frame < 180) requestAnimationFrame(loop);
    else document.body.removeChild(canvas);
  };
  requestAnimationFrame(loop);
}
