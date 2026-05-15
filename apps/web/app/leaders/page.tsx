'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Avatar, Chip, Button, Menu, MenuItem } from '@mui/material'
import SearchIcon from '@mui/icons-material/Search'
import TuneIcon from '@mui/icons-material/Tune'
import ClearIcon from '@mui/icons-material/Clear'
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents'

// Mock data for leaders with party information
const mockLeaders = [
  { id: 1, name: 'Rajesh Kumar', ward: 'WARD 12', score: 92, avatar: 'RK', party: 'BJP', partyColor: '#FF9933' },
  { id: 2, name: 'Amit Singh', ward: 'WARD 08', score: 78, avatar: 'AS', party: 'INC', partyColor: '#19AAED' },
  { id: 3, name: 'Priya Sharma', ward: 'WARD 05', score: 74, avatar: 'PS', party: 'AAP', partyColor: '#0066CC' },
  { id: 4, name: 'Arjun Mehta', ward: 'WARD 08', score: 88, avatar: 'AM', party: 'BJP', partyColor: '#FF9933' },
  { id: 5, name: 'Karan Johar', ward: 'WARD 03', score: 81, avatar: 'KJ', party: 'INC', partyColor: '#19AAED' },
  { id: 6, name: 'Sneha Kapoor', ward: 'WARD 15', score: 85, avatar: 'SK', party: 'AAP', partyColor: '#0066CC' },
]

// Get unique wards from leaders
const getUniqueWards = () => {
  const wards = mockLeaders.map((l) => l.ward)
  return [...new Set(wards)].sort()
}

export default function Leaders() {
  const [leaders, setLeaders] = useState(mockLeaders)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedWard, setSelectedWard] = useState('ALL')
  const [filterAnchor, setFilterAnchor] = useState<null | HTMLElement>(null)
  const [sortBy, setSortBy] = useState('score') // 'score' or 'name'

  const filteredLeaders = leaders
    .filter((leader) => {
      const matchesSearch = leader.name
        .toLowerCase()
        .includes(searchTerm.toLowerCase())
      const matchesWard = selectedWard === 'ALL' || leader.ward === selectedWard
      return matchesSearch && matchesWard
    })
    .sort((a, b) => {
      if (sortBy === 'score') return b.score - a.score
      return a.name.localeCompare(b.name)
    })

  const handleFilterClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    setFilterAnchor(event.currentTarget)
  }

  const handleFilterClose = () => {
    setFilterAnchor(null)
  }

  const handleWardSelect = (ward: string) => {
    setSelectedWard(ward)
    handleFilterClose()
  }

  const uniqueWards = getUniqueWards()

  return (
    <div className="min-h-screen bg-[#fff8f7]">
      {/* Top Bar with Ward Filter */}
      <div className="bg-[#fff0ef] px-4 py-3 flex justify-between items-center border-b border-[#ffe9e7]">
        <div className="flex items-center gap-2 flex-1">
          <h1 className="text-lg font-bold text-[#2a1615] font-['Be_Vietnam_Pro']">
            Top Leaders
          </h1>
        </div>
        <Button
          onClick={handleFilterClick}
          className="min-w-0 p-2 text-[#b7001a]"
          sx={{
            color: '#b7001a',
            '&:hover': { backgroundColor: '#ffe9e7' }
          }}
        >
          <TuneIcon />
        </Button>
      </div>

      {/* Search Bar */}
      <div className="px-4 py-3 bg-white">
        <div className="relative">
          <SearchIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search leaders..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#b7001a] focus:border-transparent"
          />
          {searchTerm && (
            <button
              onClick={() => setSearchTerm('')}
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
            >
              <ClearIcon fontSize="small" />
            </button>
          )}
        </div>
      </div>

      {/* Ward Filter Chips */}
      <div className="px-4 py-2 bg-white border-b border-gray-100">
        <div className="flex gap-2 overflow-x-auto">
          <Chip
            label="ALL"
            onClick={() => setSelectedWard('ALL')}
            variant={selectedWard === 'ALL' ? 'filled' : 'outlined'}
            sx={{
              backgroundColor: selectedWard === 'ALL' ? '#b7001a' : 'transparent',
              color: selectedWard === 'ALL' ? 'white' : '#b7001a',
              borderColor: '#b7001a',
              '&:hover': { backgroundColor: selectedWard === 'ALL' ? '#a00016' : '#ffe9e7' }
            }}
          />
          {uniqueWards.map((ward) => (
            <Chip
              key={ward}
              label={ward}
              onClick={() => setSelectedWard(ward)}
              variant={selectedWard === ward ? 'filled' : 'outlined'}
              sx={{
                backgroundColor: selectedWard === ward ? '#b7001a' : 'transparent',
                color: selectedWard === ward ? 'white' : '#b7001a',
                borderColor: '#b7001a',
                '&:hover': { backgroundColor: selectedWard === ward ? '#a00016' : '#ffe9e7' }
              }}
            />
          ))}
        </div>
      </div>

      {/* Leaders List */}
      <div className="bg-white">
        {filteredLeaders.map((leader, index) => (
          <Link key={leader.id} href={`/leaders/${leader.id}`}>
            <div className="flex items-center px-4 py-4 border-b border-gray-100 hover:bg-gray-50 transition-colors">
              {/* Rank */}
              <div className="flex items-center justify-center w-8 h-8 rounded-full bg-[#b7001a] text-white text-sm font-bold mr-3">
                {index + 1}
              </div>

              {/* Party Avatar */}
              <div
                className="w-12 h-12 rounded-full flex items-center justify-center text-white text-sm font-bold mr-3"
                style={{ backgroundColor: leader.partyColor }}
              >
                {leader.party}
              </div>

              {/* Leader Info */}
              <div className="flex-1">
                <h3 className="font-semibold text-[#2a1615]">{leader.name}</h3>
                <p className="text-sm text-gray-600">{leader.ward}</p>
              </div>

              {/* Score */}
              <div className="flex items-center gap-1">
                <EmojiEventsIcon sx={{ color: '#b7001a', fontSize: 16 }} />
                <span className="font-bold text-[#b7001a]">{leader.score}</span>
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* Filter Menu */}
      <Menu
        anchorEl={filterAnchor}
        open={Boolean(filterAnchor)}
        onClose={handleFilterClose}
      >
        <MenuItem onClick={() => { setSortBy('score'); handleFilterClose(); }}>
          Sort by Score
        </MenuItem>
        <MenuItem onClick={() => { setSortBy('name'); handleFilterClose(); }}>
          Sort by Name
        </MenuItem>
      </Menu>
    </div>
  )
}
