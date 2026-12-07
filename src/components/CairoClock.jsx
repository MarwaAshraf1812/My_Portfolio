import { useEffect, useState } from 'react'

const format = () =>
  new Intl.DateTimeFormat('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    timeZone: 'Africa/Cairo',
  }).format(new Date())

export default function CairoClock({ className = '' }) {
  const [time, setTime] = useState(format)

  useEffect(() => {
    const id = setInterval(() => setTime(format()), 15000)
    return () => clearInterval(id)
  }, [])

  return (
    <span className={className}>
      Cairo&nbsp;<time className="tabular-nums">{time}</time>
    </span>
  )
}
