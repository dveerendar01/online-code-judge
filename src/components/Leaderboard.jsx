import leaderboardData
from "../data/leaderboardData";

function Leaderboard() {

    return (
        <div className="card shadow p-4 mt-4">

        <p className="text-muted">

            Top coding performers

        </p>

        <h3 className="mb-4">
            Leaderboard
        </h3>

        {
            leaderboardData.map((user, index) => (

            <div
                key={user.id}
                className="d-flex justify-content-between align-items-center border p-3 mb-3 shadow-sm"
            >

                <div>

                <h5>
                    #{index + 1}
                    {" "}
                    {user.name}
                </h5>

                <p>
                    Problems Solved:
                    {" "}
                    {user.solved}
                </p>

                </div>

                <h5 className="text-success">
                {user.score}
                </h5>

            </div>

            ))
        }

        </div>
    );
}

export default Leaderboard;