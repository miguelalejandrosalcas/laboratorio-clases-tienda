class Usuario {
    constructor (nombre, email, rol = "Cliente") {
        this.nombre = nombre;
        this.email = email;
        this.rol = rol;
        this.activo = true;
    }
    saludo() {
        return `
            Hola, mi nombre es ${this.nombre}, cumplo el rol de ${this.rol}
        `;
    }
    desactivar() {
        this.activo = false
        return `
            Ya no se encuentra activo
        `;
    }
    resumen() {
        return `
            Nombre: ${this.nombre}
            Email: ${this.email}
            Rol: ${this.rol}
            Cuenta activa: ${this.activo ? "Sí" : "No"}
        `;
    }
}

class UsuarioVIP extends Usuario{
    constructor(nombre, email, membresia, roll) {
        super(nombre, email, roll = "Cliente VIP");
        this.membresia = membresia;
    }
    saludo() {
        const saludoVIP = super.saludo();
        return saludoVIP
    }
    beneficios() {
        return `
            Beneficios por tener membresía
            - Membresía: ${this.membresia}
            - Atención preferencial 24/7.
            - Soporte Técnico.
            - Descuentos adicionales.
            - Servicio a domicilio.
        `;
    }
}

export { Usuario, UsuarioVIP}