

import React from 'react';
import Layout from '@theme/Layout';
import Head from '@docusaurus/Head';

export default function SEOComp() {
    return (
        <Head>

            <title>Osama Ata | Construction Contracts, AI and openBIM</title>
            <meta name="description"
                content="Osama Ata is a contracts manager (MCIArb) who builds open-source AI and openBIM tools for construction, with project experience in Saudi Arabia and Egypt." />

            <meta name="robots" content="index, follow" />
            <meta charset="utf-8" />
            <meta name="viewport" content="width=device-width, initial-scale=1, shrink-to-fit=no" />


            <meta name="keywords"
                content="Contracts Management, Claims Management, Dispute Resolution, Construction Projects, Egypt, Saudi Arabia, KSA, NEOM, Red Sea Project, Osama Ata" />
            <meta name="author" content="Osama Ata" />


            <meta property="og:title" content="Osama Ata | Construction Contracts, AI and openBIM" />
            <meta property="og:description"
                content="Osama Ata is a contracts manager (MCIArb) who builds open-source AI and openBIM tools for construction, with project experience in Saudi Arabia and Egypt." />
            <meta property="og:image" content="https://osamata.com/img/social-card.png" />
            <meta property="og:url" content="https://osamata.com/" />
            <meta property="og:type" content="website" />


            <meta name="twitter:card" content="summary_large_image" />
            <meta name="twitter:title" content="Osama Ata | Construction Contracts, AI and openBIM" />
            <meta name="twitter:description"
                content="Osama Ata is a contracts manager (MCIArb) who builds open-source AI and openBIM tools for construction, with project experience in Saudi Arabia and Egypt." />
            <meta name="twitter:image" content="https://osamata.com/img/social-card.png" />


            <script type="application/ld+json">
                {JSON.stringify({
                    "@context": "https://schema.org",
                    "@type": "ProfessionalService",
                    "name": "Osama Ata - Contracts Manager",
                    "url": "https://osamata.com/",
                    "logo": "https://osamata.com/apple-touch-icon.png",
                    "image": "https://osamata.com/apple-touch-icon.png",
                    "description": "Professional contracts management, claims management, and dispute resolution services in Egypt and Saudi Arabia (KSA).",
                    "address": {
                        "@type": "PostalAddress",
                        "addressCountry": "Saudi Arabia"
                    },
                    "contactPoint": {
                        "@type": "ContactPoint",
                        "telephone": "+966507093368",
                        "contactType": "Customer Service"
                    },
                    "sameAs": [
                        "https://www.linkedin.com/in/osamata/"
                    ]
                })}
            </script>
        </Head>

    );
}
