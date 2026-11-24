const express = require('express');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.get('/', (req, res) => {
    res.status(200).json({
        status:'online',
        projeto: 'API_Final_Imobiliaria',
        versao: '1.0.0'
    });
});

app.listen(PORT, () => {
    console.log(`Servidor esta rodando na porta ${PORT}`);
});