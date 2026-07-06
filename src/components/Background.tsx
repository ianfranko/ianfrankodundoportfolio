export function Background() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {/* base */}
      <div className="absolute inset-0 bg-background" />
      {/* grid */}
      <div className="absolute inset-0 bg-grid" />
      {/* floating orbs */}
      <div className="glow animate-float-slow absolute -left-32 top-[-10%] h-[42rem] w-[42rem] rounded-full bg-blue/20" />
      <div className="glow animate-float-slow-2 absolute right-[-15%] top-[15%] h-[38rem] w-[38rem] rounded-full bg-violet/20" />
      <div className="glow animate-float-slow absolute bottom-[-10%] left-[20%] h-[34rem] w-[34rem] rounded-full bg-cyan/10" />
      {/* vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_55%,rgba(5,6,10,0.9))]" />
    </div>
  );
}
