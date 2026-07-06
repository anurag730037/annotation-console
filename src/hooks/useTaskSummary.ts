import { useEffect, useState } from "react";

export function useTaskSummary(taskId: string | null) {
    const [summary, setSummary] = useState("");

    useEffect(() => {
        if (!taskId) return;

        setSummary("");

        const source = new EventSource(`http://localhost:4000/api/tasks/${taskId}/summary`)

        source.onmessage = (event) => {
            setSummary((prev) => prev + "\n" + event.data);
        }

        source.onerror = () => {
            source.close();
        }

        return () => {
            source.close();
        }

    }, [taskId])

    return summary;
}