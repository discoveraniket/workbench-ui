import type { ReactNode } from 'react';
import styles from './WelcomePage.module.css';

/** Clickable start action link inside {@link WelcomePage}. */
export interface WelcomeActionItem {
  id: string;
  label: string;
  icon?: ReactNode;
  disabled?: boolean;
  onClick?: () => void;
}

/** Recent item row inside {@link WelcomePage}. */
export interface WelcomeRecentItem {
  id: string;
  label: string;
  description?: string;
  onClick?: () => void;
}

/** Optional right-column card inside {@link WelcomePage}. */
export interface WelcomeCardItem {
  id: string;
  title: string;
  description?: string;
  icon?: ReactNode;
  onClick?: () => void;
}

/** Props for {@link WelcomePage}. */
export interface WelcomePageProps {
  /** Main heading (supplied by the consuming app). */
  title: ReactNode;
  /** Optional subtitle displayed beneath the heading. */
  subtitle?: ReactNode;
  /** Heading for the start actions list. Defaults to `'Start'`. */
  startTitle?: string;
  /** Quick start action links. */
  startItems?: WelcomeActionItem[];
  /** Heading for the recent items list. Defaults to `'Recent'`. */
  recentTitle?: string;
  /** Recent items list. */
  recentItems?: WelcomeRecentItem[];
  /** Shown when `recentItems` is empty or omitted. */
  recentEmptyText?: ReactNode;
  /** Heading for the optional right-column cards. Defaults to `'Walkthroughs'`. */
  cardsTitle?: string;
  /** Optional right-column walkthrough or getting-started cards. */
  cards?: WelcomeCardItem[];
  /** Controlled startup checkbox state (rendered when `onShowOnStartupChange` is provided). */
  showOnStartup?: boolean;
  /** Label for the startup checkbox. Defaults to `'Show welcome page on startup'`. */
  showOnStartupLabel?: string;
  /** Callback invoked when the startup checkbox is toggled. */
  onShowOnStartupChange?: (checked: boolean) => void;
  /** Optional additional CSS class name merged onto the root element. */
  className?: string;
}

/**
 * Generic, responsive VS Code-style welcome page canvas with Start actions, Recent items,
 * optional right-column cards, and an optional startup checkbox.
 */
export function WelcomePage({
  title,
  subtitle,
  startTitle = 'Start',
  startItems = [],
  recentTitle = 'Recent',
  recentItems = [],
  recentEmptyText,
  cardsTitle = 'Walkthroughs',
  cards = [],
  showOnStartup = false,
  showOnStartupLabel = 'Show welcome page on startup',
  onShowOnStartupChange,
  className,
}: WelcomePageProps) {
  const classes = [styles.page, className].filter(Boolean).join(' ');
  const hasLeftColumn =
    startItems.length > 0 || recentItems.length > 0 || Boolean(recentEmptyText);
  const hasRightColumn = cards.length > 0;

  return (
    <div className={classes}>
      <div className={styles.inner}>
        <header className={styles.header}>
          <h1 className={styles.title}>{title}</h1>
          {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
        </header>

        {(hasLeftColumn || hasRightColumn) && (
          <div className={styles.grid}>
            {hasLeftColumn && (
              <div className={styles.column}>
                {startItems.length > 0 && (
                  <section className={styles.section}>
                    <h2 className={styles.sectionTitle}>{startTitle}</h2>
                    <div className={styles.list}>
                      {startItems.map((item) => (
                        <button
                          key={item.id}
                          type="button"
                          disabled={item.disabled}
                          className={styles.actionLink}
                          onClick={item.onClick}
                        >
                          {item.icon && (
                            <span className={styles.icon} aria-hidden="true">
                              {item.icon}
                            </span>
                          )}
                          <span>{item.label}</span>
                        </button>
                      ))}
                    </div>
                  </section>
                )}

                {(recentItems.length > 0 || recentEmptyText) && (
                  <section className={styles.section}>
                    <h2 className={styles.sectionTitle}>{recentTitle}</h2>
                    {recentItems.length > 0 ? (
                      <div className={styles.list}>
                        {recentItems.map((item) => (
                          <button
                            key={item.id}
                            type="button"
                            className={styles.recentRow}
                            onClick={item.onClick}
                          >
                            <span className={styles.recentLabel}>
                              {item.label}
                            </span>
                            {item.description && (
                              <span className={styles.recentDesc}>
                                {item.description}
                              </span>
                            )}
                          </button>
                        ))}
                      </div>
                    ) : (
                      <p className={styles.emptyText}>{recentEmptyText}</p>
                    )}
                  </section>
                )}
              </div>
            )}

            {hasRightColumn && (
              <div className={styles.column}>
                <section className={styles.section}>
                  <h2 className={styles.sectionTitle}>{cardsTitle}</h2>
                  <div className={styles.cards}>
                    {cards.map((card) => (
                      <button
                        key={card.id}
                        type="button"
                        className={styles.card}
                        onClick={card.onClick}
                      >
                        {card.icon && (
                          <span className={styles.cardIcon} aria-hidden="true">
                            {card.icon}
                          </span>
                        )}
                        <span className={styles.cardText}>
                          <span className={styles.cardTitle}>{card.title}</span>
                          {card.description && (
                            <span className={styles.cardDesc}>
                              {card.description}
                            </span>
                          )}
                        </span>
                      </button>
                    ))}
                  </div>
                </section>
              </div>
            )}
          </div>
        )}

        {onShowOnStartupChange && (
          <footer className={styles.footer}>
            <label className={styles.checkboxLabel}>
              <input
                type="checkbox"
                checked={showOnStartup}
                onChange={(event) =>
                  onShowOnStartupChange(event.target.checked)
                }
              />
              <span>{showOnStartupLabel}</span>
            </label>
          </footer>
        )}
      </div>
    </div>
  );
}
