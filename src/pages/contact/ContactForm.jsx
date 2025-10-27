import React from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import Footer from "../../components/Footer";
import { Header } from "../../components/Header";

const schema = yup.object().shape({
  nombre: yup.string().required("El nombre es obligatorio")
 .min(3, "El nombre debe tener mínimo 3 caracteres"),

  email: yup.string().email("Correo inválido").required("El correo es obligatorio")
 .max(25, 'El email debe tener máximo 25 caracteres'),

  asunto: yup.string().required("El asunto es obligatorio")
  .min(10, "El mensaje debe tener como mínimo 10 caracteres")
  .max(20, "El mensaje debe tener como máximo 20 caracteres"),

  mensaje: yup.string().required("El mensaje no puede estar vacío")
  .min(5, "El mensaje debe tener como mínimo 5 caracteres")
});

export const ContactForm = () => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitSuccessful },
  } = useForm({
    resolver: yupResolver(schema),
  });

  // Función al enviar el formulario
  const onSubmit = (data) => {
    console.log("Formulario enviado :", data);

    reset(); // limpiar el formulario
  };
  return (
    <>
    <Header/>
    <div className="contact-container">
      <h1>¿Tienes alguna pregunta?</h1>
      <p>Estamos aquí para ayudarte. Envíanos tu mensaje y te responderemos lo antes posible.</p>

      <form onSubmit={handleSubmit(onSubmit)} className="contact-form">
        <div className="form-row">
          <div className="form-group">
            <label>Nombre completo</label>
            <input type="text" placeholder="Tu nombre"{...register("nombre")} />
            <p className="error">{errors.nombre?.message}</p>
          </div>

          <div className="form-group">
            <label>Email</label>
            <input type="email" placeholder="tu@gmail.com" {...register("email")} />
            <p className="error">{errors.email?.message}</p>
          </div>
        </div>

        <div className="form-group">
          <label>Asunto</label>
          <input type="text" placeholder="¿En qué podemos ayudarte?"{...register("asunto")} />
          <p className="error">{errors.asunto?.message}</p>
        </div>

        <div className="form-group">
          <label>Mensaje</label>
          <textarea placeholder="Escribe tu mensaje aquí" {...register("mensaje")}></textarea>
          <p className="error">{errors.mensaje?.message}</p>
        </div>

        <button type="submit" className="btn-submit">Enviar mensaje</button>

        {isSubmitSuccessful && (
          <p className="success-msg">¡Tu mensaje fue enviado correctamente!</p>
        )}
      </form>
    </div>
    <Footer/>
    </>
  )
}


