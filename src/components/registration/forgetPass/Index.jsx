import React, { useState } from 'react'
import { useNavigate } from "react-router-dom";
import EmailVerifyForget from './EmailVerifyforget/Index';
import OtpInputs from '../signup/sixth/Index';
import SetPasswordForget from './passwordVerify/Index';

function ForgetPass() {
    const [page, setPage] = useState(0);
    const navigate = useNavigate();


    const FormTitles = ["EmailVerify", "Otp", "setPass"];

    const PageDisplay = () => {
        if (page === 0) {
            return <EmailVerifyForget continueSubmit={continueSubmit} />;
        } else if (page === 1) {
            return <OtpInputs continueSubmit={continueSubmit} />;
        } else if (page === 2) {
            return <SetPasswordForget />;
        }


    };
    const continueSubmit = () => {
        if (page === FormTitles.length - 1) {
            // alert("FORM SUBMITTED");
            console.log("FORM SUBMITTED");
        } else {
            setPage((currPage) => currPage + 1);
        }


    }
    return (
        <div className="form" >
            <div className="form-container" >
                <div className="body">{PageDisplay()}</div>
            </div>
        </div>
    )
}

export default ForgetPass