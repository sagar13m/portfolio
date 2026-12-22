/** The name, with each letter flying in from the right in sequence. */
export function AnimatedName({ name }: { name: string }) {
  let index = 0;
  return (
    <h1 className="text-[clamp(1.85rem,8.2vw,4.25rem)] leading-[1.04] font-extrabold tracking-tight lg:text-[clamp(2.65rem,4.4vw,4.25rem)]">
      <span className="sr-only">{name}</span>
      <span aria-hidden="true">
        {name.split(" ").map((word) => (
          <span key={word} className="mr-[0.25em] inline-block whitespace-nowrap last:mr-0">
            {[...word].map((letter, i) => (
              <span key={i} className="letter inline-block" style={{ animationDelay: `${index++ * 45}ms` }}>
                {letter}
              </span>
            ))}
          </span>
        ))}
      </span>
    </h1>
  );
}
