import { useState, useEffect } from 'react'

export default function PomodoroTimer() {
  const [timeLeft, setTimeLeft] = useState(25 * 60) // 25 минут в секундах
  const [isActive, setIsActive] = useState(false)
  const [mode, setMode] = useState('work') // 'work', 'shortBreak', 'longBreak'

  // Логика отсчета времени
  useEffect(() => {
    let interval = null

    if (isActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft(time => time - 1)
      }, 1000)
    } else if (timeLeft === 0 && isActive) {
      setIsActive(false)
      // Когда время вышло, можно добавить звук, но пока просто алерт
      alert(mode === 'work' ? 'Время отдыхать!' : 'Пора за работу!')
    }

    // Очистка интервала при размонтировании
    return () => clearInterval(interval)
  }, [isActive, timeLeft, mode])

  // Переключение режимов
  const changeMode = (newMode) => {
    setMode(newMode)
    setIsActive(false)
    if (newMode === 'work') setTimeLeft(25 * 60)
    if (newMode === 'shortBreak') setTimeLeft(5 * 60)
    if (newMode === 'longBreak') setTimeLeft(15 * 60)
  }

  // Управление таймером
  const toggleTimer = () => setIsActive(!isActive)
  const resetTimer = () => {
    setIsActive(false)
    changeMode(mode) // Сброс на начальное время текущего режима
  }

  // Форматирование секунд в ММ:СС
  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60).toString().padStart(2, '0')
    const s = (seconds % 60).toString().padStart(2, '0')
    return `${m}:${s}`
  }

  return (
    <div className="w-full max-w-md mx-auto flex flex-col gap-6">
      
      {/* Кнопки выбора режима */}
      <div className="flex bg-gray-900 p-2 rounded-xl border border-gray-700">
        <button 
          onClick={() => changeMode('work')}
          className={`flex-1 py-2 rounded-lg font-medium transition-colors ${mode === 'work' ? 'bg-red-600 text-white shadow-lg' : 'text-gray-400 hover:text-white'}`}
        >
          Фокус (25м)
        </button>
        <button 
          onClick={() => changeMode('shortBreak')}
          className={`flex-1 py-2 rounded-lg font-medium transition-colors ${mode === 'shortBreak' ? 'bg-blue-600 text-white shadow-lg' : 'text-gray-400 hover:text-white'}`}
        >
          Отдых (5м)
        </button>
        <button 
          onClick={() => changeMode('longBreak')}
          className={`flex-1 py-2 rounded-lg font-medium transition-colors ${mode === 'longBreak' ? 'bg-purple-600 text-white shadow-lg' : 'text-gray-400 hover:text-white'}`}
        >
          Перерыв (15м)
        </button>
      </div>

      {/* Циферблат */}
      <div className="bg-gray-950 border border-gray-700 py-12 rounded-3xl shadow-inner flex justify-center items-center">
        <span className="text-8xl font-black font-mono tracking-widest text-gray-100">
          {formatTime(timeLeft)}
        </span>
      </div>

      {/* Кнопки управления */}
      <div className="flex gap-4">
        <button 
          onClick={toggleTimer}
          className={`flex-1 py-4 rounded-xl font-bold text-xl transition-all shadow-lg ${isActive ? 'bg-orange-500 hover:bg-orange-400 text-white' : 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-emerald-900/50'}`}
        >
          {isActive ? 'ПАУЗА' : 'СТАРТ'}
        </button>
        <button 
          onClick={resetTimer}
          className="px-8 bg-gray-700 hover:bg-gray-600 text-white rounded-xl font-bold text-xl transition-colors"
        >
          ↻
        </button>
      </div>

    </div>
  )
}