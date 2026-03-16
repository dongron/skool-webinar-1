export function BootcampFooter() {
  return (
    <footer className="mt-20 flex flex-col items-center justify-between border-t border-white/5 pt-8 font-mono text-xs text-gray-600 md:flex-row">
      <p>© 2023 CREATIVE BOOTCAMP. ALL RIGHTS RESERVED.</p>
      <div className="mt-4 flex gap-4 md:mt-0">
        <a className="transition-colors hover:text-white" href="#">
          PRIVACY
        </a>
        <a className="transition-colors hover:text-white" href="#">
          TERMS
        </a>
        <a className="transition-colors hover:text-white" href="#">
          INSTAGRAM
        </a>
      </div>
    </footer>
  );
}
