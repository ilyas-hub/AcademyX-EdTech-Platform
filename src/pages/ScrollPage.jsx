import React, { useState } from 'react'

const SwiperScroll = () => {
  const cards = [
    { id: 1, title: 'Card 1', color: '#FF5733', name: 'one' },
    { id: 2, title: 'Card 2', color: '#33FF57', name: 'two' },
    { id: 3, title: 'Card 3', color: '#3357FF', name: 'three' },
    { id: 4, title: 'Card 4', color: '#FF33A1', name: 'four' },
    { id: 5, title: 'Card 5', color: '#FFC300', name: 'five' },
    { id: 6, title: 'Card 6', color: '#DAF7A6', name: 'six' },
    { id: 7, title: 'Card 7', color: '#8E44AD', name: 'seven' },
    { id: 8, title: 'Card 8', color: '#2ECC71', name: 'eight' },
  ]

  const [index, setIndex] = useState(0)

  const handleScroll = (event) => {
    const scrollThreshold = 10 // Minimum scroll movement to trigger slide

    if (
      Math.abs(event.deltaY) > scrollThreshold ||
      Math.abs(event.deltaX) > scrollThreshold
    ) {
      if (event.deltaY > 0 || event.deltaX > 0) {
        // Scroll Right (→) or Down (↓) → Moves 2 cards forward
        if (index < cards.length - 4) {
          setIndex(index + 2)
        }
      } else if (event.deltaY < 0 || event.deltaX < 0) {
        // Scroll Left (←) or Up (↑) → Moves 2 cards backward
        if (index > 0) {
          setIndex(index - 2)
        }
      }
    }
  }

  return (
    <div
      className='relative max-w-3xl p-4 mx-auto mt-10 overflow-hidden border'
      onWheel={handleScroll}
    >
      <div
        className='flex transition-transform duration-500'
        style={{ transform: `translateX(-${index * 25}%)` }}
      >
        {cards.map((card) => (
          <div
            key={card.id}
            className='flex items-center justify-center flex-shrink-0 w-1/4 h-40 text-lg font-bold text-white rounded-lg'
            style={{ backgroundColor: card.color }}
          >
            {card.title}
            {card.name}
          </div>
        ))}
      </div>
    </div>
  )
}

export default SwiperScroll
