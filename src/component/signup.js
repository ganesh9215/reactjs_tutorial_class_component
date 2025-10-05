import React from "react";

class Signup extends React.Component {
  constructor(props) {
    super(props); // ✅ Always call super before using 'this'

    // ✅ Initialize component state
    this.state = {
      name: '',
      email: '',
      password: ''
    };
  }

  render() {
    const { name, email, password } = this.state;

    return (
      <div className='register'>
        <div className='input-container'>
          <input
            placeholder='Enter Name'
            type='text'
            className='input'
            name='name'
            value={name}
            onChange={(e) => this.setState({ name: e.target.value })}
          />
        </div>

        <div className='input-container'>
          <input
            placeholder='Enter Email'
            type='text'
            className='input'
            name='email'
            value={email}
            onChange={(e) => this.setState({ email: e.target.value })}
          />
        </div>

        <div className='input-container'>
          <input
            placeholder='Enter Password'
            type='password'
            className='input'
            name='password'
            value={password}
            onChange={(e) => this.setState({ password: e.target.value })}
          />
        </div>

        <div className='input-container'>
          <button
            onClick={() => console.log(this.state.name, this.state.email, this.state.password)}
            className='button'
          >
            Register
          </button>
        </div>
      </div>
    );
  }
}

export default Signup;
