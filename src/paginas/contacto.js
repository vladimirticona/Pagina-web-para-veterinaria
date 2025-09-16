function Contacto() {
  return (
    <div>
      <h2>Contacto</h2>
      <p>Teléfono: 999-999-999</p>
      <p>Email: contacto@patitasfelices.com</p>

      <form>
        <input type="text" placeholder="Nombre" />
        <input type="email" placeholder="Correo" />
        <textarea placeholder="Mensaje"></textarea>
        <button type="submit">Enviar</button>
      </form>
    </div>
  );
}

export default Contacto;