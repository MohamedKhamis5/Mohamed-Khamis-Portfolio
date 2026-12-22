import SocialLinks from "../SocialLinks";

function ConHead() {
  return (
    <div className=" lg:w-130 py-8 flex flex-col gap-3">
      <p className="text-accent font-semibold tracking-wide">GET IN TOUCH</p>
      <h1 className="text-primary font-semibold tracking-tighter text-xl md:text-4xl">
        Have a Project in Mind?
      </h1>
      <p className="text-text">
        Let's collaborate and create something meaningful.
      </p>
      <SocialLinks className="mt-1" />
    </div>
  );
}

export default ConHead;
