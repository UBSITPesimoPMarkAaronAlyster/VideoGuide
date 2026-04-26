import { useState } from "react";

const Register:React.FC = () => {
    const [formData, setFormData] = useState({
        fullName: "",
        email: "",
        password: "",
        confirmPassword: "",
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>)=>{
        setFormData({
            ...formData,
            [e.target.name]: e.target.value, 
        });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (formData.password !== formData.confirmPassword){ 
            alert("Password does not match.");
            return;
        }

        try {
            const res = await fetch("http://localhost:5000/register", {
                method: "POST",
                headers:{
                    "Content-Type": "application/json", 
                },
                body: JSON.stringify({
                    fullName: formData.fullName,
                    email: formData.email,
                    password: formData.password,

                }),
            });

            const data = await res.json();
            alert(data.message);

            setFormData({
                fullName:"",
                email:"",
                password:"",
                confirmPassword:"",
            })
        }catch(error){
            console.error(error);
            alert("Error Registration");
        }
    }
    
    return(
        <form onSubmit={handleSubmit}>
            <input type="text" name = "fullName" placeholder="Full Name" value = {formData.fullName} onChange={handleChange}/>
            <input type="email" name ="email" placeholder="Email" value = {formData.email} onChange={handleChange}/>
            <input type="password" name="password" placeholder="Password" value = {formData.password} onChange={handleChange}/>
            <input type="password" name="confirmPassword" placeholder="Confirm Password" value = {formData.confirmPassword} onChange={handleChange}/>

            <button>
                Create Account
            </button>
        </form>
    );
}

export default Register;