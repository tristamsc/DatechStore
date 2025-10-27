import React, { useState } from "react";
import * as Yup from "yup";
import logo from "../../assets/logo-datech.png";
import { useNavigate } from "react-router-dom";      

export const Login = () => {
const [activeTab, setActiveTab] = useState("login");
  const [values, setValues] = useState({ email: "", password: "", name: "" });
  const [errors, setErrors] = useState({});

   const navigate = useNavigate();  

  const loginSchema = Yup.object().shape({
    email: Yup.string().email("Correo inválido").required("Requerido"),
    password: Yup.string().min(6, "Mínimo 6 caracteres").required("Requerido"),
  });

  const registerSchema = Yup.object().shape({
    name: Yup.string().min(3, "Mínimo 3 caracteres").required("Requerido"),
    email: Yup.string().email("Correo inválido").required("Requerido"),
    password: Yup.string().min(6, "Mínimo 6 caracteres").required("Requerido"),
  });

  const handleChange = (e) => {
    setValues({ ...values, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const schema = activeTab === "login" ? loginSchema : registerSchema;
      await schema.validate(values, { abortEarly: false });
      setErrors({});

      if (activeTab === "register") {
        // Guardar usuario en localStorage
        localStorage.setItem(values.email, JSON.stringify(values));
        alert(" Registro exitoso. Ahora puedes iniciar sesión.");
      } else {
        // Verificar usuario
        const usuarioGuardado = localStorage.getItem(values.email);
        if (!usuarioGuardado) throw new Error("Usuario no encontrado");
        const usuarioData = JSON.parse(usuarioGuardado);

        if (usuarioData.password !== values.password)
          throw new Error("Contraseña incorrecta");

        alert(" Inicio de sesión exitoso");
        navigate("/home")
      }

      // Limpiar campos
      setValues({ email: "", password: "", name: "" });
    } catch (err) {
      if (err.inner) {
        const newErrors = {};
        err.inner.forEach((e) => (newErrors[e.path] = e.message));
        setErrors(newErrors);
      } else {
        alert(" " + err.message);
      }
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="logo-section">
          <img src={logo} alt="logo" className="logo-img" />
          <p className="subtitle">Tecnología que impulsa tu futuro</p>
        </div>

        <div className="tab-buttons">
          <button
            className={activeTab === "login" ? "active" : ""}
            onClick={() => setActiveTab("login")}
          >
            Iniciar Sesión
          </button>
          <button
            className={activeTab === "register" ? "active" : ""}
            onClick={() => setActiveTab("register")}
          >
            Registrarse
          </button>
        </div>

        <form onSubmit={handleSubmit} className="form">
          {activeTab === "register" && (
            <>
              <label>Nombre completo</label>
              <input
                type="text"
                name="name"
                value={values.name}
                onChange={handleChange}
                placeholder="Tu nombre"
              />
              {errors.name && <p className="error">{errors.name}</p>}
            </>
          )}

          <label>Correo electrónico</label>
          <input
            type="email"
            name="email"
            value={values.email}
            onChange={handleChange}
            placeholder="tu@email.com"
          />
          {errors.email && <p className="error">{errors.email}</p>}

          <label>Contraseña</label>
          <input
            type="password"
            name="password"
            value={values.password}
            onChange={handleChange}
            placeholder="••••••"
          />
          {errors.password && <p className="error">{errors.password}</p>}

          <button type="submit" className="login-btn">
            {activeTab === "login" ? "Iniciar Sesión" : "Registrarse"}
          </button>
        </form>
      </div>
    </div>
  );
}


