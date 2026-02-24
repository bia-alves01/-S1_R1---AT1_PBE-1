import createMulter from "../config/upload.multer.js";

const uploadFile = createMulter({
    pasta: 'documents',
    tiposPermitidos: [
        'applications/pdf',
        'application/msword',// .doc - Formato antigo word
        'application/vnd.openxmlformats-officedocument.wordprocessingml.document' // .docx
    ],
    tamanhoArquivo: 20 * 1024 * 1024
}).single('doc');

export default uploadFile;