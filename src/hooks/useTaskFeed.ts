import { useAppDispatch } from "@/store/hooks";
import { upsertTask } from "@/store/tasksSlice";
import { useEffect } from "react";

export function useTaskFeed() {

    const dispatch = useAppDispatch();

    useEffect(() => {

        const socket = new WebSocket("ws://localhost:4000");

        socket.onopen = () => {
            console.log("websocket connected")
        }

        socket.onmessage = (event) => {
            const message = JSON.parse(event.data);

            if (message.type === "task.updated") {
                dispatch(upsertTask(message.payload))
            }
        };

        socket.onerror = (error) => {
            console.error("WebSocket Error:", error);
        }

        socket.onclose = () => {
            console.log("sebsocket closed")
        }

        return () => {
            socket.close();
        };

    }, [dispatch])

}