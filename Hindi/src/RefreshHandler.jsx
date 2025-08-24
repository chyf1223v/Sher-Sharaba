import React, { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

const RefreshHandler = ({ setIsAuth }) => {
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      setIsAuth(true);

      if (location.pathname === "/login2" || location.pathname === "/login") {
        navigate("/admin450", { replace: true });
      }
    } else {
      setIsAuth(false);
    }
  }, [location.pathname, setIsAuth, navigate]);

  return null;
};

export default RefreshHandler;
