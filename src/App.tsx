import React, { useState } from "react";

export default function App() {
  const [nombre, setNombre] = useState("");
  const [email, setEmail] = useState("");
  const [mensaje, setMensaje] = useState("");
  const [alerta, setAlerta] = useState<string>("");

  const validarEmail = (correo: string) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(correo);
  };

  const manejarEnvio = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const soloLetras = /^[A-Za-zÁÉÍÓÚáéíóúÑñ ]+$/;

    if (!nombre.trim()) return setAlerta("El nombre no puede estar vacio");
    if (!soloLetras.test(nombre))
      return setAlerta("El nombre solo puede contener letras y espacios");
    if (!validarEmail(email)) return setAlerta("El correo no es valido");
    if (!mensaje.trim()) return setAlerta("El mensaje no puede estar vacio");

    setAlerta("Gracias por tu mensaje!");
    setNombre("");
    setEmail("");
    setMensaje("");

    setTimeout(() => setAlerta(""), 4000);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-r from-purple-400 via-pink-300 to-indigo-400 p-6">
      <form
        onSubmit={manejarEnvio}
        className="bg-white p-10 rounded-3xl shadow-2xl w-full max-w-lg space-y-6 border border-gray-200"
        noValidate
      >
        <h1 className="text-3xl font-extrabold text-center text-gray-800 mb-4">
          Mandale un mensaje a Carlos
        </h1>

        {alerta && (
          <div className="p-3 text-center rounded-md bg-blue-100 text-blue-700 font-medium animate-pulse">
            {alerta}
          </div>
        )}

        <div>
          <label className="font-semibold text-gray-700 mb-1 block">Nombre</label>
          <input
            type="text"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            placeholder="Ej. Carlos Diaz"
            className="w-full border border-gray-300 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-purple-400 transition"
          />
        </div>

        <div>
          <label className="font-semibold text-gray-700 mb-1 block">Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="ejemplo@dominio.com"
            className="w-full border border-gray-300 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-purple-400 transition"
          />
        </div>

        <div>
          <label className="font-semibold text-gray-700 mb-1 block">Mensaje</label>
          <textarea
            value={mensaje}
            onChange={(e) => setMensaje(e.target.value)}
            placeholder="Escribe tu mensaje aqui!"
            className="w-full border border-gray-300 rounded-xl p-3 h-32 resize-none focus:outline-none focus:ring-2 focus:ring-purple-400 transition"
          />
        </div>

        <button
          type="submit"
          className="w-full bg-purple-500 hover:bg-purple-600 text-white py-3 rounded-xl font-bold text-lg shadow-md hover:shadow-lg transition-all"
        >
          Enviar Mensaje
        </button>
      </form>
    </div>
  );
}
