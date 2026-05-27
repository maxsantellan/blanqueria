import { TarjetaProductoList } from "./TarjetaProductoList";
import { useEffect, useState } from 'React';

export function TarjetaProductoContainer() {    
  const [productos, setProductos] = useState([]);

  useEffect(() => {
    fetch('productos.json')
      .then((respuesta) => respuesta.json())
      .then((datos) => setProductos(datos))
      .catch((error) => console.error('Error:', error));
    }, []);

    return (
        <TarjetaProductoList productos={productos}/>
    );

}

export default TarjetaProductoContainer;