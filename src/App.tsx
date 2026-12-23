import { useState } from 'react'
import { useForm } from 'react-hook-form'

export default function App() {
  const [tasks, setTasks] = useState<string[]>([])
  const { register, handleSubmit, reset, formState: { errors } } =
    useForm<{ title: string }>()

  return (
    <main>
      <h1>내 작업</h1>
      <p>새로고침하면 목록이 초기화됩니다.</p>
      <form onSubmit={handleSubmit(({ title }) => {
        setTasks(previous => [...previous, title.trim()])
        reset()
      })}>
        <input aria-label="작업 이름" placeholder="새 작업 입력"
          {...register('title', { validate: value => !!value.trim() })} />
        <button>추가</button>
      </form>
      {errors.title && <p role="alert">작업 이름을 입력하세요.</p>}
      <ul>{tasks.map((task, index) => <li key={index}>{task}</li>)}</ul>
    </main>
  )
}
