import { getAllPosts, getPostBySlug } from '@/lib/posts';
import { notFound } from 'next/navigation';
import { remark } from 'remark';
import html from 'remark-html';
import matter from 'gray-matter';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

async function getPostContent(slug: string) {
    const post = getPostBySlug(slug);
    if (!post) return null;

    const processedContent = await remark()
        .use(html)
        .process(post.content);

    return {
        ...post,
        contentHtml: processedContent.toString(),
    };
}

export async function generateStaticParams() {
    const posts = getAllPosts();
    return posts.map((post) => ({
        slug: post.slug,
    }));
}

export default async function Post({ params }: { params: { slug: string } }) {
    const post = await getPostContent(params.slug);

    if (!post) {
        notFound();
    }

    return (
        <>
            <Header />
            <article className="post-container fade-in">
                <header className="post-header">
                    {post.heroImage && (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={post.heroImage} alt={post.title} className="post-hero" />
                    )}
                    <div className="container">
                        <h1>{post.title}</h1>
                        <div className="post-meta">
                            <span>{post.date}</span>
                            {post.categories?.map(cat => (
                                <span key={cat} className="tag">{cat}</span>
                            ))}
                        </div>
                    </div>
                </header>

                <div className="container post-content" dangerouslySetInnerHTML={{ __html: post.contentHtml }} />
            </article>
            <Footer />
        </>
    );
}
