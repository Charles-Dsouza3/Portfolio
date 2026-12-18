// Tileable cloud and ocean texture, generated once and projected in strips.
function landscape() {
  const tile = document.createElement("canvas");
  tile.width = 2048;
  tile.height = 128;
  const ctx = tile.getContext("2d")!;
  const pixels = ctx.createImageData(2048, 128);
  const field = new Float32Array(256 * 256);
  for (let i = 0; i < field.length; i++) field[i] = Math.random() - .5;
  const sample = (x: number, y: number) => field[(x & 255) + (y & 255) * 256]!;
  function noise(x: number, y: number, scale: number) {
    x /= scale;
    y /= scale;
    const i = Math.floor(x), j = Math.floor(y);
    const u = x-i, v = y-j;
    return (1-v)*((1-u)*sample(i,j)+u*sample(i+1,j))+
      v*((1-u)*sample(i,j+1)+u*sample(i+1,j+1));
  }
  for (let y=0; y<128; y++) {
    for (let x=0; x<2048; x++) {
      const a = x + 38*noise(x,y,32);
      const b = y + 23*noise(x,y,16);
      const n = noise(a,b,64)+.75*noise(a,b,32)+.55*noise(a,b,16)
        +.42*noise(a,b,8)+.3*noise(a,b,4)+.22*noise(a,b,2)+.16*noise(a,b,1);
      const cloud = Math.max(0,n+.04)**2;
      const light = (.28+.72*Math.sin(y/128*Math.PI))*(.8+.4*Math.random());
      const k = (y*2048+x)*4;
      pixels.data[k] = (14+220*cloud)*light;
      pixels.data[k+1] = (38+236*cloud)*light;
      pixels.data[k+2] = (67+245*cloud)*light;
      pixels.data[k+3] = 255;
    }
  }
  ctx.putImageData(pixels,0,0);
  return tile;
}

export function drawOrbit(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return () => {};
  const tile = landscape();
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  const stars = Array.from({length: 2600}, () => ({
    x: Math.random()*1.2-.1, y: Math.random()*1.2-.1,
    depth: Math.random()**3, phase: Math.random()*6.28,
  }));
  let w=0, h=0, x=0, y=0, tx=0, ty=0, frame=0, last=0;
  function glow(cx:number, cy:number, rx:number, ry:number, color:string) {
    ctx!.save();
    ctx!.translate(cx,cy);
    ctx!.scale(rx,ry);
    const g=ctx!.createRadialGradient(0,0,0,0,0,1);
    g.addColorStop(0,color);
    g.addColorStop(1,"transparent");
    ctx!.fillStyle=g;
    ctx!.fillRect(-1,-1,2,2);
    ctx!.restore();
  }
  function render(ms:number) {
    if (!motion.matches) frame=requestAnimationFrame(render);
    if (ms && ms-last<30) return;
    last=ms;
    const t=motion.matches?0:ms/1000;
    x+=(tx-x)*.09;
    y+=(ty-y)*.09;
    const unit=Math.min(w,h);
    ctx!.fillStyle="#05060b";
    ctx!.fillRect(0,0,w,h);
    glow(w*.56,h*.44,w*.68,h*.88,"#172033");
    glow(w*.36,h*.76,w*.56,h*.62,"#21182099");
    ctx!.fillStyle="#deedff";
    for(const star of stars) {
      const d=star.depth;
      const size=.5+d*1.15;
      ctx!.globalAlpha=(.17+.54*d)*(.8+.2*Math.sin(t+star.phase));
      ctx!.fillRect((star.x*w+x*d*18+t*(.4+d))%(w*1.1),star.y*h+y*d*13,size,size);
    }
    ctx!.globalAlpha=1;
    ctx!.save();
    ctx!.translate(w*.5+x*unit*.035,h*.247+y*unit*.05);
    ctx!.rotate(.245+.045*y+.018*Math.sin(t*.25));
    const length=w*1.32;
    const height=unit*.069;
    // Increase apparent band thickness and bend the rim toward the viewer.
    const offset=(t*7+128+x*80)%2048;
    for(let i=0;i<1024;i++){
      const u=i/1024;
      const thick=height*(.48+u);
      const top=height*(u-.5)**2*1.35-thick/2;
      const left=(u-.5)*length;
      const width=length/1024+.6;
      ctx!.drawImage(tile,(i*2+offset)%2048,0,2,128,left,top,width,thick);
      ctx!.fillStyle="#8ec7f578";
      ctx!.fillRect(left,top,width,1);
      ctx!.fillStyle="#142238";
      ctx!.fillRect(left,top+thick,width,2);
    }
    ctx!.restore();
    const sunX=w*(.51+.045*Math.sin(t*.18)+x*.07);
    const sunY=h*.137+unit*(y*.06+.012*Math.cos(t*.31));
    ctx!.globalCompositeOperation="lighter";
    glow(sunX,sunY,unit*.21,unit*.19,"#3f65996b");
    glow(sunX,sunY,unit*.083,unit*.083,"#a7dfff91");
    ctx!.save();
    ctx!.translate(sunX,sunY);
    ctx!.rotate(t*.034+x*.12);
    for(let i=0;i<4;i++){
      glow(0,0,unit*(i===0?.18:.092),unit*.004,"#c5edff8c");
      ctx!.rotate(Math.PI/4);
    }
    ctx!.restore();
    glow(sunX,sunY,unit*.027,unit*.027,"#fff5ce");
    glow(sunX,sunY,unit*.014,unit*.014,"white");
    for(const f of [.24,.36,1.76,1.99]){
      const size=unit*(f>1?.048:.034);
      ["#ff502f55","#ffc84248","#17edbf44","#3166ff40"].forEach((color,i)=>{
        glow(sunX+(w*.5-sunX)*f,sunY+(h*.5-sunY)*f+size*(i-1.5)*.44,size,size*.85,color);
      });
    }
    ctx!.globalCompositeOperation="source-over";
    const shade=ctx!.createRadialGradient(w/2,h*.44,unit*.08,w/2,h*.44,Math.hypot(w,h)*.54);
    shade.addColorStop(0,"transparent");
    shade.addColorStop(.62,"#01020933");
    shade.addColorStop(1,"#000109f5");
    ctx!.fillStyle=shade;
    ctx!.fillRect(0,0,w,h);
  }
  function resize(){
    cancelAnimationFrame(frame);
    const ratio=Math.min(devicePixelRatio,2);
    w=canvas.clientWidth;
    h=canvas.clientHeight;
    canvas.width=w*ratio;
    canvas.height=h*ratio;
    ctx!.setTransform(ratio,0,0,ratio,0,0);
    render(0);
  }
  function move(e:PointerEvent){
    tx=e.clientX/w*2-1;
    ty=e.clientY/h*2-1;
  }
  resize();
  window.addEventListener("resize",resize);
  window.addEventListener("pointermove",move);
  motion.addEventListener("change",resize);
  return ()=>{
    cancelAnimationFrame(frame);
    window.removeEventListener("resize",resize);
    window.removeEventListener("pointermove",move);
    motion.removeEventListener("change",resize);
  };
}
