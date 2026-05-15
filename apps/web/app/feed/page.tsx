'use client';

import Link from 'next/link';
import { useState } from 'react';

interface Post {
  id: string;
  title: string;
  location: string;
  timeAgo: string;
  status: 'PENDING' | 'IN_PROGRESS' | 'COMPLETED';
  upvotes: number;
  downvotes: number;
  image?: string;
}

export default function FeedPage() {
  const [ward, setWard] = useState('Ward 12');

  const posts: Post[] = [
    {
      id: '1',
      title: 'Pothole on Main Road',
      location: 'Near Metro Pillar 142',
      timeAgo: '2 hours ago',
      status: 'PENDING',
      upvotes: 142,
      downvotes: 12,
    },
    {
      id: '2',
      title: 'Park Renovation',
      location: 'Central Park',
      timeAgo: '5 hours ago',
      status: 'IN_PROGRESS',
      upvotes: 328,
      downvotes: 8,
    },
    {
      id: '3',
      title: 'Broken Street Lamp',
      location: 'Sector 7B',
      timeAgo: '1 day ago',
      status: 'COMPLETED',
      upvotes: 245,
      downvotes: 3,
    },
  ];

  const statusConfig = {
    PENDING: { color: 'bg-primary-container', text: 'text-on-primary-container', label: 'PENDING' },
    IN_PROGRESS: { color: 'bg-tertiary', text: 'text-on-tertiary', label: 'IN PROGRESS' },
    COMPLETED: { color: 'bg-secondary', text: 'text-on-secondary', label: 'COMPLETED' },
  };

  return (
    <div className="min-h-screen bg-background pb-32">
      {/* Header */}
      <header className="bg-surface shadow-sm sticky top-0 z-40 w-full">
        <div className="flex justify-between items-center px-margin py-sm w-full max-w-7xl mx-auto">
          <span className="font-h2 text-h2 text-primary tracking-tight">Citizen Voice</span>
          <button className="flex items-center gap-xs px-md py-xs bg-secondary-fixed rounded-full hover:bg-surface-container-low transition-colors">
            <span className="font-label-caps text-label-caps text-on-secondary-fixed">{ward}</span>
            <span className="material-symbols-outlined text-lg">expand_more</span>
          </button>
        </div>
      </header>

      {/* Main Feed */}
      <main className="max-w-3xl mx-auto px-margin pt-lg">
        <div className="flex flex-col gap-lg">
          {posts.map((post) => {
            const config = statusConfig[post.status];
            return (
              <Link
                key={post.id}
                href={`/post/${post.id}`}
                className="bg-surface-container-lowest rounded-card shadow-sm overflow-hidden border border-outline-variant/30 hover:shadow-md transition-shadow active:scale-95"
              >
                <article className="p-md">
                  <div className="flex justify-between items-start">
                    <div className="flex flex-col gap-xs flex-grow">
                      <div className="flex items-center gap-sm">
                        <span className={`${config.color} ${config.text} px-sm py-xs rounded-full font-label-caps text-label-caps flex items-center gap-xs`}>
                          <span className="w-2 h-2 bg-current rounded-full" />
                          {config.label}
                        </span>
                      </div>
                      <h2 className="font-h3 text-h3 text-on-surface">{post.title}</h2>
                      <p className="font-body-sm text-body-sm text-on-surface-variant">
                        {post.timeAgo} • {post.location}
                      </p>
                    </div>
                  </div>

                  {/* Image Placeholder */}
                  <div className="px-md pb-md mt-md">
                    <div className="w-full h-48 object-cover rounded-xl mb-md shadow-sm bg-surface-container flex items-center justify-center">
                      <span className="material-symbols-outlined text-8xl opacity-20">image</span>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="px-md pt-sm border-t border-outline-variant/20">
                    <div className="flex items-center justify-between">
                      <button className="flex flex-1 items-center justify-center gap-sm group py-md">
                        <div className="w-12 h-12 rounded-full flex items-center justify-center bg-primary-container text-on-primary-container group-active:scale-90 transition-transform">
                          <span className="material-symbols-outlined text-2xl" style={{ fontVariationSettings: "'FILL' 1" }}>
                            thumb_up
                          </span>
                        </div>
                        <span className="font-h3 text-h3 text-on-surface hidden sm:inline">{post.upvotes}</span>
                      </button>
                      <button className="flex flex-1 items-center justify-center gap-sm group py-md">
                        <div className="w-12 h-12 rounded-full flex items-center justify-center bg-secondary-fixed text-on-secondary-fixed group-active:scale-90 transition-transform">
                          <span className="material-symbols-outlined text-2xl">thumb_down</span>
                        </div>
                        <span className="font-h3 text-h3 text-on-surface hidden sm:inline">{post.downvotes}</span>
                      </button>
                      <button className="flex flex-1 items-center justify-center gap-sm group py-md">
                        <div className="w-12 h-12 rounded-full flex items-center justify-center bg-surface-container group-active:scale-90 transition-transform">
                          <span className="material-symbols-outlined text-2xl">comment</span>
                        </div>
                      </button>
                    </div>
                  </div>
                </article>
              </Link>
            );
          })}
        </div>
      </main>

      {/* FAB */}
      <Link
        href="/post/create"
        className="fixed bottom-20 right-margin w-14 h-14 rounded-full bg-primary text-on-primary shadow-lg flex items-center justify-center hover:brightness-110 active:scale-[0.95] transition-all"
      >
        <span className="material-symbols-outlined text-2xl">add</span>
      </Link>
    </div>
  );
}
