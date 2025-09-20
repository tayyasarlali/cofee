import Image from "next/image";

export default function Page() {
  return (
    <div className="text-center">
      <h1 className="mb-6 text-4xl font-bold">Welcome to Coffee Corner</h1>
      <p className="mb-6 text-lg">
        Enjoy the best coffee in town, freshly brewed just for you.
      </p>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <Image
          src="/images/coffebeans.jpg"
          alt="Coffee Beans"
          width={400}
          height={300}
          className="rounded-lg shadow"
        />
        <Image
          src="/images/coffeecup.jpg"
          alt="Coffee Cup"
          width={400}
          height={300}
          className="rounded-lg shadow"
        />
        <Image
          src="/images/coffeelatte.jpg"
          alt="Coffee Latte"
          width={400}
          height={300}
          className="rounded-lg shadow"
        />
        <Image
          src="/images/latteart.jpg"
          alt="Latte Art"
          width={400}
          height={300}
          className="rounded-lg shadow"
        />
      </div>
    </div>
  );
}
