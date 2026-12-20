export function EditorialContact() {
  return (
    <section id="contact" className="border-t border-line px-5 pb-10 pt-24 md:px-10">
      <h2 className="font-display text-[clamp(4rem,12vw,11rem)] leading-[0.85]">
        Get in <em className="italic text-accent">touch</em>
      </h2>
      <a
        href="mailto:hello@nouranadel.com"
        className="mt-10 inline-block border-b-2 border-accent pb-1 font-display text-3xl hover:text-accent"
      >
        hello@nouranadel.com
      </a>

      <footer className="mt-28 flex flex-wrap justify-between gap-4 border-t border-line pt-6 font-body text-xs uppercase tracking-[0.12em] text-muted">
        <p>&copy; {new Date().getFullYear()} Nouran Adel</p>
        <p>Identity · Packaging · Art direction</p>
      </footer>
    </section>
  )
}
