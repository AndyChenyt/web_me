import React from 'react';
import { useParams, Link } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import { ArrowLeft } from 'lucide-react';
import { posts } from '../data/posts';

const Post = () => {
  const { id } = useParams();
  const post = posts.find((p) => p.id === parseInt(id));

  if (!post) {
    return (
      <div className="text-center py-20">
        <h2 className="text-2xl font-bold text-gray-900">文章未找到</h2>
        <Link to="/blog" className="mt-4 inline-block text-indigo-600 hover:text-indigo-500">
          返回博客列表
        </Link>
      </div>
    );
  }

  return (
    <article className="max-w-3xl mx-auto">
      <Link to="/blog" className="inline-flex items-center text-gray-500 hover:text-gray-900 mb-8 transition-colors">
        <ArrowLeft className="h-4 w-4 mr-2" />
        返回列表
      </Link>
      
      <header className="mb-10">
        <div className="flex items-center space-x-2 text-sm text-gray-500 mb-4">
          <span className="bg-indigo-100 text-indigo-800 px-2.5 py-0.5 rounded-full font-medium">
            {post.tags[0]}
          </span>
          <span>&middot;</span>
          <time dateTime={post.date}>{post.date}</time>
        </div>
        <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight sm:text-5xl mb-6">
          {post.title}
        </h1>
        <div className="flex items-center">
          <div className="h-10 w-10 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 font-bold text-lg">
            {post.author.charAt(0)}
          </div>
          <div className="ml-3">
            <p className="text-sm font-medium text-gray-900">{post.author}</p>
            <p className="text-sm text-gray-500">作者</p>
          </div>
        </div>
      </header>

      <div className="prose prose-indigo prose-lg max-w-none">
        <ReactMarkdown>{post.content}</ReactMarkdown>
      </div>
    </article>
  );
};

export default Post;
