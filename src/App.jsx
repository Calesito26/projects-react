import { useState } from 'react'
import './App.css'
import { TwitterFollowCard } from './TwitterFollowCard'

const users = [
  {
    username: 'midudev',
    name: 'Miguel Ángel Durán',
    isFollowing: true
  },
  {
    username: 'calee26',
    name: 'Alexander Capitan Leon',
    isFollowing: false
  },
  {
    username: 'juandc',
    name: 'Juan de la Cruz',
    isFollowing: false
  }
]

export function App() {
  return (
    <section className="App">
       {
        users.map(({username, name, isFollowing}) =>(
            <TwitterFollowCard 
              key={username}
              username={username}
              initialIsFollowing={isFollowing}
            >
              {name}
            </TwitterFollowCard>
        ))
       }
    </section>
  )
}