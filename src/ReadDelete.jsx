import { ToastContainer, toast } from "react-toastify";
import axios from "axios";
function ReadDelete(props)
{
	const delTask = (_id) => {
		if (window.confirm('r u sure ???'))
		{
			toast.success(_id);
			let url = "https://todo-app-be-5oyv.onrender.com/dt";
			let d = { data : {_id}};
			axios.delete(url, d)
			.then(res => {
				toast.success("record deleted ");
				props.onDelete();
			})
			.catch(err => {
				toast.error("delete issue " + err);
			});
		}
	}

	return(
		<>
			<h1> ReadDelete Page </h1>
			<ToastContainer/>
			<table border={3}>
				<thead>
					<tr>
						<th> Task </th>
						<th> Delete </th>
					</tr>
				</thead>
				<tbody>
					{
						props.info.map( (e) => (
							<>
								<tr>
									<td> { e.task } </td>
									<td> <button onClick = { () => { delTask(e._id); }}> Delete </button> </td>
								</tr>
							</>
						))
					}
				</tbody>
			</table>
		</>
	);
}
export default ReadDelete;
