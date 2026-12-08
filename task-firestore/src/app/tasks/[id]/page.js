'use client';
import { useParams } from "next/navigation";

export default function TaskDetails() {
    const { id } = useParams();
    return <h1>Task ID: {id}</h1>
}