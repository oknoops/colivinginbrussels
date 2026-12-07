import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Gebruiksvoorwaarden | ColivingInBrussels',
    description: 'Gebruiksvoorwaarden van ColivingInBrussels. Lees deze voordat je onze site gebruikt.',
    alternates: {
        canonical: 'https://colivinginbrussels.com/nl/terms',
        languages: {
            en: 'https://colivinginbrussels.com/terms',
            fr: 'https://colivinginbrussels.com/fr/terms',
            nl: 'https://colivinginbrussels.com/nl/terms',
            es: 'https://colivinginbrussels.com/es/terms',
        },
    },
};

export default function TermsPageNl() {
    return (
        <div className="container mx-auto py-20 px-4 max-w-3xl">
            <h1 className="text-4xl font-bold font-heading mb-4 text-text-dark">Gebruiksvoorwaarden</h1>
            <p className="text-sm text-gray-500 mb-12">Laatst bijgewerkt: december 2026</p>

            <div className="space-y-6">
                <div className="bg-white rounded-2xl border border-border p-8 shadow-sm space-y-4">
                    <h2 className="text-xl font-bold font-heading text-text-dark">1. Aanvaarding van de voorwaarden</h2>
                    <p className="text-text leading-relaxed">
                        Door ColivingInBrussels te openen en te gebruiken, aanvaard je gebonden te zijn door deze gebruiksvoorwaarden. Als je niet akkoord gaat met deze voorwaarden, gebruik deze site dan niet.
                    </p>
                </div>

                <div className="bg-white rounded-2xl border border-border p-8 shadow-sm space-y-4">
                    <h2 className="text-xl font-bold font-heading text-text-dark">2. Juistheid van de informatie</h2>
                    <p className="text-text leading-relaxed">
                        ColivingInBrussels streeft ernaar juiste en actuele informatie te bieden over coliving-ruimtes en buurten in Brussel. We geven echter geen garanties over de volledigheid, betrouwbaarheid of juistheid van deze informatie.
                    </p>
                    <p className="text-text leading-relaxed">
                        Prijzen, beschikbaarheid en voorzieningen kunnen veranderen. Controleer de actuele informatie altijd rechtstreeks bij de coliving-operators voordat je een beslissing neemt.
                    </p>
                </div>

                <div className="bg-white rounded-2xl border border-border p-8 shadow-sm space-y-4">
                    <h2 className="text-xl font-bold font-heading text-text-dark">3. Geen band of commissie</h2>
                    <p className="text-text leading-relaxed">
                        ColivingInBrussels is een onafhankelijk informatieplatform. We hebben geen band met de coliving-operators die we tonen, worden door hen niet ondersteund en ontvangen van hen geen financiële vergoeding. Onze recensies en rangschikkingen weerspiegelen ons onafhankelijk redactioneel oordeel.
                    </p>
                </div>

                <div className="bg-white rounded-2xl border border-border p-8 shadow-sm space-y-4">
                    <h2 className="text-xl font-bold font-heading text-text-dark">4. Externe links</h2>
                    <p className="text-text leading-relaxed">
                        Onze site bevat links naar websites van derden. Deze links worden enkel voor je gemak aangeboden. We hebben geen controle over de inhoud van die sites en aanvaarden daarvoor geen verantwoordelijkheid.
                    </p>
                </div>

                <div className="bg-white rounded-2xl border border-border p-8 shadow-sm space-y-4">
                    <h2 className="text-xl font-bold font-heading text-text-dark">5. Intellectuele eigendom</h2>
                    <p className="text-text leading-relaxed">
                        Alle inhoud op ColivingInBrussels, inclusief teksten, afbeeldingen en design, is ons eigendom of in licentie aan ons gegeven. Je mag geen inhoud reproduceren of verspreiden zonder onze schriftelijke toestemming.
                    </p>
                </div>

                <div className="bg-white rounded-2xl border border-border p-8 shadow-sm space-y-4">
                    <h2 className="text-xl font-bold font-heading text-text-dark">6. Contact</h2>
                    <p className="text-text leading-relaxed">
                        Voor vragen over deze voorwaarden kan je ons contacteren op: <span className="text-primary font-medium">hello@colivinginbrussels.com</span>
                    </p>
                </div>
            </div>
        </div>
    );
}
