import Card from "../components/certificates/Card";
import CeHead from "../components/certificates/CeHead";
import certificates from "../data/certificates";
function Certificates() {
  return (
    <div
      id="certificates"
      className="flex flex-col gap-6 lg:gap-10 min-h-100 bg-background w-full py-14 px-7 md:px-10 lg:px-12"
    >
      <CeHead />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
        {certificates.map((certificate) => (
          <Card key={certificate.id} {...certificate} />
        ))}
      </div>
    </div>
  );
}

export default Certificates;
