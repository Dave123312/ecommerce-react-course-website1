import { createContext, useState, useContext } from 'react'

export const AuthContext = createContext(null) // this variable will hold the user data and authentication status, we will implement this later

export default function AuthProvider({ children }) {
    const [user, setUser] = useState(localStorage.getItem('currentUserEmail')
    ? { email: localStorage.getItem('currentUserEmail') }
    : null) // this state will hold the user data, we will implement this later

    function signUp(email, password) {
        const users = JSON.parse(localStorage.getItem('users')  || '[]');

        if (users.find(user => user.email === email)) {
            return {success: false, message: "Email already exists"};   
        }
        const newUser = { email, password };
        users.push(newUser);
        localStorage.setItem('users', JSON.stringify(users));
        localStorage.setItem('currentUserEmail', email);
        
        setUser({ email });


        return {success: true, message: "User registered successfully"};
    }

    function login(email, password){
        const users = JSON.parse(localStorage.getItem('users') || '[]');

        const user = users.find(user => user.email === email && user.password === password);

        if (!user) {
            return {success: false, message: "Invalid email or password"};
        }

        localStorage.setItem('currentUserEmail', email);
        setUser({ email });
        return {success: true, message: "Login successful"};
    }

    function logout(){
        localStorage.removeItem('currentUserEmail');
        setUser(null);
    }

    return(
        <AuthContext.Provider value={{ signUp, user, logout, login }}>
            {children}
        </AuthContext.Provider>
    )
}


export function useAuth() {
    const context = useContext(AuthContext);

    return context;
}