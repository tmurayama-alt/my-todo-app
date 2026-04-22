"use server"

import { revalidatePath } from "next/cache"
import { supabase } from "@/lib/supabase"

export async function addTodo(formData: FormData) {
  const title = formData.get("title") as string
  if (!title?.trim()) return

  const { error } = await supabase
    .from("todos")
    .insert({ title: title.trim(), completed: false })

  if (error) throw new Error(error.message)
  revalidatePath("/")
}

export async function toggleTodo(id: string, completed: boolean) {
  const { error } = await supabase
    .from("todos")
    .update({ completed })
    .eq("id", id)

  if (error) throw new Error(error.message)
  revalidatePath("/")
}

export async function deleteTodo(id: string) {
  const { error } = await supabase
    .from("todos")
    .delete()
    .eq("id", id)

  if (error) throw new Error(error.message)
  revalidatePath("/")
}
