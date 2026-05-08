const menu = ["espresso", "cappuccino", "latte", "americano"];


function recibirPedido(producto) {

  return new Promise((resolve, reject) => {

    setTimeout(() => {

      if (menu.includes(producto)) {
        resolve(`Pedido recibido: ${producto}`);

      } else {
        reject(`No tenemos ${producto} en el menú`);

      }

    }, 3000);
  });

}

function prepararCafe(mensajePrevio) {

  return new Promise((resolve, reject) => {
    setTimeout(() => {

      const falla = Math.random() < 0.2;
      if (falla) {
        reject("La máquina está rota, no se pudo preparar el café");

      } else {
        const producto = mensajePrevio.split(": ")[1];
        resolve(`☕ Café listo: ${producto}`);

      }
    }, 3000);
  });

}


async function procesarPedido(producto) {

  try {
    const resultado1 = await recibirPedido(producto);
    console.log(resultado1);

    const resultado2 = await prepararCafe(resultado1);

    console.log(`✅ Entregado: ${resultado2}`);

  } catch (error) {
    console.log(`❌ Error: ${error}`);

  }

}

procesarPedido("cappuccino");
