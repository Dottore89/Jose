import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

export default function Form() {
  const [email, setEmail] = useState("");
  const [accepted, setAccepted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const navigate = useNavigate();

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);

    if (!accepted) {
      alert("Debes aceptar la política de privacidad");
      return;
    }

    const normalizedEmail = email.trim().toLowerCase();

    if (!normalizedEmail) return;

    setLoading(true);

    try {
      const response = await fetch("/.netlify/functions/subscribe", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: normalizedEmail,
        }),
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(errorText);
      }

      setSuccess(true);
      setTimeout(() => navigate("/suscrito"), 1500);
      setEmail("");
      setAccepted(false);
    } catch (err) {
      console.error(err);
      setError("Ocurrió un error. Intenta de nuevo más tarde.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <form
        onSubmit={handleSubmit}
        className="flex flex-col items-center justify-center gap-6 mt-8"
      >
        <input
          required
          type="email"
          placeholder="TU EMAIL"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full max-w-xs placeholder:text-center placeholder:font-semibold focus:outline-none focus:border-2 focus:border-red-500 py-2 px-4 bg-[#0F0F0F] text-white border border-[#2A2A2A] placeholder-[#7B7B7B]"
        />

        <label className="cursor-pointer text-[#ffffff]">
          <input
            required
            type="checkbox"
            checked={accepted}
            onChange={(e) => setAccepted(e.target.checked)}
            className="mr-2 cursor-pointer checked:bg-red-500"
          />
          Acepto la{" "}
          <Link
            to="/privacidad"
            className="text-[#C9A75A] font-bold underline hover:text-red-600"
          >
            política de privacidad
          </Link>
        </label>

        <button
          disabled={loading || success}
          className={`
            w-full max-w-xs py-4 rounded-lg text-[#0B0B0B] font-semibold
            transition-all duration-500 ease-in-out cursor-pointer
            ${
              loading
                ? "bg-yellow-500 animate-pulse cursor-wait"
                : success
                  ? "bg-green-600 scale-105"
                  : "bg-[#C9A75A] hover:bg-[#D6B76C] active:scale-95"
            }
          `}
        >
          {loading ? "Enviando..." : success ? "Enviado ✅" : "VALE"}
        </button>

        {error && <p className="text-sm text-red-600 mt-2">{error}</p>}
      </form>

      <p className="text-xs my-6">
        Para cumplir con el RGPD (Reglamento General de Protección de Datos) y
        entender que tus datos están seguros, debes leer y aceptar la política
        de privacidad. Tus datos serán tratados por Brevo, proveedor de email
        marketing que utilizamos para gestionar las suscripciones y el envío de
        la newsletter. Brevo cumple con la normativa aplicable en materia de
        protección de datos.
      </p>
    </>
  );
}
