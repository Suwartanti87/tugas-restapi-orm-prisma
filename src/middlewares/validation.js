const validationBodyMahasiswa = (req, res, next) =>{
    let {nama} = req.body;
    if(nama === undefined){
        res.status(400).json({message:'Nama harus diisi'});
    }else{
        next();
    }
}
const validationBodyNilai = (req, res, next) =>{
    let {indeks, skor} = req.body;
    if(indeks === undefined || skor === undefined){
        res.status(400).json({message: 'Indeks dan skor harus dimasukan'});
    } else{
        next();
    }
}

const validationBodyMataKuliah =(req, res, next)=>{
    let {nama} = req.body;
    if(nama === undefined){
        res.status(400).json({message: 'Mata kuliah harus dicantumkan'});
    } else{
        next();
    }
}

module.exports ={
    validationBodyMahasiswa,
    validationBodyNilai,
    validationBodyMataKuliah
}