import { Play, Images } from "lucide-react";
import { PageHero, Container, SectionHead } from "@/components/ui";

const albums = [
  { title: "Human Rights Day awareness walk", img: "/images/march.webp", count: 24, kind: "photo" },
  { title: "Community gathering", img: "/images/community.webp", count: 18, kind: "photo" },
  { title: "School rights education session", img: "/images/classroom.webp", count: 12, kind: "photo" },
  { title: "Children's rights awareness", img: "/images/children.webp", count: 9, kind: "photo" },
  { title: "Women's rights meeting", img: "/images/women-gathered.webp", count: 15, kind: "photo" },
  { title: "Speech at the national meeting", img: "/images/community.webp", count: 1, kind: "video" },
];

export default function GalleryPage() {
  return (
    <>
      <PageHero title="Gallery" lead="Photos and videos from IRPO's programmes and meetings. All images shown are placeholders." />
      <Container className="py-12 sm:py-16">
        {(["photo", "video"] as const).map((kind) => (
          <section key={kind} className={kind === "video" ? "mt-16" : ""}>
            <SectionHead title={kind === "photo" ? "Photo gallery" : "Video gallery"} className="!mb-6" />
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {albums.filter((x) => x.kind === kind).map((a) => (
            <li key={a.title}>
              <button className="group block w-full text-left">
                <div className="relative overflow-hidden rounded-md">
                  <img src={a.img} alt="" loading="lazy" className="aspect-[4/3] w-full object-cover transition duration-500 group-hover:scale-[1.03]" />
                  {a.kind === "video" ? (
                    <span className="absolute inset-0 grid place-items-center bg-maroon-950/30"><span className="grid size-16 place-items-center rounded-full bg-white/95 text-maroon-800"><Play className="size-7 translate-x-0.5" fill="currentColor" /></span></span>
                  ) : (
                    <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-maroon-950/75 px-2.5 py-1 text-[0.8rem] font-semibold text-white"><Images className="size-3.5" />{a.count} photos</span>
                  )}
                </div>
                <p className="mt-3 font-display font-bold text-lg text-ink group-hover:text-maroon-700">{a.title}</p>
              </button>
            </li>
          ))}
        </ul>
          </section>
        ))}
      </Container>
    </>
  );
}
