import styles from '../styles/Contributions.module.css';

const ExternalLink = ({ href, children }) => (
  <a href={href} target="_blank" rel="noopener noreferrer" className={styles.link}>
    {children}
  </a>
);

const Contributions = ({ contributions }) => {
  const { merged, inReview, allUrl } = contributions;

  return (
    <section className={styles.section}>
      <h3>Open Source Contributions</h3>
      <h4 className={styles.heading}>Merged</h4>
      <ul className={styles.list}>
        {merged.map((item) => (
          <li key={item.url} className={styles.item}>
            <ExternalLink href={item.url}>
              {item.project} #{item.number}
            </ExternalLink>
            <p>{item.description}</p>
          </li>
        ))}
      </ul>
      <h4 className={styles.heading}>In review</h4>
      <div className={styles.review}>
        {inReview.map((item) => (
          <ExternalLink key={item.url} href={item.url}>
            {item.project}
          </ExternalLink>
        ))}
      </div>
      <p className={styles.all}>
        <ExternalLink href={allUrl}>See all my pull requests on GitHub</ExternalLink>
      </p>
    </section>
  );
};

export default Contributions;
