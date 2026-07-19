export default function Suscrito() {
  return (
    <div className="mx-4 tracking-wide flex flex-col text-center items-center px-6">
      <h2 className="mt-6 text-[#c9a75a] text-xl font-semibold text-left font-[Cormorant_Garamond]">
        Jose Iborra
      </h2>
      <h1 className="text-lg font-bold mt-12 text-white">
        TODAVÍA <span className="text-red-500">NO</span> ESTÁS SUSCRITO EN LA
        LISTA
      </h1>
      <p className="mt-2 text-white">
        Lo único que debes hacer es responder al correo que recibirás en los
        próximos minutos, con un "SI" o un "OK".
      </p>
      <p className="my-6 text-white">
        <b>Puede que esté en spam o en la bandeja de notificaciones</b>, en ese
        caso añade la dirección newsletter@joseiborra.com a tus lista de
        contactos.{" "}
      </p>
      <p className="my-2 underline font-bold text-red-500">MUY IMPORTANTE</p>
      <p className="my-4 text-white">
        Una vez confirmes tu suscripción podrás recibir mi newsletter.
      </p>
    </div>
  );
}
