import { useState } from 'react'

export default function StringConverter() {
  const [text, setText] = useState('')

  // Вспомогательные функции для конвертации
  const toCamelCase = (str) => {
    return str.replace(/(?:^\w|[A-Z]|\b\w)/g, (word, index) => {
      return index === 0 ? word.toLowerCase() : word.toUpperCase();
    }).replace(/\s+/g, '');
  }

  const toSnakeCase = (str) => {
    const match = str.match(/[A-Z]{2,}(?=[A-Z][a-z]+[0-9]*|\b)|[A-Z]?[a-z]+[0-9]*|[A-Z]|[0-9]+/g);
    return match ? match.map(x => x.toLowerCase()).join('_') : '';
  }

  const toKebabCase = (str) => {
    const match = str.match(/[A-Z]{2,}(?=[A-Z][a-z]+[0-9]*|\b)|[A-Z]?[a-z]+[0-9]*|[A-Z]|[0-9]+/g);
    return match ? match.map(x => x.toLowerCase()).join('-') : '';
  }

  // Функция копирования
  const copyToClipboard = (value) => {
    if (value) {
      navigator.clipboard.writeText(value)
      alert('✅ Скопировано!')
    }
  }

  // Массив всех форматов для удобного рендера
  const formats = [
    { label: 'UPPERCASE', value: text.toUpperCase() },
    { label: 'lowercase', value: text.toLowerCase() },
    { label: 'camelCase', value: toCamelCase(text) },
    { label: 'snake_case', value: toSnakeCase(text) },
    { label: 'kebab-case', value: toKebabCase(text) },
    { label: 'Base64 Encode', value: text ? btoa(unescape(encodeURIComponent(text))) : '' },
  ]

  return (
    <div className="w-full flex flex-col gap-6">
      
      <div className="flex flex-col">
        <label className="text-gray-400 mb-2 font-medium">Введите текст для конвертации:</label>
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          className="w-full h-32 bg-gray-900 text-gray-100 p-4 rounded-xl border border-gray-700 focus:border-red-500 focus:ring-1 focus:ring-red-500 outline-none resize-none shadow-inner text-lg font-mono"
          placeholder="Например: Hello world from Kazakhstan"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {formats.map((format, index) => (
          <div key={index} className="bg-gray-900 p-4 rounded-xl border border-gray-700 flex flex-col gap-3 shadow-sm hover:border-gray-500 transition-colors">
            
            <div className="flex justify-between items-center">
              <span className="text-sm font-bold text-red-400">{format.label}</span>
              <button
                onClick={() => copyToClipboard(format.value)}
                className="text-xs bg-gray-700 hover:bg-gray-600 text-white px-3 py-1.5 rounded transition-colors"
              >
                Копировать
              </button>
            </div>
            
            <div className="text-gray-300 break-all font-mono text-sm min-h-[1.5rem]">
              {format.value || <span className="text-gray-600 italic">пусто...</span>}
            </div>
            
          </div>
        ))}
      </div>

    </div>
  )
}