import { useRef, useState } from "react"

export default function Login() {
  const userRef = useRef()
  const passRef = useRef()
  const [auth, setAuth] = useState(null)
  console.log(auth)
  const handleLogin = (e) => {
    e.preventDefault()
    const user = {
      userName: userRef.current.value,
      userPass: passRef.current.value
    }
    setAuth(user)
  }
  return (
    <>
      <div className="container">
        <div className="row justify-content-center my-5">
          <div className="col-12 col-lg-8">
            <form action="" className="border border-primary p-4 rounded" onSubmit={handleLogin}>
              <label htmlFor="userName">User Name:</label>
              <input type="text" placeholder="userName" id="userName"
                className="form-control" ref={userRef} name="userName" />
              <label htmlFor="password" className="mt-3">Password:</label>
              <input type="password" placeholder="password" id="password"
                className="form-control" ref={passRef} name="userPassword" />
              <button className="btn btn-primary mt-3">Sign In</button>
            </form>
          </div>
        </div>
      </div>
    </>
  )
}
