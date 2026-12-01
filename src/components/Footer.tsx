const CURRENT_YEAR = new Date().getFullYear()

export function Footer() {
  return (
    <footer className="border-t border-[#FAF5EC]/10 bg-[#0B0A09] py-10 text-sm text-[#B6ADA0]">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-4 sm:flex-row sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-8 overflow-hidden rounded-[999px] border border-[#E08E24]">
            <img
              src="/images/geisel-logo.jpg"
              alt=""
              className="h-full w-full object-cover"
              loading="lazy"
            />
          </span>
          <div>
            <p className="font-display text-xl tracking-wide text-[#FAF5EC]">GEISEL BURGER</p>
            <p className="text-xs text-[#B6ADA0]">Since 2020 • Smash & Brasa Artesanal</p>
          </div>
        </div>

        <nav aria-label="Links do rodapé" className="flex flex-wrap justify-center gap-6 text-xs font-semibold">
          <a href="#anatomia" className="hover:text-[#F5A623]">
            A Brasa
          </a>
          <a href="#cardapio" className="hover:text-[#F5A623]">
            Cardápio
          </a>
          <a href="#historia" className="hover:text-[#F5A623]">
            Nossa História
          </a>
          <a href="#onde-estamos" className="hover:text-[#F5A623]">
            Onde Estamos
          </a>
        </nav>

        <p className="text-xs text-[#B6ADA0]">
          © {CURRENT_YEAR} Geisel Burger. Todos os direitos reservados.
        </p>
      </div>
    </footer>
  )
}
