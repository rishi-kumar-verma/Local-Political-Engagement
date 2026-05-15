'use client';

import Link from 'next/link';
import { useParams } from 'next/navigation';

export default function LeaderDetailsPage({ params }: { params: { id: string } }) {
  const leader = {
    id: params.id,
    name: 'Rajesh Kumar',
    role: 'Ward Councillor',
    ward: 'Ward 12',
    party: 'BJP',
    partyColor: '#FF9933',
    bio: 'Dedicated community leader with 15 years of experience in local governance and community development.',
    rating: 4.5,
    issuesHandled: 24,
    resolvedIssues: 18,
    pendingIssues: 6,
    avatar: 'RK',
    contact: '+91 98765 43210',
    email: 'rajesh.kumar@ward12.gov',
    experience: [
      { position: 'Ward Councillor', organization: 'Municipal Corporation', period: '2019-Present', description: 'Leading community development initiatives and infrastructure projects.' },
      { position: 'Community Organizer', organization: 'Local NGO', period: '2015-2019', description: 'Organized community events and advocacy programs.' },
      { position: 'Social Worker', organization: 'Red Cross Society', period: '2010-2015', description: 'Provided humanitarian aid and disaster relief services.' }
    ],
    achievements: [
      'Best Councillor Award 2022',
      'Community Service Excellence 2021',
      'Infrastructure Development Initiative 2020'
    ],
    affiliations: [
      { name: 'Rotary Club', role: 'Member', since: '2018' },
      { name: 'Youth Development Association', role: 'Board Member', since: '2016' },
      { name: 'Environmental Protection Group', role: 'Coordinator', since: '2014' }
    ]
  };

  return (
    <div className="min-h-screen bg-[#fff8f7] pb-20">
      {/* Header */}
      <div className="bg-[#fff0ef] px-4 py-3 flex items-center gap-3 border-b border-[#ffe9e7] sticky top-0 z-10">
        <Link href="/leaders" className="text-[#b7001a] hover:bg-[#ffe9e7] rounded-full p-2">
          <span className="material-symbols-outlined">arrow_back</span>
        </Link>
        <h1 className="text-lg font-bold text-[#2a1615] font-['Be_Vietnam_Pro']">Leader Profile</h1>
      </div>

      <div className="max-w-2xl mx-auto px-4 pt-4">
        {/* Profile Card */}
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100 mb-4 text-center">
          <div
            className="w-20 h-20 rounded-full flex items-center justify-center text-white text-xl font-bold mx-auto mb-4"
            style={{ backgroundColor: leader.partyColor }}
          >
            {leader.avatar}
          </div>
          <h2 className="text-xl font-bold text-[#2a1615] mb-2">{leader.name}</h2>
          <p className="text-[#b7001a] font-semibold mb-1">{leader.role}</p>
          <p className="text-gray-600 mb-1">{leader.ward}</p>
          <div className="inline-flex items-center gap-1 bg-[#fff0ef] px-3 py-1 rounded-full">
            <span className="material-symbols-outlined text-[#b7001a] text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
            <span className="font-semibold text-[#b7001a]">{leader.rating}/5</span>
          </div>
          <p className="text-gray-700 mt-4 text-sm leading-relaxed">{leader.bio}</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100 text-center">
            <span className="material-symbols-outlined text-[#b7001a] text-2xl block mb-2">done</span>
            <p className="text-2xl font-bold text-[#2a1615]">{leader.issuesHandled}</p>
            <p className="text-sm text-gray-600">Handled</p>
          </div>
          <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100 text-center">
            <span className="material-symbols-outlined text-green-600 text-2xl block mb-2">done_all</span>
            <p className="text-2xl font-bold text-[#2a1615]">{leader.resolvedIssues}</p>
            <p className="text-sm text-gray-600">Resolved</p>
          </div>
          <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100 text-center">
            <span className="material-symbols-outlined text-orange-500 text-2xl block mb-2">schedule</span>
            <p className="text-2xl font-bold text-[#2a1615]">{leader.pendingIssues}</p>
            <p className="text-sm text-gray-600">Pending</p>
          </div>
        </div>

        {/* Contact Information */}
        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100 mb-4">
          <h3 className="text-lg font-semibold text-[#2a1615] mb-3">Contact Information</h3>
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-[#b7001a]">phone</span>
              <span className="text-gray-700">{leader.contact}</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-[#b7001a]">email</span>
              <span className="text-gray-700">{leader.email}</span>
            </div>
          </div>
        </div>

        {/* Work Experience */}
        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100 mb-4">
          <h3 className="text-lg font-semibold text-[#2a1615] mb-3">Work Experience</h3>
          <div className="space-y-4">
            {leader.experience.map((exp, index) => (
              <div key={index} className="border-l-2 border-[#b7001a] pl-4">
                <h4 className="font-semibold text-[#2a1615]">{exp.position}</h4>
                <p className="text-[#b7001a] text-sm mb-1">{exp.organization}</p>
                <p className="text-gray-600 text-sm mb-2">{exp.period}</p>
                <p className="text-gray-700 text-sm">{exp.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Achievements */}
        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100 mb-4">
          <h3 className="text-lg font-semibold text-[#2a1615] mb-3">Achievements</h3>
          <div className="space-y-2">
            {leader.achievements.map((achievement, index) => (
              <div key={index} className="flex items-center gap-3">
                <span className="material-symbols-outlined text-[#b7001a] text-sm">emoji_events</span>
                <span className="text-gray-700">{achievement}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Affiliations */}
        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100 mb-4">
          <h3 className="text-lg font-semibold text-[#2a1615] mb-3">Affiliations</h3>
          <div className="space-y-3">
            {leader.affiliations.map((affiliation, index) => (
              <div key={index} className="flex items-start gap-3">
                <span className="material-symbols-outlined text-[#b7001a] mt-1">groups</span>
                <div>
                  <p className="font-semibold text-[#2a1615]">{affiliation.name}</p>
                  <p className="text-[#b7001a] text-sm">{affiliation.role}</p>
                  <p className="text-gray-600 text-sm">Since {affiliation.since}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Contact CTA */}
        <button className="w-full bg-[#b7001a] text-white py-4 rounded-lg font-semibold hover:bg-[#a00016] transition-colors mb-6">
          Send Message
        </button>
      </div>

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-4 py-2">
        <div className="flex justify-around items-center">
          <Link href="/feed" className="flex flex-col items-center p-2 text-gray-400">
            <span className="material-symbols-outlined text-xl">home</span>
            <span className="text-xs mt-1">Home</span>
          </Link>
          <Link href="/leaders" className="flex flex-col items-center p-2 text-[#b7001a]">
            <span className="material-symbols-outlined text-xl">groups</span>
            <span className="text-xs mt-1">Leaders</span>
          </Link>
          <Link href="/post/create" className="flex flex-col items-center p-2 text-gray-400">
            <span className="material-symbols-outlined text-xl">add_circle</span>
            <span className="text-xs mt-1">Report</span>
          </Link>
          <Link href="/voted-posts" className="flex flex-col items-center p-2 text-gray-400">
            <span className="material-symbols-outlined text-xl">check_circle</span>
            <span className="text-xs mt-1">Voted</span>
          </Link>
          <Link href="/profile" className="flex flex-col items-center p-2 text-gray-400">
            <span className="material-symbols-outlined text-xl">person</span>
            <span className="text-xs mt-1">Profile</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
