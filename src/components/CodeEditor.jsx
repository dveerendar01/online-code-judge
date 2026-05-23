function CodeEditor({

    code,
    setCode,
    runCode,

}) {

    return (
        <div className="card shadow-lg p-4">

        <h3 className="mb-4">
            Code Editor
        </h3>

        <select className="form-control mb-3">

            <option>
                JavaScript
            </option>

            <option>
                Python
            </option>

            <option>
                Java
            </option>

            <option>
                C++
            </option>

        </select>

        <h5 className="mb-3">

            Write Your Solution

        </h5>

        <textarea
            className="form-control"
            rows="15"
            value={code}
            onChange={(e) =>
            setCode(e.target.value)
            }
        />

        <button
            className="btn btn-dark mt-3"
            onClick={runCode}
        >

            Run Code

        </button>

        <div className="bg-dark text-success p-3 mt-3 rounded">

            Output:
            {" "}
            Code Executed Successfully

        </div>

        </div>
    );
}

export default CodeEditor;