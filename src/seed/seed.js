const mongoose = require("mongoose");
const Owner = require("../models/Owner");
const Pet = require("../models/Pet");
const Appointment = require("../models/Appointment");

const MONGODB_URI = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/pawcare";

const owners = [
  { name: "Budi Santoso", phone: "081234567890", email: "budi@example.com", address: "Jl. Melati No. 1, Jakarta" },
  { name: "Siti Rahayu", phone: "081234567891", email: "siti@example.com", address: "Jl. Anggrek No. 2, Bandung" },
  { name: "Ahmad Hidayat", phone: "081234567892", email: "ahmad@example.com", address: "Jl. Mawar No. 3, Surabaya" },
  { name: "Dewi Lestari", phone: "081234567893", email: "dewi@example.com", address: "Jl. Melati No. 4, Yogyakarta" },
  { name: "Joko Widodo", phone: "081234567894", email: "joko@example.com", address: "Jl. Anggrek No. 5, Semarang" },
];

const speciesList = ["kucing", "anjing", "kelinci", "burung", "lainnya"];
const genderList = ["jantan", "betina"];

const petsData = [
  { name: "Milo", species: "kucing", breed: "Domestic Shorthair", age: 2, gender: "jantan" },
  { name: "Bella", species: "anjing", breed: "Golden Retriever", age: 3, gender: "betina" },
  { name: "Snowball", species: "kelinci", breed: "Holland Lop", age: 1, gender: "betina" },
  { name: "Kiwi", species: "burung", breed: "Burung Lovebird", age: 1, gender: "jantan" },
  { name: "Luna", species: "kucing", breed: "Persia", age: 4, gender: "betina" },
  { name: "Rocky", species: "anjing", breed: "Bulldog", age: 5, gender: "jantan" },
  { name: "Coco", species: "kelinci", breed: "Lionhead", age: 2, gender: "betina" },
  { name: "Tweety", species: "burung", breed: "Kakak Tua", age: 3, gender: "jantan" },
  { name: "Simba", species: "kucing", breed: "Maine Coon", age: 2, gender: "jantan" },
  { name: "Max", species: "anjing", breed: "Beagle", age: 3, gender: "jantan" },
];

const statuses = ["scheduled", "completed", "cancelled"];
const doctors = ["drh. Ani S.", "drh. Budi R.", "drh. Citra L."];

const run = async () => {
  await mongoose.connect(MONGODB_URI);
  await Promise.all([Owner.deleteMany(), Pet.deleteMany(), Appointment.deleteMany()]);

  const insertedOwners = [];
  for (const o of owners) {
    insertedOwners.push(await Owner.create(o));
  }
  console.log(`${insertedOwners.length} owner berhasil ditambahkan`);

  const insertedPets = [];
  for (let i = 0; i < petsData.length; i++) {
    const petData = {
      ...petsData[i],
      owner: insertedOwners[i % insertedOwners.length]._id,
    };
    insertedPets.push(await Pet.create(petData));
  }
  console.log(`${insertedPets.length} pet berhasil ditambahkan`);

  const now = new Date();
  const todayStart = new Date(
    Date.UTC(
      new Date(now.getTime() + 7 * 60 * 60 * 1000).getUTCFullYear(),
      new Date(now.getTime() + 7 * 60 * 60 * 1000).getUTCMonth(),
      new Date(now.getTime() + 7 * 60 * 60 * 1000).getUTCDate(),
      0,
      0,
      0
    ) - 7 * 60 * 60 * 1000
  );

  const insertedAppointments = [];
  for (let i = 0; i < 10; i++) {
    const pet = insertedPets[i];
    let date;
    if (i < 5) {
      date = new Date(todayStart.getTime() + i * 3 * 60 * 60 * 1000);
    } else {
      date = new Date(todayStart.getTime() + (i - 3) * 24 * 60 * 60 * 1000);
    }
    const status = statuses[i % statuses.length];
    const appointmentData = {
      pet: pet._id,
      date,
      doctor: doctors[i % doctors.length],
      complaint: "Kontrol rutin " + pet.name,
      status,
    };
    if (i % 2 === 0) appointmentData.notes = "Pasien baru";
    insertedAppointments.push(await Appointment.create(appointmentData));
  }
  console.log(`${insertedAppointments.length} appointment berhasil ditambahkan`);

  console.log("Seed selesai");
  await mongoose.connection.close();
  process.exit(0);
};

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
