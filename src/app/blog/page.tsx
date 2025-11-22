// Blog page - All components are in @/components/blog/ folder
import BlogHero from '@/components/blog/hero-section';
import BlogPosts from '@/components/blog/blog-posts';

const Blog = () => {
  return (
    <div className="min-h-screen bg-white">
      <BlogHero />
      <BlogPosts />
    </div>
  );
};

export default Blog;
