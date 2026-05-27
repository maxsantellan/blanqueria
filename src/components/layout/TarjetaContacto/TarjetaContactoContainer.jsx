import TarjetaContacto from "./TarjetaContacto";
import styles from "./TarjetaContacto.module.css";

export function TarjetaContactoContainer() {    
    const contactos = [ { id: 1, nombre: "Contacto 1", imagen: "", telefono: "0000-0001" },
                        { id: 2, nombre: "Contacto 2", imagen: "", telefono: "0000-0002" },
                        { id: 3, nombre: "Contacto 3", imagen: "", telefono: "0000-0003" },
                      ];
  
    return (
    <div className={styles.grid}>
        {
            contactos.map((contacto) => (
                <TarjetaContacto key={contacto.id} {...contacto}   />     
            )) 
        }
    </div>
);

}

export default TarjetaContactoContainer;