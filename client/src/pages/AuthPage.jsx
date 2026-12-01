import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useLocation, useNavigate } from 'react-router-dom';
import AuthBrandShowcase from '../features/auth/AuthBrandShowcase';
import AuthFormPanel from '../features/auth/AuthFormPanel';
import {
  clearAuthError,
  loginUser,
  registerUser,
} from '../features/auth/authSlice';
import { addToast } from '../features/ui/uiSlice';

export default function AuthPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const { isAuthenticated, loading, error } = useSelector((state) => state.auth);
  const [mode, setMode] = useState('login');

  const redirectTo = location.state?.from?.pathname || '/';

  useEffect(() => {
    if (isAuthenticated) {
      navigate(redirectTo, { replace: true });
    }
  }, [isAuthenticated, navigate, redirectTo]);

  const handleModeChange = (nextMode) => {
    dispatch(clearAuthError());
    setMode(nextMode);
  };

  const handleSubmitAuth = async ({ mode: authMode, name, email, password }) => {
    const action =
      authMode === 'register'
        ? registerUser({ name, email, password })
        : loginUser({ email, password });

    const result = await dispatch(action);
    if (registerUser.fulfilled.match(result) || loginUser.fulfilled.match(result)) {
      dispatch(
        addToast({
          type: 'success',
          message:
            authMode === 'register'
              ? `Account created! Welcome, ${result.payload.name}.`
              : `Signed in as ${result.payload.email}`,
        })
      );
      navigate(redirectTo, { replace: true });
    } else {
      dispatch(
        addToast({
          type: 'error',
          message: result.payload || 'Authentication failed',
        })
      );
    }
  };

  return (
    <main className="min-h-screen w-full flex flex-col lg:flex-row bg-surface-container-lowest text-on-surface overflow-x-hidden">
      <AuthBrandShowcase />
      <AuthFormPanel
        mode={mode}
        onModeChange={handleModeChange}
        loading={loading}
        serverError={error}
        onSubmitAuth={handleSubmitAuth}
        onInfoToast={(message) => dispatch(addToast({ type: 'info', message }))}
      />
    </main>
  );
}
