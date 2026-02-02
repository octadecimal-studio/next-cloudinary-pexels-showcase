import Link from "next/link";

export const metadata = {
  title: "Polityka prywatności — Przyjacielska Dolina",
  description: "Polityka prywatności serwisu Przyjacielska Dolina.",
};

export default function PrivacyPolicyPage() {
  return (
    <main className="min-h-screen bg-neutral-cream">
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-3xl">
          <Link href="/" className="text-primary-brown hover:text-primary-dark-brown transition-colors">
            ← Wróć na stronę główną
          </Link>

          <h1 className="mt-6 font-heading text-4xl md:text-5xl font-bold text-primary-dark-brown">
            Polityka prywatności
          </h1>
          <p className="mt-4 text-primary-brown">
            Dbamy o Twoją prywatność. Poniżej znajdziesz najważniejsze informacje o przetwarzaniu danych
            w serwisie Przyjacielska Dolina.
          </p>

          <div className="mt-10 space-y-8 text-primary-brown leading-relaxed">
            <section>
              <h2 className="font-heading text-2xl font-semibold text-primary-dark-brown mb-2">
                Administrator danych
              </h2>
              <p>
                Administratorem danych jest Przyjacielska Dolina. Kontakt:{" "}
                <a
                  className="text-primary-dark-brown hover:text-accent-gold transition-colors"
                  href="mailto:kontakt@przyjacielskadolina.pl"
                >
                  kontakt@przyjacielskadolina.pl
                </a>
                .
              </p>
            </section>

            <section>
              <h2 className="font-heading text-2xl font-semibold text-primary-dark-brown mb-2">
                Jakie dane przetwarzamy
              </h2>
              <ul className="list-disc pl-6 space-y-2">
                <li>dane podane dobrowolnie w formularzu kontaktowym (np. imię, email, telefon, treść wiadomości),</li>
                <li>dane techniczne związane z działaniem serwisu (np. logi serwera, adres IP w zakresie wymaganym do bezpieczeństwa).</li>
              </ul>
            </section>

            <section>
              <h2 className="font-heading text-2xl font-semibold text-primary-dark-brown mb-2">
                Cele i podstawy prawne
              </h2>
              <ul className="list-disc pl-6 space-y-2">
                <li>kontakt i odpowiedź na zapytania — uzasadniony interes (art. 6 ust. 1 lit. f RODO),</li>
                <li>obsługa rezerwacji/umów — wykonanie umowy lub działania przedumowne (art. 6 ust. 1 lit. b RODO),</li>
                <li>bezpieczeństwo i ochrona przed nadużyciami — uzasadniony interes (art. 6 ust. 1 lit. f RODO).</li>
              </ul>
            </section>

            <section>
              <h2 className="font-heading text-2xl font-semibold text-primary-dark-brown mb-2">
                Okres przechowywania
              </h2>
              <p>
                Dane przechowujemy przez czas niezbędny do prowadzenia korespondencji, realizacji ustaleń
                oraz przez okres wymagany przepisami prawa (jeśli dotyczy).
              </p>
            </section>

            <section>
              <h2 className="font-heading text-2xl font-semibold text-primary-dark-brown mb-2">
                Twoje prawa
              </h2>
              <p>
                Masz prawo dostępu do danych, ich sprostowania, usunięcia, ograniczenia przetwarzania,
                wniesienia sprzeciwu oraz złożenia skargi do organu nadzorczego.
              </p>
            </section>

            <section>
              <h2 className="font-heading text-2xl font-semibold text-primary-dark-brown mb-2">
                Kontakt
              </h2>
              <p>
                W sprawach prywatności skontaktuj się z nami:{" "}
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

