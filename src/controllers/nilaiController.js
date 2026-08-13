const prisma = require('../config/utils');

//untuk read all
const getAllNilai = async (req, res) =>{
    try{
        const nilai = await prisma.nilai.findMany({
            include: {mahasiswa: true, mataKuliah: true}
        });
        return res.json(nilai);
    } catch(error){
        console.log(error);
        return res.status(500).json({message: 'Server internal error'});
    }
}

// read by id
const getNilaiById = async (req, res)=>{
    try{
        const id = parseInt(req.params.id);
        const nilai = await prisma.nilai.findUnique({
            where:{id},
            include:{mahasiswa: true, mata_kuliah: true}
        });
        if(!nilai) return res.status(404).json({message:'Nilai tidak ada'});
        return res.json(nilai);

    }catch(error){
        console.log(error);
        return res.status(500).json({message: 'Server internal error'});
    }
}
// create
const createNilai = async (req, res)=>{
    try{
        const{indeks, skor, mahasiswaId, mataKuliahId} = req.body;
        const data = {indeks: indeks, skor: parseInt(skor)};
        //validasi untuk mahasiswa id
        if(mahasiswaId !== undefined && mahasiswaId !== null){
            data.mahasiswaId = parseInt(mahasiswaId);
        }
        if(mataKuliahId !== undefined && mataKuliahId !== null){
            data.mataKuliahId = parseInt(mataKuliahId)
        }
        const nilaiBaru = await prisma.nilai.create({
            data: data
        });
        return res.status(201).json(nilaiBaru);

    }catch(error){
        console.error(error);
        return res.status(400).json({message:error.message})
    }
}

//update data nilai
const updateNilai = async(req, res)=>{
    try{
        //mengambil id 
        const {id} = req.params;
        // mengambil data yang akan diubah
        const {indeks, skor, mahasiswaId, mataKuliahId} = req.body;
        
        const data = {};
        // validasi fields 
        if (indeks !== undefined) data.indeks = indeks;
        if (skor !== undefined) data.skor = parseInt(skor);

        if('mahasiswaId' in req.body){
            data.mahasiswaId = mahasiswaId === null ? null : parseInt(mahasiswaId);
        }
        if('mataKuliahId' in req.body){
            data.mataKuliahId = mataKuliahId === null ? null : parseInt(mataKuliahId);
        }
        const nilaiBaru = await prisma.nilai.update({
            where:{id: parseInt(id)},
            data: data
        });
        return res.json(nilaiBaru);

    }catch(error){
        if(error.code === 'P2025'){
             return res.status(404).json({ message: 'Data nilai atau foreign key yang Anda masukkan tidak ditemukan' });
        }
        console.error(error);
        return res.status(500).json({ message: 'Server internal error', error: error.message });
        
    }
}

// delete
const deleteNilai = async (req, res)=>{
    try{
        const id = parseInt(req.params.id);
        await prisma.nilai.delete({where:{id}});
        return res.json({message: 'Nilai berhasil di hapus'})
    }catch(error){
        if(error.code === 'P2025'){
            return res.status(404).json({message: 'Nilai tidak ada'});
        }
        return res.status(400).json({message:'internal server error'});
    }
}

module.exports ={
    getAllNilai,
    getNilaiById,
    createNilai,
    updateNilai,
    deleteNilai
};