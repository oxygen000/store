import { useNavigate, useLocation } from 'react-router-dom';


function Login() {
  const navigate = useNavigate();
  const location = useLocation() as any;
  const from = location.state?.from?.pathname || '/dashboard';

  function handleLogin() {
    // بعد ما تستدعي API وتتحقق، خزّن التوكن
    localStorage.setItem('access_token', 'dummy');
    navigate(from, { replace: true });
  }

  return (
    <div>
      <h1>Login</h1>
      <button onClick={handleLogin}>Sign in</button>
    </div>
  );
}

export default Login