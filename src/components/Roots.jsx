import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

const WORD_POSITIONS = [
  {xr:0.50, yr:0.72}, {xr:0.25, yr:0.58}, {xr:0.75, yr:0.58},
  {xr:0.12, yr:0.72}, {xr:0.88, yr:0.72}, {xr:0.35, yr:0.82},
  {xr:0.65, yr:0.82}, {xr:0.18, yr:0.86}, {xr:0.82, yr:0.86},
];

function rngFactory(seed) {
  let s = seed | 0;
  return () => { s^=s<<13; s^=s>>17; s^=s<<5; return (s>>>0)/4294967296; };
}

function cubicPt(x0,y0,cx1,cy1,cx2,cy2,x1,y1,t) {
  const m=1-t;
  return [m*m*m*x0+3*m*m*t*cx1+3*m*t*t*cx2+t*t*t*x1,
          m*m*m*y0+3*m*m*t*cy1+3*m*t*t*cy2+t*t*t*y1];
}

function makeCurve(sx,sy,tx,ty,rng) {
  const dx=tx-sx,dy=ty-sy,len=Math.hypot(dx,dy);
  const p=[-dy/len,dx/len];
  return {
    x0:sx,y0:sy,
    cx1:sx+dx*.28+p[0]*(rng()-.5)*len*.55, cy1:sy+dy*.28+p[1]*(rng()-.5)*len*.55,
    cx2:sx+dx*.68+p[0]*(rng()-.5)*len*.45, cy2:sy+dy*.68+p[1]*(rng()-.5)*len*.45,
    x1:tx,y1:ty
  };
}

function buildSegments(sx, sy, wx, wy, rng) {
  const segs = [];
  const main = makeCurve(sx,sy,wx,wy,rng);
  segs.push({c:main, st:0, w:2.8, alpha:.78, color:'#3b82f6'});

  const nb = 5+Math.floor(rng()*4);
  for(let i=0;i<nb;i++){
    const at=0.15+rng()*.75;
    const [ox,oy]=cubicPt(main.x0,main.y0,main.cx1,main.cy1,main.cx2,main.cy2,main.x1,main.y1,at);
    const base=Math.atan2(wy-sy,wx-sx);
    const ang=base+(rng()-.5)*2.8, blen=35+rng()*70;
    const bc=makeCurve(ox,oy,ox+Math.cos(ang)*blen,oy+Math.sin(ang)*blen,rng);
    segs.push({c:bc, st:at, w:1.3+rng()*.5, alpha:.45+rng()*.2, color:'#5badee'});
    for(let j=0;j<2+Math.floor(rng()*3);j++){
      const sat=0.25+rng()*.65;
      const [sox,soy]=cubicPt(bc.x0,bc.y0,bc.cx1,bc.cy1,bc.cx2,bc.cy2,bc.x1,bc.y1,sat);
      const sang=ang+(rng()-.5)*2.2, slen=15+rng()*38;
      const sc=makeCurve(sox,soy,sox+Math.cos(sang)*slen,soy+Math.sin(sang)*slen,rng);
      segs.push({c:sc, st:at+sat*.28, w:.7, alpha:.28+rng()*.15, color:'#93c5fd'});
    }
  }
  for(let i=0;i<4;i++){
    const a=(i/4)*Math.PI*2+rng()*.5, r=30;
    const wc=makeCurve(wx+Math.cos(a)*r,wy+Math.sin(a)*r,wx+Math.cos(a+1.8)*(r-8),wy+Math.sin(a+1.8)*(r-8),rng);
    segs.push({c:wc, st:.88, w:.9, alpha:.32, color:'#93c5fd'});
  }
  return segs;
}

const Roots = ({ traits }) => {
  const canvasRef = useRef(null);
  const stateRef = useRef({ roots: [], animId: null, W: 0, H: 0, FLOWER_Y: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const state = stateRef.current;
    const ctx = canvas.getContext('2d');

    const resize = () => {
      state.W = canvas.offsetWidth;
      state.H = canvas.offsetHeight;
      state.FLOWER_Y = state.H * 0.32;
      canvas.width = state.W;
      canvas.height = state.H;
    };
    resize();

    const animate = () => {
      state.animId = requestAnimationFrame(animate);
      ctx.clearRect(0, 0, state.W, state.H);
      ctx.lineCap = 'round'; ctx.lineJoin = 'round';

      for (const root of state.roots) {
        root.t = Math.min(1, root.t + root.speed);
        for (const seg of root.segs) {
          if (root.t <= seg.st) continue;
          const lT = Math.min(1, (root.t - seg.st) / Math.max(.001, 1 - seg.st));
          ctx.globalAlpha = seg.alpha;
          ctx.strokeStyle = seg.color;
          ctx.lineWidth = seg.w;
          const {x0,y0,cx1,cy1,cx2,cy2,x1,y1} = seg.c;
          const steps = Math.max(2, Math.ceil(lT * 55));
          ctx.beginPath(); ctx.moveTo(x0, y0);
          for (let i=1;i<=steps;i++){
            const t=(i/steps)*lT;
            const [px,py]=cubicPt(x0,y0,cx1,cy1,cx2,cy2,x1,y1,t);
            ctx.lineTo(px,py);
          }
          ctx.stroke();
        }
        ctx.globalAlpha = 1;
      }
    };
    animate();

    window.addEventListener('resize', resize);
    return () => {
      cancelAnimationFrame(state.animId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  // Sync traits → roots
  useEffect(() => {
    const state = stateRef.current;
    const canvas = canvasRef.current;
    if (!canvas || !state.W) return;

    while (state.roots.length < traits.length) {
      const idx = state.roots.length;
      const pos = WORD_POSITIONS[idx % WORD_POSITIONS.length];
      const wx = pos.xr * state.W, wy = pos.yr * state.H;
      const sx = state.W * .5, sy = state.FLOWER_Y;
      const rng = rngFactory(idx * 99991 + 31337);
      state.roots.push({
        t: 0, speed: 0.006 + rng() * .003,
        wx, wy,
        segs: buildSegments(sx, sy, wx, wy, rng)
      });
    }
  }, [traits]);

  return (
    <div className="absolute inset-0 z-0">
      <canvas ref={canvasRef} className="w-full h-full" />
      {traits.map((trait, i) => {
        const canvas = canvasRef.current;
        if (!canvas) return null;
        const pos = WORD_POSITIONS[i % WORD_POSITIONS.length];
        const root = stateRef.current.roots[i];
        const ready = root && root.t > 0.78;
        return (
          <motion.div
            key={i}
            className="absolute pointer-events-none"
            style={{
              left: pos.xr * (canvas.offsetWidth || 800),
              top: pos.yr * (canvas.offsetHeight || 600),
              transform: 'translate(-50%,-50%)',
              color: '#93c5fd',
              fontFamily: "'Caveat', cursive",
              fontSize: '1.35rem',
              letterSpacing: '2.5px',
              textShadow: '0 0 12px rgba(59,130,246,.95)',
              whiteSpace: 'nowrap',
              zIndex: 6,
            }}
            initial={{ opacity: 0 }}
            animate={{ opacity: ready ? 1 : 0 }}
            transition={{ duration: 1.2 }}
          >
            {trait.text}
          </motion.div>
        );
      })}
    </div>
  );
};

export default Roots;