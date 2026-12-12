function Core() {
  return (
    <div className=" flex  gap-4 flex-col items-center md:flex-row md:justify-between md:items-start text-center">
      <div className="flex flex-col gap-2 items-center ">
        <h2 className="text-center text-accent font-semibold  md:text-lg">
          React.js Focus
        </h2>
        <p className="text-text  ">
          Component-driven architecture and modern state patterns.
        </p>
      </div>
      <div className="flex flex-col gap-2 items-center">
        <h2 className="text-center text-accent font-semibold  md:text-lg">
          Accessible UI
        </h2>
        <p className="text-text">
          Responsive layouts with semantic markup and keyboard clarity.
        </p>
      </div>
      <div className="flex flex-col gap-2 items-center">
        <h2 className="text-center text-accent font-semibold  md:text-lg">
          Clean Code
        </h2>
        <p className="text-text">
          Maintainable structure built for team collaboration.
        </p>
      </div>
    </div>
  );
}

export default Core;
