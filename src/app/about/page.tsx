import Image from "next/image";

export default function Page() {
  return (
    <div className="text-center">
      <h1 className="mb-4 text-3xl font-bold">About Us</h1>
      <Image
        src="/images/about.jpg"
        alt="Coffee Shop"
        width={600}
        height={300}
        className="mb-4 rounded-lg shadow"
      />
      <p className="text-lg">
        Coffee Corner is dedicated to providing the finest coffee experience. 
        We source premium beans and brew every cup with care.
      </p>
    </div>
  );
}
