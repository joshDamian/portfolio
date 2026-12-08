import { useEffect, useState } from "react";
import { MY_EMAIL } from "../../constants/strings";
import { copyToClipboard } from "../../utils/clipboard";
import { EXPERIENCE } from "../data/experience";
import Icon from "../components/Icon";
import usePageMetadata from "../hooks/usePageMetadata";

function Intro({ intro }) {
  if (!intro) return null;
  return (
    <p className="xp__intro">
      {intro.before}
      {intro.link && (
        <a className="xp__link" href={intro.link.href} target="_blank" rel="noopener noreferrer">
          <Icon name="up-right-from-square" className="xp__link-ico" />
          {intro.link.label}
        </a>
      )}
      {intro.after}
    </p>
  );
}

export default function About() {
  usePageMetadata({ title: "About — Joshua Avoaja", description: "How I approach product discovery, technical design and end-to-end software delivery.", path: "/about" });
  usePageMetadata({ title: "About — Joshua Avoaja", description: "How I approach product discovery, technical design and end-to-end software delivery.", path: "/about" });
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return undefined;
    const timer = setTimeout(() => setCopied(false), 3000);
    return () => clearTimeout(timer);
  }, [copied]);

  const handleCopy = async () => setCopied(await copyToClipboard(MY_EMAIL));

  return (
    <>
      <header className="section section--tight wrap">
        <span className="eyebrow">About</span>
        <h1 className="display" style={{ fontSize: "var(--step-4)" }}>
          How I work
        </h1>
      </header>

      <section className="wrap" style={{ paddingBottom: "var(--s6)" }}>
        <div className="prose">
          <p>
            I&apos;m a product engineer. I like getting involved before a
            solution is obvious: understanding the people, the constraints and
            the business behind a problem, then working out what should exist
            and how to build it. I care about the whole path from first
            conversation to a product that works in the hands of real people.
          </p>
          <p>
            My work has moved between early-stage products and client
            engagements. That has meant switching comfortably between product
            thinking and implementation — shaping requirements with the people
            closest to the problem, making technical trade-offs, and staying
            accountable for delivery. I&apos;m happiest where those parts meet.
          </p>
        </div>
      </section>

      <section className="section wrap">
        <h2 className="h2">Experience</h2>
        <ol className="xp">
          {EXPERIENCE.map((item) => (
            <li className="xp__item" key={`${item.company}-${item.period}`}>
              <span className="xp__mark" aria-hidden="true"><Icon name={item.icon || "briefcase"} /></span>
              <p className="xp__when">{item.period}</p>
              <h3 className="xp__role">{item.role}, <span className="xp__co">{item.company}</span></h3>
              <Intro intro={item.intro} />
              {item.activities && (
                <ul className="xp__acts">
                  {item.activities.map((activity) => (
                    <li className="xp__act" key={activity.text}>
                      <span className="xp__ico" aria-hidden="true"><Icon name={activity.icon} /></span>
                      <span>
                        {activity.text}
                        {activity.link && <>{" "}<a className="xp__link" href={activity.link.href} target="_blank" rel="noopener noreferrer"><Icon name="up-right-from-square" className="xp__link-ico" />{activity.link.label}</a></>}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ol>
      </section>

      <section className="section wrap">
        <div className="callout">
          <div>
            <p className="eyebrow" style={{ marginBottom: "var(--s2)" }}>Contact</p>
            <p className="callout__email">{MY_EMAIL}</p>
          </div>
          <div className="callout__actions">
            <a className="btn btn--accent" href={`mailto:${MY_EMAIL}`}><Icon name="envelope" /> Send me an email</a>
            <button className="btn" type="button" onClick={handleCopy}><Icon name={copied ? "check" : "copy"} /> {copied ? "Copied!" : "Copy email"}</button>
          </div>
        </div>
      </section>
    </>
  );
}
