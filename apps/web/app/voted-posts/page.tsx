'use client';

import Link from 'next/link';

export default function VotedPostsPage() {
  const votedPosts = [
    {
      id: '1',
      title: 'Pothole on Main Road',
      location: 'Near Metro Pillar 142',
      status: 'PENDING',
      myVote: 'upvoted',
      totalVotes: 142,
    },
    {
      id: '2',
      title: 'Park Renovation',
      location: 'Central Park',
      status: 'IN_PROGRESS',
      myVote: 'upvoted',
      totalVotes: 328,
    },
    {
      id: '3',
      title: 'Street Lighting',
      location: 'Sector 7B',
      status: 'COMPLETED',
      myVote: 'upvoted',
      totalVotes: 245,
    },
  ];

  const statusColors = {
    PENDING: 'bg-primary-container text-on-primary-container',
    IN_PROGRESS: 'bg-tertiary text-on-tertiary',
    COMPLETED: 'bg-secondary text-on-secondary',
  };

  return (
    <div className="min-h-screen bg-background pb-32">
      {/* Header */}
      <header className="bg-surface shadow-sm sticky top-0 z-40">
        <div className="flex items-center gap-md px-margin py-sm w-full max-w-4xl mx-auto">
          <Link href="/feed" className="material-symbols-outlined text-primary p-xs hover:bg-surface-container-low rounded-full">
            arrow_back
          </Link>
          <h1 className="font-h2 text-h2 text-primary tracking-tight">My Votes</h1>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-margin pt-lg">
        <div className="space-y-md">
          {votedPosts.map((post) => (
            <Link
              key={post.id}
              href={`/post/${post.id}`}
              className="bg-surface-container-lowest p-md rounded-card border border-outline-variant/30 hover:shadow-md transition-shadow active:scale-95"
            >
              <div className="flex items-start justify-between mb-md">
                <div>
                  <span className={`${statusColors[post.status as keyof typeof statusColors]} px-sm py-xs rounded-full font-label-caps text-label-caps inline-block`}>
                    {post.status}
                  </span>
                  <h3 className="font-h3 text-h3 text-on-surface mt-sm">{post.title}</h3>
                  <p className="font-body-sm text-on-surface-variant">{post.location}</p>
                </div>
                <div className="flex items-center gap-xs">
                  <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>
                    thumb_up
                  </span>
                  <span className="font-h3 text-h3 text-primary">{post.totalVotes}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </main>
    </div>
  );
}
