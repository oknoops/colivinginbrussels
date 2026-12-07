import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Privacybeleid | ColivingInBrussels',
    description: 'Privacybeleid van ColivingInBrussels. Hoe we je gegevens verzamelen, gebruiken en beschermen.',
    alternates: {
        canonical: 'https://colivinginbrussels.com/nl/privacy',
        languages: {
            en: 'https://colivinginbrussels.com/privacy',
            fr: 'https://colivinginbrussels.com/fr/privacy',
            nl: 'https://colivinginbrussels.com/nl/privacy',
            es: 'https://colivinginbrussels.com/es/privacy',
        },
    },
};

export default function PrivacyPageNl() {
    return (
        <div className="container mx-auto py-20 px-4 max-w-3xl">
            <h1 className="text-4xl font-bold font-heading mb-4 text-text-dark">Privacybeleid</h1>
            <p className="text-sm text-gray-500 mb-12">Laatst bijgewerkt: december 2026</p>

            <div className="prose prose-gray max-w-none space-y-8">
                <div className="bg-white rounded-2xl border border-border p-8 shadow-sm space-y-4">
                    <h2 className="text-xl font-bold font-heading text-text-dark">1. Welke gegevens we verzamelen</h2>
                    <p className="text-text leading-relaxed">
                        ColivingInBrussels verzamelt alleen de gegevens die nodig zijn om onze dienst te leveren. Dit omvat:
                    </p>
                    <ul className="list-disc list-inside text-text space-y-2">
                        <li>Anonieme gebruiksgegevens via Google Analytics (paginaweergaven, sessieduur)</li>
                        <li>Gegevens die je vrijwillig verstrekt via het contactformulier (naam, e-mail, bericht)</li>
                        <li>Je e-mailadres, als je je inschrijft voor onze nieuwsbrief</li>
                    </ul>
                    <p className="text-text leading-relaxed">
                        We verzamelen geen persoonsgegevens zonder je uitdrukkelijke toestemming en we verkopen geen gegevens aan derden.
                    </p>
                </div>

                <div className="bg-white rounded-2xl border border-border p-8 shadow-sm space-y-4">
                    <h2 className="text-xl font-bold font-heading text-text-dark">2. Nieuwsbrief &amp; e-mail</h2>
                    <p className="text-text leading-relaxed">
                        Als je je inschrijft voor onze nieuwsbrief, verzamelen en bewaren we je e-mailadres uitsluitend om je af en toe gidsen en updates over coliving in Brussel te sturen. We baseren ons op je toestemming, gegeven bij het versturen van het inschrijfformulier, als wettelijke grondslag onder de GDPR (AVG).
                    </p>
                    <p className="text-text leading-relaxed">
                        Je e-mailadres wordt namens ons opgeslagen en verwerkt door Resend (resend.com), onze e-mailprovider, die optreedt als verwerker. We gebruiken het voor geen enkel ander doel dan de nieuwsbrief, en we verkopen of delen het nooit met derden voor hun eigen marketing.
                    </p>
                    <p className="text-text leading-relaxed">
                        Je kan je op elk moment uitschrijven via de link onderaan elke nieuwsbriefmail, of door ons te contacteren op <span className="text-primary">hello@colivinginbrussels.com</span>. Wanneer je je uitschrijft, stoppen we met het sturen van e-mails en verwijderen we je adres op verzoek uit onze verzendlijst. We bewaren je adres alleen zolang je ingeschreven blijft.
                    </p>
                </div>

                <div className="bg-white rounded-2xl border border-border p-8 shadow-sm space-y-4">
                    <h2 className="text-xl font-bold font-heading text-text-dark">3. Cookies</h2>
                    <p className="text-text leading-relaxed">
                        We gebruiken cookies uitsluitend voor analysedoeleinden (Google Analytics). Deze cookies helpen ons begrijpen hoe bezoekers onze site gebruiken, zodat we die kunnen verbeteren. Er worden geen advertentie- of trackingcookies gebruikt.
                    </p>
                    <p className="text-text leading-relaxed">
                        Je kan cookies op elk moment uitschakelen via de instellingen van je browser. Dit heeft geen invloed op je gebruik van de site.
                    </p>
                </div>

                <div className="bg-white rounded-2xl border border-border p-8 shadow-sm space-y-4">
                    <h2 className="text-xl font-bold font-heading text-text-dark">4. Diensten van derden</h2>
                    <p className="text-text leading-relaxed">
                        We gebruiken een klein aantal diensten van derden om de site te laten werken: Google Analytics voor anonieme gebruiksstatistieken, en Resend voor het versturen van de e-mails van het contactformulier en de nieuwsbrief. Deze providers verwerken gegevens namens ons volgens hun eigen privacyvoorwaarden.
                    </p>
                    <p className="text-text leading-relaxed">
                        Onze site bevat ook links naar de websites van coliving-operators. We zijn niet verantwoordelijk voor het privacybeleid van die sites. We raden je aan hun privacybeleid te lezen voordat je persoonsgegevens met hen deelt.
                    </p>
                </div>

                <div className="bg-white rounded-2xl border border-border p-8 shadow-sm space-y-4">
                    <h2 className="text-xl font-bold font-heading text-text-dark">5. Je rechten</h2>
                    <p className="text-text leading-relaxed">
                        Onder de GDPR (AVG) heb je het recht om de persoonsgegevens die we over je bewaren in te zien, te corrigeren of te laten verwijderen. Om deze rechten uit te oefenen, contacteer ons op <span className="text-primary">hello@colivinginbrussels.com</span>.
                    </p>
                </div>

                <div className="bg-white rounded-2xl border border-border p-8 shadow-sm space-y-4">
                    <h2 className="text-xl font-bold font-heading text-text-dark">6. Contact</h2>
                    <p className="text-text leading-relaxed">
                        Voor alle vragen over privacy kan je ons contacteren op: <span className="text-primary font-medium">hello@colivinginbrussels.com</span>
                    </p>
                </div>
            </div>
        </div>
    );
}
