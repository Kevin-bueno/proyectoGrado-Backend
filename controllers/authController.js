const User = require('../shared/models/usuario');
const bcrypt = require('bcrypt');
const { generarToken } = require('../shared/utils/jwt');

const loggin = async (req, res) => {
    try {
        const { NombreUsuario, Contrasena } = req.body;

        if (!NombreUsuario || !Contrasena) {
            return res.status(400).json({
                message: 'Nombre de usuario y contraseña son requeridos',
                status: 'error'
            });
        }

        const usuario = await User.findOne({
            where: { NombreUsuario }
        });

        if (!usuario || !(await bcrypt.compare(Contrasena, usuario.Contrasena))) {
            console.log('este es la clave ', Contrasena);
            console.log('este es la clave hasheada ', usuario.Contrasena );

            return res.status(401).json({
                message: 'Credenciales inválidas',
                status: 'error'
            });
        }

        const Tokenwjt = generarToken({
            userId: usuario.id,
            version: "v1"
        });

        res.json({
            message: 'Login exitoso',
            status: 'success',
            token: Tokenwjt,
            timestamp: new Date().toISOString(),
            user: {
                id: usuario.id,
                username: usuario.NombreUsuario
            }
        });

    } catch (error) {
        console.error('Error en login:', error);
        res.status(500).json({
            error: 'Error en el login',
            status: 'error'
        });
    }
}
module.exports = {
    loggin
}