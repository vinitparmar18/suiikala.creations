
import { createFileRoute } from "@tanstack/react-router";
import { SiteNav } from "@/components/site-nav";
import { SiteFooter } from "@/components/site-footer";
import founderImg from "@/assets/founder.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      {
        title: "About Suiikala — Founded by Pushti B. Pandya, Surat",
      },
      {
        name: "description",
        content:
          "Suiikala is a luxury handmade gifting brand founded by Pushti B. Pandya in Surat. Discover the story behind every handcrafted keepsake.",
      },
      {
        property: "og:title",
        content: "About Us — Suiikala",
      },
      {
        property: "og:description",
        content:
          "The story behind Suii Kala, founded by Pushti B. Pandya in Surat.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: About,
});

function About() {
  return (
    <div className="min-h-screen bg-background">
      <SiteNav />

      {/* About Us Heading */}
      <section className="py-10 sm:py-14 text-center border-b border-border/40">
        <h1 className="font-display italic text-4xl sm:text-5xl md:text-6xl text-forest-brand">
          About Us
        </h1>

        <div className="mx-auto mt-4 h-[2px] w-16 bg-gold-brand" />
      </section>

      {/* Founder Story */}
      <section className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-10 py-12 sm:py-16 grid md:grid-cols-2 gap-12 md:gap-16 items-center">
        <div className="relative animate-fade-up">
          <img
            src={founderImg}
            alt="Pushti B. Pandya — Founder of Suii Kala"
            loading="lazy"
            width={1000}
            height={1250}
            className="w-full aspect-[4/5] object-cover shadow-luxe"
          />

          <div className="absolute -bottom-5 -right-3 sm:-bottom-6 sm:-right-6 bg-gold-brand text-forest-brand p-5 sm:p-6 max-w-[240px] shadow-luxe">
            <p className="font-display italic text-xl sm:text-2xl leading-none">
              Pushti B. Pandya
            </p>

            <p className="mt-2 text-[10px] uppercase tracking-[0.2em] font-semibold">
              Founder · Suii Kala
            </p>
          </div>
        </div>

        <div className="animate-fade-up">
          <p className="text-[10px] uppercase tracking-[0.4em] text-emerald-brand mb-3">
            Founder Story
          </p>

          <h2 className="font-display italic text-3xl sm:text-4xl md:text-5xl text-forest-brand leading-tight">
            The hands behind Suii Kala
          </h2>

          <div className="mt-7 space-y-5 text-muted-foreground leading-relaxed">
            <p>
              Suiikala was born from a simple belief — that the most
              meaningful gifts are the ones made with love.
            </p>

            <p>
              Founded by Pushti B. Pandya, Suiikala is a handmade
              gifting brand where every creation is thoughtfully
              designed to celebrate emotions, memories and special
              moments. From personalised keepsakes to handcrafted
              jewellery, each piece is made with care, creativity
              and attention to detail.
            </p>

            <p>
              At Suiikala we believe a gift is more than a product
              — it's a feeling. Whether it's for birthdays,
              anniversaries, Raksha Bandhan, weddings, or just
              because, our mission is to help you express your
              love in the most beautiful way.
            </p>

            <p>
              Every order is handcrafted with passion, packed
              with love, and created to leave a lasting impression.
            </p>

            <p className="font-display italic text-2xl text-forest-brand">
              This is just the beginning.
            </p>

            <p>
              Thank you for being a part of the Suiikala journey.
            </p>
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
