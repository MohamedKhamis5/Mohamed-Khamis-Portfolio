const CORE_VALUES = [
  {
    title: "React.js Focus",
    description: "Component-driven architecture and modern state patterns.",
  },
  {
    title: "Accessible UI",
    description: "Responsive layouts with semantic markup and keyboard clarity.",
  },
  {
    title: "Clean Code",
    description: "Maintainable structure built for team collaboration.",
  },
];

function Core() {
  return (
    <div className="flex gap-4 flex-col items-center md:flex-row md:justify-between md:items-start text-center">
      {CORE_VALUES.map(({ title, description }) => (
        <div
          key={title}
          className="flex flex-col gap-2 items-center transition duration-200 hover:scale-110"
        >
          <h2 className="text-center text-accent font-semibold md:text-lg">
            {title}
          </h2>
          <p className="text-text">{description}</p>
        </div>
      ))}
    </div>
  );
}

export default Core;
