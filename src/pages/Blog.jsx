import React from 'react';
import { Link } from 'react-router-dom';
import { posts } from '../data/posts';

const Blog = () => {
  return (
    <div className="max-w-4xl mx-auto">
      <div className="text-center mb-12">
        <h1 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">博客文章</h1>
        <p className="mt-3 max-w-2xl mx-auto text-xl text-gray-500 sm:mt-4">
          这里汇集了我所有的技术文章和思考。
        </p>
      </div>
      <div className="space-y-10">
        {posts.map((post) => (
          <article key={post.id} className="flex flex-col bg-white rounded-2xl shadow-sm p-8 hover:shadow-md transition-shadow duration-300 border border-gray-100">
            <div className="flex items-center text-sm text-gray-500 mb-2">
              <time dateTime={post.date}>{post.date}</time>
              <span className="mx-2">&middot;</span>
              <span>{post.tags.join(', ')}</span>
            </div>
            <Link to={`/blog/${post.id}`} className="group">
              <h2 className="text-2xl font-bold text-gray-900 group-hover:text-indigo-600 transition-colors duration-200">
                {post.title}
              </h2>
              <p className="mt-3 text-gray-500 leading-relaxed">
                {post.excerpt}
              </p>
            </Link>
            <div className="mt-6">
              <Link
                to={`/blog/${post.id}`}
                className="text-indigo-600 font-medium hover:text-indigo-500 inline-flex items-center"
              >
                阅读全文 &rarr;
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};

export default Blog;
