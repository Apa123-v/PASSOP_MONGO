import React from 'react'
import { useRef } from 'react'
import { useState } from 'react'
import { useEffect } from 'react'
import { v4 as uuidv4 } from 'uuid';
import 'react-toastify/dist/ReactToastify.css';
import { ToastContainer, toast } from 'react-toastify';

const Manager = () => {

    const ref = useRef()
    const passwordInputRef = useRef()

    const [passwordArray, setpasswordArray] = useState([])

    const getPasswords = async () => {
        let req = await fetch("http://localhost:3000/")
        let passwords = await req.json()

        setpasswordArray(passwords)
        console.log(passwords)


    }

    useEffect(() => {
        getPasswords()

    }, [])


    const showPassword = () => {
        alert("Showing Password")
        if (!ref.current || !passwordInputRef.current) return
        const src = (ref.current.getAttribute && ref.current.getAttribute('src')) || ref.current.src || ''

        if (src.endsWith('/eye.svg') || src.endsWith('eye.svg')) {
            ref.current.src = '/see.svg'
            passwordInputRef.current.type = 'text'
        } else {
            ref.current.src = '/eye.svg'
            passwordInputRef.current.type = 'password'
        }
    }

    const savePassword = async () => {
        // Validation: ensure all fields are filled
        if (!form.site || !form.username || !form.password) {
            toast('⚠️ Please fill all fields', {
                position: "top-right",
                autoClose: 2000,
                theme: "light"
            })
            return
        }

        // Prevent duplicate submissions
        if (isSaving) return
        setIsSaving(true)

        try {
            const newId = uuidv4()
            const passwordData = { ...form, id: newId }
            
            let res = await fetch("http://localhost:3000/", {method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify(passwordData)})
            
            if (!res.ok) {
                throw new Error(`Failed to save password: ${res.statusText}`)
            }
            
            // Only update state after successful backend save
            const newArray = [...passwordArray, passwordData]
            setpasswordArray(newArray)
            
            // Clear form after successful save
            setform({ site: "", username: "", password: "" })
            
            toast('🦄 Password Saved', {
                position: "top-right",
                autoClose: 2000,
                hideProgressBar: false,
                closeOnClick: false,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
                theme: "light"
            });
        } catch (error) {
            console.error('Error saving password:', error)
            toast('❌ Failed to save password', {
                position: "top-right",
                autoClose: 2000,
                theme: "light"
            })
        } finally {
            setIsSaving(false)
        }
        toast('🦄 Password Saved', {
            position: "top-right",
            autoClose: 2000,
            hideProgressBar: false,
            closeOnClick: false,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "light"
        });
    }

    const deletePassword = async (id) => {
        try {
            let res = await fetch("http://localhost:3000/", {method: 'DELETE', headers: {'Content-Type': 'application/json'}, body: JSON.stringify({id: id})})
            
            if (!res.ok) {
                throw new Error(`Failed to delete password: ${res.statusText}`)
            }
            
            setpasswordArray(passwordArray.filter(item => item.id !== id))
        } catch (error) {
            console.error('Error deleting password:', error)
            setpasswordArray([...passwordArray])
            toast('❌ Failed to delete password', {
                position: "top-right",
                autoClose: 2000,
                theme: "light"
            })
            return
        }
        
        toast('🦄 Password Deleted', {
            position: "top-right",
            autoClose: 2000,
            hideProgressBar: false,
            closeOnClick: false,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "light"
        });
    }


    const editPassword = (id) => {
        console.log("Editing password with id ", id)
        setform({...passwordArray.filter(i => i.id === id)[0], id:id})
        setpasswordArray(passwordArray.filter(item => item.id !== id))


    }


    const handleChange = (e) => {
        setform({ ...form, [e.target.name]: e.target.value })
    }

    const copyText = (text) => {
        toast('🦄 Copied to Clipboard', {
            position: "top-right",
            autoClose: 2000,
            hideProgressBar: false,
            closeOnClick: false,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "light"
        });

        navigator.clipboard.writeText(text);
    }

    const [form, setform] = useState({ site: "", username: "", password: "" })
    const [isSaving, setIsSaving] = useState(false)

    return (

        <>
            <ToastContainer
                position="top-right"
                autoClose={5000}
                hideProgressBar={false}
                newestOnTop={false}
                closeOnClick={false}
                rtl={false}
                pauseOnFocusLoss
                draggable
                pauseOnHover
                theme="light"

            />

            <div className=" container w-200 m-auto p-15 bg-green-50 rounded-md shadow-lg">
                <div className='font-bold text-2xl flex justify-center '>
                    <span className='text-green-500'>&lt;</span>
                    <span>Pass</span>
                    <span className='text-green-500'>MAN/</span>
                    <span className='text-green-500'>&gt;</span>
                </div>
                <p className='text-green-700 flex justify-center' >Your Personal Password Manager</p>


                <div className="flex flex-col p-4  items-center gap-4 w-full" >
                    <input name="site" onChange={handleChange} value={form.site} placeholder="website URL" type="text" className="bg-white w-full rounded-full border border-green-400 px-5 py-1" />
                    <div className="flex gap-2 w-full" >
                        <input name="username" value={form.username} placeholder="Enter Username" id="username" onChange={handleChange} type="text" className="bg-white rounded-full border border-green-400 w-full px-5" />
                        <div className="relative">
                            <input ref={passwordInputRef} name="password" value={form.password} id="password" onChange={handleChange} placeholder="Enter Password" type="password" className="bg-white rounded-full border border-green-400 w-full px-5 " />
                            <span className="absolute right-2 top-1"><img ref={ref} src="/eye.svg" onClick={showPassword} className="w-5 cursor-pointer" alt="toggle visibility" /></span>
                        </div>

                    </div>
                    <button onClick={savePassword} disabled={isSaving} className="font-bold cursor-pointer w-fit bg-green-500 px-8 py-2 border-1 border-green-900 rounded-full  hover:bg-green-400 disabled:opacity-50 disabled:cursor-not-allowed" >

                        {isSaving ? '⏳ Saving...' : '🛠 Save Password'}
                    </button>
                    <div></div>

                </div>
                <div className="passwords">
                    <h1 className='font-bold text-2xl p-4'>Your Passwords:</h1>
                    {passwordArray.length === 0 && <div>No Passwords to display</div>}
                    {passwordArray.length != 0 && <table className="table-auto w-full overflow-hidden rounded-md ">
                        <thead className="bg-green-800 text-white ">
                            <tr>
                                <th className='py-2 w-1/4'>Site</th>
                                <th className='py-2 w-1/4'>Username</th>
                                <th className='py-2 w-1/4'>Password</th>
                                <th className='py-2 w-1/4'>Actions</th>
                            </tr>
                        </thead>
                        <tbody className="bg-green-100 flex-col w-full">
                            {passwordArray.map((item, index) => {
                                return <tr key={index}>
                                    <td className="p-2 border border-white text-center  flex-col gap-2 justify-between place-items-end w-1/4 "><a href={item.site} target="_blank">{item.site}</a>
                                        <div><img src="copy-svgrepo-com (1).svg" className='w-5 cursor-pointer flex justify-center items-center' onClick={() => { copyText(item.site) }}></img></div>
                                    </td>
                                    <td className="p-2 border border-white  text-center flex-col gap-2 justify-between place-items-end w-1/4">{item.username}
                                        <div onClick={() => { copyText(item.username) }}><img src="copy-svgrepo-com (1).svg" className='w-5 cursor-pointer '></img></div>
                                    </td>
                                    <td className="p-2 border border-white  text-center flex-col justify-between place-items-end w-1/4">{item.password}
                                        <div><img src="copy-svgrepo-com (1).svg" className='w-5 cursor-pointer ' onClick={() => { copyText(item.password) }}></img></div>
                                    </td>
                                    <td className="p-3 border border-white  text-center flex  gap-7 justify-center ">
                                        <span>
                                            <img src="edit.svg" className='w-6 cursor-pointer' onClick={() => (editPassword(item.id))}></img>Edit
                                        </span>
                                        <span> <img src="delete.svg" className='w-6 cursor-pointer' onClick={() => (deletePassword(item.id))}></img>
                                            Delete
                                        </span>

                                    </td>
                                </tr>
                            })}
                        </tbody>
                    </table>}
                </div>
            </div></>
    )
}
export default Manager