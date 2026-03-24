import { useState } from 'react'
import JsonFormatter from './components/JsonFormatter'
import StringConverter from './components/StringConverter'
import PasswordGenerator from './components/PasswordGenerator'
import PomodoroTimer from './components/PomodoroTimer'
import TimezoneConverter from './components/TimezoneConverter'
import NotesBoard from './components/NotesBoard'

function App() {
  const [activeTool, setActiveTool] = useState('json')

  return (
    <div className="flex h-screen bg-gray-900 text-white font-sans overflow-hidden">
      
      {/* Сайдбар */}
      <div className="w-64 bg-gray-800 border-r border-gray-700 flex flex-col shadow-2xl z-10">
        
        {/* Логотип */}
        <div className="p-6 text-2xl font-black tracking-wider border-b border-gray-700 flex items-center gap-2">
            <span className="text-red-500">Swiss</span>
            <span className="text-white">DevKnife</span>
        </div>
        
        <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
          <button 
            onClick={() => setActiveTool('json')}
            className={`w-full text-left px-4 py-3 rounded-lg transition-all font-medium flex items-center gap-3 ${activeTool === 'json' ? 'bg-red-600 text-white shadow-lg shadow-red-900/50' : 'text-gray-400 hover:bg-gray-700 hover:text-white'}`}
          >
            <span className="w-6 text-center font-bold opacity-70">{'{ }'}</span> JSON Formatter
          </button>
          
          <button 
            onClick={() => setActiveTool('string')}
            className={`w-full text-left px-4 py-3 rounded-lg transition-all font-medium flex items-center gap-3 ${activeTool === 'string' ? 'bg-red-600 text-white shadow-lg shadow-red-900/50' : 'text-gray-400 hover:bg-gray-700 hover:text-white'}`}
          >
            <span className="w-6 text-center font-bold opacity-70">Aa</span> String Converter
          </button>

          <button 
            onClick={() => setActiveTool('password')}
            className={`w-full text-left px-4 py-3 rounded-lg transition-all font-medium flex items-center gap-3 ${activeTool === 'password' ? 'bg-red-600 text-white shadow-lg shadow-red-900/50' : 'text-gray-400 hover:bg-gray-700 hover:text-white'}`}
          >
            <span className="w-6 text-center font-bold opacity-70">***</span> Password Gen
          </button>

          <button 
            onClick={() => setActiveTool('pomodoro')}
            className={`w-full text-left px-4 py-3 rounded-lg transition-all font-medium flex items-center gap-3 ${activeTool === 'pomodoro' ? 'bg-red-600 text-white shadow-lg shadow-red-900/50' : 'text-gray-400 hover:bg-gray-700 hover:text-white'}`}
          >
            <span className="w-6 text-center font-bold opacity-70">::</span> Pomodoro Timer
          </button>

          <button 
            onClick={() => setActiveTool('timezone')}
            className={`w-full text-left px-4 py-3 rounded-lg transition-all font-medium flex items-center gap-3 ${activeTool === 'timezone' ? 'bg-red-600 text-white shadow-lg shadow-red-900/50' : 'text-gray-400 hover:bg-gray-700 hover:text-white'}`}
          >
            <span className="w-6 text-center font-bold opacity-70">TZ</span> Timezone Planner
          </button>

          <button 
            onClick={() => setActiveTool('notes')}
            className={`w-full text-left px-4 py-3 rounded-lg transition-all font-medium flex items-center gap-3 ${activeTool === 'notes' ? 'bg-red-600 text-white shadow-lg shadow-red-900/50' : 'text-gray-400 hover:bg-gray-700 hover:text-white'}`}
          >
            <span className="w-6 text-center font-bold opacity-70">//</span> Quick Notes
          </button>
        </nav>
      </div>

      {/* Рабочая зона */}
      <div className="flex-1 p-10 flex flex-col bg-gray-900 overflow-hidden">
        <header className="mb-6 border-b border-gray-800 pb-4 shrink-0">
          <h1 className="text-3xl font-bold text-gray-100 tracking-tight">
            {activeTool === 'json' && 'JSON Formatter & Validator'}
            {activeTool === 'string' && 'String Converter'}
            {activeTool === 'password' && 'Secure Password Generator'}
            {activeTool === 'pomodoro' && 'Pomodoro Focus Timer'}
            {activeTool === 'timezone' && 'Global Timezone Planner'}
            {activeTool === 'notes' && 'Developer Quick Notes'}
          </h1>
          <p className="text-gray-500 mt-2">
            {activeTool === 'json' && 'Отформатируй, проверь на ошибки и скопируй чистый JSON.'}
            {activeTool === 'string' && 'Быстрая конвертация текста в разные регистры.'}
            {activeTool === 'password' && 'Генерация криптографически надежных паролей.'}
            {activeTool === 'pomodoro' && 'Управляй временем по технике Pomodoro для максимальной продуктивности.'}
            {activeTool === 'timezone' && 'Планируй звонки и дедлайны с учетом разных часовых поясов.'}
            {activeTool === 'notes' && 'Быстрые заметки, которые сохраняются прямо в твоем браузере.'}
          </p>
        </header>
        
        <div className="bg-gray-800 p-6 rounded-2xl border border-gray-700 shadow-xl flex-1 overflow-y-auto flex">
          <div className="m-auto w-full h-full max-w-5xl">
            {activeTool === 'json' && <JsonFormatter />}
            {activeTool === 'string' && <StringConverter />}
            {activeTool === 'password' && <PasswordGenerator />}
            {activeTool === 'pomodoro' && <PomodoroTimer />}
            {activeTool === 'timezone' && <TimezoneConverter />}
            {activeTool === 'notes' && <NotesBoard />}
          </div>
        </div>
      </div>
      
    </div>
  )
}

export default App