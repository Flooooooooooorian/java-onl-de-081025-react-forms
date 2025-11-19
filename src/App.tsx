import './App.css'
import {type ChangeEvent, type FormEvent, useState} from "react";

type LoginData = {
    username: string,
    password: string
}

function App() {
    const [loginData, setLoginData] = useState<LoginData>({username: '', password: ''});

    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        console.log(loginData)
        //setLoginData({username: '', password: ''})
        //http request to save data to backend
    }

    const handleChange = (event: ChangeEvent<HTMLInputElement>) => {

        const newData = {...loginData, [event.target.name]: event.target.value}

        setLoginData(newData)
        //setLoginData({...loginData, [event.target.name]: event.target.value})
    }

    return (
        <>
            <form onSubmit={handleSubmit}>
                <label>
                    Username:
                    <input value={loginData.username}
                           name={"username"}
                           type={"text"}
                           onChange={handleChange}/>
                </label>
                <label>
                    Password:
                    <input value={loginData.password}
                           type="password"
                           name="password"
                           onChange={handleChange}/>
                </label>
                <button type="submit">Login</button>
            </form>
        </>
    )
}

export default App
