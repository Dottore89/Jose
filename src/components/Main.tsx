import Form from "./Form";

export default function Main() {
  return (
    <div className="flex flex-col gap-8 my-8 px-8 py-12 bg-[#131313] rounded-2xl border border-[#2A2A2A] text-[#8A8A8A] max-w-4xl mx-auto">
      <div className="flex flex-col items-center gap-3 mb-8">
        <h1 className="font-[Cormorant_Garamond] text-5xl font-semibold text-[#F2F2F2]">
          Web oficial
        </h1>
        <h2 className="font-[Cormorant_Garamond] text-2xl text-[#C9A75A]">
          Jose Iborra
        </h2>
      </div>
      <div className="max-w-3xl mx-auto flex flex-col gap-8">
        <p className="leading-8 text-lg">
          Soy Jose Iborra y desde el año 2003 ayudo a miles de personas a
          recuperar su salud a través del movimiento.{" "}
        </p>
        <p className="leading-8 text-lg">
          Creo firmemente que el cuerpo es un mapa que nos guía hacia el
          equilibrio físico, mental y emocional.
        </p>
        <p className="leading-8 text-lg">
          Además, dirijo Laberinto de Emociones, un programa donde exploramos, a
          través de entrevistas, los caminos que nos llevan a conocernos mejor y
          vivir con más consciencia.
        </p>
        <p className="leading-8 text-lg">
          Si te interesa profundizar, en mi newsletter comparto reflexiones y
          experiencias personales (cosas que nunca he contado públicamente) de
          una forma íntima, honesta y cercana.
        </p>
        <p className="leading-8 text-lg">
          Es un espacio donde podrás descubrir nuevas herramientas para cuidar
          tu cuerpo, tu mente y tus emociones.
        </p>
        <p className="leading-8 text-lg">
          Únete y empieza tu propio viaje hacia la salud y el bienestar.
        </p>
      </div>
      <Form />
    </div>
  );
}
