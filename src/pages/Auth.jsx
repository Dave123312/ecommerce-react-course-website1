import { useState } from "react"
import { useForm } from "react-hook-form";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext.jsx";
import { useNavigate } from "react-router-dom";

export default function Auth() {
    const [mode, setMode] = useState("signup"); // this state will toggle between signup and login modes
    const[error, setError] = useState(null); // this state will hold any error messages from the authentication process
    const { signUp, user, logout, login } = useContext(AuthContext);
    const navigate = useNavigate();
    const { register,
            handleSubmit, 
            formState: { errors },
            } = useForm();

            function onSubmit(data){
                setError(null); // reset error state before attempting authentication
                let result;
                if(mode === "signup"){
                result = signUp(data.email, data.password);
                } else {
                result = login(data.email, data.password);
                }

                if (result.success) {
                    navigate("/"); // redirect to home page on successful authentication
                } else {
                    setError(result.message);
                }
            }
    return(
        <div className="page">
            <div className="container">
                <div className="auth-container">
                    {user && <p className="success-message">Welcome, {user.email}!</p>}
                    <button onClick={() => logout()}>
                        Logout
                    </button>
                    <h1 className="page-title">
                        {mode === "signup" ? "Sign Up" : "Login"}
                    </h1>
                    <form className="auth-form" action="" onSubmit={handleSubmit(onSubmit)}>

                    {error && <div className="error-message">{error}</div>}
                        <div className="form-group">
                            <label className="form-label" htmlFor="email">Email</label>
                            <input 
                            className="form-input" 
                            type="email" 
                            id="email" 
                            {...register('email', {required: "Email is required", })}/>
                            {errors.email && <span className="form-error">{errors.email.message}</span>}
                        </div>
                         <div className="form-group">
                            <label className="form-label" htmlFor="password">Password</label>
                            <input
                             className="form-input" 
                             type="password" 
                             id="password" 
                             {...register('password', {required: "Password is required",
                            minLength: {value: 6, message: "Password must be at least 6 characters",},
                            maxLength: {value: 12, message: "Password must be less than 12 characters",},
                            })} />
                            {errors.password && <span className="form-error">{errors.password.message}</span>}
                        </div>

                        <button className="btn btn-primary btn-large" type="submit">{mode === "signup" ? "Sign Up" : "Login"}</button>
                    </form>
                        <div className="switch">
                            {mode === "signup" ? (
                                <p>
                                    Already have an account? {" "}<span className="auth-link" onClick={() => setMode("login")}>Login</span>
                                </p>
                            ) : (
                                <p>
                                    Don't have an account? {" "}<span className="auth-link" onClick={() => setMode("signup")}>Sign Up</span>
                                </p>
                            )}
                        </div>
                </div>
            </div>
        </div>
    )
}