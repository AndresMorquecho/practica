const { PrismaClient } = require("@prisma/client"); // Importa el cliente de Prisma para interactuar con la base de datos
const prisma = new PrismaClient(); // Crea una instancia del cliente para ejecutar consultas

async function obtenerPorEmail(email) {
  return await prisma.usuario.findUnique({ where: { email } });
}

async function crearUsuario(newUser) {
  return await prisma.usuario.create({ data:  newUser  });
}



module.exports = {
  obtenerPorEmail,
  crearUsuario,
};
