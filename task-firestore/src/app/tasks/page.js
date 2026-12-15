'use client';
import Link from "next/link";
import { useState, useEffect } from "react";
import { db, auth } from "@/lib/firebase";
import { signInAnonymously, onAuthStateChanged } from "firebase/auth";
import { collection, addDoc, onSnapshot, doc, updateDoc, deleteDoc } from "firebase/firestore";

export default function Tasks() {
    const [title, setTitle] = useState("");
    const [tasks, setTasks] = useState([]);
    const [user, setUser] = useState(null);
    const [error, setError] = useState("");

    useEffect(() => onAuthStateChanged(auth, setUser), [])

    async function login() {
        try { await signInAnonymously(auth); }
        catch (err) { setError(err.message); }
    }

    // Read
    useEffect(() => {
        if (!user) return;

        return onSnapshot(collection(db, "users", user.uid, "tasks"),
            (snapshot) => setTasks(snapshot.docs.map((d) => ({
                id: d.id, ...d.data()
            }))), (err) => setError(err.message));
    }, [user]);

    // Create
    async function addTask(e) {
        e.preventDefault();
        if (!user || !title.trim()) return;

        try {
            await addDoc(collection(db, "users", user.uid, "tasks"), {
                title: title.trim(), completed: false
            });
            setTitle("");
        } catch (err) {
            setError(err.message);
        }
    }

    // Update
    async function toggleTask(task) {
        try {
            await updateDoc(doc(db, "users", user.uid, "tasks", task.id), {
                completed: !task.completed
            });
        } catch (err) {
            setError(err.message);
        }
    }

    // Delete
    async function removeTask(id) {
        try {
            await deleteDoc(doc(db, "users", user.uid, "tasks", id));
        } catch (err) {
            setError(err.message);
        }
    }

    return (
        <main>
            <h1>My Tasks</h1>
            <Link href="/">Home</Link>
            {!user && <button onClick={login}>Login Here</button>}
            {error && <p>{error}</p>}
            {user && <>
                <form onSubmit={addTask}>

                    <input value={title} maxLength={200} required placeholder="Enter a task"
                        onChange={(e) => setTitle(e.target.value)} />

                    <button>Add Task</button>

                </form>
                <ul>
                    {tasks.map((task) => (
                        <li key={task.id}>
                            <Link href={`/tasks/${task.id}`}>{task.title}</Link>
                            {task.completed ? "- Done " : "- Pending "}
                            <button onClick={() => toggleTask(task)}>Toggle </button>
                            <button onClick={() => removeTask(task.id)}>Delete</button>
                        </li>
                    ))}
                </ul>
            </>}
        </main>
    );
}