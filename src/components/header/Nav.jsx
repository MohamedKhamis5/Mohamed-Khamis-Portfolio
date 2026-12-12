function Nav({ linkClass, links, setActiveSection }) {
  return (
    <nav className="md:flex order-1 gap-2 lg:gap-10 bg-surface px-6 py-4 lg:text-base  font-semibold text-sm  text-muted hidden ">
      {links.map((link) => (
        <a
          key={link.href}
          href={link.href}
          onClick={() => setActiveSection(link.href)}
          className={linkClass(link.href)}
        >
          {link.label}
        </a>
      ))}
    </nav>
  );
}

export default Nav;