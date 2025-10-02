import { useContext, useState } from 'react';
import assets from '../assets/assets';
import { AuthContext } from '../context/AuthContext';

const AuthPage = () => {
  const [currentState, setCurrentState] = useState('Sign Up');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [bio, setBio] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const { login } = useContext(AuthContext);

  const onSubmitHandler = (e) => {
    e.preventDefault();

    if (currentState === 'Sign Up' && !isSubmitted) {
      setIsSubmitted(true);
      return;
    }

    login(currentState === 'Sign Up' ? 'signup' : 'login', { fullName, email, password, bio });
  };

  return (
    <div className="h-screen bg-cover bg-center flex items-center justify-center gap-8 sm:justify-evenly max-sm:flex-col backdrop-blur-2xl">
      {/* _______________ LEFT _______________ */}
      <img src={assets.logo_big} alt="" className="w-[min(30vw, 250px)]" />

      {/* _______________ RIGHT _______________ */}
      <form
        onSubmit={onSubmitHandler}
        className="border-2 bg-white/8 text-white border-gray-500 p-6 flex flex-col gap-6 rounded-lg shadow-lg"
      >
        <h2 className="font-medium text-2xl flex justify-between items-center">
          {currentState}
          {isSubmitted && (
            <img
              onClick={() => setIsSubmitted(false)}
              src={assets.arrow_icon}
              alt="Back Arrow"
              className="w-5 cursor-pointer"
            />
          )}
        </h2>
        {currentState === 'Sign Up' && !isSubmitted && (
          <input
            onChange={(e) => setFullName(e.target.value)}
            value={fullName}
            type="text"
            className="p-2 border border-gray-500 rounded-md focus:outline-none"
            placeholder="Enter your Full Name"
            required
          />
        )}
        {!isSubmitted && (
          <>
            <input
              onChange={(e) => setEmail(e.target.value)}
              value={email}
              type="email"
              className="p-2 border border-gray-500 rounded-md focus:outline-none focus:ring-2 focus-within:ring-indigo-500"
              placeholder="Enter your  Email"
              required
            />
            <input
              onChange={(e) => setPassword(e.target.value)}
              value={password}
              type="password"
              className="p-2 border border-gray-500 rounded-md focus:outline-none focus:ring-2 focus-within:ring-indigo-500"
              placeholder="Enter your  Password"
              required
            />
          </>
        )}

        {currentState === 'Sign Up' && isSubmitted && (
          <textarea
            rows={4}
            onChange={(e) => setBio(e.target.value)}
            value={bio}
            placeholder="Write something about you..."
            className="p-2 border border-gray-500 rounded-md focus:outline-none focus-within:ring-2 focus:ring-indigo-500"
          ></textarea>
        )}

        <button
          type="submit"
          className="py-3 bg-gradient-to-r from-purple-400 to-violet-600 text-white rounded-md cursor-pointer"
        >
          {currentState === 'Sign Up' ? 'Create Account' : 'Login'}
        </button>

        <div className="flex items-current gap-2 text-sm text-gray-500">
          <input type="checkbox" />
          <p>By Clicking the button, you agree to our Terms and Conditions</p>
        </div>

        <div className="flex flex-col gap-2">
          {currentState === 'Sign Up' ? (
            <p className="text-sm text-gray-600">
              Already have an account?{' '}
              <span
                className="font-medium text-violet-500 cursor-pointer"
                onClick={() => {
                  setCurrentState('Login');
                  setIsSubmitted(false);
                }}
              >
                Login here
              </span>
            </p>
          ) : (
            <p className="text-sm text-gray-600">
              To create an account{' '}
              <span
                className="font-medium text-violet-500 cursor-pointer"
                onClick={() => {
                  setCurrentState('Sign Up');
                }}
              >
                Click here
              </span>
            </p>
          )}
        </div>
      </form>
    </div>
  );
};

export default AuthPage;
