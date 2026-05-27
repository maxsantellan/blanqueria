import React from 'react'
import style from './Footer.module.css'
import Empresa from './Empresa/Empresa';
import TarjetaContactoContainer from './TarjetaContacto/TarjetaContactoContainer';

function Footer() {
  return (
      <footer className={style.footer}>
        <TarjetaContactoContainer />
        <Empresa />
        <p>&copy; 2026 - Blanqueria Magí</p>
    </footer>
  );
}

export default Footer