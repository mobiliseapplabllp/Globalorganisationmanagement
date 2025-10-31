export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t bg-neutral-50 px-6 py-1.5 relative z-0">
      <div className="flex items-center justify-center text-xs text-neutral-500">
        <p>© {currentYear} MOBILISE APP LAB LIMITED. All rights reserved.</p>
      </div>
    </footer>
  );
}
