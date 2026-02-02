import Link from "next/link";

export const metadata = {
  title: "Polityka cookies — Przyjacielska Dolina",
  description: "Informacje o plikach cookies w serwisie Przyjacielska Dolina.",
};

export default function CookiesPolicyPage() {
  return (
    <main className="min-h-screen bg-neutral-cream">
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-3xl">
          <Link href="/" className="text-primary-brown hover:text-primary-dark-brown transition-colors">
            ← Wróć na stronę główną
          </Link>

          <h1 className="mt-6 font-heading text-4xl md:text-5xl font-bold text-primary-dark-brown">
            Polityka cookies
          </h1>
          <p className="mt-4 text-primary-brown">
            Ta strona może używać plików cookies w celu poprawnego działania oraz usprawnienia korzystania
            z serwisu.
          </p>

          <div className="mt-10 space-y-8 text-primary-brown leading-relaxed">
            <section>
              <h2 className="font-heading text-2xl font-semibold text-primary-dark-brown mb-2">
                Czym są cookies
              </h2>
              <p>
                Cookies to niewielkie pliki tekstowe zapisywane na Twoim urządzeniu. Pomagają m.in.
                utrzymać poprawne działanie serwisu i zapamiętać wybrane ustawienia.
              </p>
            </section>

            <section>
              <h2 className="font-heading text-2xl font-semibold text-primary-dark-brown mb-2">
                Rodzaje cookies
              </h2>
              <ul className="list-disc pl-6 space-y-2">
                <li><strong>niezbędne</strong> — wymagane do podstawowego działania strony,</li>
                <li><strong>funkcjonalne</strong> — poprawiają wygodę (np. zapamiętanie wyborów),</li>
                <li><strong>analityczne</strong> — pomagają zrozumieć, jak korzystasz ze strony (jeśli są włączone).</li>
              </ul>
            </section>

            <section>
              <h2 className="font-heading text-2xl font-semibold text-primary-dark-brown mb-2">
                Zarządzanie cookies
              </h2>
              <p>
                Możesz ograniczyć lub wyłączyć cookies w ustawieniach swojej przeglądarki. Pamiętaj, że
                wyłączenie niektórych plików cookies może wpłynąć na poprawne działanie serwisu.
              </p>
            </section>

            <section>
              <h2 className="font-heading text-2xl font-semibold text-primary-dark-brown mb-2">
                Kontakt
              </h2>
              <p>
                W razie pytań:{" "}
                <a
                  className="text-primary-dark-brown hover:text-accent-gold transition-colors"
                  href="mailto:kontakt@przyjacielskadolina.pl"
                >
                  kontakt@przyjacielskadolina.pl
                </a>
                .
              </p>
            </section>
          </div>
        </div>
      </div>
    </main>
  );
}

