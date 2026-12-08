import Link from "next/link";

export default function Home(){
  return (
    <main>
      <h1>Task Manager for Firestore</h1>
      <Link href="/tasks"> Manage Tasks</Link>
    </main>
  );
}