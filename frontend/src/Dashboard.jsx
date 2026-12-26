
import { useNavigate } from "react-router-dom";

function Dashboard() {

    const navigate = useNavigate();

    return (
        <div className="dashboard">

            <h1>Welcome to NovaSpace!</h1>

            <p>You have successfully logged in.</p>

            <button onClick={() => navigate("/")}>
                Logout
            </button>

        </div>
    );
}

export default Dashboard;
