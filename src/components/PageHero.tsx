interface Props {
  eyebrow: string;
  title: string;
  text: string;
}

export default function PageHero({ eyebrow, title, text }: Props) {
  return (
    <section className="border-b border-gray-200 bg-gray-50">
      <div className="container-x py-14 sm:py-16">
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="mt-2 text-3xl font-extrabold leading-tight tracking-tight text-gray-900 sm:text-5xl">{title}</h1>
        <p className="mt-3 max-w-2xl text-[17px] text-gray-600">{text}</p>
      </div>
    </section>
  );
}
