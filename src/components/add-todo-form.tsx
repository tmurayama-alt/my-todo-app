"use client"

import { useRef, useTransition } from "react"
import { PlusIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { addTodo } from "@/app/actions"

export function AddTodoForm() {
  const ref = useRef<HTMLFormElement>(null)
  const [isPending, startTransition] = useTransition()

  function handleSubmit(formData: FormData) {
    startTransition(async () => {
      await addTodo(formData)
      ref.current?.reset()
    })
  }

  return (
    <form ref={ref} action={handleSubmit} className="flex gap-2">
      <Input
        name="title"
        placeholder="新しいタスクを入力..."
        disabled={isPending}
        className="flex-1"
        autoComplete="off"
      />
      <Button type="submit" disabled={isPending} size="default">
        <PlusIcon className="h-4 w-4" />
        追加
      </Button>
    </form>
  )
}
