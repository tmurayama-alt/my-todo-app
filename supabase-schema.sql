-- TODOテーブルの作成
create table if not exists todos (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  completed boolean not null default false,
  created_at timestamptz not null default now()
);

-- RLS (Row Level Security) を有効化
alter table todos enable row level security;

-- 全操作を許可するポリシー（開発用。本番では認証と組み合わせてください）
create policy "Allow all operations" on todos
  for all
  using (true)
  with check (true);
