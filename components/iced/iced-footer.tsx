export function IcedFooter() {
  return (
    <footer className="bg-background">
      <div className="mx-auto flex max-w-[90rem] flex-col gap-4 px-6 py-10 text-xs tracking-[0.2em] text-muted uppercase md:flex-row md:items-center md:justify-between md:px-10">
        <p>© {new Date().getFullYear()} Nouran Adel. All rights reserved.</p>
        <a href="#top" className="transition-colors hover:text-foreground">
          Back to top
        </a>
      </div>
    </footer>
  )
}
