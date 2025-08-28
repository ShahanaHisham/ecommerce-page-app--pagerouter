import Image from "next/image";

export default function Banner() {
  return (
    <div style={{ position: "relative", width: "100%", height: 0, paddingBottom: "100%",  }}>
      <Image
        src="/Bannerimage.jpeg"
        alt="Banner"
        fill
        style={{ objectFit: "contain" }}
        sizes="100vw"
        priority
      />
    </div>
  );
}
