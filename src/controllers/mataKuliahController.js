const prisma = require('../config/utils');

//READ
const getAllMatKul = async (req, res) => {
  try {
    const mata_kuliah = await prisma.mataKuliah.findMany({
      include: { nilai: true }
    });
    return res.json(mata_kuliah);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: 'Internal server error' });
  }
}

const getMatKulById = async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const mata_kuliah = await prisma.mataKuliah.findUnique({
      where: { id },
      include: { mata_kuliah: true }
    });

    if (!mataKuliah) return res.status(404).json({ message: 'Mata Kuliah tidak ada' });
    return res.json(mataKuliah);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: 'Internal server error' });
  }
}

//CREATE
const createMatKul = async (req, res) => {
  try {
    const { nama } = req.body;
    const mataKuliah = await prisma.mataKuliah.create({
      data: { nama }
    });
    return res.status(201).json(mataKuliah);
  } catch (error) {
    console.error(error);
    return res.status(400).json({ message: error.message });
  }
}

//UPDATE
const updateMatKul = async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const { nama } = req.body;

    const mataKuliah = await prisma.mataKuliah.update({
      where: { id },
      data: { nama }
    });
    return res.json(mataKuliah);
  } catch (error) {
    console.error(error);
    if (error.code === 'P2025') {
      return res.status(404).json({ message: 'Category not found' });
    }
    return res.status(400).json({ message: error.message });
  }
}

//DELETE
const deleteMatKul = async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    // Karena relation di prisma onDelete: SetNull, saat delete mahasiswa, nilai.mahasiswaId akan jadi null
    await prisma.mataKuliah.delete({ where: { id } });
    return res.json({ message: 'Mata Kuliah terhapus' });
  } catch (error) {
    console.error(error);
    if (error.code === 'P2025') {
      return res.status(404).json({ message: 'Mata Kuliah tidak ada' });
    }
    return res.status(500).json({ message: 'Internal server error' });
  }
}

module.exports = {
  getAllMatKul,
  getMatKulById,
  createMatKul,
  updateMatKul,
  deleteMatKul
};