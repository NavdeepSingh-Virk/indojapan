import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';

const DEFAULT_TITLE = 'IndoJapan | Japanese Language Institute in Jalandhar & Study in Japan';
const DEFAULT_DESCRIPTION =
  'Top Japanese Language Institute in Jalandhar offering Japanese Language Classes in Punjab, JLPT Coaching, NAT TEST prep, Japan Student Visa & SSW Visa consultancy.';

export const SEOHead = ({ title, description, canonical, keywords }) => {
  const location = useLocation();
  const resolvedTitle = title || DEFAULT_TITLE;
  const resolvedDescription = description || DEFAULT_DESCRIPTION;
  const normalizedPath = location.pathname === '/' ? '/' : location.pathname.replace(/\/+$/, '');
  const resolvedCanonical = canonical || `https://www.indojapan.co.in${normalizedPath}`;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <Helmet prioritizeSeoTags>
      <title>{resolvedTitle}</title>
      <meta name="description" content={resolvedDescription} />
      {keywords && <meta name="keywords" content={keywords} />}
      <link rel="canonical" href={resolvedCanonical} />
      <meta property="og:title" content={resolvedTitle} />
      <meta property="og:description" content={resolvedDescription} />
      <meta property="og:url" content={resolvedCanonical} />
    </Helmet>
  );
};
