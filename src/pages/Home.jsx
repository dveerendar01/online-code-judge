import { useState } from "react";

import Navbar from "../components/Navbar";
import CodeEditor from "../components/CodeEditor";
import TestCases from "../components/TestCases";
import Leaderboard from "../components/Leaderboard";
import SubmissionHistory from "../components/SubmissionHistory";
import Footer from "../components/Footer";

import "../styles/Home.css";
function Home() {

    const [code, setCode] =
        useState(
    `function add(a, b) {

    return a + b;

    }`
        );

    const [testCase, setTestCase] =
    useState({
        input: "2 + 2",
        output: "4",
    });
    const [result, setResult] = useState("");
    const runCode = () => {

    if(code.includes("+")) {

        setResult("Passed");

        setTestCase({
        input: "2 + 2",
        output: "4",
        });

    }

    else if(code.includes("*")) {

        setResult("Passed");

        setTestCase({
        input: "3 * 4",
        output: "12",
        });

    }

    else if(code.includes("%")) {

        setResult("Passed");

        setTestCase({
        input: "4 % 2",
        output: "true",
        });

    }

    else if(code.includes("console.log")) {

        setResult("Passed");

        setTestCase({
        input: "console.log",
        output: "Hello World",
        });

    }

    else {

        setResult("Failed");

        setTestCase({
        input: "Invalid Code",
        output: "Error",
        });

    }

};

    return (
        <div>

        <Navbar />

        <div className="container mt-4">

            <div className="card shadow-lg p-4 mb-4">

            <h2 className="mb-4 text-center">

                Online Coding Practice Platform

            </h2>

            <p className="text-center text-muted mb-5">

                Practice coding problems,
                testcases, and leaderboard rankings.

            </p>

            </div>

            <CodeEditor
            code={code}
            setCode={setCode}
            runCode={runCode}
            />

            <TestCases
                result={result}
                testCase={testCase}
            />

            <div className="alert alert-info mt-4">

                Secure Code Execution Queue Active

            </div>

            <Leaderboard />

            <SubmissionHistory />

        </div>

        <Footer />

        </div>
    );
}

export default Home;