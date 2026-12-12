import EndorseCard from "../components/testimonials/EndorseCard"
import THead from "../components/testimonials/THead"
import endorses from "../data/endorses"
function Endorsement() {
  return (
    <div
      id="testimonials"
      className="flex flex-col gap-6 lg:gap-10 min-h-100 bg-surface w-full py-14 px-7 md:px-10 lg:px-12"
    >
      <THead />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
        {endorses.map((endorse) => (
          <EndorseCard key={endorse.id} {...endorse} />
        ))}
      </div>
    </div>
  )
}

export default Endorsement