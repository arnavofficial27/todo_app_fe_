import { useRef, useState } from "react";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";

function Create(props)
{
	const rTask = useRef();
	const [task, setTask] = useState("");
	const hTask = (event) => { setTask(event.target.value); }

	const st = (event) => {
		event.preventDefault();

		if (task === "")
		{
			toast.error("please enter task ");
			rTask.current.focus();
			return;
		}

		let data = { task };
		let url = "https://todo-app-be-5oyv.onrender.com/st";
		axios.post(url, data)
		.then(res => {
			toast.success("task created");
			setTask("");
			rTask.current.focus();
			props.onAdd();
		})
		.catch(err => {
			toast.error("create issue " + err);
		});
	}

	return(
		<>
			<h1> Create Page </h1>
			<div className="fc">
				<ToastContainer/>
				<form onSubmit={ st }>
					<textarea
						placeholder="Enter Task"
						rows = {3}
						cols = {40 }
						ref = { rTask }
						onChange = { hTask }
						value = { task }
					></textarea>
					<br/><br/>
					<input type="submit"
					/>
				</form>
			</div>
		</>
	);
}
export default Create;
