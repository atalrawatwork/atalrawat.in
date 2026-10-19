import Image from "next/image";

interface Props {
  src: string | null;
}

/** Sketch-style photo frame. Falls back to an "AR" monogram until /public/atal.jpg exists. */
export default function HeroPhoto({ src }: Props) {
  return (
    <div className="relative mx-auto w-full max-w-[340px]">
      <div className="photo-tilt sketch overflow-hidden p-2">
        {src ? (
          <Image
            src={src}
            alt="Atal Bihari Rawat, web developer in Jaipur"
            width={440}
            height={520}
            priority
            sizes="(max-width: 768px) 80vw, 340px"
            className="aspect-[5/6] w-full rounded-[10px] object-cover"
          />
        ) : (
          <div className="grid aspect-[5/6] w-full place-items-center rounded-[10px] bg-primary-tint text-7xl font-extrabold text-primary">
            gsd
          </div>
        )}
      </div>
      <span className="absolute -bottom-4 -left-3 rotate-[-4deg] rounded-md border-2 border-[#1f1235] bg-[#fff3b0] px-3 py-1 font-hand text-xl font-bold text-[#1f1235]">
        Jaipur, Rajasthan
      </span>
    </div>
  );
}
