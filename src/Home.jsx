import Create from "./Create";
import ReadDelete from "./ReadDelete";
import { ToastContainer, toast} from "react-toastify";
import { useState, useEffect } from "react";
import axios from "axios";

function Home()
{
	const [info, setInfo] = useState([]);

	const gt = () => {
		let url  = "https://todo-app-be-5oyv.onrender.com/gt";
		axios.get(url)
		.then(res => {
			setInfo(res.data);
		})
		.catch(err => {
			toast.error("get issue " + err);
		});
	}

	useEffect( () => {
		gt();
	}, []);

	return(
		<>
			<h1> Home Page </h1>
			<Create 	onAdd = { gt }/>
			<ReadDelete 	info={ info }  	onDelete = { gt } 		/>
		</>
	);
}
export default Home;
