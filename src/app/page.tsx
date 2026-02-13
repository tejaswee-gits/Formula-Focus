import Link from 'next/link';
import { getAllPosts } from '@/lib/posts';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function Home() {
  const posts = getAllPosts();

  return (
    <>
      <Header />
      <div className="hero">
        <div className="hero-content">
          <h1>Formula 1 Unlocked</h1>
          <p>Get the latest news, analysis, and insights from the world's most prestigious racing series.</p>
          <a href="#latest" className="btn">Explore Now</a>
        </div>
      </div>

      <main className="container" id="latest">
        <section className="latest-posts">
          <h2>Latest Updates</h2>
          <div className="posts-grid">
            {posts.map((post) => (
              <Link href={`/${post.slug}`} key={post.slug} className="card">
                <article>
                  {post.heroImage && (
                    <div className="card-image">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={post.heroImage} alt={post.title} />
                    </div>
                  )}
                  <div className="card-content">
                    <div className="card-meta">{post.date} • {post.categories?.[0]}</div>
                    <h3>{post.title}</h3>
                    <p>{post.excerpt}</p>
                  </div>
                </article>
              </Link>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
