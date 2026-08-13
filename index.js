const express = require('express');
const cors = require('cors');

const app = express();

const mahasiswaRoutes = require('./src/routes/mahasiswaRoute');
const nilaiRoutes = require('./src/routes/nilaiRoute');
const mataKuliahRoutes = require('./src/routes/mataKuliahRoute');

app.use(cors());

app.use(express.json());

app.use('/api/mahasiswa', mahasiswaRoutes);
app.use('/api/nilai', nilaiRoutes);
app.use('/api/mata-kuliah', mataKuliahRoutes );

app.get('/', (req,res)=>{
    res.send('API berjalan - gunakan /api/mahasiswa , /api/mata-kuliah atau /api/nilai');
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, ()=>{
    console.log(`Server berjalan pada Port ${PORT}`);
});