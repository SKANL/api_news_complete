const { User } = require('../models/UserModel');
const { validationResult } = require('express-validator');
const jwt = require('jsonwebtoken');

const secret = process.env.JWT_SECRET || 'mi_llave_secreta';

const login = async (request, response) => {
    const errors = validationResult(request);
    if (!errors.isEmpty()) {
        return response.status(422).json({ errors: errors.mapped() });
    }

    try {
        const usuario = await User.findOne({
            where: {
                correo: request.body.correo,
                ['contraseña']: request.body.contraseña,
                activo: true
            },
            attributes: ['id', 'perfil_id', 'nombre', 'apellidos', 'nick', 'correo']
        });

        if (usuario) {
            const token = jwt.sign({ usuario }, secret, { expiresIn: '24h' });
            return response.status(201).json({ message: 'Login con éxito', token });
        }

        return response.status(401).json({ message: 'Sin autorización' });
    } catch (err) {
        console.error('Auth login error:', err);
        return response.status(500).send('Error al consultar el dato');
    }
};

const register = async (request, response) => {
    const errors = validationResult(request);
    if (!errors.isEmpty()) {
        return response.status(422).json({ errors: errors.mapped() });
    }
    try {
        // assign profile id 2 for contributors
        request.body.perfil_id = 2;
        request.body.activo = true;

        const newUser = await User.create(request.body);
        return response.status(201).json(newUser);
    } catch (err) {
        console.error('Auth register error:', err);
        return response.status(500).send('Error al crear');
    }
};

module.exports = { login, register };
