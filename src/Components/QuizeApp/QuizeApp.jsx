import "./QuizeApp.css";
import { Data } from "./Data.js";
import { useState } from "react";

export default function QuizeApp() {
    const [question, setQuestion] = useState(0);
    const [select, setSelect] = useState(false);
    const [selectOption, setSelectOption] = useState(null);
    const [score, setScore] = useState(0);
    const [finish, setFinish] = useState(false);

    function handleOptionClick(option) {
        if (!select) {
            setSelect(true);
            setSelectOption(option);

            if (option === Data[question].answer) {
                setScore(score + 1);
            }
        }
    }

    function handleNext() {
        if (question + 1 === Data.length) {
            setFinish(true);
        } else {
            setQuestion((prev) => prev + 1);
            setSelect(false);
            setSelectOption(null);
        }
    }

    function reset() {
        setQuestion(0);
        setScore(0);
        setFinish(false);
        setSelect(false);
        setSelectOption(null);
    }

    return (
        <div className="Container">
            <h1>Quiz App</h1>
            <hr />
            {finish ? (
                <>
                    <p className="index">You scored {score} out of {Data.length}</p>
                    <button onClick={reset}>Reset</button>
                </>
            ) : (
                <>
                    <h2>{question + 1}. {Data[question].question}</h2>
                    <ul>
                        {Data[question].options.map((opt, i) => {
                            let className = "";
                            if (select) {
                                if (opt === Data[question].answer) className = "correct";
                                else if (opt === selectOption) className = "wrong";
                            }
                            return (
                                <li
                                    key={i}
                                    onClick={() => handleOptionClick(opt)}
                                    className={className}
                                >
                                    {opt}
                                </li>
                            );
                        })}
                    </ul>
                    <button onClick={handleNext} disabled={!select}>Next</button>
                    <p className="index">{question + 1} of {Data.length} questions</p>
                </>
            )}
        </div>
    );
}
