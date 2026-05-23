function TestCases({

    result,
    testCase,

}) {

    return (
        <div className="card shadow p-4 mt-4">

        <h3 className="mb-4">
            Test Cases
        </h3>

        <div className="border shadow-sm p-3 mb-3">

            <p>
            Input:
            {" "}
            {testCase.input}
            </p>

            <p>
            Expected Output:
            {" "}
            {testCase.output}
            </p>

        </div>

        <div
            className={
            result === "Passed"
                ? "alert alert-success"
                : "alert alert-danger"
            }
        >

            {result}

        </div>

        </div>
    );
}

export default TestCases;