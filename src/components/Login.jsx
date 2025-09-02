
import React, { useState, useEffect } from "react";
function Login() {
    const [islogin, setislogin] = useState(true);
    const [email, setemail] = useState("");
    const [password, setpassword] = useState("");
    const [SignUpPassword, setSignUpPassword] = useState("");
    const [confirmSignUpPassword, setconfirmSignUpPassword] = useState("");

    const handleChange = (e) => {
        setemail(e.target.value.toLowerCase());
    };
    const handellogin = () => {
        if (email && !password) {
            alert("Please enter your password");
        }
        else if (!email && password) {
            alert("please enter your Email");
        }
        else if (!email && !password) {
            alert("Please enter your email and password");
        }
        else if (email && password) {
            alert("Login Successful");
            setemail("");
            setpassword("");
        }
    };
    const handelSignUp = () => {
        if (email && !SignUpPassword) {
            alert("Please enter your password");
        }
        else if (!email && SignUpPassword) {
            alert("Please enter your email");
        }
        else if (!email && !SignUpPassword) {
            alert("Please enter your email and password");
        }
        else if (SignUpPassword !== confirmSignUpPassword) {
            alert("Password do not match");
        }
        else if (email && SignUpPassword && (SignUpPassword === confirmSignUpPassword)) {
            alert("SignUp Successful");
            setemail("");
            setSignUpPassword("");
            setconfirmSignUpPassword("");

        }
    }

    useEffect(() => {
        setemail("");
    }, [islogin]); // Runs whenever login/signup mode changes


    return (
        <div className="container">
            <div className="login-page">
                <div className="header">
                    <button className={islogin ? 'active' : ""} onClick={() => setislogin(true)}>Login</button>
                    <button className={!islogin ? 'active' : ""} onClick={() => setislogin(false)}>SignUp</button>
                </div>
                {islogin ? <div className="form">
                    <h2>Login-Form</h2>
                    <input type="email" value={email} placeholder="Email Address" onChange={handleChange} />
                    <input type="password" value={password} placeholder="Password" onChange={(e) => setpassword(e.target.value)} />
                    <a href="#">Forgot Password?</a>
                    <button onClick={handellogin}>Login</button>
                    <p>Not a member? <a href="#" onClick={() => setislogin(false)}>Signup now</a></p>
                </div> : <div className="form">
                    <h2>Signup Form</h2>
                    <input type="email" value={email} placeholder="Email Address" onChange={handleChange} />
                    <input type="password" value={SignUpPassword} placeholder="Password" onChange={(e) => setSignUpPassword(e.target.value)} />
                    <input type="password" value={confirmSignUpPassword} placeholder="Confirm Password" onChange={(e) => setconfirmSignUpPassword(e.target.value)} />
                    <button onClick={handelSignUp}>SignUp</button>
                </div>}
            </div>
        </div>

    );
}
export default Login;