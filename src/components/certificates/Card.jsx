import { RiArrowRightUpLongLine } from "react-icons/ri";

function Card({ image, title, org, date, url }) {
  return (
    <div className="flex flex-col gap-3 bg-surface my-3 rounded-2xl">
      <img src={image} alt="Certificate" />
      <div className="flex flex-col gap-3 p-4">
        <h1 className="font-semibold text-base md:text-lg lg:text-xl text-primary">
          {title}
        </h1>
        <div className="flex justify-between text-muted text-sm md:text-base lg:text-lg">
          <p>{org}</p>
          <p>{date}</p>
        </div>
        <a
          href={url}
          target="blank"
          className="flex items-center gap-1 text-accent font-medium md:text-lg"
        >
          View Certificate <RiArrowRightUpLongLine />
        </a>
      </div>
    </div>
  );
}

export default Card;
