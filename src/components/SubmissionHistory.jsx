function SubmissionHistory() {

    return (
        <div className="card shadow p-4 mt-4">

        <h3 className="mb-4">
            Submission History
        </h3>

        <div className="border shadow-sm p-3 mb-3">

            <p>
            Problem:
            Addition Problem
            </p>

            <p className="text-success">
            Status:
            Passed
            </p>

        </div>

        <div className="border shadow-sm p-3 mb-3">

            <p>
            Problem:
            Array Challenge
            </p>

            <p className="text-danger">
            Status:
            Failed
            </p>

        </div>

        <div className="border shadow-sm p-3 mt-3">

            <p>
                Problem:
                String Reverse
            </p>

            <p className="text-success">
                Status:
                Passed
            </p>

        </div>

        </div>
    );
}

export default SubmissionHistory;