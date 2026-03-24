import { useState, useEffect } from 'react'

export default function PasswordGenerator() {
  const [password, setPassword] = useState('')
  const [length, setLength] = useState(16)
  const [options, setOptions] = useState({
    uppercase: true,
    lowercase: true,
    numbers: true,
    symbols: true
  })

  // Главная функция генерации
  const generatePassword = () => {
    let charset = ''
    if (options.uppercase) charset += 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
    if (options.lowercase) charset += 'abcdefghijklmnopqrstuvwxyz'
    if (options.numbers) charset += '0123456789'
    if (options.symbols) charset += '!@#$%^&*()_+~|}{[]:;?><,./-='

    if (charset === '') {
      setPassword('⚠️ Выберите хотя бы один тип символов')
      return
    }

    let newPassword = ''
    for (let i = 0; i < length; i++) {
      const randomIndex = Math.floor(Math.random() * charset.length)
      newPassword += charset[randomIndex]
    }
    setPassword(newPassword)
  }

  // Генерируем пароль сразу при открытии вкладки
  useEffect(() => {
    generatePassword()
  }, []) // Пустой массив означает "запустить один раз при загрузке"

  // Вспомогательная функция для чекбоксов
  const toggleOption = (optionName) => {
    setOptions(prev => ({ ...prev, [optionName]: !prev[optionName] }))
  }

  const copyToClipboard = () => {
    if (password && !password.includes('⚠️')) {
      navigator.clipboard.writeText(password)
      alert('✅ Пароль надежно скопирован в буфер обмена!')
    }
  }

  return (
    <div className="w-full max-w-2xl mx-auto flex flex-col gap-6">
      
      {/* Экран вывода пароля */}
      <div className="bg-gray-950 border border-gray-700 p-6 rounded-2xl shadow-inner flex flex-col gap-4">
        <div className="text-3xl font-mono text-red-400 break-all text-center min-h-[2.5rem] tracking-wider">
          {password}
        </div>
        <div className="flex gap-4 mt-2">
          <button 
            onClick={generatePassword}
            className="flex-1 bg-gray-800 hover:bg-gray-700 text-white py-3 rounded-xl font-semibold transition-colors border border-gray-600"
          >
            🔄 Сгенерировать новый
          </button>
          <button 
            onClick={copyToClipboard}
            className="flex-1 bg-red-600 hover:bg-red-500 text-white py-3 rounded-xl font-semibold transition-colors shadow-lg shadow-red-900/50"
          >
            📋 Скопировать
          </button>
        </div>
      </div>

      {/* Панель настроек */}
      <div className="bg-gray-900 border border-gray-700 p-6 rounded-2xl flex flex-col gap-6">
        
        {/* Ползунок длины */}
        <div className="flex flex-col gap-2">
          <div className="flex justify-between items-center text-gray-300 font-medium">
            <span>Длина пароля:</span>
            <span className="text-xl text-red-400 font-bold">{length}</span>
          </div>
          <input 
            type="range" 
            min="8" 
            max="64" 
            value={length}
            onChange={(e) => setLength(e.target.value)}
            className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-red-500"
          />
        </div>

        {/* Чекбоксы (Настройки) */}
        <div className="grid grid-cols-2 gap-4 mt-2">
          <label className="flex items-center gap-3 cursor-pointer text-gray-300 hover:text-white transition-colors">
            <input 
              type="checkbox" 
              checked={options.uppercase} 
              onChange={() => toggleOption('uppercase')}
              className="w-5 h-5 rounded border-gray-600 text-red-500 focus:ring-red-500 focus:ring-offset-gray-900 bg-gray-800"
            />
            <span>A-Z (Заглавные)</span>
          </label>
          
          <label className="flex items-center gap-3 cursor-pointer text-gray-300 hover:text-white transition-colors">
            <input 
              type="checkbox" 
              checked={options.lowercase} 
              onChange={() => toggleOption('lowercase')}
              className="w-5 h-5 rounded border-gray-600 text-red-500 focus:ring-red-500 focus:ring-offset-gray-900 bg-gray-800"
            />
            <span>a-z (Строчные)</span>
          </label>

          <label className="flex items-center gap-3 cursor-pointer text-gray-300 hover:text-white transition-colors">
            <input 
              type="checkbox" 
              checked={options.numbers} 
              onChange={() => toggleOption('numbers')}
              className="w-5 h-5 rounded border-gray-600 text-red-500 focus:ring-red-500 focus:ring-offset-gray-900 bg-gray-800"
            />
            <span>0-9 (Цифры)</span>
          </label>

          <label className="flex items-center gap-3 cursor-pointer text-gray-300 hover:text-white transition-colors">
            <input 
              type="checkbox" 
              checked={options.symbols} 
              onChange={() => toggleOption('symbols')}
              className="w-5 h-5 rounded border-gray-600 text-red-500 focus:ring-red-500 focus:ring-offset-gray-900 bg-gray-800"
            />
            <span>!@#$% (Символы)</span>
          </label>
        </div>

      </div>
    </div>
  )
}