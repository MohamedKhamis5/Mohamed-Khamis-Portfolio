function FeaturedPData({ title, description }) {
  return (
    <>
      <h1 className="text-primary font-semibold text-xl lg:text-2xl">
        {title}
      </h1>
      <p className="text-muted text-xs lg:text-sm">{description}</p>
    </>
  );
}

export default FeaturedPData;
