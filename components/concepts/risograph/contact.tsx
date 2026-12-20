export function RisoContact() {
  return (
    <section id="contact" className="border-t-2 border-line bg-accent px-5 pb-32 pt-24 text-foreground md:px-10">
      <h2 className="font-display text-[clamp(4rem,14vw,14rem)] uppercase leading-[0.82]">
        Let&apos;s make
        <br />
        something loud
      </h2>
      <a
        href="mailto:hello@nouranadel.com"
        className="mt-12 inline-block border-2 border-line bg-background px-8 py-4 font-display text-3xl uppercase hover:bg-foreground hover:text-background"
      >
        hello@nouranadel.com
      </a>

      <footer className="mt-24 flex flex-wrap justify-between gap-4 border-t-2 border-line pt-6 font-body text-xs uppercase tracking-[0.12em]">
        <p>&copy; {new Date().getFullYear()} Nouran Adel</p>
        <p>Graphic design · Brand identity · Art direction</p>
      </footer>
    </section>
  )
}
