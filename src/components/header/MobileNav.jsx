function MobileNav({ open, setOpen, linkClass, links, setActiveSection }) {
  return (
    <>
      {open && (
        <nav className="flex flex-col gap-2 absolute bg-surface px-6 py-4  top-15 right-0 ">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => {
                setActiveSection(link.href);
                setOpen(false);
              }}
              className={linkClass(link.href)}
            >
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </>
  );
}

export default MobileNav;