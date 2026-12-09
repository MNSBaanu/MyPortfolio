import { Helmet } from 'react-helmet-async'
import { brief, experience, personalInfo } from '../../data/portfolio'

export default function SEO() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Person",
    "name": personalInfo.name,
    "alternateName": personalInfo.fullName,
    "url": personalInfo.website,
    "image": `${personalInfo.website}${personalInfo.profileImage}`,
    "jobTitle": experience[0].title,
    "description": personalInfo.description,
    "email": personalInfo.email,
    "telephone": personalInfo.phone,
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Kandy",
      "addressCountry": "Sri Lanka"
    },
    "sameAs": [
      personalInfo.social.github,
      personalInfo.social.linkedin
    ],
    "alumniOf": {
      "@type": "EducationalOrganization",
      "name": "ICBT Kandy",
      "sameAs": "https://www.icbt.lk"
    },
    "knowsAbout": [...new Set(brief.stack.flatMap((group) => group.items))]
  }

  return (
    <Helmet>
      <script type="application/ld+json">
        {JSON.stringify(structuredData)}
      </script>
    </Helmet>
  )
}
