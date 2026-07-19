import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <div className="flex flex-col">
      <Link
        to="/"
        className="text-xl font-semibold text-center my-10 text-[#C9A75A] text-shadow-sm font-[Cormorant_Garamond]"
      >
        Jose Iborra
      </Link>
      <div className="text-s text-[#7D7D7D] text-shadow-lg/30 flex flex-col p-5 text-center gap-2 bg-[#0B0B0B]">
        <p className="mb-2">
          Copyright © {new Date().getFullYear()} Jose Iborra – todos los
          derechos reservados
        </p>
        <Link className="text-[#C9A75A]" to="/legal">
          Aviso legal
        </Link>
        <Link className="text-[#C9A75A]" to="/privacidad">
          Política de privacidad
        </Link>
      </div>
    </div>
  );
}
