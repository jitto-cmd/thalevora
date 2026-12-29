interface PageHeadProps {
  eyebrow?: string;
  title: string;
  standfirst?: string;
}

/** Consistent editorial opening for every inner page. One H1 per page. */
export function PageHead({ eyebrow, title, standfirst }: PageHeadProps) {
  return (
    <header className="page-head shell">
      {eyebrow ? <p className="eyebrow page-head__eyebrow">{eyebrow}</p> : null}
      <h1 className="page-head__title">{title}</h1>
      {standfirst ? <p className="page-head__standfirst">{standfirst}</p> : null}
    </header>
  );
}
