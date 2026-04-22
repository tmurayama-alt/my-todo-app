import { CheckSquareIcon } from "lucide-react"
import { supabase } from "@/lib/supabase"
import { AddTodoForm } from "@/components/add-todo-form"
import { TodoItem } from "@/components/todo-item"
import type { Todo } from "@/lib/supabase"

export default async function Home() {
  const { data: todos, error } = await supabase
    .from("todos")
    .select("*")
    .order("created_at", { ascending: false })

  const items = (todos as Todo[]) ?? []
  const remaining = items.filter((t) => !t.completed).length

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-4 sm:p-8">
      <div className="mx-auto max-w-lg">
        <div className="mb-8 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-900">
            <CheckSquareIcon className="h-5 w-5 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-slate-900">TODOリスト</h1>
            <p className="text-sm text-slate-500">
              {remaining > 0 ? `残り ${remaining} 件` : items.length > 0 ? "全て完了！" : "タスクはありません"}
            </p>
          </div>
        </div>

        <div className="rounded-2xl bg-white shadow-sm border border-slate-100 p-6 space-y-6">
          <AddTodoForm />

          {error && (
            <div className="rounded-lg bg-red-50 border border-red-200 p-3 text-sm text-red-600">
              エラー: {error.message}
            </div>
          )}

          {items.length === 0 ? (
            <div className="py-12 text-center text-slate-400">
              <CheckSquareIcon className="mx-auto mb-3 h-10 w-10 opacity-30" />
              <p className="text-sm">タスクを追加してみましょう</p>
            </div>
          ) : (
            <div className="space-y-2">
              {items.map((todo) => (
                <TodoItem key={todo.id} todo={todo} />
              ))}
            </div>
          )}

          {items.length > 0 && (
            <p className="text-right text-xs text-slate-400">
              全 {items.length} 件 / 完了 {items.length - remaining} 件
            </p>
          )}
        </div>
      </div>
    </main>
  )
}
