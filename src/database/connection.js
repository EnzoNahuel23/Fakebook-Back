const mongoose = require("mongoose");
const config = require("../config/env");

async function seedDatabase() {
  const User = require("./models/User");
  const Tag = require("./models/Tag");
  const Post = require("./models/Post");
  const Comment = require("./models/Comentario");

  const existingUsers = await User.countDocuments();
  if (existingUsers > 0) {
    console.log("Base de datos ya contiene datos, se omite el seed");
    return;
  }

  const usersData = [
    "pixelhunter", "codewizard", "neonbyte", "bugslayer", "devnoob",
    "matrixghost", "cloudrunner", "debuggingking", "syntheticmind", "bytefury"
  ];

  const tagsData = ["programación", "fútbol", "memes", "comida", "estudio", "argentina", "tecnología", "vida"];

  const postsData = [
    { description: "Ni en pedo termino este tp, estoy al horno 🥴", images: ["https://i.kym-cdn.com/entries/icons/original/000/017/354/risitas.jpg"] },
    { description: "Che, viste el partido anoche? Una locura", images: ["https://i.kym-cdn.com/photos/images/original/001/293/182/067.jpg"] },
    { description: "La concha de la lora, se me borró todo el código", images: ["https://i.kym-cdn.com/entries/icons/original/000/043/017/E9BF98CD-783C-46F9-837E-5501015E9EB2.jpeg"] },
    { description: "Qué hacés, viejo? Hace rato no te veo", images: ["https://i.kym-cdn.com/photos/images/original/000/146/961/8707228.jpg"] },
    { description: "Tomátelo rey, este mate es un viaje de ida", images: ["https://i.kym-cdn.com/entries/icons/original/000/036/131/Screen_Shot_2020-12-29_at_2.26.11_PM.png"] },
    { description: "Se viene el chori, loco, no te lo pierdas", images: ["https://i.kym-cdn.com/entries/icons/original/000/023/834/Skorpion.png"] },
    { description: "Vos sabés cómo te amo, Argentina carajo", images: ["https://i.kym-cdn.com/entries/icons/original/000/015/976/homer-simpson-bush-gif.gif"] },
    { description: "No entendí una goma pero me reí igual", images: ["https://i.kym-cdn.com/entries/icons/original/000/033/381/dancing_coffin.jpg"] },
    { description: "Mirá vos, che, qué cosa linda", images: ["https://i.kym-cdn.com/entries/icons/original/000/000/043/dg1.jpg"] },
    { description: "Dale like si lloraste con el Mundial", images: ["https://i.kym-cdn.com/entries/icons/original/000/018/012/this_is_fine.jpeg"] },
    { description: "Boludo, me olvidé la billetera en casa", images: ["https://i.kym-cdn.com/entries/icons/original/000/023/732/damngina.jpg"] },
    { description: "La puta madre, se cortó la luz otra vez", images: ["https://i.kym-cdn.com/entries/icons/original/000/013/564/doge.jpg"] },
    { description: "Estoy al horno con este parcial, no estudié nada", images: ["https://i.kym-cdn.com/entries/icons/original/000/000/091/TrollFace.jpg"] },
    { description: "Vamos Argentina carajo! Todas jodidas", images: ["https://i.kym-cdn.com/entries/icons/original/000/004/856/ScumbagSteve.jpg"] },
    { description: "Ni ahí con esa movida, prefiero el asado", images: ["https://i.kym-cdn.com/entries/icons/original/000/009/515/BadLuckBryan.jpg"] },
    { description: "Qué quilombo, hermano, no da", images: ["https://i.kym-cdn.com/entries/icons/original/000/000/745/success.jpg"] },
    { description: "De una, dale, vamos para adelante", images: ["https://i.kym-cdn.com/entries/icons/original/000/003/619/ForeverAlone.jpg"] },
    { description: "No da, flaco, re cualquiera", images: ["https://i.kym-cdn.com/entries/icons/original/000/004/006/YUNO.jpg"] },
    { description: "Zarpado en palta el precio de la carne", images: ["https://i.kym-cdn.com/entries/icons/original/000/003/193/teddy-bear-poker-face.jpg"] },
    { description: "Está todo recontra mil verificado", images: ["https://i.kym-cdn.com/entries/icons/original/000/000/063/Rage.jpg"] }
  ];

  const commentsData = [
    "jajaja tal cual, este país es un re quilombo",
    "la concha de la lora, no puedo creerlo",
    "qué haces viejo, tanto tiempo",
    "tomátelo rey, te lo re contra merecés",
    "no entendí una goma pero me reí como enano",
    "dale like si lloraste, no te hagás el duro",
    "boludo, es posta esto?",
    "la puta madre, me hiciste el día",
    "estoy al horno con este país de mierda",
    "vamos Argentina carajo, la concha de su madre",
    "qué quilombo hermano, no da",
    "de una, dale, mandate",
    "no da flaco, re cualquiera la situación",
    "zarpado en palta loco, no tiene precio",
    "recontra mil veces esto, me pasa siempre",
    "ni en pedo hago eso, estoy re podrido",
    "mirá vos che, qué cosa de locos",
    "se viene el estallido, agarrate",
    "vos sabés cómo te banco hermano",
    "una locura total, no hay manera de explicarlo"
  ];

  const users = await User.insertMany(usersData.map(n => ({ nickName: n })));
  const tags = await Tag.insertMany(tagsData.map(d => ({ description: d })));

  for (let i = 0; i < users.length; i++) {
    const following = users.filter((_, j) => j !== i).sort(() => 0.5 - Math.random()).slice(0, 3);
    users[i].following = following.map(u => u._id);
    for (const f of following) f.followers.push(users[i]._id);
    await users[i].save();
    for (const f of following) await f.save();
  }

  await Promise.all(postsData.map((p, i) =>
    Post.create({
      description: p.description,
      images: p.images,
      user: users[i % users.length]._id,
      tags: [tags[i % tags.length]._id, tags[(i + 1) % tags.length]._id]
    })
  ));

  const posts = await Post.find();
  await Promise.all(commentsData.map((text, i) =>
    Comment.create({ text, post: posts[i % posts.length]._id, user: users[i % users.length]._id, fechaPublicacion: new Date() })
  ));

  console.log("Base de datos inicializada con datos de prueba");
}

async function connectDatabase() {
  let uri = config.mongoUri;

  try {
    await mongoose.connect(uri);
    console.log("MongoDB conectado en:", uri);
  } catch {
    console.warn("MongoDB no disponible en", uri);
    console.log("Iniciando MongoDB en memoria...");
    const { MongoMemoryServer } = require("mongodb-memory-server");
    const mongod = await MongoMemoryServer.create({
      instance: { dbName: "redantisocial" },
    });
    uri = mongod.getUri();
    await mongoose.connect(uri);
    console.log("MongoDB en memoria conectado en:", uri);
  }

  await seedDatabase();
}

module.exports = connectDatabase;
