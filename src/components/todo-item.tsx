"use client"

import { useTransition } from "react"
import { Trash2Icon } from "lucide-react"
import { Checkbox } from "@/components/ui/checkbox"
import { Button } from "@/components/ui/button"
import { toggleTodo, deleteTodo } from "@/app/actions"
import type { Todo } from "@/lib/supabase"

export function TodoItem({ todo }: { todo: Todo }) {
  const [isToggling, startToggle] = useTransition()
  const [isDeleting, startDelete] = useTransition()

  return (
    <div className={`flex items-center gap-3 rounded-lg border p-3 transition-opacity ${isDeleting ? "opacity-50" : ""}`}>
      <Checkbox
        checked={todo.completed}
        disabled={isToggling}
        onCheckedChange={(checked) => {
          startToggle(() => toggleTodo(todo.id, checked as boolean))
        }}
      />
      <span
        className={`flex-1 text-sm ${
          todo.completed ? "line-through text-slate-400" : "text-slate-700"
        }`}
      >
        {todo.title}
      </span>
      <Button
        variant="ghost"
        size="icon"
        disabled={isDeleting}
        onClick={() => startDelete(() => deleteTodo(todo.id))}
        className="h-8 w-8 text-slate-400 hover:text-red-500 hover:bg-red-50"
      >
        <Trash2Icon className="h-4 w-4" />
      </Button>
    </div>
  )
}
