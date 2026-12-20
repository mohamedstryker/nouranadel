export function KineticContact() {
  return (
    <section id="contact" className="px-5 pb-10 pt-28 md:px-10">
      <h2 className="font-display text-[clamp(4rem,15vw,15rem)] font-extrabold leading-[0.85] tracking-[-0.04em]">
        <span className="block text-outline">Say</span>
        <span className="block">hello.</span>
      </h2>
      <a
        href="mailto:hello@nouranadel.com"
        className="mt-10 inline-block rounded-full bg-accent px-8 py-4 font-display text-2xl font-semibold text-background hover:bg-foreground"
      >
        hello@nouranadel.com
      </a>

      <footer className="mt-28 flex flex-wrap justify-between gap-4 border-t border-line pt-6 text-sm text-muted">
        <p>&copy; {new Date().getFullYear()} Nouran Adel</p>
        <p>Brand identity · Art direction</p>
      </footer>
    </section>
  )
}
