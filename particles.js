class Particles{
  constructor(id,n=80){this.c=document.getElementById(id);this.x=this.c.getContext('2d');this.n=n;this.ps=[];this.rAF=null;this.resize();window.onresize=()=>this.resize()}
  resize(){this.c.width=innerWidth;this.c.height=innerHeight;this.ps=[...Array(this.n)].map(()=>({x:Math.random()*this.c.width,y:Math.random()*this.c.height,vx:(Math.random()-.5)*.6,vy:(Math.random()-.5)*.6}))}
  step(){const w=this.c.width,h=this.c.height;this.x.clearRect(0,0,w,h);this.ps.forEach(p=>{p.x=(p.x+p.vx+w)%w;p.y=(p.y+p.vy+h)%h;this.x.fillRect(p.x,p.y,2,2)});this.rAF=requestAnimationFrame(()=>this.step())}
  start(){if(!this.rAF)this.step()} stop(){cancelAnimationFrame(this.rAF);this.rAF=null}
}
window.Particles=Particles;
