import { useState, useEffect } from 'react'

export default function NotesBoard() {
  // Загружаем заметки из памяти браузера при старте
  const [notes, setNotes] = useState(() => {
    const saved = localStorage.getItem('devknife-notes')
    return saved ? JSON.parse(saved) : []
  })
  
  const [newNote, setNewNote] = useState('')
  const [selectedColor, setSelectedColor] = useState('bg-yellow-500/20 border-yellow-500/50 text-yellow-100')

  // Сохраняем заметки в память браузера при каждом их изменении
  useEffect(() => {
    localStorage.setItem('devknife-notes', JSON.stringify(notes))
  }, [notes])

  // Добавление новой заметки
  const addNote = () => {
    if (!newNote.trim()) return
    
    const note = {
      id: Date.now(),
      text: newNote,
      color: selectedColor,
      date: new Intl.DateTimeFormat('ru-RU', { 
        day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' 
      }).format(new Date())
    }
    
    setNotes([note, ...notes])
    setNewNote('')
  }

  // Удаление заметки
  const deleteNote = (id) => {
    setNotes(notes.filter(note => note.id !== id))
  }

  // Набор цветов для стикеров
  const colors = [
    { class: 'bg-yellow-500/20 border-yellow-500/50 text-yellow-100', bg: 'bg-yellow-500' },
    { class: 'bg-blue-500/20 border-blue-500/50 text-blue-100', bg: 'bg-blue-500' },
    { class: 'bg-emerald-500/20 border-emerald-500/50 text-emerald-100', bg: 'bg-emerald-500' },
    { class: 'bg-pink-500/20 border-pink-500/50 text-pink-100', bg: 'bg-pink-500' },
  ]

  return (
    <div className="w-full flex flex-col gap-6 h-full">
      
      {/* Панель создания заметки */}
      <div className="bg-gray-900 border border-gray-700 p-4 rounded-2xl flex flex-col md:flex-row gap-4 items-end shadow-inner">
        <div className="flex-1 w-full flex flex-col gap-2">
          <textarea 
            value={newNote}
            onChange={(e) => setNewNote(e.target.value)}
            placeholder="Что нужно не забыть? (Например: Запушить проект на GitHub...)"
            className="w-full bg-gray-800 text-gray-100 p-3 rounded-xl border border-gray-600 focus:border-red-500 focus:ring-1 focus:ring-red-500 outline-none resize-none h-20"
          />
          
          {/* Выбор цвета */}
          <div className="flex gap-2">
            {colors.map((c, i) => (
              <button
                key={i}
                onClick={() => setSelectedColor(c.class)}
                className={`w-6 h-6 rounded-full ${c.bg} ${selectedColor === c.class ? 'ring-2 ring-white ring-offset-2 ring-offset-gray-900' : 'opacity-50 hover:opacity-100'} transition-all`}
              />
            ))}
          </div>
        </div>
        
        <button 
          onClick={addNote}
          className="bg-red-600 hover:bg-red-500 text-white px-8 py-3 rounded-xl font-bold transition-colors shadow-lg shadow-red-900/50 h-20"
        >
          + Добавить
        </button>
      </div>

      {/* Сетка стикеров */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 auto-rows-max overflow-y-auto pr-2 pb-4">
        {notes.length === 0 ? (
          <div className="col-span-full text-center text-gray-500 mt-10">
            Здесь пока пусто. Создай свою первую заметку!
          </div>
        ) : (
          notes.map(note => (
            <div key={note.id} className={`p-4 rounded-2xl border flex flex-col gap-3 shadow-md relative group ${note.color}`}>
              <button 
                onClick={() => deleteNote(note.id)}
                className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 text-white hover:text-red-400 transition-all font-bold bg-gray-900/50 w-6 h-6 rounded-full flex items-center justify-center"
              >
                ×
              </button>
              <div className="whitespace-pre-wrap break-words font-medium text-sm">
                {note.text}
              </div>
              <div className="text-xs opacity-50 mt-auto pt-2 border-t border-current/20">
                {note.date}
              </div>
            </div>
          ))
        )}
      </div>

    </div>
  )
}