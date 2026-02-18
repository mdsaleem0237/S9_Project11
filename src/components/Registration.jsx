import React, { useState } from 'react'

const Registration = () => {

  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [repassword, setRepassword] = useState("")
  const [email, setEmail] = useState("")
  const [isDisabled, setIsDisabled] = useState(true)

  const btnsubmitClick = () => {
    alert("Submitted your data")
  }

  const btnresetClick = () => {
    setUsername("")
    setPassword("")
    setRepassword("")
    setEmail("")
    setIsDisabled(true)
    alert("Data reseted")
  }

  // 🔥 Combined Validation Method
  const method = (user, pass, repass) => {
    if (user.length >= 8 && pass !== "" && pass === repass) {
      setIsDisabled(false)
    } else {
      setIsDisabled(true)
    }
  }

  return (
    <div>

      <table border="2">
        <tbody>

          <tr>
            <td><h5>Registration</h5></td>
          </tr>

          {/* Username */}
          <tr>
            <td>
              <input
                type="text"
                placeholder="Enter the username"
                value={username}
                onChange={(e) => {
                  const value = e.target.value
                  setUsername(value)
                  method(value, password, repassword)
                }}
              />
            </td>
          </tr>

          {/* Password */}
          <tr>
            <td>
              <input
                type="password"
                placeholder="Enter the password"
                value={password}
                onChange={(e) => {
                  const value = e.target.value
                  setPassword(value)
                  method(username, value, repassword)
                }}
              />
            </td>
          </tr>

          {/* Re-enter Password */}
          <tr>
            <td>
              <input
                type="password"
                placeholder="Re-enter the password"
                value={repassword}
                onChange={(e) => {
                  const value = e.target.value
                  setRepassword(value)
                  method(username, password, value)
                }}
              />
            </td>
          </tr>

          {/* Email */}
          <tr>
            <td>
              <input
                type="email"
                placeholder="Enter the mail id"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </td>
          </tr>

          {/* Username Printed */}
          <tr>
            <td>
              {username}
            </td>
          </tr>

          {/* Buttons */}
          <tr>
            <td>
              <button disabled={isDisabled} onClick={btnsubmitClick}>
                Submit
              </button>
              &nbsp;
              <button onClick={btnresetClick}>Reset</button>
            </td>
          </tr>

        </tbody>
      </table>

    </div>
  )
}

export default Registration