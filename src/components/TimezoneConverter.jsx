import { useState, useEffect } from 'react'

export default function TimezoneConverter() {
  // Получаем текущее локальное время в формате для поля datetime-local
  const [timeInput, setTimeInput] = useState(() => {
    const now = new Date()
    const offset = now.getTimezoneOffset() * 60000
    return (new Date(now - offset)).toISOString().slice(0, 16)
  })

  // Наши ключевые часовые пояса
  const zones = [
    { name: 'Казахстан (Алматы)', tz: 'Asia/Almaty', icon: '🇰🇿' },
    { name: 'Китай (Пекин)', tz: 'Asia/Shanghai', icon: '🇨🇳' },
    { name: 'Лондон (UK)', tz: 'Europe/London', icon: '🇬🇧' },
    { name: 'Нью-Йорк (EST)', tz: 'America/New_York', icon: '🇺🇸' },
    { name: 'Токио (JST)', tz: 'Asia/Tokyo', icon: '🇯🇵' },
    { name: 'Всемирное время', tz: 'UTC', icon: '🌐' }
  ]

  const handleTimeChange = (e) => {
    setTimeInput(e.target.value)
  }

  const resetToNow = () => {
    const now = new Date()
    const offset = now.getTimezoneOffset() * 60000
    setTimeInput((new Date(now - offset)).toISOString().slice(0, 16))
  }

  // Функция для форматирования времени под конкретный пояс
  const formatTimeForZone = (dateString, tz) => {
    try {
      const date = new Date(dateString)
      // Проверка на валидность даты
      if (isNaN(date.getTime())) return { date: '...', time: 'Неверная дата' }

      const timeStr = new Intl.DateTimeFormat('ru-RU', {
        timeZone: tz,
        hour: '2-digit',
        minute: '2-digit'
      }).format(date)

      const dateStr = new Intl.DateTimeFormat('ru-RU', {
        timeZone: tz,
        day: 'numeric',
        month: 'short',
        weekday: 'short'
      }).format(date)

      return { date: dateStr, time: timeStr }
    } catch (e) {
      return { date: 'Ошибка', time: '--:--' }
    }
  }

  return (
    <div className="w-full flex flex-col gap-8">
      
      {/* Панель управления временем */}
      <div className="bg-gray-900 border border-gray-700 p-6 rounded-2xl flex flex-col md:flex-row gap-4 items-end shadow-inner">
        <div className="flex-1 w-full">
          <label className="text-gray-400 mb-2 block font-medium">Запланировать время (ваше локальное):</label>
          <input 
            type="datetime-local" 
            value={timeInput}
            onChange={handleTimeChange}
            className="w-full bg-gray-800 text-emerald-400 p-3 rounded-xl border border-gray-600 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none font-mono text-lg cursor-pointer"
          />
        </div>
        <button 
          onClick={resetToNow}
          className="bg-gray-700 hover:bg-gray-600 text-white px-6 py-3 rounded-xl font-medium transition-colors border border-gray-600 h-[52px]"
        >
          Вернуть "Сейчас"
        </button>
      </div>

      {/* Карточки часовых поясов */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {zones.map((zone, index) => {
          const { date, time } = formatTimeForZone(timeInput, zone.tz)
          
          return (
            <div key={index} className="bg-gray-900 p-5 rounded-2xl border border-gray-700 hover:border-emerald-500/50 transition-colors shadow-lg flex flex-col gap-2 relative overflow-hidden">
              <div className="flex justify-between items-center text-gray-400 font-medium">
                <span>{zone.icon} {zone.name}</span>
                <span className="text-xs uppercase bg-gray-800 px-2 py-1 rounded">{zone.tz.split('/')[1] || zone.tz}</span>
              </div>
              
              <div className="text-4xl font-bold text-gray-100 font-mono tracking-tight mt-2">
                {time}
              </div>
              
              <div className="text-emerald-500 text-sm font-medium">
                {date}
              </div>
            </div>
          )
        })}
      </div>

    </div>
  )
}