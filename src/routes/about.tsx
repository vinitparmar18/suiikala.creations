
import { createFileRoute } from "@tanstack/react-router";
import { SiteNav } from "@/components/site-nav";
import { SiteFooter } from "@/components/site-footer";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      {
        title: "About Us — Suiikala",
      },
      {
        name: "description",
        content:
          "Suiikala is a luxury handmade gifting brand founded by Pushti B. Pandya in Surat, creating personalised keepsakes and handcrafted jewellery with love.",
      },
      {
        property: "og:title",
        content: "About Us — Suiikala",
      },
      {
        property: "og:description",
        content:
          "Discover the story of Suiikala, founded by Pushti B. Pandya in Surat.",
      },
      {
        property: "og:type",
        content: "website",
      },
      {
        name: "twitter:card",
        content: "summary",
      },
    ],
  }),
  component: About,
});

function About() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <SiteNav />

      {/* About Us */}
      <main className="flex-1">
        <section className="mx-auto max-w-4xl px-5 sm:px-6 lg:px-10 py-16 sm:py-24">

          <h1 className="font-display italic text-4xl sm:text-5xl md:text-6xl text-forest-brand text-center leading-tight">
            About Us
          </h1>

          <div className="mx-auto mt-5 h-[2px] w-16 bg-gold-brand" />

          <div className="mt-10 space-y-6 text-base sm:text-lg text-muted-foreground leading-relaxed">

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

            <p className="font-display italic text-2xl sm:text-3xl text-forest-brand">
              This is just the beginning.
            </p>

            <p>
              Thank you for being a part of the Suiikala journey.
            </p>

          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
