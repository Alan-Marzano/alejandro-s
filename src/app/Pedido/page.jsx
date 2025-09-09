import Link from "next/link";

const Pedido = () => {
    return (
        <div className="container-fluid-7 pedidos">

            <p className="pedido-p">Tu lugar ideal para compartir</p>
            
            <Link className="btn btn-outline-light btn-lg pedido-aquí" href="/Reservas">Hacé tu reserva aqui</Link>

        </div>
    );
}

export default Pedido; 