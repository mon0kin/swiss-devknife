import { useState } from 'react'

export default function JsonFormatter() {
  const [input, setInput] = useState('')
  const [output, setOutput] = useState('')
  const [error, setError] = useState(null)

  // Функция форматирования
  const formatJson = () => {
    if (!input.trim()) return;
    
    try {
      const parsed = JSON.parse(input)
      // Превращаем объект обратно в строку с отступами (2 пробела)
      setOutput(JSON.stringify(parsed, null, 2))
      setError(null)
    } catch (err) {
      setError('❌ Ошибка синтаксиса: Проверьте запятые и кавычки')
    }
  }

  // Функция очистки
  const clearAll = () => {
    setInput('')
    setOutput('')
    setError(null)
  }

  // Функция копирования
  const copyToClipboard = () => {
    if (output) {
      navigator.clipboard.writeText(output)
      alert('✅ Скопировано в буфер обмена!')
    }
  }

  return (
    <div className="w-full flex flex-col gap-4">
      
      {/* Панель кнопок */}
      <div className="flex gap-4 mb-2">
        <button 
          onClick={formatJson}
          className="bg-red-600 hover:bg-red-500 text-white px-6 py-2 rounded-lg font-semibold transition-colors shadow-lg"
        >
          Отформатировать
        </button>
        <button 
          onClick={clearAll}
          className="bg-gray-700 hover:bg-gray-600 text-white px-6 py-2 rounded-lg font-medium transition-colors"
        >
          Очистить
        </button>
        <button 
          onClick={copyToClipboard}
          className="ml-auto bg-blue-600 hover:bg-blue-500 text-white px-6 py-2 rounded-lg font-medium transition-colors"
        >
          Скопировать результат
        </button>
      </div>

      {/* Вывод ошибки, если она есть */}
      {error && (
        <div className="bg-red-900/50 border border-red-500 text-red-200 px-4 py-3 rounded-lg">
          {error}
        </div>
      )}

      {/* Рабочие окна */}
      <div className="grid grid-cols-2 gap-6">
        <div className="flex flex-col">
          <label className="text-gray-400 mb-2 font-medium">Сырой JSON (Ввод):</label>
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="w-full h-[400px] bg-gray-900 text-gray-300 p-4 rounded-xl border border-gray-700 focus:border-red-500 focus:ring-1 focus:ring-red-500 outline-none resize-none font-mono text-sm shadow-inner"
            placeholder='Вставьте ваш неформатированный JSON сюда...'
          />
        </div>

        <div className="flex flex-col">
          <label className="text-gray-400 mb-2 font-medium">Красивый JSON (Результат):</label>
          <textarea
            value={output}
            readOnly
            className="w-full h-[400px] bg-gray-950 text-red-400 p-4 rounded-xl border border-gray-700 outline-none resize-none font-mono text-sm shadow-inner"
            placeholder='Здесь появится результат...'
          />
        </div>
      </div>

    </div>
  )
}