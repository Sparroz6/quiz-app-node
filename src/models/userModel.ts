import { readFile, writeFile } from 'fs/promises';

export interface User {
  id: number;
  name: string;
  email: string;
  createdAt?: Date;
}

const path = 'data/users.json';

export async function getUsers(): Promise<User[]> {
  const data = await readFile(path, 'utf-8');
  return JSON.parse(data);
}

export async function addUser(user: User): Promise<void> {
  const users = await getUsers();
  users.push(user);
  await writeFile(path, JSON.stringify(users, null, 2), 'utf-8');
}
