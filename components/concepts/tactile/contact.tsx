export function TactileContact() {
  return (
    <section id="contact" className="px-5 pb-10 pt-24 md:px-10">
      <div className="clay flex flex-col items-start gap-8 rounded-[3rem] p-8 md:p-16">
        <h2 className="font-display text-[clamp(3rem,7vw,6rem)] font-medium leading-[1] tracking-tight">
          Let&apos;s make something <em className="font-normal italic text-accent">soft</em> and sharp.
        </h2>
        <a
          href="mailto:hello@nouranadel.com"
          className="rounded-full bg-accent px-8 py-4 font-medium text-background"
        >
          hello@nouranadel.com
        </a>
      </div>

      <footer className="mt-16 flex flex-wrap justify-between gap-4 px-2 text-sm text-muted">
        <p>&copy; {new Date().getFullYear()} Nouran Adel</p>
        <p>Brand identity · Packaging · Art direction</p>
      </footer>
    </section>
  )
}
