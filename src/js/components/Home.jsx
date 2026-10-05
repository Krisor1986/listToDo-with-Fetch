import React, { useEffect, useState } from "react";
import { getTasks, createTask, deleteTask } from "../services/todoApi";

const Home = () => {
	const [inputValue, setInputValue] = useState("");
	const [tasks, setTasks] = useState([]);
	const [loading, setLoading] = useState(true);
	const [saving, setSaving] = useState(false);
	const [error, setError] = useState("");

	useEffect(() => {
		let active = true;

		const loadTasks = async () => {
			try {
				const savedTasks = await getTasks();

				if (active) {
					setTasks(savedTasks);
				}
			} catch (error) {
				if (active) {
					setError(error.message);
				}
			} finally {
				if (active) {
					setLoading(false);
				}
			}
		};

		loadTasks();

		return () => {
			active = false;
		};
	}, []);

	const addTask = async (event) => {
		event.preventDefault();

		const text = inputValue.trim();

		if (text === "" || loading || saving) return;

		setSaving(true);
		setError("");

		try {
			await createTask(text);
			setInputValue("");

			const updatedTasks = await getTasks();
			setTasks(updatedTasks);
		} catch (error) {
			setError(error.message);
		} finally {
			setSaving(false);
		}
	};

	const removeTask = async (taskId) => {
		if (saving) return;

		setSaving(true);
		setError("");

		try {
			await deleteTask(taskId);

			const updatedTasks = await getTasks();
			setTasks(updatedTasks);
		} catch (error) {
			setError(error.message);
		} finally {
			setSaving(false);
		}
	};
	const clearAllTasks = async () => {
		if (loading || saving || tasks.length === 0) return;

		setSaving(true);
		setError("");

		try {
			for (const task of tasks) {
				await deleteTask(task.id);
			}
		} catch (error) {
			setError(error.message);
		} finally {
			try {
				const updatedTasks = await getTasks();
				setTasks(updatedTasks);
			} catch (error) {
				setError(error.message);
			}

			setSaving(false);
		}
	};
	return (
		<main className="container py-5">
			<h1 className="text-center mb-4">Todo List</h1>

			{error && (
				<p className="alert alert-danger" role="alert">
					{error}
				</p>
			)}

			<form onSubmit={addTask} className="d-flex gap-2 mb-3">
				<input
					type="text"
					className="form-control"
					aria-label="New task"
					placeholder="What needs to be done?"
					value={inputValue}
					onChange={(event) => setInputValue(event.target.value)}
					disabled={loading || saving}
				/>

				<button
					type="submit"
					className="btn btn-primary"
					disabled={loading || saving}
				>
					Add task
				</button>
			</form>

			{loading ? (
				<p role="status">Loading tasks...</p>
			) : (
				<>
					<ul className="list-group">
						{tasks.length === 0 ? (
							<li className="list-group-item text-muted">
								No tasks yet. Add your first task!
							</li>
						) : (
							tasks.map((task) => (
								<li
									key={task.id}
									className="list-group-item d-flex justify-content-between align-items-center"
								>
									<span>{task.label}</span>

									<button
										type="button"
										className="btn btn-outline-danger btn-sm"
										aria-label={`Delete ${task.label}`}
										onClick={() => removeTask(task.id)}
										disabled={saving}
									>
										Delete
									</button>
								</li>
							))
						)}
					</ul>

					<p className="mt-3 text-muted">
						{tasks.length} {tasks.length === 1 ? "task" : "tasks"}
					</p>

					<button
						type="button"
						className="btn btn-outline-danger"
						onClick={clearAllTasks}
						disabled={loading || saving || tasks.length === 0}
					>
						Clear all tasks
					</button>
				</>
			)}
		</main>
	);
};

export default Home;