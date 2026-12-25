import React, { type ReactNode } from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import words from '@words/site.json';
import { day, rich, speaker } from '@site/src/words';
import type { FeedPost, Release } from '@site/plugins/site-pages';

type Props = { data: { releases: Release[]; posts?: FeedPost[] } };

const say = speaker(words);

/**
 * /feed — the readable release list; /feed.xml carries the same items. Once the blog has posts, they are listed first,
 * with the blog's own RSS feed; feed.xml stays the release feed.
 */
export default function FeedPage({ data }: Props): ReactNode {
  const posts = data.posts ?? [];
  return (
    <Layout title={say('Release feed: every macleanup version')} description={say('Every macleanup release, newest first, with the date it shipped and what changed in the command line and the Mac app. Subscribe with the RSS feed.')}>
      <main className="container margin-vert--lg">
        <h1>{say('Release feed')}</h1>
        <p>
          {rich(say('Every macleanup release, newest first. Subscribe in any feed reader with <1>feed.xml</1>. The full notes are on the <2>release history</2> page.'), [
            (text) => <a href="/feed.xml">{text}</a>,
            (text) => <Link to="/changelog">{text}</Link>,
          ])}
        </p>
        {posts.length > 0 ? (
          <section className="margin-bottom--lg" aria-labelledby="posts">
            <h2 id="posts">
              <Link to="/blog">{say('Posts')}</Link>
            </h2>
            <p>
              {rich(say("Posts from the macleanup team, newest first. Follow them with the blog's <1>RSS feed</1>."), [(text) => <a href="/blog/rss.xml">{text}</a>])}
            </p>
            <ul>
              {posts.map((post) => (
                <li key={post.permalink}>
                  <Link to={post.permalink}>{post.title}</Link>
                  {' · '}
                  <time dateTime={post.date}>{day(post.date)}</time>
                  <br />
                  {post.description}
                </li>
              ))}
            </ul>
          </section>
        ) : null}
        {data.releases.map((release) => (
          <article key={release.version} className="margin-bottom--lg">
            <h2 id={`v${release.version.replace(/\./g, '-')}`}>
              <Link to={`/changelog#${release.anchor}`}>
                {release.version}
                {release.title ? ` — ${release.title}` : ''}
              </Link>
            </h2>
            <p>
              <time dateTime={release.date}>{day(release.date)}</time>
            </p>
            <p>{release.summary}</p>
          </article>
        ))}
      </main>
    </Layout>
  );
}
