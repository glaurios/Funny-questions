export function Background() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_#3b1466_0%,_#10061c_46%,_#07030e_100%)]" />
      <div className="orb orb-pink float-a -left-16 top-10 h-72 w-72 opacity-45" />
      <div className="orb orb-violet float-b right-[-4rem] top-32 h-80 w-80 opacity-40" />
      <div className="orb orb-blue float-a bottom-[-5rem] left-1/3 h-72 w-72 opacity-30" />
      <div className="grain" />
    </div>
  );
}
