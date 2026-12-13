// Person structured data, injected statically into <head> via headTags in docusaurus.config.js
const personJsonLd = {
        "@context": "https://schema.org",
        "@type": "Person",
        "@id": "https://www.wikidata.org/entity/Q132189472",
        "name": "Osama Ata",
        "url": "https://osamata.com/cv/",
        "image": "https://osamata.com/img/osama-ata.jpg",
        "sameAs": [
            "https://www.wikidata.org/wiki/Q132189472",
            "https://www.linkedin.com/in/osamata",
            "https://github.com/osama-ata",
            "https://github.com/awesome-aeco",
            "https://orcid.org/0009-0006-2951-5712",
            "https://www.ciarb.org/member-directory/profile/?id=f2c4f170-ad4c-ea11-a812-000d3a86ad30"
        ],
        "jobTitle": "Contracts Manager",
        "worksFor": {
            "@type": "Organization",
            "@id": "https://www.wikidata.org/entity/Q4786967",
            "name": "Archirodon"
        },
        "alternateName": "Osama Mostafa",
        "alumniOf": [
            {
                "@type": "EducationalOrganization",
                "name": "Universidad de Barcelona",
                "url": "https://www.ub.edu"
            },
            {
                "@type": "EducationalOrganization",
                "@id": "https://www.wikidata.org/wiki/Q4116236",
                "name": "Mansoura University",
                "url": "https://www.mans.edu.eg"
            },
            {
                "@type": "EducationalOrganization",
                "@id": "https://www.wikidata.org/wiki/Q194445",
                "name": "Cairo University",
                "url": "https://cu.edu.eg/ar/Home"
            },
            {
                "@type": "EducationalOrganization",
                "@id": "https://www.wikidata.org/wiki/Q469476",
                "name": "The American University in Cairo",
                "url": "https://www.aucegypt.edu"
            }
        ],
        "knowsAbout": ["Construction Contracts",
            "Procurement",
            "Claims Management",
            "Construction Law",
            "FIDIC",
            "Artificial Intelligence in Construction",
            "Building Information Modelling",
            "openBIM",
            "Knowledge Graphs"],
        "hasOccupation": [
            {
                "@type": "Occupation",
                "name": "Contracts Manager"
            }
        ],
        "memberOf": [
            {
                "@type": "Organization",
                "@id": "https://www.wikidata.org/wiki/Q5086802",
                "name": "Chartered Institute of Arbitrators",
                "url": "http://www.ciarb.org/"
            },
            {
                "@type": "Organization",
                "@id": "https://www.wikidata.org/wiki/Q7427129",
                "name": "Saudi Council of Engineers",
                "url": "http://www.saudieng.sa"
            },
            {
                "@type": "Organization",
                "@id": "https://www.wikidata.org/wiki/Q60572562",
                "name": "Egyptian Engineers Syndicate",
                "url": "http://eea.org.eg/"
            }
        ]
    };

export default personJsonLd;
