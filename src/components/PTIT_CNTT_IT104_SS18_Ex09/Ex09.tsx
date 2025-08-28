import React, { useState } from 'react'


export default function Exercise09() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [errorEmail, setErrorEmail] = useState(false);
    const [errorPassword, setErrorPassword] = useState(false);

    const handleSubmit=(e:React.FormEvent<HTMLFormElement>)=>{
        e.preventDefault();

        let check = true;

        if(!email.endsWith("@gmail.com")){
            setErrorEmail(true);
            setErrorPassword(false);
            check=false
        }else{
            setErrorEmail(false);
        }

        if (check && password.length < 6) {
            setErrorPassword(true);
            check = false;
        } else {
            setErrorPassword(false);
        }

        if (check) {
            alert("Đăng nhập thành công");
        }
    }

    const handleChange=(e:React.ChangeEvent<HTMLInputElement>)=>{
        const { name, value } = e.target;
        setErrorEmail(false);
        setErrorPassword(false);

        if (name === "email") {
            setEmail(value);
        } else if (name === "password") {
            setPassword(value);
        }
    }
    return (
        <div>
            <h1>Đăng nhập</h1>
            <form action="" onSubmit={handleSubmit}>
                <label htmlFor="">Username</label><br />
                <input type="text" name="email" onChange={handleChange}/>
                <p style={{color:"red", display: errorEmail ? "block" : "none"}}>Email không đúng định dạng</p>
                <br />
                <label htmlFor="">Password</label><br />
                <input type="password" name="password" onChange={handleChange} />
                <p style={{color:"red", display: errorPassword ? "block" : "none"}}>Độ dài mật khẩu phải lớn hơn hoặc bằng 6</p>
                <br />
                <input type="checkbox" name="" id="" />Remember me
                <br />
                <button>Login</button>
            </form>
        </div>
    )
}