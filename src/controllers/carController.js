exports.getAllCars = (req, res) => {
  const userData = req.user;

  res.status(200).json({
    success: true,
    message: "Berhasil mengakses data mobil yang dilindungi.",
    user_yang_mengakses: {
      id: userData.id,
      username: userData.username
    },
    data_mobil: [
      { id: 1, nama: "Toyota Avanza" },
      { id: 2, nama: "Honda Brio" }
    ]
  });
};

exports.createCar = (req, res) => {
  const { nama, brand } = req.body;

  if (!nama || !brand) {
    return res.status(400).json({
      success: false,
      message: "Nama dan brand mobil tidak boleh kosong"
    });
  }

  const adminUsername = req.user.username;

  res.status(201).json({
    success: true,
    message: `Admin '${adminUsername}' berhasil menambahkan mobil baru.`,
    data: { id: 3, nama: nama, brand: brand }
  });
};